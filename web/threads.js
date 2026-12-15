const threadStarters = [
  {
    name: "Lost update",
    source: `#include <iostream>
#include <thread>

int main() {
    int hits = 0;
    auto hit = [&] {
        ++hits;
    };
    std::thread a(hit), b(hit);
    a.join();
    b.join();
    std::cout << hits << '\\n';
}`,
  },
  {
    name: "Mutex",
    source: `#include <iostream>
#include <mutex>
#include <thread>

int main() {
    int hits = 0;
    std::mutex gate;
    auto hit = [&] {
        std::lock_guard guard(gate);
        ++hits;
    };
    std::thread a(hit), b(hit);
    a.join();
    b.join();
    std::cout << hits << '\\n';
}`,
  },
  { name: "Atomic", source: course[6].src },
  {
    name: "Deadlock",
    source: `#include <mutex>
#include <thread>

int main() {
    std::mutex x, y;
    std::thread a([&] {
        std::lock_guard first(x);
        std::lock_guard second(y);
    });
    std::thread b([&] {
        std::lock_guard first(y);
        std::lock_guard second(x);
    });
    a.join();
    b.join();
}`,
  },
];
let threaded = false;
const isThreadProgram = (s) =>
  /#\s*include\s*[<"](thread|mutex)[>"]|\bstd::thread\b/.test(s);
function selectNav(id) {
  $$("nav button").forEach((b) => b.classList.toggle("selected", b.id === id));
}
function openThreads(n = 0) {
  if (!$("#basicsLab").hidden) closeBasics();
  if (!$("#filesLab").hidden) closeFiles();
  if (coding()) leaveEditor();
  enterEditor(false, n);
}
$("#threadsNav").onclick = () => openThreads();
threadStarters.forEach(({ name }, i) => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => openThreads(i);
  $("#presets").append(button);
});
function markPreset(i) {
  $$("#presets button").forEach((b, j) => b.classList.toggle("on", i === j));
}
$("#schedule").onchange = () => {
  if (custom?.sources) return rerunProject();
  if (custom?.threaded) runCustom();
};
function threadMode(enabled) {
  threaded = enabled;
  $("#threadTools").hidden = !enabled;
  $("#diagram").hidden = enabled;
  $("#cores").hidden = !enabled;
  $(".hintPart").hidden = enabled;
  $("#viewTitle").textContent = enabled ? "Thread view" : "Machine view";
  selectNav(enabled ? "threadsNav" : "labNav");
  if (!coding()) return;
  $("#area").textContent = enabled ? "Thread simulation" : "Custom program";
  $("h1").textContent = enabled ? "Thread playground" : "Your C++ lab";
  $("#goal").textContent = enabled
    ? "Run a program, compare schedules and follow each worker through shared memory."
    : "Change a line, run your code and follow the values through memory.";
  if (!enabled) {
    if (!custom) {
      customStatus("Editor");
      $("#caption").textContent = "Ready to trace";
      $("#explanation").textContent =
        "Press Run & trace to compile, or include <thread> to enter the thread simulator.";
    }
    return;
  }
  if (custom) return;
  paintCores(null, 0);
  $("#caption").textContent = "Predict the result";
  $("#explanation").textContent =
    "Run the program to record a schedule. Use the step controls or select a timeline event. Then change the schedule to see how the outcome depends on timing.";
  customStatus("Simulated · 2 cores");
}
$("#limits").onclick = () =>
  modal(
    "THREAD PLAYGROUND",
    "How the model works",
    `
 <p>Clang compiles your C++ into resumable tasks. Two virtual cores show a possible ordering. Each worker keeps its own local variables while sharing the same program memory.</p>
 <h3>What to write</h3><p>Use up to eight named std::thread objects. Start them with a lambda or a named worker function. Use join(), one named mutex per guard, explicit lock() and unlock(), ordinary integer updates, vectors, or integer atomics. In Files, use ordinary top-level functions, simple headers, and direct calls to void helpers. Keep synchronization in these functions or in the worker itself. Avoid thread pools, blocking I/O and condition variables.</p>
 <h3>Try a different schedule</h3><p>Main runs until it waits. Round robin rotates through runnable workers. The priority options favor earlier or later workers until they block or finish. Updates like ++hits split into read and write steps. Atomic increments stay together.</p>
 <h3>How to read a warning</h3><p>A data race involves two conflicting accesses to one location without an ordering guarantee. At least one is a write. CoreLab checks observed named variables using creation, joins and mutex handoffs. This teaching model can miss aliases and complex expressions. It does not model weak memory ordering or prove that a program is safe. A real C++ data race has undefined behavior.</p>`,
  );
