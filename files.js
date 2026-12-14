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
const templates = {
  counter: { label: "First project", files: initialProject },
  service: { label: "Worker service", files: serviceExample },
  blank: {
    label: "My project",
    files: {
      "main.cpp":
        "#include <iostream>\n\nint main() {\n    std::cout << \"Ready\" << '\\n';\n}\n",
    },
  },
};
const validName = (n) => /^[A-Za-z_][A-Za-z0-9_-]{0,47}\.(cpp|hpp)$/.test(n);
const projectKey = (k) =>
  k === "counter" ? "corelab.files" : "corelab.files." + k;
let projectId = "counter",
  files,
  selected,
  artifacts = {},
  buildWorker,
  buildTimer,
  recording,
  projectPosition = 0;
function readProject(id) {
  projectId = id;
  files = { ...templates[id].files };
  try {
    const saved = JSON.parse(localStorage.getItem(projectKey(id)));
    if (
      saved &&
      Object.keys(saved).length &&
      Object.entries(saved).every(
        ([k, v]) => validName(k) && typeof v === "string",
      )
    )
      files = saved;
  } catch {}
  selected = Object.hasOwn(files, "main.cpp")
    ? "main.cpp"
    : Object.keys(files)[0];
  recording = null;
  artifacts = {};
}
readProject(projectId);
const fileRoot = $("#filesLab");
fileRoot.innerHTML = `<section class="intro"><div><div class="kicker">PROJECT EXPLORER</div>
<h1>From source to service</h1><p id="goalFiles">Create files, compile your code and follow it across the machine.</p></div>
<div class="introBtns"><label class="follow"><input type="checkbox" id="followCalls" checked>Trace calls</label>
<button id="exportProject" class="secondary">${icon("download")} ZIP</button>
<button id="buildProject" class="primary">${icon("play")} Build & run</button></div></section>
<div id="projectBar"><div id="templates">${Object.entries(templates)
  .map(([k, v]) => '<button data-template="' + k + '">' + v.label + "</button>")
  .join("")}</div>
<div class="flex"><button id="restoreProject" class="icon" title="Reset this project" aria-label="Reset this project">${icon("rotate-ccw")}</button>
<button id="newFile" class="secondary">+ New file</button></div></div>
<div class="pipeline panel" aria-label="Build stages"></div>
<div class="projectGrid"><aside class="fileMenu panel"></aside>
<div class="fileContent">
<section class="panel"><div class="panelTitle">${icon("code-xml")}<span id="fileName"></span><span class="spacer"></span><span class="hint" id="fileMode"></span><button id="manageFile" title="Rename or delete file">Manage</button><button class="icon" id="downloadFile" title="Download file">${icon("download")}</button></div>
<div class="projectWriter"><pre id="projectGutter" aria-hidden="true"></pre><div class="codeField"><pre aria-hidden="true" id="projectHighlight"></pre><textarea wrap="off" id="projectCode" maxlength="32000" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Selected file contents"></textarea></div></div>
<div class="inputRow"><label for="fileInput">stdin</label><textarea id="fileInput" rows="1" maxlength="4096" placeholder="Optional input for std::cin"></textarea></div>
<div id="calls" hidden></div>
<div class="terminal"><div class="outhead">${icon("terminal")} Build output</div><pre role="status" id="buildLog"></pre></div></section></div>
<aside class="panel fileNote"><div class="kicker">FILE GUIDE</div><h2 id="fileTitle"></h2><p id="fileWhat"></p><h3>How it works</h3><p id="fileWhy"></p><div id="fileNext" class="flex"></div></aside>
</div>`;
const projectCode = $("#projectCode"),
  buildLog = $("#buildLog"),
  buildButton = $("#buildProject");
const projectGutter = $("#projectGutter"),
  projectHighlight = $("#projectHighlight");
const drawFile = () =>
  highlightEditor(projectCode, projectGutter, projectHighlight);
