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
  const runCase = async (data) => {
    let result;
    globalThis.postMessage = (msg) => {
      if (!msg.status) result = msg;
    };
    await self.onmessage({ data });
    return result;
  };
  const race = `#include <iostream>
#include <thread>
int main(){
 int n=0;
 auto increment=[&]{ ++n; };
 std::thread a(increment), b(increment);
 a.join(); b.join();
 std::cout<<n;
}`;
  const interleaved = await runCase({ source: race, schedule: 0 });
  const serial = await runCase({ source: race, schedule: 1 });
  assert.equal(interleaved.output, "1", interleaved.error);
  assert.equal(serial.output, "2", serial.error);
  assert(interleaved.races > 0 && serial.races > 0);
  const locked = await run(`#include <thread>
#include <mutex>
#include <iostream>
std::mutex mx;
void worker(int& x) {
 for (int i=0;i<2;++i) {
    std::lock_guard<std::mutex> guard(mx);
    ++x;
 }
}
int main(){
 int x=0;
 std::thread a(worker,std::ref(x)), b(worker,std::ref(x));
 a.join();b.join();std::cout<<x;
}`);
  assert.equal(locked.output, "4", locked.error);
  assert.equal(locked.races, 0);
  assert(locked.events.some((e) => e.action === "blocked"));
  const dead = await run(`#include <thread>
#include <mutex>
int main(){
 std::mutex m,n;
 std::thread a([&]{std::lock_guard first(m);std::lock_guard second(n);});
 std::thread b([&]{std::lock_guard first(n);std::lock_guard second(m);});
 a.join(); b.join();
}`);
  assert.equal(dead.events?.at(-1).action, "deadlock", dead.error);
  for (const [mission, expected] of [
    ["06", "21"],
    ["07", "2"],
    ["08", "2"],
    ["11", "7"],
  ]) {
    const result = await run(
      await readFile("lessons/" + mission + "/main.cpp", "utf8"),
    );
    assert.equal(result.output, expected, result.error);
    assert.equal(result.races, 0);
  }
  console.log("Scheduler and synchronization checks passed.");
  const files = {
    "main.cpp":
      '#include "counter.hpp"\n#include <iostream>\nint main(){std::cout<<increment(14);}',
    "counter.hpp": "#pragma once\nint increment(int n);",
    "counter.cpp": '#include "counter.hpp"\nint increment(int n){return n+1;}',
  };
  const linked = await runCase({ files, follow: true });
  assert.equal(linked.output, "15", linked.error);
  assert(linked.sizes["counter.o"] > 0);
  assert(
    linked.events.some((e) => e.file === "counter.cpp" && e.fn === "increment"),
  );
  files["counter.cpp"] = "int other(){return 3;}";
  const missing = await runCase({ files });
  assert.match(missing.error, /undefined symbol: increment/);
  console.log("Project compilation and linking checks passed.");
  const service = {};
  for (const file of ["main.cpp", "service.hpp", "worker.cpp", "metrics.cpp"])
    service[file] = await readFile("examples/service/" + file, "utf8");
  const ok = await runCase({ files: service });
  assert.equal(ok.output, "5\n", ok.error);
  assert.equal(ok.races, 0);
  assert(
    ok.events.some((e) => e.file === "metrics.cpp" && e.action === "blocked"),
  );
  assert(
    ok.events.some(
      (e) =>
        e.file === "worker.cpp" &&
        e.functionName === "serve" &&
        e.action === "loop",
    ),
  );
  for (const e of ok.events)
    assert(
      e.line > 0 && e.line <= service[e.file].split("\n").length,
      e.file + ":" + e.line,
    );
  service["metrics.cpp"] = service["metrics.cpp"].replace(
    "std::lock_guard lock(gate);",
    "",
  );
  const racyService = await runCase({ files: service });
  assert.equal(racyService.output, "3\n", racyService.error);
  assert(racyService.races > 0);
  const handmade = await runCase({
    files: {
      "api.hpp":
        "#pragma once\ninline void bump(int& count) { ++count; }\nvoid handle(int& count);",
      "handle.cpp":
        '#include "api.hpp"\nvoid handle(int& count) { bump(count); }',
      "runner.cpp":
        '#include <thread>\n#include <iostream>\n#include "api.hpp"\nint main() { int n=0; std::cin >> n; std::thread worker(handle,std::ref(n));worker.join();std::cout << n; }',
    },
    input: "17",
  });
  assert.equal(handmade.output, "18", handmade.error);
  assert(handmade.events.some((e) => e.file === "api.hpp" && e.line === 2));
  assert.match(
    (await runCase({ files: { "../broken.cpp": "" } })).error,
    /simple names/,
  );
  console.log("Service, race, header and custom file checks passed.");
} finally {
  globalThis.process = host;
}