const actionNames = {
  enter: "Enter function",
  return: "Return a value",
  declare: "Initialize",
  atomic: "Atomic operation",
  read: "Read",
  write: "Write",
  execute: "Execute",
  check: "Check condition",
  loop: "Loop",
  yield: "Yield",
  output: "Print",
  spawn: "Start worker",
  lock: "Acquire lock",
  unlock: "Release lock",
  blocked: "Wait for lock",
  waitJoin: "Wait for worker",
  join: "Join worker",
  finish: "Finish",
  deadlock: "Deadlock",
  capacity: "Worker limit",
  joined: "Already joined",
  invalidUnlock: "Invalid unlock",
  unjoined: "Missing join",
};
function describeThread(e) {
  const { action: a, fn, label, threads, variables, accesses, conflicts } = e;
  const ref = accesses[0],
    v = variables.find((x) => x.name === ref);
  const snap = variables.find((x) => x.name === "snapshot")?.value;
  const id = threads[e.id].core;
  const notes = {
    return:
      "The function evaluates this expression and sends its result back to its caller on the same worker.",
    enter:
      "A new execution frame starts. This thread can be paused while another thread runs.",
    declare:
      "This declaration creates a local variable. A worker that captures it by reference accesses the same storage.",
    read:
      "Read " +
      ref +
      " into a private temporary. The value " +
      snap +
      " stays with " +
      fn +
      " even if another worker changes shared memory.",
    write:
      "Use the saved value " +
      snap +
      " to write " +
      v?.value +
      " into " +
      ref +
      ". A competing update between the read and write can be lost.",
    execute:
      "Execute the highlighted statement." +
      (v ? " " + v.name + " now holds " + v.value + "." : ""),
    check: "The next step follows the selected branch.",
    atomic:
      "This operation on " +
      ref +
      " runs as one atomic step. Its value is now " +
      v?.value +
      ". Two separate atomic operations can still lose a logical update.",
    loop: "Begin the next iteration with this worker’s local variables.",
    yield: "The current worker offers another runnable worker a turn.",
    output:
      "Write to the output stream. Output so far is " +
      JSON.stringify(e.io.slice(-80)) +
      ".",
    spawn:
      "Create " +
      label +
      " with a separate execution frame. It can now run on a virtual core.",
    waitJoin:
      fn + " must wait for " + label + " to finish before join() can return.",
    join:
      label +
      " has finished. Its earlier writes are now visible to " +
      fn +
      ".",
    lock:
      fn +
      " owns " +
      label +
      ". Any other worker requesting this mutex must wait.",
    unlock: fn + " releases " + label + ". Another worker can now acquire it.",
    blocked:
      fn +
      " is waiting for " +
      label +
      " because " +
      threads[e.target]?.name +
      " holds it. The scheduler can still run other ready workers.",
    finish: fn + " has finished. A waiting join can now complete.",
    deadlock:
      "No worker can make progress. Inspect who owns each mutex and which lock each thread needs. Try acquiring both in the same order.",
    capacity: "The model supports eight workers. Reduce the number of threads.",
    invalidUnlock: "A thread tried to unlock a mutex it does not own.",
    unjoined:
      "A joinable thread left scope. Call join() before its handle is destroyed.",
    joined: "The same worker cannot be joined twice.",
  };
  const c = conflicts[0];
  const explanation = c
    ? "Data race on " +
      c.name +
      ". " +
      fn +
      " and " +
      c.thread +
      " (" +
      (c.file ? c.file + " · " : "") +
      "line " +
      c.line +
      ") have conflicting accesses without synchronization. Real C++ behavior is undefined. " +
      notes[a]
    : notes[a];
  return [
    e.line,
    a === "output"
      ? "io"
      : ["read", "write", "atomic", "lock", "unlock", "blocked"].includes(a)
        ? "heap"
        : "cpu",
    (c ? "Race · " : "") +
      fn +
      " · " +
      (e.functionName ? e.functionName + "() · " : "") +
      actionNames[a],
    explanation,
    fn,
    "Core " + id,
    v?.value || "—",
    clip(e.io || "idle"),
  ];
}
// The model and the two-core timeline share the same recorded schedule.
function threadDetails(event) {
  const task = event.threads[event.id];
  return [
    "Core " + task.core + " · " + task.name,
    ...event.shared.map((slot) => slot.name + " = " + slot.value),
    ...event.locks.map(
      (lock) =>
        lock.name +
        " · " +
        (lock.owner === null ? "free" : event.threads[lock.owner].name),
    ),
    ...event.conflicts.map((race) => "Race on " + race.name),
  ];
}
function paintCores(e, pos) {
  const threads = e?.threads || [],
    all = custom?.threaded ? custom.events : [];
  const hue = ["#5ceacf", "#b99aff"];
  const danger = e?.conflicts.length || e?.action === "deadlock";
  const core = [0, 1]
    .map((i) => {
      const active = e && threads[e.id].core === i;
      const task = active
        ? threads[e.id]
        : threads.find((t) => t.core === i && t.id > 0 && t.status !== "done");
      return `<div class="chipCard ${active ? "running" : ""}" style="--hue:${hue[i]}"><div class="chipArt">${icon("cpu")}</div><div><small>CORE 0${i}</small><b>${esc(task?.name || "Idle")}</b><span>${task?.snapshot !== undefined ? "saved " + esc(task.snapshot) : active ? actionNames[e.action] : esc(task?.status || "waiting")}</span></div></div>`;
    })
    .join("");
  const memory = e?.shared
    ?.map(
      (s) =>
        `<div class="memItem ${e.accesses.includes(s.name) ? "touched" : ""}"><span>${esc(s.name)}</span><b>${esc(s.value)}</b>${s.kind === "atomic" ? "<em>atomic</em>" : ""}</div>`,
    )
    .join("");
  const locks = e?.locks
    ?.map(
      (l) =>
        `<span class="gate ${l.owner !== null ? "held" : ""}">${icon("lock-keyhole")}${esc(l.name)} · ${l.owner === null ? "free" : esc(threads[l.owner].name)}</span>`,
    )
    .join("");
  const lanes = all.length
    ? all.at(-1).threads
    : [
        { name: "main", id: 0 },
        { name: "Worker A", id: 1 },
        { name: "Worker B", id: 2 },
      ];
  const count = Math.min(22, all.length || 16);
  const from = Math.max(0, Math.min(pos - 10, all.length - count));
  const rows = lanes
    .map((t) => {
      const cells = Array.from({ length: count }, (_, i) => {
        const j = i + from,
          ev = all[j];
        if (!ev || ev.id !== t.id) return "<i></i>";
        const title = esc(
          j +
            1 +
            " · " +
            actionNames[ev.action] +
            " · " +
            (custom.sources ? ev.file + " · " : "") +
            "line " +
            ev.line,
        );
        return `<button title="${title}" aria-label="${title}" data-at="${j}" class="${j === pos ? "now" : ""} ${ev.conflicts.length || ev.action === "deadlock" ? "conflict" : ""} ${ev.action === "blocked" || ev.action === "waitJoin" ? "waiting" : ""}"></button>`;
      }).join("");
      const status = threads[t.id]?.status || "pending";
      return `<div class="lane" style="--hue:${t.id === 0 ? "#8bb8f5" : hue[t.core] || "#728096"}"><strong>${esc(t.name)}</strong><div>${cells}</div><span>${e?.id === t.id && status === "ready" ? "running" : esc(status)}</span></div>`;
    })
    .join("");
  const alert = all.findIndex(
    (x) => x.conflicts.length || x.action === "deadlock",
  );
  $("#cores").innerHTML = `<div class="chipGrid">${core}</div>
 <svg class="paths" viewBox="0 0 500 35" preserveAspectRatio="none" aria-hidden="true"><path d="M125 0v9l9 9h82l10 10v7" stroke="${hue[0]}"/><path d="M375 0v9l-9 9h-82l-10 10v7" stroke="${hue[1]}"/></svg>
 <div class="sharedBar ${danger ? "alarm" : ""}"><small>SHARED MEMORY</small><div>${memory || "No values yet"}</div><div>${locks || '<span class="gate">No lock held</span>'}</div></div>
 <div class="timeTitle"><span>THREAD TIMELINE</span>${alert < 0 ? "<span>" + (e ? "Step " + (pos + 1) + " of " + all.length : "Awaiting run") + "</span>" : '<button data-at="' + alert + '">' + (all[alert].action === "deadlock" ? "Deadlock" : "Data race") + " · Step " + (alert + 1) + "</button>"}</div>
 <div class="lanes">${rows}</div>`;
  if (!e) return;
  const previous = all
    .slice(0, pos)
    .reverse()
    .find((x) => x.id === e.id && x.variables.length);
  const values = e.variables.length ? e.variables : previous?.variables || [];
  const memoryLabel = e.variables.length
    ? "VALUES IN SCOPE"
    : previous
      ? "LAST SEEN AT STEP " + (all.indexOf(previous) + 1)
      : "VALUES";

  watch.innerHTML =
    '<div class="kicker">' +
    esc(e.fn) +
    " · " +
    memoryLabel +
    '</div><div class="cells">' +
    (values
      .map(
        (v) =>
          '<div class="cell ' +
          (e.accesses.includes(v.name) ? "changed" : "") +
          '"><div><strong>' +
          esc(v.name) +
          "</strong><small>" +
          esc(v.address) +
          "</small></div><div>" +
          esc(v.value) +
          "</div></div>",
      )
      .join("") || "<p>No captured values in this frame.</p>") +
    "</div>";
}
$("#cores").onclick = (e) => {
  const b = e.target.closest("[data-at]");
  if (b) go(+b.dataset.at);
};
