// A small editable project plus a field guide to the artifacts it produces.
const initialProject = {
  "counter.hpp": `#pragma once

int record_hit(int current);
`,
  "counter.cpp": `#include "counter.hpp"

int record_hit(int current) {
    return current + 1;
}
`,
  "main.cpp": `#include <iostream>
#include "counter.hpp"

int main() {
    int hits = 41;
    std::cout << record_hit(hits) << '\\n';
}
`,
};
const fileTypes = [
  [
    "main.cpp",
    "Entry point",
    "This source file contains main(), where application logic starts. The .cc and .cxx suffixes also commonly mean C++ source.",
    "The program starts with 41 requests and calls record_hit. Change 41 to 99 and run the build. Which file needs the new value?",
    null,
    "main.cpp",
  ],
  [
    "counter.hpp",
    "Header · public interface",
    "A header lets multiple source files agree on a function’s name, parameter types and result. #include makes these declarations available before compilation. Both .h and .hpp are common.",
    "The semicolon ends a declaration. There is no function body here. #pragma once avoids processing this header twice in the same translation unit. Changing the interface can require recompiling both callers and definitions.",
    null,
    "counter.hpp",
  ],
  [
    "counter.cpp",
    "Implementation",
    "The implementation provides the function body. The compiler checks it against the header. Other source files can use the function without knowing the calculation.",
    "Change + 1 to + 5. Then try renaming only this definition. Both source files can still compile, but the linker will be missing record_hit(int).",
    null,
    "counter.cpp",
  ],
  [
    "main.ii",
    "Preprocessed source · .i / .ii",
    "Before compiling, the preprocessor expands includes, handles conditional directives and substitutes macros. C++ preprocessed output typically uses .ii.",
    "This simplified view replaces the local include with the header contents. System library declarations and line directives are omitted. Generate the complete output locally with g++ -E main.cpp -o main.ii.",
    "preview",
  ],
  [
    "main.o",
    "Object file · .o / .obj",
    "Each compiled source becomes a relocatable object file. It contains compiled instructions and symbol information. It may refer to functions that live in other objects.",
    "main.o needs record_hit(int). counter.o supplies it. Select Build & run to see the actual byte counts of both compiled objects.",
    "g++ -std=c++20 -c main.cpp -o main.o\ng++ -std=c++20 -c counter.cpp -o counter.o\nnm -C main.o",
  ],
  [
    "counter.o",
    "Definition in an object file",
    "Compiling counter.cpp produces this object. It can be linked into different programs that use the same interface.",
    "The linker matches the reference in main.o with the definition in counter.o. Matching names and parameter types matter.",
    "g++ -std=c++20 -c counter.cpp -o counter.o\nnm -C counter.o",
  ],
  [
    "service.wasm",
    "Executable · .wasm / .exe",
    "The linker combines object files and libraries into an executable. This browser uses WebAssembly. A native Linux service often has no extension. Windows commonly uses .exe.",
    "Execution starts through runtime startup code which calls main(). The output pane shows the value the program printed and the exit status. The commands below build a native version locally.",
    "g++ main.o counter.o -o service\n./service",
  ],
  [
    "libcounter.a",
    "Static library · .a / .lib",
    "A static library is an archive of object files. The linker can include the members needed by a program.",
    "Here ar packages counter.o. Relink the service to pick up a new static library. On Windows .lib can also refer to an import library.",
    "ar rcs libcounter.a counter.o\ng++ main.o -L. -lcounter -o service",
  ],
  [
    "libcounter.so",
    "Shared library · .so / .dylib / .dll",
    "A shared library provides code that a loader maps into the running process. Linux commonly uses .so, macOS .dylib and Windows .dll.",
    "The service must be able to locate a compatible library at runtime. These commands illustrate a Linux build.",
    "g++ -fPIC -shared counter.cpp -o libcounter.so\ng++ main.o -L. -lcounter -o service\nLD_LIBRARY_PATH=. ./service",
  ],
  [
    "counter.tpp",
    "Template definitions · .tpp / .ipp / .inl",
    "Class and function templates generally need visible definitions when the compiler instantiates them. Teams sometimes put these definitions in a separate included file.",
    "Include this file from a header. Calling add_hit(41) lets the compiler produce the int specialization. File suffixes are conventions.",
    "template<class T>\nT add_hit(T value) {\n    return value + 1;\n}",
  ],
  [
    "counter_test.cpp",
    "Test source",
    "A test file is ordinary C++ compiled into a separate test executable. Its name helps developers and build tools find it.",
    "The assertion fails if the function returns an unexpected count. Link this file with counter.cpp, leaving out the application main.cpp so only one main is defined.",
    '#include <cassert>\n#include "counter.hpp"\n\nint main() {\n    assert(record_hit(41) == 42);\n}',
  ],
  [
    "CMakeLists.txt",
    "Build configuration",
    "CMake reads this text file to generate a build system. It describes targets, required language features and dependencies.",
    "The target lists both .cpp files. The header is included by each source and does not require its own object. These commands are for CMake, separate from the in-browser build.",
    "cmake_minimum_required(VERSION 3.16)\nproject(CoreLab LANGUAGES CXX)\nadd_executable(service main.cpp counter.cpp)\ntarget_compile_features(service PRIVATE cxx_std_20)",
  ],
  [
    "Makefile",
    "Build rules",
    "Make compares prerequisites with build targets and runs recipes to rebuild outdated outputs.",
    "A header change makes both objects out of date. Editing just counter.cpp can reuse main.o. Recipe indentation is a tab.",
    "service: main.o counter.o\n\t$(CXX) $^ -o $@\n\nmain.o counter.o: counter.hpp\n%.o: %.cpp\n\t$(CXX) -std=c++20 -c $< -o $@",
  ],
];
let projectSteps = [],
  projectPosition = 0;
