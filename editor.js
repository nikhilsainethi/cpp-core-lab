// Guided lessons and editable programs share the board and playback controls.
// Only the worker sees custom source. The fixed-example server never receives it.
const cpp = $("#cpp"),
  stdin = $("#stdin"),
  runButton = $("#run");
const lessonRun = runButton.onclick,
  lessonLabel = runButton.innerHTML;
const lessonNav = $("#labNav").onclick,
  lessonInfo = $("#number").onclick;
const coding = () => document.body.classList.contains("coding");
const editorSource = () =>
  custom?.sources ? custom.src : coding() ? cpp.value : current().src;
const starter =
  '#include <iostream>\n\nint main() {\n    int value = 7;\n    value *= 2;\n    std::cout << value << "\\n";\n    return 0;\n}';
const guideNode = $(".guide"),
  watch = $("#watch");
guideNode.append(watch);
let worker,
  timeoutRun,
  busy = false,
  key;
const controls = () => $$(".controls button,.controls input");
const idleText = icon("play") + "Run & trace";
const customStatus = (t) => {
  $(".live").textContent = t;
};
function traceMessage(t, err = false) {
  const out = $("#output");
  out.classList.toggle("error", err);
  out.textContent = t;
  out.scrollTop = 0;
}
function drawSource() {
  highlightEditor(cpp, $("#gutter"), $("#highlight"));
}
function highlightEditor(field, gutter, highlight) {
  const lines = field.value.split("\n");
  gutter.textContent = lines.map((_, i) => i + 1).join("\n");
  highlight.innerHTML =
    lines
      .map((s) =>
        s.trim().startsWith("//")
          ? '<span class="comment">' + esc(s) + "</span>"
          : syntax(s),
      )
      .join("\n") + "\n";
  syncScroll(field, gutter, highlight);
}
function syncScroll(field, gutter, highlight) {
  highlight.scrollTop = gutter.scrollTop = field.scrollTop;
  highlight.scrollLeft = field.scrollLeft;
}
cpp.onscroll = () => syncScroll(cpp, $("#gutter"), $("#highlight"));
function saveDraft() {
  try {
    localStorage.setItem(
      key,
      JSON.stringify({ source: cpp.value, input: stdin.value }),
    );
  } catch {}
}
cpp.oninput = () => {
  drawSource();
  saveDraft();
  if (isThreadProgram(cpp.value) !== threaded) threadMode(!threaded);
};
stdin.oninput = saveDraft;
function writeMode() {
  stop();
  runId++;
  custom = null;
  $("#writer").hidden = false;
  $("#source").hidden = true;
  $("#watch").hidden = true;
  $("#editCode").textContent = "Reset";
  runButton.disabled = false;
  runButton.innerHTML = idleText;
  customStatus("Editor");
  controls().forEach((b) => (b.disabled = true));
  $("#step").textContent = "0 / 0";
  $("#scrub").value = 0;
  $("#scrub").style.setProperty("--pct", "0%");
  for (const id of regions) {
    $("#value-" + id).textContent = "idle";
    $$(".board ." + id).forEach((el) => el.classList.remove("active"));
  }
  displayValue($("#diagram"), "");
  $("#stepLabel").textContent = "C++20 · CLANG";
  $("#caption").textContent = "Ready to trace";
  $("#explanation").textContent =
    "Write a program and press Run & trace. Include <thread> for the scheduler. The compiler loads in your browser on first use. Use Ctrl + Enter or ⌘ + Enter to run.";
  $("#explain").hidden = true;
  $("#mobileLine").textContent = "";
  traceMessage("Your program and input stay in this browser.");
  drawSource();
  cpp.focus({ preventScroll: true });
  threadMode(isThreadProgram(cpp.value));
}
function enterEditor(blank, preset = null, example = null) {
  key =
    "corelab.program." +
    (example
      ? "basics" + example.id
      : preset !== null
        ? "thread" + preset
        : blank
          ? "blank"
          : index);
  let draft;
  try {
    if (!example) draft = JSON.parse(localStorage.getItem(key));
  } catch {}
  const original = example
    ? example.source
    : preset !== null
      ? threadStarters[preset].source
      : blank
        ? starter
        : course[index].src;
  cpp.value = draft?.source ?? original;
  stdin.value = draft?.input ?? "";
  document.body.classList.add("coding");
  $("#number").textContent = "PLAYGROUND";
  $("#area").textContent = "Custom program";
  $("#duration").textContent = "C++20";
  $("h1").textContent = "Your C++ lab";
  $("#goal").textContent =
    "Change a line, run your code and follow the values through memory.";
  $("#newProgram").innerHTML = icon("book-open") + " Back to mission";
  $("#number").onclick = leaveEditor;
  $("#labNav").onclick = leaveEditor;
  runButton.onclick = runCustom;
  $("#editCode").onclick = () => {
    if (custom) {
      writeMode();
      return;
    }
    modal(
      "RESET PROGRAM",
      "Restore starting code?",
      '<p>This replaces the code and input in this draft.</p><div class="flex actions"><button class="secondary" id="keep">Cancel</button><button class="primary" id="restore">Reset code</button></div>',
    );
    $("#keep").onclick = () => dialog.close();
    $("#restore").onclick = () => {
      dialog.close();
      cpp.value = original;
      stdin.value = "";
      saveDraft();
      writeMode();
    };
  };
  writeMode();
  if (preset !== null) markPreset(preset);
  else markPreset(-1);
  if (blank && !draft) {
    cpp.setSelectionRange(0, 0);
    cpp.focus({ preventScroll: true });
  }
}
function leaveEditor() {
  document.body.classList.remove("projectTrace");
  $("#editorName").textContent = "main.cpp";
  $("#download").title = "Download main.cpp";
  $("#traceFiles").replaceChildren();
  $("#newProgram").onclick = () =>
    coding() ? leaveEditor() : enterEditor(true);
  threadMode(false);
  cancelRun();
  custom = null;
  document.body.classList.remove("coding");
  watch.hidden = true;
  $("#source").hidden = false;
  $("#writer").hidden = true;
  $("#explain").hidden = false;
  $("#editCode").textContent = "Edit code";
  $("#editCode").onclick = () => enterEditor(false);
  $("#newProgram").innerHTML = icon("code-xml") + " Write C++";
  $("#number").onclick = lessonInfo;
  $("#labNav").onclick = lessonNav;
  $(".live").innerHTML = "<b></b>Live trace";
  controls().forEach((b) => (b.disabled = false));
  runButton.innerHTML = lessonLabel;
  runButton.onclick = lessonRun;
  traceMessage("");
  render();
}
$("#newProgram").onclick = () => (coding() ? leaveEditor() : enterEditor(true));
$("#editCode").onclick = () => enterEditor(false);
function editorKeys(e, field, run) {
  if (field.readOnly) return;
  if (e.key === "Tab" && !e.shiftKey) {
    e.preventDefault();
    field.setRangeText("    ", field.selectionStart, field.selectionEnd, "end");
    field.oninput();
  } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run();
  } else if (e.key === "Enter" && !e.shiftKey) {
    const before = field.value.slice(0, field.selectionStart).split("\n").pop();
    const indent =
      before.match(/^\s*/)[0] + (before.trimEnd().endsWith("{") ? "    " : "");
    if (indent) {
      e.preventDefault();
      field.setRangeText(
        "\n" + indent,
        field.selectionStart,
        field.selectionEnd,
        "end",
      );
      field.oninput();
    }
  }
}
cpp.onkeydown = (e) => editorKeys(e, cpp, runCustom);
function setBusy(value) {
  busy = value;
  cpp.readOnly = stdin.readOnly = value;
  $("#schedule").disabled = value;
  $("#editCode").disabled = value;
  runButton.innerHTML = value ? "Stop" : idleText;
}
function cancelRun() {
  clearTimeout(timeoutRun);
  worker?.terminate();
  worker = null;
  setBusy(false);
}
function runCustom() {
  if (busy) {
    cancelRun();
    traceMessage("Stopped. Edit and try again.");
    customStatus("Editor");
    return;
  }
  if (custom) writeMode();
  if (!cpp.value.trim()) {
    traceMessage("Add a C++ program with an int main() function.", true);
    return;
  }
  if (offline && !window.embeddedWorker) {
    traceMessage(
      "For the compiler, start the project server or open the hosted lab.",
      true,
    );
    return;
  }
  if (
    /#\s*include\s*[<"](future|condition_variable|pthread.h)[>"]/.test(
      cpp.value,
    )
  ) {
    traceMessage(
      "This model supports std::thread, mutexes, joins and integer atomics. Download this file for other threading APIs.",
      true,
    );
    return;
  }
  setBusy(true);
  customStatus("Building");
  traceMessage("Starting compiler…");
  function failed(msg) {
    cancelRun();
    customStatus("Editor");
    traceMessage(msg, true);
  }
  try {
    worker ??= new Worker(window.embeddedWorker || "runtime/worker.js", {
      type: "module",
    });
    worker.onerror = (e) =>
      failed(
        e.message ||
          "Could not load the compiler. Reload the page and try again.",
      );
    worker.onmessage = ({ data }) => {
      if (data.status) {
        traceMessage(data.status);
        return;
      }
      clearTimeout(timeoutRun);
      setBusy(false);
      if (data.error) {
        customStatus("Check code");
        traceMessage(data.error, true);
        return;
      }
      if (!data.events.length) {
        customStatus("No trace");
        traceMessage(
          (data.output || "No output") +
            "\nNo steps recorded. Try simpler statements inside main().",
          true,
        );
        return;
      }
      showTrace(data);
    };
    worker.postMessage({
      source: cpp.value,
      input: stdin.value,
      schedule: Number($("#schedule").value),
    });
    timeoutRun = setTimeout(
      () => failed("Time limit reached. Check loops and retry."),
      90000,
    );
  } catch (error) {
    failed(error.message);
  }
}
const clip = (s) => (s.length <= 13 ? s : s.slice(0, 12) + "…");
function summarize(event, previous) {
  const { variables: vars, io, line, code, fn, action } = event;
  const prevVars = previous?.fn === fn ? previous.variables : [];
  const changed = vars.filter(
    (v) =>
      !prevVars.some(
        (p) =>
          p.address === v.address &&
          p.name === v.name &&
          p.value === v.value &&
          p.target === v.target,
      ),
  );
  const heap = vars.filter(
    (v) =>
      v.target &&
      Number(v.target) !== 0 &&
      v.kind !== "pointer" &&
      v.kind !== "freed",
  );
  const last = changed.at(-1) || vars.at(-1);
  const owned = heap.at(-1);
  const moving = code.includes("move(");
  const wrote = io !== (previous?.io || "");
  const heapChange = changed.some((v) =>
    ["shared", "unique", "vector", "new", "freed"].includes(v.kind),
  );
  const labels = {
    enter: "Enter " + fn + "()",
    exit: "Leave " + fn + "()",
    declare: "Initialize a local",
    execute: "Execute statement",
    loop: "Begin an iteration",
    done: "Leave the loop",
    check: "Test a condition",
    resume: "Continue after the branch",
    return: "Return from " + fn + "()",
    break: "Break out",
    continue: "Skip to the next iteration",
    throw: "Throw an exception",
  };
  let title = labels[action] || "Execute statement";
  let cpu = action,
    focus = "cpu";
  let note = code;
  if (action === "enter")
    note =
      "The CPU enters " +
      fn +
      "(). The watch panel shows this function’s initialized parameters and locals.";
  else if (action === "exit")
    note =
      "Control reaches the end of " +
      fn +
      "(). Local objects leave scope here.";
  else if (action === "return")
    note =
      "These are the values just before the return expression runs. Local objects leave scope as the function returns.";
  else if (action === "check")
    note = "The next step follows the branch selected by this condition.";
  else if (action === "done")
    note =
      "The next instruction runs outside the loop. Its local counter has left scope.";
  else if (action === "loop")
    note =
      "The loop body is about to run. Watch the counter and values as you step forward.";
  if (wrote) {
    title = "Write to output";
    cpu = "write";
    focus = "io";
    note =
      "The program has written " + JSON.stringify(io.slice(-80)) + " so far.";
  } else if (changed.length && !["enter", "return"].includes(action)) {
    focus = heapChange ? "heap" : "stack";
    cpu = moving
      ? "move"
      : heapChange
        ? "memory"
        : action === "declare"
          ? "store"
          : "update";
    if (moving) title = "Move a resource";
    else if (heapChange) title = "Update dynamic storage";
    else if (action === "execute")
      title = "Update " + changed.map((v) => v.name).join(", ");
    note = changed
      .map((v) => {
        const prev = prevVars.find(
          (p) => p.name === v.name && p.address === v.address,
        );
        if (v.kind === "freed")
          return (
            v.name +
            " still stores the old address. That allocation was freed. Do not dereference it."
          );
        if (v.target && Number(v.target))
          return (
            v.name +
            " points to " +
            v.target +
            (v.kind === "pointer" ? "" : ", holding " + v.value) +
            "."
          );
        return (
          v.name +
          (prev ? " changed from " + prev.value + " to " : " is ") +
          v.value +
          "."
        );
      })
      .join(" ");
  }
  const stackValue = last
    ? last.name +
      (last.target && Number(last.target)
        ? " → " + last.target
        : " = " + last.value)
    : fn + "()";
  return [
    line,
    focus,
    title,
    note,
    clip(stackValue),
    clip(cpu),
    owned ? clip(owned.value) : "—",
    clip(io.trim().slice(-13) || "idle"),
  ];
}
function showTrace(data, sources = null) {
  const src = cpp.value;
  const events = data.events.filter(
    (e) =>
      e.line > 0 &&
      e.line <= (sources ? sources[e.file] || "" : src).split("\n").length,
  );
  if (!events.length) {
    traceMessage("No statements were traced.", true);
    return;
  }
  custom = {
    src,
    events,
    sources,
    threaded: data.threaded,
    steps: events.map((e, i) =>
      data.threaded ? describeThread(e) : summarize(e, events[i - 1]),
    ),
  };
  $("#writer").hidden = true;
  $("#source").hidden = false;
  if (!sources) listSource(src, events);
  $("#editCode").textContent = "Edit code";
  $("#scrub").max = events.length - 1;
  controls().forEach((b) => (b.disabled = false));
  $("#explain").hidden = false;
  customStatus(data.threaded ? "Simulated · 2 cores" : "Clang · Wasm");
  watch.hidden = false;
  traceMessage(
    (data.output || "(no output)").trimEnd() +
      "\n" +
      (data.limited ? "Stopped at 400 steps" : "Exit " + data.exit) +
      " · " +
      events.length +
      " steps",
  );
  if (data.threaded) {
    threadMode(true);
    const last = events.at(-1);
    if (last.action === "deadlock")
      traceMessage("Deadlock · No thread can continue", true);
    else if (data.races)
      traceMessage(
        "Data race · Model output " +
          (data.output.trim() || "—") +
          " · " +
          events.length +
          " steps",
        true,
      );
    else if (data.exit === 2) traceMessage(describeThread(last)[3], true);
  }
  step(0);
  if (narrow.matches) $(".hardware").scrollIntoView({ block: "start" });
}
function paintWatch(i) {
  if (custom.threaded) {
    paintCores(custom.events[i], i);
    return;
  }
  const { variables: vars, fn } = custom.events[i];
  const before = custom.events[i - 1]?.variables || [];
  const cells = vars
    .map((v) => {
      const prev = before.find(
        (p) => p.name === v.name && p.address === v.address,
      );
      const changed = prev?.value !== v.value || prev?.target !== v.target;
      const target = v.target && Number(v.target);
      const local = vars.find((x) => x.address === v.target);
      const dest = target
        ? '<span class="ref"> → ' + esc(local?.name || v.target) + "</span>"
        : "";
      const value = target && v.kind === "pointer" ? "" : v.value;
      return (
        '<div class="cell ' +
        (changed ? "changed" : "") +
        '"><div><strong>' +
        esc(v.name) +
        "</strong><small>" +
        esc(v.address) +
        "</small></div><div>" +
        dest +
        " " +
        esc(value) +
        "</div></div>"
      );
    })
    .join("");
  watch.innerHTML =
    '<div class="kicker">MEMORY · ' +
    esc(fn) +
    '() · WASM</div><div class="cells">' +
    (cells || "<p>No initialized locals in view yet.</p>") +
    "</div>";
}

function listSource(src, events, file) {
  const activeLines = new Set(
    events.filter((e) => !file || e.file === file).map((e) => e.line),
  );
  $("#source").innerHTML =
    '<div class="listing">' +
    src
      .split("\n")
      .map(
        (s, i) =>
          '<div class="row" ' +
          (activeLines.has(i + 1) ? 'data-line="' + (i + 1) + '"' : "") +
          '><span class="ln">' +
          (i + 1) +
          '</span><span class="statement">' +
          syntax(s) +
          "</span></div>",
      )
      .join("") +
    "</div>";
}
