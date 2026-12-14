import { createCompiler } from "@live-codes/clang-wasm";
import { Parser, Language } from "web-tree-sitter";
import { instrument, decode } from "./instrument.mjs";
let runtime;
const progress = (status) => postMessage({ status });
async function init() {
  progress("Loading Clang · 29 MB on first use…");
  const root = new URL("./", self.corelabBase || self.location.href);
  await Parser.init({ locateFile: (path) => new URL(path, root).href });
  const parser = new Parser();
  parser.setLanguage(await Language.load(new URL("cpp.wasm", root).href));
  const compiler = await createCompiler("cpp", {
    baseUrl: root.href,
    std: "gnu++20",
    onProgress: (v) => progress("Loading Clang · " + Math.round(v * 100) + "%"),
  });
  return { parser, compiler };
}
self.onmessage = async ({ data: { source, input } }) => {
  try {
    const { parser, compiler } = await (runtime ??= init());
    progress("Compiling main.cpp…");
    const token = "@CL" + crypto.getRandomValues(new Uint32Array(1))[0] + "@";
    const { code, points } = instrument(parser, source, token);
    let result = await compiler.run(code, input);
    if (result.errors.length) {
      // Show diagnostics against the unmodified source. A construct unsupported
      // by the probes should still run if it is otherwise valid for WASI.
      progress("Checking original source…");
      result = await compiler.run(source, input);
      if (result.errors.length)
        throw Error(result.errors.join("\n").slice(0, 3500));
    }
    const trace = decode(result.output, token, points);
    postMessage({ ...trace, exit: result.exitCode });
  } catch (error) {
    postMessage({ error: String(error.message || error).slice(0, 3500) });
  }
};
