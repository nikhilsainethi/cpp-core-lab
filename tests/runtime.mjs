// Execute the identical worker bundle with local asset fetches, without a DOM.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { webcrypto } from "node:crypto";
if (!globalThis.crypto) globalThis.crypto = webcrypto;
const root = new URL("../web/runtime/", import.meta.url);
globalThis.self = globalThis;
self.location = new URL("https://corelab.invalid/runtime/worker.js");
self.WorkerGlobalScope = Object;
self.importScripts = () => {};
globalThis.fetch = async (request) => {
  const url = new URL(request);
  assert.equal(url.origin, self.location.origin);
  return new Response(await readFile(new URL(url.pathname.slice(9), root)), {
    headers: { "Content-Type": "application/wasm" },
  });
};
const host = globalThis.process;
globalThis.process = undefined;
try {
  await import(new URL("worker.js", root));
  async function run(source, input = "") {
    let data;
    globalThis.postMessage = (res) => {
      if (!res.status) data = res;
    };
    await self.onmessage({ data: { source, input } });
    assert.ok(data);
    return data;
  }
  const own = await run(await readFile("lessons/01/main.cpp", "utf8"));
  assert.equal(own.output, "42\n", own.error);
  const ptr = own.events[1].variables[0];
  assert.equal(ptr.value, "42");
  assert.equal(own.events[2].variables[0].value, "null");
  assert.equal(own.events[2].variables[1].target, ptr.target);
  assert.equal(own.events[3].io, "42\n");
  assert.equal(own.events[4].variables[1].value, "null");
  const sum = await run(
    `#include <iostream>
 #include <vector>
 int twice(int x) { return x*2; }
 int main(){
   int n=0; std::cin >> n;
   std::vector<int> batch;
   for (int i=0; i<n; i++) {
     if (i%2==1) batch.push_back(twice(i));
   }
   std::cout << batch.size();
 }`,
    "6",
  );
  assert.equal(sum.output, "3", sum.error);
  assert.equal(sum.events.filter((e) => e.action === "loop").length, 6);
  assert.equal(
    sum.events.filter((e) => e.fn === "twice" && e.action === "enter").length,
    3,
  );
  assert.ok(
    sum.events.some((e) =>
      e.variables.some((v) => v.value.startsWith("[2, 6, 10]")),
    ),
  );
  const raw = await run("int main(){int *p = new int(15); *p = 20; delete p;}");
  assert.equal(raw.events[1].variables[0].kind, "new");
  assert.equal(raw.events[3].variables[0].kind, "freed");
  const bad = await run("int main(){int value=;}");
  assert.match(bad.error, /expected/);
  const inf = await run("int main(){ int n=1; while(true) ++n; }");
  assert.equal(inf.limited, true, inf.error);
  assert.equal(inf.events.length, 400);
  console.log("C++ editor tests passed.");
} finally {
  globalThis.process = host;
}
