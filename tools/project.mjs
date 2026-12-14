import { prepareWorkers, threadedSource, threadTrace } from "./concurrent.mjs";
import { instrument, decode } from "./instrument.mjs";
import {
  createToolchain,
  compilerDiagnostics,
  CLANG_DRIVER_DEFAULT_ARGS,
} from "@live-codes/clang-wasm/toolchain";
let number = 0;
export async function buildProject(
  baseUrl,
  files,
  progress,
  trace,
  schedule = 0,
  input = "",
) {
  const points = [],
    paths = Object.keys(files);
  if (
    !paths.length ||
    paths.length > 20 ||
    paths.some(
      (p) =>
        !/^[A-Za-z_][A-Za-z0-9_-]{0,47}\.(cpp|hpp)$/.test(p) ||
        typeof files[p] !== "string" ||
        files[p].length > 32000,
    )
  )
    throw Error(
      "Use up to 20 .cpp and .hpp files with simple names, each under 32,001 characters.",
    );
  const sources = paths.filter((p) => p.endsWith(".cpp"));
  if (!sources.length)
    throw Error("Create a .cpp file with an int main() function.");
  const threaded = Object.values(files).some((s) =>
    /#\s*include\s*[<"](thread|mutex)[>"]|\bstd::thread\b/.test(s),
  );
  if (threaded && !trace)
    throw Error("Thread projects need the scheduler. Turn on Trace calls.");
  const model = threaded ? prepareWorkers(trace.parser, files) : null;
  function transform(file) {
    const source = files[file];
    if (!trace) return source;
    try {
      if (model)
        return threadedSource(
          trace.parser,
          source,
          trace.token,
          schedule,
          model[file],
        );
      const part = instrument(
        trace.parser,
        source,
        trace.token,
        points.length,
        file.endsWith(".hpp"),
      );
      points.push(...part.points.map((p) => ({ ...p, file })));
      return part.code.replace('#line 1 "main.cpp"', '#line 1 "' + file + '"');
    } catch (e) {
      throw Error(file + " · " + e.message);
    }
  }
  const tool = await createToolchain({ baseUrl });
  const { runtime } = tool;
  const folder = "lesson" + ++number + "/";
  const objects = [],
    sizes = {};
  let stage = "header";
  try {
    return await tool.lock(async () => {
      const built = await tool.captureCompilerOutput(async () => {
        for (const header of paths.filter((p) => p.endsWith(".hpp")))
          tool.addFile(folder + header, transform(header));
        for (const file of sources) {
          stage = file;
          progress("Compiling " + file + "…");
          const name = file.slice(0, -4);
          const obj = folder + name + ".o";
          const code = transform(file);
          await runtime.compile({
            input: folder + stage,
            code,
            obj,
            language: "CPP",
            opt: "0",
            compileArgs: [
              ...CLANG_DRIVER_DEFAULT_ARGS,
              "-std=gnu++20",
              "-I" + folder,
            ],
          });
          objects.push(obj);
          sizes[name + ".o"] = runtime.memfs.getFileContents(obj).length;
        }
        stage = "link";
        progress("Linking object files…");
        await runtime.link(objects, folder + "service.wasm");
      });
      if (built.error)
        throw Error(
          stage +
            " · " +
            (
              compilerDiagnostics(built.raw).join("\n") || built.error.message
            ).slice(0, 1800),
        );
      stage = "run";
      progress("Executing service.wasm…");
      const bytes = Uint8Array.from(
        runtime.memfs.getFileContents(folder + "service.wasm"),
      );
      sizes["service.wasm"] = bytes.length;
      let output = "";
      const write = (chunk) => {
        if (output.length < (trace ? 3000000 : 4096)) output += chunk;
      };
      const result = await tool.execute(
        {
          bytes,
          target: "wasm32-wasi",
          format: "wasi-core-wasm",
          fileName: "service.wasm",
        },
        {
          args: [],
          stdout: write,
          stderr: write,
          stdin: () => {
            const chunk = input;
            input = null;
            return chunk || null;
          },
        },
      );
      const details = model
        ? threadTrace(output, trace.token, paths)
        : trace
          ? decode(output, trace.token, points)
          : { output };
      if (model)
        for (const event of details.events) {
          event.functionName = model[event.file]?.functions.find(
            (f) => f.first <= event.line && event.line <= f.last,
          )?.name;
        }
      return { project: true, sizes, ...details, exit: result.exitCode };
    });
  } finally {
    tool.dispose();
  }
}