let files = { ...initialProject },
  selectedFile = 0,
  artifacts = {},
  buildWorker,
  buildTimer;
try {
  const savedFiles = JSON.parse(localStorage.getItem("corelab.files"));
  for (const n in files)
    if (typeof savedFiles?.[n] === "string") files[n] = savedFiles[n];
} catch {}
const fileRoot = $("#filesLab");
const menu = fileTypes
  .map(
    ([name], i) =>
      (i === 0 || i === 3 || i === 7
        ? "<h3>" +
          { 0: "Source files", 3: "Build outputs", 7: "More file types" }[i] +
          "</h3>"
        : "") +
      '<button data-file="' +
      i +
      '">' +
      icon(i < 3 ? "code-xml" : i < 7 ? "layers" : "book-open") +
      name +
      "</button>",
  )
  .join("");
fileRoot.innerHTML = `<section class="intro"><div><div class="kicker">PROJECT EXPLORER</div><h1>From source to service</h1><p id="goalFiles">Edit three files, build the program and see what each file contributes.</p></div>
<div class="introBtns"><label class="follow"><input type="checkbox" id="followCalls" checked>Trace calls</label><button id="restoreProject" class="secondary">Reset project</button><button id="buildProject" class="primary">${icon("play")} Build & run</button></div></section>
<div class="pipeline panel" aria-label="Build stages">
<button data-file="1">counter.hpp<small>Include</small></button><span>›</span>
<div><button data-file="0">main.cpp</button><button data-file="2">counter.cpp</button></div>
<span>›</span><div><button data-file="4">main.o</button><button data-file="5">counter.o</button></div>
<span>›</span><button data-file="6">service.wasm<small>Link & run</small></button></div>
<div class="projectGrid">
<aside class="fileMenu panel">${menu}</aside>
<div class="fileContent">
<section class="panel"><div class="panelTitle">${icon("code-xml")}<span id="fileName"></span><span class="spacer"></span><span class="hint" id="fileMode"></span><button class="icon" id="downloadFile" title="Download file">${icon("download")}</button></div>
<textarea id="projectCode" maxlength="16000" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Selected file contents"></textarea>
<div id="calls" hidden></div>
<div class="terminal"><div class="outhead">${icon("terminal")} Build output</div><pre role="status" id="buildLog">Ready to compile main.cpp and counter.cpp.</pre></div></section>
</div>
<aside class="panel fileNote"><div class="kicker">FILE GUIDE</div><h2 id="fileTitle"></h2><p id="fileWhat"></p><h3>How it works</h3><p id="fileWhy"></p><div id="fileNext" class="flex"></div></aside>
</div>`;
const projectCode = $("#projectCode"),
  buildLog = $("#buildLog"),
  buildButton = $("#buildProject");
