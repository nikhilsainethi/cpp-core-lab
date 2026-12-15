import { build } from "esbuild";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
const dir = "web/runtime/";
const clang = "node_modules/@live-codes/clang-wasm/";
const grammar = "node_modules/@vscode/tree-sitter-wasm/";
await mkdir(dir, { recursive: true });
await cp(clang + "assets/bin", dir + "bin", { recursive: true });
await cp(
  clang + "assets/runtime-manifest.v1.json",
  dir + "runtime-manifest.v1.json",
);
await cp(
  "node_modules/web-tree-sitter/web-tree-sitter.wasm",
  dir + "web-tree-sitter.wasm",
);
await cp(grammar + "wasm/tree-sitter-cpp.wasm", dir + "cpp.wasm");
let licenses = "";
for (const p of [
  clang + "LICENSE",
  clang + "THIRD-PARTY-NOTICES.md",
  grammar + "LICENSE",
  "node_modules/web-tree-sitter/LICENSE",
  "node_modules/@wasm-idle/llvm-core/LICENSE.llvm.txt",
  "node_modules/@wasm-idle/llvm-core/LICENSE.emscripten.txt",
  "node_modules/@bjorn3/browser_wasi_shim/LICENSE-MIT",
]) {
  licenses += p + "\n" + (await readFile(p, "utf8")) + "\n";
}
await writeFile(dir + "notices.txt", licenses);
await build({
  entryPoints: ["tools/worker.mjs"],
  outfile: dir + "worker.js",
  format: "esm",
  bundle: true,
  platform: "browser",
  minify: true,
  loader: { ".hpp": "text" },
  external: ["node:*"],
});
// Keep export available in the single-file edition as well as on the site.
await build({
  stdin: {
    contents: 'export { zipSync, strToU8 } from "fflate"',
    resolveDir: process.cwd(),
  },
  bundle: true,
  format: "iife",
  globalName: "zipTools",
  outfile: "web/zip.js",
  minify: true,
});
await cp("node_modules/fflate/LICENSE", "web/fflate-LICENSE");
const jakarta = "node_modules/@fontsource-variable/plus-jakarta-sans/";
await cp(
  jakarta + "files/plus-jakarta-sans-latin-wght-normal.woff2",
  "web/fonts/jakarta.woff2",
);
await cp(jakarta + "LICENSE", "web/fonts/jakarta-LICENSE");
await cp("node_modules/three/LICENSE", "web/machine/three-LICENSE");
await build({
  entryPoints: ["tools/orbit.mjs"],
  outfile: "web/machine/orbit.js",
  platform: "browser",
  format: "iife",
  globalName: "CoreOrbit",
  bundle: true,
  minify: true,
});