projectCode.onscroll = () =>
  syncScroll(projectCode, projectGutter, projectHighlight);
projectCode.onkeydown = (e) =>
  editorKeys(e, projectCode, () => buildButton.click());
const sources = () => Object.keys(files).filter((n) => n.endsWith(".cpp"));
const headers = () => Object.keys(files).filter((n) => n.endsWith(".hpp"));
const objects = () => sources().map((n) => n.slice(0, -4) + ".o");
const threadedProject = () => Object.values(files).some(isThreadProgram);
function syncTraceOption() {
  const scheduling = threadedProject();
  if (scheduling) $("#followCalls").checked = true;
  $("#followCalls").disabled = scheduling;
  $(".follow").title = scheduling
    ? "Thread projects always record execution steps."
    : "Record a step-by-step trace.";
}
function projectInfo() {
  $("#followCalls").checked = true;
  syncTraceOption();
  $("#goalFiles").textContent =
    projectId === "service"
      ? "Two workers process five requests. Follow the shared counter across four files."
      : projectId === "blank"
        ? "Create .cpp and .hpp files. Include <thread> to use the two-core simulator."
        : "Start with a header and two source files. Edit the function, then trace its calls.";
  $$("#templates button").forEach((b) =>
    b.classList.toggle("on", b.dataset.template === projectId),
  );
  const button = (n, ic = "") =>
    '<button data-file="' + n + '">' + (ic ? icon(ic) : "") + n + "</button>";
  const stages = [
    ["Include", headers()],
    ["Compile", sources()],
    ["Objects", objects()],
    ["Link & run", ["service.wasm"]],
  ];
  $(".pipeline").innerHTML = stages
    .map(
      ([label, names]) =>
        "<section><small>" +
        label +
        "</small><div>" +
        (names.map((n) => button(n)).join("") || "—") +
        "</div></section>",
    )
    .join("<span>›</span>");
  $(".fileMenu").innerHTML =
    "<h3>Source files</h3>" +
    Object.keys(files)
      .map((n) => button(n, "code-xml"))
      .join("") +
    "<h3>Build outputs</h3>" +
    [...objects(), "service.wasm"].map((n) => button(n, "layers")).join("") +
    "<h3>More file types</h3>" +
    [fileTypes[3], ...fileTypes.slice(7)]
      .map(([n]) => button(n, "book-open"))
      .join("");
  buildLog.className = "";
  buildLog.textContent = threadedProject()
    ? "Ready for a simulated two-core run."
    : "Ready to compile " + sources().length + " source file(s).";
  viewFile(selected, true);
}
function guideFor(n) {
  if (n === "service.wasm" && projectId !== "counter")
    return [
      n,
      "Executable · .wasm",
      "The linker connects your compiled object files into one WebAssembly program. The browser runs it with the input you supply.",
      "The original C++ files in the ZIP also work with a local C++ compiler when you use the supported portable features. This sample command is for a folder containing just the source files.",
      "g++ -std=c++20 -pthread *.cpp -o service\n./service",
    ];
  const known = fileTypes.find((t) => t[0] === n);
  if (
    known &&
    ((!Object.hasOwn(files, n) && !n.endsWith(".o")) ||
      (projectId === "counter" && Object.hasOwn(initialProject, n)) ||
      (projectId === "counter" && n.endsWith(".o")))
  )
    return known;
  const service = {
    "main.cpp": [
      "Start the service",
      "The program starts in main(). It gives two worker threads different batches of requests.",
      "east receives two requests and west receives three. join() waits for both workers. Only then does main read the shared total.",
    ],
    "service.hpp": [
      "Shared declarations",
      "Each .cpp file includes this header so that the compiler knows the same names and types.",
      "extern declares a variable whose storage is defined elsewhere. The function declarations describe what a caller can ask each worker to do.",
    ],
    "worker.cpp": [
      "Process requests",
      "Each worker gets its own requests parameter and loop counter i. Both call the same record_hit function.",
      "Step through one loop. The highlighted file changes to metrics.cpp at the call, then switches back when the function returns.",
    ],
    "metrics.cpp": [
      "Update shared memory",
      "completed belongs to the whole service. A mutex named gate allows one worker at a time to change it.",
      "Try removing the lock_guard line in this simulator, then rebuild. Find the first race. Restore the lock before running the code natively.",
    ],
  };
  if (projectId === "service" && Object.hasOwn(service, n))
    return [n, ...service[n]];
  if (n.endsWith(".hpp"))
    return [
      n,
      "Header",
      "Write declarations shared by several .cpp files here.",
      'Start with #pragma once. Declare a function, then use #include "' +
        n +
        '" in the files that define or call it.',
    ];
  if (n.endsWith(".cpp"))
    return [
      n,
      "Source file",
      "The compiler translates this file into " + n.slice(0, -4) + ".o.",
      "Include a header to use its declarations. Define functions with matching names and argument types. Put int main() in exactly one source file.",
    ];
  return [
    n,
    "Object file",
    "This compiled file contributes instructions and symbols to the executable.",
    "The linker connects function calls in one object with definitions found in others.",
    "g++ -std=c++20 -c " + n.slice(0, -2) + ".cpp",
  ];
}
function viewFile(name, fromStep = false) {
  if (!fromStep && recording) renderProjectStep(null);
  selected = name;
  const [, title, what, why, example] = guideFor(name);
  const editable = Object.hasOwn(files, name);
  $$("#filesLab [data-file]").forEach((b) =>
    b.classList.toggle("on", b.dataset.file === name),
  );
  $("#fileName").textContent = name;
  $("#fileMode").textContent = editable
    ? "Editable"
    : artifacts[name]
      ? artifacts[name].toLocaleString() + " bytes"
      : "Reference";
  $("#fileTitle").textContent = title;
  $("#fileWhat").textContent = what;
  $("#fileWhy").textContent = why;
  $("#downloadFile").hidden = $("#manageFile").hidden = !editable;
  projectCode.readOnly = !editable || !!buildWorker;
  projectCode.value = editable
    ? files[name]
    : example === "preview"
      ? (files["main.cpp"] || files[sources()[0]] || "").replace(
          /#include\s*"([^"]+)"/g,
          (all, n) => files[n]?.replace("#pragma once", "") || all,
        )
      : example;
  projectCode.scrollTop = projectCode.scrollLeft = 0;
  drawFile();
  const actions = $$(".fileMenu button");
  const next =
    actions[
      (actions.findIndex((b) => b.dataset.file === name) + 1) % actions.length
    ].dataset.file;
  $("#fileNext").innerHTML =
    '<button data-file="' +
    next +
    '" class="secondary">Explore ' +
    next +
    "</button>";
}
function invalidate() {
  recording = null;
  artifacts = {};
  $("#calls").hidden = true;
  buildLog.className = "";
  buildLog.textContent =
    "Changes saved in this browser. Build again to update the results.";
  try {
    localStorage.setItem(projectKey(projectId), JSON.stringify(files));
  } catch {
    buildLog.textContent =
      "Storage unavailable. Download a ZIP to keep your edits.";
  }
}
projectCode.oninput = () => {
  if (Object.hasOwn(files, selected)) {
    files[selected] = projectCode.value;
    drawFile();
    syncTraceOption();
    invalidate();
  }
};
$("#fileInput").oninput = invalidate;
function selectProject(id) {
  if (buildWorker) return;
  readProject(id);
  $("#fileInput").value = "";
  $("#calls").hidden = true;
  projectInfo();
}
fileRoot.onclick = (e) => {
  const file = e.target.closest("[data-file]"),
    project = e.target.closest("[data-template]");
  if (file) viewFile(file.dataset.file);
  if (project && project.dataset.template !== projectId)
    selectProject(project.dataset.template);
};
function fileDialog(existing = false) {
  const old = selected;
  modal(
    "SOURCE FILES",
    existing ? "Manage " + old : "Create a file",
    `<form id="fileForm"><label for="filename">File name</label>
 <input id="filename" maxlength="52" placeholder="handler.cpp" value="${existing ? old : ""}" required>
 <p>Use a name like handler.cpp for code or handler.hpp for declarations. Start with a letter or underscore.</p>
 <p id="fileError" role="alert"></p><div class="flex actions">${existing ? '<button type="button" id="deleteFile" class="secondary">Delete file</button>' : ""}<button class="primary">${existing ? "Rename" : "Create file"}</button></div></form>`,
  );
  $("#filename").focus();
  $("#fileForm").onsubmit = (e) => {
    e.preventDefault();
    const n = $("#filename").value.trim(),
      err = $("#fileError");
    if (!validName(n)) {
      err.textContent =
        "Choose a .cpp or .hpp file. Use letters, digits, underscores and hyphens.";
      return;
    }
    if (
      (Object.hasOwn(files, n) && old !== n) ||
      (!existing && Object.hasOwn(files, n))
    ) {
      err.textContent = "That file already exists.";
      return;
    }
    if (!existing && Object.keys(files).length >= 20) {
      err.textContent = "Each project supports up to 20 files.";
      return;
    }
    if (existing && old === n) {
      dialog.close();
      return;
    }
    const partner = n.slice(0, -4) + ".hpp";
    if (existing) {
      files[n] = files[old];
      delete files[old];
      if (old.endsWith(".hpp"))
        for (const k of Object.keys(files))
          files[k] = files[k].replaceAll('"' + old + '"', '"' + n + '"');
    } else
      files[n] = n.endsWith(".hpp")
        ? "#pragma once\n\n"
        : files[partner]
          ? '#include "' + partner + '"\n\n'
          : "";
    dialog.close();
    selected = n;
    invalidate();
    projectInfo();
    projectCode.focus();
  };
  if (existing)
    $("#deleteFile").onclick = () => {
      if (Object.keys(files).length === 1) {
        $("#fileError").textContent = "Keep at least one file in your project.";
        return;
      }
      modal(
        "SOURCE FILES",
        "Delete " + old + "?",
        '<p>This removes this file from your current project.</p><div class="flex actions"><button class="secondary" id="keepFile">Cancel</button><button class="primary" id="removeFile">Delete</button></div>',
      );
      $("#keepFile").onclick = () => dialog.close();
      $("#removeFile").onclick = () => {
        delete files[old];
        selected = Object.keys(files)[0];
        dialog.close();
        invalidate();
        projectInfo();
      };
    };
}
$("#newFile").onclick = () => fileDialog();
$("#manageFile").onclick = () => fileDialog(true);
$("#restoreProject").onclick = () => {
  modal(
    "PROJECT EXPLORER",
    "Restore " + templates[projectId].label + "?",
    '<p>This replaces files and edits in this project. Download a ZIP first to keep a copy.</p><div class="flex actions"><button class="secondary" id="cancelReset">Cancel</button><button class="primary" id="doReset">Reset project</button></div>',
  );
  $("#cancelReset").onclick = () => dialog.close();
  $("#doReset").onclick = () => {
    dialog.close();
    files = { ...templates[projectId].files };
    selected = "main.cpp";
    $("#fileInput").value = "";
    invalidate();
    projectInfo();
  };
};
function downloadBlob(name, contents) {
  const a = document.createElement("a");
  a.download = name;
  a.href = URL.createObjectURL(new Blob([contents]));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$("#downloadFile").onclick = () => downloadBlob(selected, files[selected]);
$("#exportProject").onclick = () =>
  downloadBlob(
    "CoreLab-" + projectId + ".zip",
    zipTools.zipSync(
      Object.fromEntries(
        Object.entries(files).map(([k, v]) => [k, zipTools.strToU8(v)]),
      ),
    ),
  );
function setBuilding(on) {
  for (const b of $$(
    "#templates button,#newFile,#restoreProject,#manageFile,#fileInput,#followCalls",
  ))
    b.disabled = on;
  if (!on) syncTraceOption();
  projectCode.readOnly = on || !Object.hasOwn(files, selected);
  buildButton.innerHTML = on ? "Stop" : icon("play") + " Build & run";
}
function buildEnd(log, err = false) {
  clearTimeout(buildTimer);
  buildWorker?.terminate();
  buildWorker = null;
  setBuilding(false);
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
  if (!sources().length) {
    buildEnd("Add a .cpp source file that defines int main().", true);
    return;
  }
  recording = null;
  artifacts = {};
  $("#calls").hidden = true;
  if (offline && !window.embeddedWorker) {
    buildEnd("Use the full offline edition or hosted lab to compile.", true);
    return;
  }
  try {
    buildWorker = new Worker(window.embeddedWorker || "runtime/worker.js", {
      type: "module",
    });
    setBuilding(true);
    buildLog.className = "";
    buildLog.textContent = "Preparing Clang…";
    buildWorker.onerror = (e) =>
      buildEnd(
        e.message || "Could not load Clang. Reload and try again.",
        true,
      );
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
          (data.output || "(empty)") +
          (data.races ? "\nData race detected. See thread view." : ""),
      );
      if (data.events?.length) {
        recording = data;
        if (data.threaded) openProjectTrace();
        else renderProjectStep(0);
      } else viewFile(selected);
    };
    if (threadedProject()) $("#followCalls").checked = true;
    buildWorker.postMessage({
      files,
      input: $("#fileInput").value,
      schedule: Number($("#schedule").value),
      follow: $("#followCalls").checked,
    });
    buildTimer = setTimeout(
      () =>
        buildEnd(
          "Time limit reached. Check your program or try a smaller project.",
          true,
        ),
      180000,
    );
  } catch (e) {
    buildEnd(e.message, true);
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
function openFiles(id) {
  if (!$("#basicsLab").hidden) closeBasics();
  if (coding()) leaveEditor();
  stop();
  $("#lab").hidden = true;
  fileRoot.hidden = false;
  selectNav("filesNav");
  $("#labNav").onclick = closeFiles;
  if (id && templates[id]) selectProject(id);
  else if (!$(".fileMenu").children.length) projectInfo();
  else viewFile(selected);
  window.scrollTo(0, 0);
}
$("#filesNav").onclick = () =>
  custom?.sources
    ? editProjectFile(custom.file, custom.events[pos].line)
    : openFiles();
$(".brand").onclick = (e) => {
  e.preventDefault();
  if (!$("#basicsLab").hidden) closeBasics();
  else if (!fileRoot.hidden) closeFiles();
  else if (coding()) leaveEditor();
  window.scrollTo(0, 0);
};
function renderProjectStep(n) {
  const el = $("#calls");
  el.hidden = false;
  if (n === null || recording.threaded) {
    el.innerHTML =
      '<div class="flex"><button id="toMachine" class="run">View ' +
      (recording.threaded ? "threads" : "machine") +
      "</button>" +
      (recording.threaded
        ? ""
        : '<button id="resumeTrace" class="run">Resume calls</button>') +
      "</div>";
    $("#toMachine").onclick = openProjectTrace;
    if ($("#resumeTrace"))
      $("#resumeTrace").onclick = () => renderProjectStep(projectPosition);
    return;
  }
  projectPosition = n;
  const e = recording.events[n];
  viewFile(e.file, true);
  selectFileLine(e.line);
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
 <span class="kicker">${esc(e.file)} · L${e.line} · ${n + 1} / ${recording.events.length}</span>
 <button class="icon" id="nextCall" aria-label="Next call step">${icon("step-forward")}</button>
 <button id="toMachine" class="run">Machine view</button></div>
 <p>${note}</p><div class="callValues">${esc(values.join(" · "))}${e.io ? " · Output " + esc(e.io.slice(-80)) : ""}</div>`;
  $("#toMachine").onclick = openProjectTrace;
  $("#prevCall").disabled = n === 0;
  $("#nextCall").disabled = n === recording.events.length - 1;
  $("#prevCall").onclick = () => renderProjectStep(n - 1);
  $("#nextCall").onclick = () => renderProjectStep(n + 1);
}
function selectFileLine(line) {
  const lines = projectCode.value.split("\n");
  const start = lines
    .slice(0, line - 1)
    .reduce((sum, s) => sum + s.length + 1, 0);
  projectCode.focus({ preventScroll: true });
  projectCode.setSelectionRange(start, start + (lines[line - 1] || "").length);
  projectCode.scrollTop = Math.max(
    0,
    (line - 4) * parseFloat(getComputedStyle(projectCode).lineHeight),
  );
}
function editProjectFile(path, line) {
  selected = path;
  openFiles();
  if (line) selectFileLine(line);
  projectCode.scrollIntoView({ block: "nearest" });
}
function openProjectTrace() {
  if (!recording) return;
  closeFiles();
  enterEditor(true);
  document.body.classList.add("projectTrace");
  threadMode(!!recording.threaded);
  const traceFiles = $("#traceFiles");
  traceFiles.replaceChildren();
  for (const path of Object.keys(files)) {
    const at = recording.events.findIndex((e) => e.file === path);
    const b = document.createElement("button");
    b.dataset.path = path;
    b.textContent = path;
    b.title =
      at < 0
        ? "Open in Files · no executed lines"
        : "Jump to first execution · step " + (at + 1);
    b.onclick = () => (at < 0 ? editProjectFile(path) : go(at));
    traceFiles.append(b);
  }
  showTrace(recording, { ...files });
  $("h1").textContent = templates[projectId].label;
  $("#goal").textContent =
    "Follow the highlighted file and line as control moves through your program.";
  $("#number").textContent = "PROJECT";
  $("#newProgram").textContent = "Back to files";
  $("#editCode").textContent = "Edit file";
  $("#number").onclick =
    $("#editCode").onclick =
    $("#newProgram").onclick =
      () => editProjectFile(custom.file, custom.events[pos].line);
  runButton.onclick = rerunProject;
  if (!recording.threaded) step(projectPosition);
  if (!narrow.matches) window.scrollTo(0, 0);
}
function rerunProject() {
  if (!custom?.sources) return;
  openFiles();
  buildButton.click();
  $("#buildLog").scrollIntoView({ block: "nearest" });
}

// Bring a single-file draft along without discarding any existing helpers.
$("#toFiles").onclick = () => {
  const source = cpp.value,
    input = stdin.value;
  function transfer() {
    dialog.close();
    openFiles("blank");
    if (!Object.hasOwn(files, "main.cpp") && Object.keys(files).length >= 20) {
      buildEnd("Remove one file before adding main.cpp to My project.", true);
      return;
    }
    files["main.cpp"] = source;
    selected = "main.cpp";
    $("#fileInput").value = input;
    projectInfo();
    invalidate();
    projectCode.focus({ preventScroll: true });
  }
  let old;
  try {
    old = JSON.parse(localStorage.getItem(projectKey("blank")));
  } catch {}
  if (
    old &&
    Object.hasOwn(old, "main.cpp") &&
    old["main.cpp"] !== source &&
    old["main.cpp"] !== templates.blank.files["main.cpp"]
  ) {
    modal(
      "OPEN IN FILES",
      "Replace main.cpp in My project?",
      "<p>This copies your current thread program into My project. All other files stay as they are. To keep your current main.cpp, cancel and download its ZIP first.</p><div class='flex actions'><button class='secondary' id='cancelCopy'>Cancel</button><button class='primary' id='replaceMain'>Replace main.cpp</button></div>",
    );
    $("#cancelCopy").onclick = () => dialog.close();
    $("#replaceMain").onclick = transfer;
  } else transfer();
};