function viewFile(i, fromStep = false) {
  if (!fromStep && projectSteps.length) renderProjectStep(null);
  selectedFile = i;
  const [name, title, what, why, example, editable] = fileTypes[i];
  fileRoot
    .querySelectorAll("[data-file]")
    .forEach((b) => b.classList.toggle("on", +b.dataset.file === i));
  $("#fileName").textContent = name;
  $("#fileMode").textContent = editable
    ? "Editable"
    : artifacts[name]
      ? artifacts[name].toLocaleString() + " bytes"
      : "Guide example";
  $("#fileTitle").textContent = title;
  $("#fileWhat").textContent = what;
  $("#fileWhy").textContent = why;
  $("#downloadFile").hidden = !editable;
  projectCode.readOnly = !editable || !!buildWorker;
  projectCode.value = editable
    ? files[name]
    : example === "preview"
      ? files["main.cpp"].replace('#include "counter.hpp"', () =>
          files["counter.hpp"].replace("#pragma once", ""),
        )
      : example;
  projectCode.scrollTop = 0;
  const next = (i + 1) % fileTypes.length;
  $("#fileNext").innerHTML =
    '<button data-file="' +
    next +
    '" class="secondary">Explore ' +
    fileTypes[next][0] +
    "</button>";
}
fileRoot.onclick = (e) => {
  const b = e.target.closest("[data-file]");
  if (b) viewFile(+b.dataset.file);
};
function saveProject() {
  try {
    localStorage.setItem("corelab.files", JSON.stringify(files));
  } catch {}
  projectSteps = [];
  $("#calls").hidden = true;
  artifacts = {};
  buildLog.textContent = "Source changed. Build again to update the results.";
  buildLog.className = "";
}
projectCode.oninput = () => {
  if (selectedFile < 3) {
    files[fileTypes[selectedFile][0]] = projectCode.value;
    saveProject();
  }
};
$("#restoreProject").onclick = () => {
  modal(
    "PROJECT EXPLORER",
    "Restore all three files?",
    '<p>This replaces your saved edits in the file explorer.</p><div class="flex actions"><button class="secondary" id="cancelReset">Cancel</button><button class="primary" id="doReset">Reset project</button></div>',
  );
  $("#cancelReset").onclick = () => dialog.close();
  $("#doReset").onclick = () => {
    dialog.close();
    files = { ...initialProject };
    saveProject();
    viewFile(0);
  };
};
$("#downloadFile").onclick = () => {
  const a = document.createElement("a");
  a.download = fileTypes[selectedFile][0];
  a.href = URL.createObjectURL(
    new Blob([files[a.download]], { type: "text/plain" }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1200);
};
function buildEnd(log, err = false) {
  clearTimeout(buildTimer);
  buildWorker?.terminate();
  buildWorker = null;
  $("#restoreProject").disabled = false;
  $("#followCalls").disabled = false;
  projectCode.readOnly = selectedFile > 2;
  buildButton.innerHTML = icon("play") + " Build & run";
  if (log) {
    buildLog.textContent = log;
    buildLog.className = err ? "error" : "";
  }
}
buildButton.onclick = () => {
  if (buildWorker) {
    buildEnd("Build stopped.");
    return;
  }
  projectSteps = [];
  $("#calls").hidden = true;
  if (offline && !window.embeddedWorker) {
    buildEnd(
      "Use the full offline edition or hosted lab for compilation.",
      true,
    );
    return;
  }
  try {
    buildWorker = new Worker(window.embeddedWorker || "runtime/worker.js", {
      type: "module",
    });
    buildButton.textContent = "Stop";
    projectCode.readOnly = true;
    $("#restoreProject").disabled = true;
    $("#followCalls").disabled = true;
    buildLog.className = "";
    buildLog.textContent = "Starting compiler…";
    buildWorker.onerror = (e) =>
      buildEnd(e.message || "Compiler unavailable. Try reloading.", true);
    buildWorker.onmessage = ({ data }) => {
      if (data.status) {
        buildLog.textContent = data.status;
        return;
      }
      if (data.error) {
        buildEnd(data.error, true);
        return;
      }
      artifacts = data.sizes;
      const summary = Object.entries(artifacts)
        .map(([k, v]) => k + " · " + v.toLocaleString() + " B")
        .join("   ");
      buildEnd(
        summary +
          "\n" +
          (data.limited ? "400-step limit" : "Exit " + data.exit) +
          " · Output  " +
          (data.output || "(empty)"),
      );
      projectSteps = data.events || [];
      if (projectSteps.length) renderProjectStep(0);
      else viewFile(selectedFile);
    };
    buildWorker.postMessage({ files, follow: $("#followCalls").checked });
    buildTimer = setTimeout(
      () => buildEnd("Time limit reached. Check your program.", true),
      90000,
    );
  } catch (error) {
    buildEnd(error.message, true);
  }
};
function closeFiles() {
  buildEnd(buildWorker ? "Build stopped." : "");
  fileRoot.hidden = true;
  $("#lab").hidden = false;
  selectNav("labNav");
  $("#labNav").onclick = lessonNav;
  window.scrollTo(0, 0);
}
$("#filesNav").onclick = () => {
  if (coding()) leaveEditor();
  stop();
  $("#lab").hidden = true;
  fileRoot.hidden = false;
  selectNav("filesNav");
  $("#labNav").onclick = closeFiles;
  viewFile(selectedFile);
  window.scrollTo(0, 0);
};
$(".brand").onclick = (e) => {
  e.preventDefault();
  if (!fileRoot.hidden) closeFiles();
  else if (coding()) leaveEditor();
  window.scrollTo(0, 0);
};
function renderProjectStep(n) {
  const el = $("#calls");
  el.hidden = false;
  if (n === null) {
    el.innerHTML =
      '<button id="resumeTrace" class="run">Resume call trace</button>';
    $("#resumeTrace").onclick = () => renderProjectStep(projectPosition);
    return;
  }
  projectPosition = n;
  const e = projectSteps[n],
    source = files[e.file],
    lines = source.split("\n");
  viewFile(
    fileTypes.findIndex((f) => f[0] === e.file),
    true,
  );
  const start = lines
    .slice(0, e.line - 1)
    .reduce((sum, s) => sum + s.length + 1, 0);
  projectCode.focus({ preventScroll: true });
  projectCode.setSelectionRange(
    start,
    start + (lines[e.line - 1] || "").length,
  );
  projectCode.scrollTop = Math.max(0, (e.line - 4) * 24);
  const values = e.variables.map((v) => v.name + " = " + v.value);
  const fn = esc(e.fn);
  const note =
    {
      enter: "Enter " + fn + "()",
      return:
        "Evaluate the return expression and send its result to the caller.",
      execute: "Run this statement in " + fn + "().",
      declare: "Initialize a local variable.",
      exit: "Leave " + fn + "().",
      loop: "Start a loop iteration.",
    }[e.action] || "Follow the highlighted statement.";
  el.innerHTML = `<div class="flex"><button class="icon" id="prevCall" aria-label="Previous call step">${icon("step-back")}</button>
 <span class="kicker">${esc(e.file)} · L${e.line} · ${n + 1} / ${projectSteps.length}</span>
 <button class="icon" id="nextCall" aria-label="Next call step">${icon("step-forward")}</button></div>
 <p>${note}</p><div class="callValues">${esc(values.join(" · "))}${e.io ? " · Output " + esc(e.io.slice(-80)) : ""}</div>`;
  $("#prevCall").disabled = n === 0;
  $("#nextCall").disabled = n === projectSteps.length - 1;
  $("#prevCall").onclick = () => renderProjectStep(n - 1);
  $("#nextCall").onclick = () => renderProjectStep(n + 1);
}
// Deep links make the two labs accessible directly from a saved lesson.
function followLabLink() {
  if (location.hash === "#threads") openThreads();
  if (location.hash === "#files") $("#filesNav").click();
}
window.addEventListener("hashchange", followLabLink);
followLabLink();
