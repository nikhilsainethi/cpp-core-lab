import { instrument, decode } from "./instrument.mjs";
import {
  createToolchain,
  compilerDiagnostics,
  CLANG_DRIVER_DEFAULT_ARGS,
} from "@live-codes/clang-wasm/toolchain";
let number = 0;
export async function buildProject(baseUrl, files, progress, trace) {
  const points = [];
  const tool = await createToolchain({ baseUrl });
  const { runtime } = tool;
  const folder = "lesson" + ++number + "/";
  const objects = [],
    sizes = {};
  let stage = "header";
  try {
    return await tool.lock(async () => {
      const built = await tool.captureCompilerOutput(async () => {
        tool.addFile(folder + "counter.hpp", files["counter.hpp"]);
        for (const name of ["main", "counter"]) {
          stage = name + ".cpp";
          progress("Compiling " + stage + "…");
          const obj = folder + name + ".o";
          let code = files[stage];
          if (trace) {
            const part = instrument(
              trace.parser,
              code,
              trace.token,
              points.length,
            );
            code = part.code.replace(
              '#line 1 "main.cpp"',
              '#line 1 "' + stage + '"',
            );
            points.push(...part.points.map((p) => ({ ...p, file: stage })));
          }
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
        progress("Linking both object files…");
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
        { args: [], stdout: write, stderr: write, stdin: () => null },
      );
      const details = trace ? decode(output, trace.token, points) : { output };
      return { project: true, sizes, ...details, exit: result.exitCode };
    });
  } finally {
    tool.dispose();
  }
}
