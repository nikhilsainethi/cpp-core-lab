// Each stop pairs an actual line with a simple model of the values it affects.
// The example and solved version can also run through the browser compiler.
const sample = (body, extra = "", after = "") =>
  "#include <iostream>\n" +
  extra +
  "int main() {\n" +
  body
    .split("\n")
    .map((s) => "    " + s)
    .join("\n") +
  "\n}" +
  after;
const foundations = [
  {
    title: "What is C++?",
    name: "Your first program",
    intro:
      "C++ is a language for giving a computer instructions. Let’s make it say hello.",
    code: sample('std::cout << "Hello";'),
    steps: [
      [
        1,
        "Before it runs",
        "Your code lives in main.cpp. A compiler translates it into instructions the CPU can run. The first line brings in the tools you need to print text.",
        ["Source", "main.cpp"],
        ["Compiler", "translate"],
        ["Program", "ready"],
      ],
      [
        2,
        "Start at main",
        "The CPU is the part of a computer that follows instructions. It starts your code inside main(). The braces { } mark the beginning and end of that group of instructions.",
        ["Program", "ready"],
        ["CPU", "main()"],
        ["Screen", "empty"],
      ],
      [
        3,
        "Say hello",
        "std::cout sends output to the screen. The arrows << send it the text inside the quotes. The semicolon ends this instruction. The closing brace ends main.",
        ["Text", '"Hello"'],
        ["CPU", "send"],
        ["Screen", "Hello"],
      ],
    ],
    ask: "Make the screen say Welcome. Replace just the word inside the quotes.",
    from: "Hello",
    to: "Welcome",
    line: 3,
    output: "Welcome",
    why: "Quotes mark the start and end of the text. Only the letters between them appear on the screen.",
  },
  {
    title: "Printing two things",
    name: "Text & output",
    intro:
      "Output is what a program gives back to you. A console is a place to read text output, like the result of print() in Python.",
    code: sample('std::cout << "Port ";\nstd::cout << 80;'),
    steps: [
      [
        2,
        "Read the starting line",
        "int means a whole number. Here it describes the status main gives the system when it finishes. Reaching the end of main reports zero, meaning success. The empty parentheses mean this version takes no inputs.",
        ["File", "main.cpp"],
        ["CPU", "main()"],
        ["Console", "empty"],
      ],
      [
        3,
        "Send some text",
        "std is a collection of standard C++ tools. The :: tells C++ to look inside that collection for cout. The space after Port is part of the text.",
        ["Text", '"Port "'],
        ["CPU", "send"],
        ["Console", "Port "],
      ],
      [
        4,
        "Follow with a number",
        "A number can be written without quotes. cout keeps writing on the same line until you send it a line break.",
        ["Number", "80"],
        ["CPU", "append"],
        ["Console", "Port 80"],
      ],
    ],
    ask: "Print Port 8080 by editing the number.",
    line: 4,
    from: "80",
    to: "8080",
    output: "Port 8080",
    why: "The first instruction already prints the label and space. The second adds the new number.",
  },
  {
    title: "A name for a value",
    name: "Variables",
    intro:
      "Memory is where the computer keeps data while it works. A variable gives a value a name so you can use it again.",
    code: sample("int hits = 2;\nhits = 5;\nstd::cout << hits;"),
    steps: [
      [
        3,
        "Make a place for hits",
        "int tells C++ to store a whole number. hits is the name you choose. The = here gives it a starting value.",
        ["Type", "int"],
        ["Name", "hits"],
        ["Memory", "2"],
      ],
      [
        4,
        "Replace the value",
        "Writing the name again with = changes the number in the same place. Unlike the first line, this line needs no type.",
        ["Before", "2"],
        ["CPU", "hits = 5"],
        ["After", "5"],
      ],
      [
        5,
        "Read by name",
        "With no quotes, hits means the value in memory. With quotes, you would see the four letters hits.",
        ["Memory", "5"],
        ["CPU", "read hits"],
        ["Console", "5"],
      ],
    ],
    ask: "Set the final hit count to 12.",
    line: 4,
    from: "5",
    to: "12",
    output: "12",
    why: "The second assignment replaces 2. The output line reads the latest value.",
  },
  {
    title: "Doing the math",
    name: "Arithmetic",
    intro:
      "A backend is the part of an app that handles work behind the scenes. Let’s count the requests waiting for it.",
    code: sample(
      "int waiting = 4;\nwaiting = waiting + 3;\nstd::cout << waiting;",
    ),
    steps: [
      [
        3,
        "Start with four",
        "A request is a message asking a service to do something. Four messages are waiting.",
        ["Incoming", "4"],
        ["CPU", "store"],
        ["Waiting", "4"],
      ],
      [
        4,
        "Calculate first",
        "On the right of =, read the old value and add three. On the left, store the answer back in waiting. The old number is replaced.",
        ["Before", "4"],
        ["CPU", "4 + 3"],
        ["After", "7"],
      ],
      [
        5,
        "Report the total",
        "Output reads the updated count. The same pattern works with minus for work that has finished.",
        ["Waiting", "7"],
        ["CPU", "read"],
        ["Console", "7"],
      ],
    ],
    ask: "Six new requests arrive instead of three. Make the result 10.",
    line: 4,
    from: "3",
    to: "6",
    output: "10",
    why: "The starting count is 4. Adding the six arrivals gives 10.",
  },
  {
    title: "Asking yes or no",
    name: "Comparisons",
    intro:
      "A comparison asks a question. A bool stores one of two answers, true or false.",
    code: sample("int jobs = 4;\nbool busy = jobs > 4;\nstd::cout << busy;"),
    steps: [
      [
        3,
        "Count the jobs",
        "Imagine a worker with four tasks. We want to know if the worker has more than four.",
        ["Jobs", "4"],
        ["Limit", "4"],
        ["Answer", "?"],
      ],
      [
        4,
        "Compare two numbers",
        "The > symbol means greater than. Four equals four, so it is not greater. The variable busy gets the answer false.",
        ["Jobs", "4"],
        ["CPU", "4 > 4"],
        ["busy", "false"],
      ],
      [
        5,
        "Print the answer",
        "By default, cout prints false as 0 and true as 1. Here 0 is the answer to a question, not the number of jobs.",
        ["busy", "false"],
        ["CPU", "print"],
        ["Console", "0"],
      ],
    ],
    ask: "Set jobs to the smallest whole number that makes busy true.",
    line: 3,
    from: "4",
    to: "5",
    output: "1",
    why: "Five is the first whole number greater than four. The comparison becomes true, so cout displays 1.",
  },
  {
    title: "Choosing a path",
    name: "If & else",
    intro:
      "Use if to let a condition decide which instructions run. Use else for the other path.",
    code: sample(
      'int slots = 0;\nif (slots > 0) {\n    std::cout << "Accept";\n} else {\n    std::cout << "Wait";\n}',
    ),
    steps: [
      [
        3,
        "Check capacity",
        "A slot is room for one request. We currently have no free slots.",
        ["Slots", "0"],
        ["Accept", "?"],
        ["Wait", "?"],
      ],
      [
        4,
        "Test the condition",
        "The question in parentheses is false. Skip the instructions between the first pair of braces and move to else.",
        ["Slots", "0"],
        ["CPU", "0 > 0"],
        ["Path", "else"],
      ],
      [
        7,
        "Run only one path",
        "The else block writes Wait. Both paths appear in your file, but only one runs for this input.",
        ["Path", "else"],
        ["CPU", "print"],
        ["Console", "Wait"],
      ],
    ],
    ask: "Free exactly one slot to accept the next request.",
    line: 3,
    from: "0",
    to: "1",
    output: "Accept",
    why: "One is greater than zero. The program takes the first path and skips the else block.",
  },
  {
    title: "Repeating work",
    name: "Loops",
    intro:
      "A loop repeats instructions. A while loop keeps checking its question before each trip through the braces.",
    code: sample(
      "int jobs = 2;\nwhile (jobs > 0) {\n    std::cout << jobs;\n    jobs = jobs - 1;\n}",
    ),
    steps: [
      [
        4,
        "Check before running",
        "The counter starts at 2. There is work left, so enter the loop.",
        ["jobs", "2"],
        ["CPU", "2 > 0"],
        ["Loop", "enter"],
      ],
      [
        5,
        "Print the first count",
        "The first trip through the loop prints 2.",
        ["jobs", "2"],
        ["CPU", "print"],
        ["Console", "2"],
      ],
      [
        6,
        "Move toward the end",
        "Subtract one so the condition can eventually become false. Go back to the while line. One job remains.",
        ["Before", "2"],
        ["CPU", "2 − 1"],
        ["After", "1"],
      ],
      [
        5,
        "Repeat once",
        "One is still greater than zero. The same output instruction runs again and adds 1 to the end of the text.",
        ["jobs", "1"],
        ["CPU", "print"],
        ["Console", "21"],
      ],
      [
        4,
        "Stop at zero",
        "After the second subtraction, jobs is zero. The question is false, so skip the loop and finish.",
        ["jobs", "0"],
        ["CPU", "0 > 0"],
        ["Loop", "stop"],
      ],
    ],
    ask: "Make a countdown that prints 321 with no spaces.",
    line: 3,
    from: "2",
    to: "3",
    output: "321",
    why: "Three trips print 3, 2 and 1. At zero the condition fails before anything else is printed.",
  },
  {
    title: "Reusing instructions",
    name: "Functions",
    intro:
      "A function is a named group of instructions. You can call it, give it an input, and receive a result.",
    code: sample(
      "int total = twice(3);\nstd::cout << total;",
      "int twice(int n) {\n    return n * 2;\n}\n",
    ),
    steps: [
      [
        6,
        "Call twice",
        "main runs first, even though twice appears earlier. The parentheses send 3 to the function. main waits for a result.",
        ["main", "3"],
        ["Call", "twice(3)"],
        ["Input n", "3"],
      ],
      [
        3,
        "Send back an answer",
        "The int before twice promises a whole-number result. The * symbol multiplies. return sends that answer back to the call.",
        ["Input n", "3"],
        ["CPU", "3 × 2"],
        ["Return", "6"],
      ],
      [
        7,
        "Use the result",
        "The returned value becomes total inside main. The name n was local to twice and is gone once it returns.",
        ["total", "6"],
        ["CPU", "print"],
        ["Console", "6"],
      ],
    ],
    ask: "Change the input so twice returns 14.",
    line: 6,
    from: "3",
    to: "7",
    output: "14",
    why: "The function multiplies its input by two. Giving it 7 produces 14.",
  },
  {
    title: "Connecting files",
    name: "Headers & source",
    intro:
      "A .cpp file usually contains instructions. A .hpp header can share names and types with several .cpp files. First, see both pieces in one file.",
    code: sample(
      "std::cout << next_id(8);",
      "int next_id(int n);\n",
      "\nint next_id(int n) {\n    return n + 1;\n}",
    ),
    steps: [
      [
        2,
        "Describe a function",
        "This declaration says how to call next_id. It takes an int and returns an int. A header often holds this line. #include copies in a header’s contents during the build.",
        ["Header", "name"],
        ["Input", "int"],
        ["Result", "int"],
      ],
      [
        4,
        "Call by name",
        "The compiler can check this call using the declaration alone. A linker connects calls to the actual instructions when building the program.",
        ["Call", "next_id"],
        ["Linker", "connect"],
        ["Body", "line 6"],
      ],
      [
        7,
        "Find the definition",
        "The definition contains the braces and instructions. It could live in another .cpp file. At run time the function adds one and sends back 9.",
        ["Input", "8"],
        ["CPU", "8 + 1"],
        ["Console", "9"],
      ],
    ],
    ask: "Pass in the number that produces ID 100.",
    line: 4,
    from: "8",
    to: "99",
    output: "100",
    why: "The declared function adds one. In Files, the First project splits the same idea across a header and two source files.",
  },
  {
    title: "Two names, one place",
    name: "References",
    intro:
      "A reference is another name for something that already exists. Changing a value through that name changes the original.",
    code: sample(
      "int jobs = 3;\nint& alias = jobs;\nalias = 4;\nstd::cout << jobs;",
    ),
    steps: [
      [
        3,
        "Store one count",
        "jobs names a whole number in memory. There is one count to keep track of.",
        ["Name", "jobs"],
        ["Memory", "3"],
        ["Names", "1"],
      ],
      [
        4,
        "Connect another name",
        "The & in int& makes alias a reference. Both names lead to the same integer.",
        ["Name", "alias"],
        ["Refers to", "jobs"],
        ["Memory", "3"],
      ],
      [
        5,
        "Write using the reference",
        "Assigning to alias updates jobs itself. With int instead of int&, alias would hold a separate copy.",
        ["alias", "4"],
        ["jobs", "4"],
        ["Console", "4"],
      ],
    ],
    ask: "Write through alias so jobs prints 9.",
    line: 5,
    from: "4",
    to: "9",
    output: "9",
    why: "Updating alias writes to the same place in memory that jobs reads.",
  },
  {
    title: "Who frees the memory?",
    name: "Ownership",
    intro:
      "Some data lives in a part of memory called the heap. An owner is responsible for releasing it when it is no longer needed.",
    code: sample(
      "auto job = std::make_unique<int>(7);\nstd::cout << *job;\njob.reset();",
      "#include <memory>\n",
    ),
    steps: [
      [
        4,
        "Create one owner",
        "The memory header provides make_unique. It puts an integer on the heap and gives job sole ownership. auto asks the compiler to work out the type of job.",
        ["Owner", "job"],
        ["Points to", "heap"],
        ["Integer", "7"],
      ],
      [
        5,
        "Look inside",
        "Here * means follow the pointer to read the value it points to. That lets cout display the integer.",
        ["Pointer", "job"],
        ["Read", "7"],
        ["Console", "7"],
      ],
      [
        6,
        "Release it",
        "reset() releases the integer and leaves job empty. Reading through an empty pointer is unsafe. Without reset(), this owner would release its integer at the closing brace.",
        ["Owner", "empty"],
        ["Heap", "freed"],
        ["Console", "7"],
      ],
    ],
    ask: "Create an owned integer with value 42.",
    line: 4,
    from: "7",
    to: "42",
    output: "42",
    why: "make_unique creates the integer from the number in parentheses. The program reads it while job still owns it.",
  },
  {
    title: "A second thread",
    name: "Threads",
    intro:
      "A thread is a sequence of instructions. A CPU core can run a thread. A second thread can do work while the first one waits or does something else.",
    code: sample(
      "std::thread worker(print_id, 2);\nworker.join();",
      "#include <thread>\nvoid print_id(int id) {\n    std::cout << id;\n}\n",
    ),
    steps: [
      [
        7,
        "Start a worker",
        "void means this function sends no result back. std::thread starts print_id on a new thread named worker and passes it the number 2.",
        ["Core 0", "main"],
        ["Start", "worker"],
        ["Input", "2"],
      ],
      [
        8,
        "Wait for completion",
        "One possible order is shown. main reaches join() first and waits for worker to finish. The worker could also have finished already.",
        ["Core 0", "waiting"],
        ["Core 1", "worker"],
        ["Input", "2"],
      ],
      [
        4,
        "Run on the worker",
        "print_id writes 2. When the worker finishes, join() can return and main can end. In a service, two workers might try to update the same number. A lock lets just one change it at a time.",
        ["Worker", "print_id"],
        ["Console", "2"],
        ["main", "resume"],
      ],
    ],
    ask: "Pass the worker ID 8 when starting the thread.",
    line: 7,
    from: "2",
    to: "8",
    output: "8",
    why: "The second argument supplies the value of id. The worker prints 8 and main waits for it to finish.",
  },
];

const learnRoot = $("#basicsLab");
let basicsDone = [],
  lessonIndex = 0,
  frame = 0;
try {
  const progress = JSON.parse(localStorage.getItem("corelab.basics"));
  if (progress && Array.isArray(progress.done)) {
    basicsDone = foundations
      .map((_, i) => i)
      .filter((i) => progress.done.includes(i));
    lessonIndex =
      Number.isInteger(progress.lesson) && foundations[progress.lesson]
        ? progress.lesson
        : 0;
  }
} catch {}
function saveBasics() {
  try {
    localStorage.setItem(
      "corelab.basics",
      JSON.stringify({ done: basicsDone, lesson: lessonIndex }),
    );
  } catch {}
}
let walkTimer;
function pauseBasics() {
  clearInterval(walkTimer);
  walkTimer = null;
  if ($("#demoPlay")) {
    $("#demoPlay").innerHTML = icon("play");
    label($("#demoPlay"), "Play walkthrough");
  }
}
function closeBasics() {
  pauseBasics();
  learnRoot.hidden = true;
  $("#lab").hidden = false;
  selectNav("labNav");
  $("#labNav").onclick = lessonNav;
  window.scrollTo(0, 0);
}
function openBasics(n = lessonIndex) {
  pauseBasics();
  if (dialog.open) dialog.close();
  if (!fileRoot.hidden) closeFiles();
  if (coding()) leaveEditor();
  stop();
  $("#lab").hidden = true;
  learnRoot.hidden = false;
  selectNav("basicsNav");
  $("#labNav").onclick = closeBasics;
  lessonIndex = n;
  saveBasics();
  const lesson = foundations[n],
    lines = lesson.code.split("\n"),
    exercise = lines[lesson.line - 1].trim();
  const [left, right] = exercise.split(lesson.from);
  const solution = lines.slice();
  solution[lesson.line - 1] = solution[lesson.line - 1].replace(
    lesson.from,
    lesson.to,
  );
  const finalLesson = n === foundations.length - 1;
  learnRoot.innerHTML = `
 <section class="learnContent">
  <div class="chapterHead">
    <button id="lessonMap" aria-expanded="false" aria-controls="syllabus">
       ${icon("book-open")} C++ Basics ${icon("down")}
    </button>
    <span class="metaSlash">/</span><span class="lessonNumber">Lesson ${pad(n + 1)} of ${foundations.length}</span>
    <div class="chapterProgress" aria-label="Go to lesson">${foundations.map((item, i) => `<button title="${pad(i + 1)} · ${item.name}" aria-label="${item.name}" data-unit="${i}" class="${i === n ? "on" : ""}"></button>`).join("")}</div>
    <div class="spacer"></div>
    <button class="miniGame" id="hunt">${icon("pad")} Hardware hunt</button>
    <aside class="syllabus" id="syllabus" hidden>
      <div class="courseTitle">${icon("graduation-cap")} C++ basics</div>
      <p><span id="basicCount"></span> lessons complete</p>
      <progress id="basicsMeter" max="${foundations.length}" aria-label="Basics completed"></progress>
      <div class="lessonRail">${foundations.map((item, i) => `<button class="unit ${i === n ? "on" : ""}" data-lesson="${i}" ${i === n ? 'aria-current="step"' : ""}><span></span>${item.name}</button>`).join("")}</div>
    </aside>
  </div>
  <h1>${lesson.title}</h1>
  <p class="learnIntro">${lesson.intro}</p>
  <div class="workbench">
   <section class="demoSource">
     <div class="panelTitle">
       <span class="cppLogo">C<span>++</span></span> main.cpp
       <span class="spacer"></span><button id="basicRun" title="Compile this example and open the full trace">${icon("play")} Run & trace</button>
     </div>
     <div class="learnListing">${lines.map((s, i) => `<button class="learnLine" data-lesson-line="${i + 1}"><span>${i + 1}</span><code>${syntax(s)}</code></button>`).join("")}</div>
     <div class="explainToken" id="lineHint"></div>
     <div class="flowPanel">
       <div class="flowTitle">${icon("route")} Data flow</div>
       <div class="demoFlow"></div>
     </div>
   </section>
   <section class="machineWindow">
     <div class="windowBar"><span class="statusLight"></span>Machine view<span class="spacer"></span>
       <button id="open3d">${icon("cube")} Explore 3D</button>
       <button id="zoomFlat" class="icon" title="Expand machine view" aria-label="Expand machine view">${icon("expand")}</button>
     </div>
     <div class="machineDiagram">${machinePanel()}</div>
   </section>
   <section class="coach">
     <div class="stepText" aria-live="polite">
       <div class="stepHead"><span id="demoIndex"></span><h2></h2></div><p></p>
     </div>
     <div class="demoControls">
       <button id="demoPlay" class="icon" title="Play walkthrough">${icon("play")}</button>
       <span id="stepDots"></span>
       <button id="demoBack" class="icon" aria-label="Previous step">${icon("arrow-left")}</button>
       <button id="demoNext" class="primary"></button>
     </div>
   </section>
  </div>
  <div class="exercise" id="basicTask">
   <div class="exerciseHeading"><span>${icon("target")} Your turn</span><span id="passed"></span></div>
   <h2>${lesson.ask}</h2>
   <form id="basicAnswer">
    <label class="answerLine"><span>${syntax(left)}</span><input id="basicInput" aria-label="Edit line ${lesson.line}" spellcheck="false" autocapitalize="off" autocomplete="off" value="${lesson.from}" maxlength="24" style="width:${Math.max(4, lesson.to.length + 2)}ch"><span>${syntax(right)}</span></label>
    <button class="primary">Check answer ${icon("check")}</button>
   </form>
   <div id="answerFeedback" role="status"></div>
   <details id="basicSolution"><summary>Explained solution</summary>
    <div class="basicDiff"><del>${esc(exercise)}</del><ins>${esc(solution[lesson.line - 1].trim())}</ins></div>
    <p>${lesson.why}</p><p class="solvedOutput">Console &nbsp; → &nbsp; ${esc(lesson.output)}</p>
    <button id="basicFixed">${icon("play")} Run solution step by step</button>
   </details>
  </div>
  <div class="unitNav">
    <button id="unitExtra"></button>
    <button id="unitNext" class="secondary">${finalLesson ? "Start mission 01" : "Next · " + foundations[n + 1].name} ${icon("arrow-right")}</button>
  </div>
 </section>`;
  const map = $("#lessonMap"),
    syllabus = $("#syllabus");
  const toggleMap = (on) => {
    syllabus.hidden = !on;
    map.setAttribute("aria-expanded", on);
  };
  map.onclick = () => toggleMap(syllabus.hidden);
  learnRoot.onclick = (e) => {
    if (!e.target.closest("#lessonMap,#syllabus")) toggleMap(false);
  };
  learnRoot.onkeydown = (e) => {
    if (e.key === "Escape") {
      toggleMap(false);
      map.focus();
    }
  };
  const desk = $(".machineDiagram");
  const output = () => desk.querySelector(".crtOutput").textContent;
  const trace = (delta) => {
    const count = lesson.steps.length;
    if (delta) showFrame((frame + delta + count) % count);
    const row = $(".learnLine.on");
    return {
      unit: desk.dataset.flow,
      output: output(),
      details: [...$$(".demoFlow div")].map(
        (cell) =>
          cell.firstChild.textContent + " · " + cell.lastChild.textContent,
      ),
      line: row.querySelector("code").textContent.trim(),
      position:
        "main.cpp · Line " +
        row.dataset.lessonLine +
        " · " +
        $("#demoIndex").textContent,
      title: $(".stepText h2").textContent,
      description: $(".stepText p").textContent,
    };
  };
  const openModel = (name, rotate = true) =>
    exploreMachine(name, false, rotate, output(), trace);
  $("#open3d").onclick = () => openModel("");
  $("#zoomFlat").onclick = () => openModel("", false);
  $("#hunt").onclick = () => exploreMachine("", true, true, "", trace);
  desk.onclick = (e) => {
    const id = e.target.closest("[data-unit-id]")?.dataset.unitId;
    if (id) openModel(id);
  };
  $$(".chapterProgress button").forEach(
    (b, i) => (b.onclick = () => openBasics(i)),
  );

  const extra = $("#unitExtra");
  extra.textContent = finalLesson
    ? "Explore the worker service"
    : n === 8
      ? "Open the three-file example"
      : n
        ? "← Previous lesson"
        : "";
  extra.onclick = () =>
    finalLesson
      ? openFiles("service")
      : n === 8
        ? openFiles("counter")
        : openBasics(n - 1);
  $$(".unit").forEach((b, i) => (b.onclick = () => openBasics(i)));
  $("#unitNext").onclick = () =>
    finalLesson ? loadMission(0) : openBasics(n + 1);
  const runExample = (source) => {
    closeBasics();
    enterEditor(true, null, { id: n, source });
    $("#newProgram").textContent = "Back to Basics";
    $("#newProgram").onclick = () => openBasics(n);
    runCustom();
  };
  let changed = false;
  $("#basicRun").onclick = () =>
    runExample(changed ? solution.join("\n") : lesson.code);
  $("#basicFixed").onclick = () => runExample(solution.join("\n"));
  function refreshProgress() {
    $("#basicCount").textContent =
      basicsDone.length + " of " + foundations.length;
    $("#basicsMeter").value = basicsDone.length;
    $$(".unit").forEach((b, i) => {
      const complete = basicsDone.includes(i);
      b.querySelector("span").innerHTML = complete
        ? icon("circle-check")
        : pad(i + 1);
      b.classList.toggle("complete", complete);
    });
    $$(".chapterProgress button").forEach((b, i) =>
      b.classList.toggle("complete", basicsDone.includes(i)),
    );
    $("#passed").innerHTML = basicsDone.includes(n)
      ? icon("circle-check") + " Completed"
      : icon("zap") + " 10 XP";
  }
  function renderFlow(nodes) {
    $(".demoFlow").innerHTML = nodes
      .map(
        ([part, value]) =>
          `<div><small>${esc(part)}</small><strong>${esc(value)}</strong></div>`,
      )
      .join(icon("arrow-right"));
  }
  const showFrame = (i) => {
    if (changed) {
      changed = false;
      $(".learnLine[data-lesson-line='" + lesson.line + "'] code").innerHTML =
        syntax(lines[lesson.line - 1]);
    }
    frame = i;
    if (i === lesson.steps.length - 1) pauseBasics();
    const [line, title, desc, ...nodes] = lesson.steps[i];
    $("#demoIndex").textContent =
      "Step " + (i + 1) + " of " + lesson.steps.length;
    $(".stepText h2").textContent = title;
    $(".stepText p").textContent = desc;
    $("#lineHint").innerHTML =
      icon("mouse-pointer-2") + " Select a line to explore it.";
    $$(".learnLine").forEach((b, j) =>
      b.classList.toggle("on", j + 1 === line),
    );
    const active =
      /console|screen/i.test(nodes[2][0]) && nodes[2][1] !== "empty"
        ? "monitor"
        : /memory|owner|heap|after|pointer|alias|integer|stored/i.test(
              nodes.flat().join(" "),
            )
          ? "ram"
          : "chip";
    illuminate(desk, active);
    // Carry the latest output forward when the next step only changes memory.
    const written = lesson.steps
      .slice(0, i + 1)
      .flatMap((s) => s.slice(3))
      .filter(([name]) => /console|screen/i.test(name));
    displayValue(desk, written.at(-1)?.[1]);
    renderFlow(nodes);
    $("#demoBack").disabled = i === 0;
    $("#stepDots").innerHTML = lesson.steps
      .map(
        (_, j) =>
          '<button class="' +
          (j === i ? "on" : "") +
          '" aria-label="Show step ' +
          (j + 1) +
          '"></button>',
      )
      .join("");
    $$("#stepDots button").forEach((b, j) => (b.onclick = () => showFrame(j)));
    $("#demoNext").innerHTML =
      i === lesson.steps.length - 1
        ? "Try it " + icon("target")
        : "Next step " + icon("arrow-right");
  };
  $("#demoPlay").onclick = () => {
    if (walkTimer) {
      pauseBasics();
      return;
    }
    if (frame === lesson.steps.length - 1 || changed) showFrame(0);
    $("#demoPlay").innerHTML = icon("pause");
    label($("#demoPlay"), "Pause walkthrough");
    walkTimer = setInterval(() => {
      showFrame(frame + 1);
      beep(400 + frame * 55);
    }, 4200);
  };
  $(".workbench").addEventListener(
    "click",
    (e) => {
      if (!e.target.closest("#demoPlay")) pauseBasics();
    },
    true,
  );
  $("#demoNext").onclick = () => {
    if (frame === lesson.steps.length - 1) {
      $("#basicInput").focus();
      $("#basicInput").select();
    } else showFrame(frame + 1);
  };
  $("#demoBack").onclick = () => showFrame(frame - 1);
  $$(".learnLine").forEach(
    (b, i) =>
      (b.onclick = () => {
        const j = lesson.steps.findIndex(([l], k) => l === i + 1 && k > frame);
        const k = lesson.steps.findIndex(([l]) => l === i + 1);
        if (k >= 0) {
          showFrame(j < 0 ? k : j);
          return;
        }
        const line = lines[i].trim();
        const why = line.startsWith("#include")
          ? "Bring in the " + line.slice(10, -1) + " header before compiling."
          : line.startsWith("int main")
            ? "Start running the program inside these braces."
            : line === "}"
              ? "This brace closes the current group of instructions."
              : line.includes("else")
                ? "Run this block when the condition is false."
                : line.includes("cout")
                  ? "Send the value after << to the console."
                  : line.startsWith("int ") && line.includes("=")
                    ? "Create a whole number with this initial value."
                    : line.startsWith("int ") || line.startsWith("void ")
                      ? "Define a function and name its inputs."
                      : "This instruction belongs to the current group of code.";
        $("#lineHint").textContent = "Line " + (i + 1) + " · " + why;
      }),
  );
  const answer = $("#basicInput"),
    feedback = $("#answerFeedback");
  function showChange() {
    pauseBasics();
    showFrame(lesson.steps.length - 1);
    changed = true;
    $$(".learnLine").forEach((b, j) =>
      b.classList.toggle("on", j + 1 === lesson.line),
    );
    $(".learnLine.on code").innerHTML = syntax(solution[lesson.line - 1]);
    $("#demoIndex").textContent = "Solved";
    $(".stepText h2").textContent = "Your change";
    $(".stepText p").textContent = lesson.why;
    $("#lineHint").innerHTML =
      icon("rotate-ccw") + " Choose a step to replay the original code.";
    renderFlow([
      ["Before", lesson.from],
      ["After", lesson.to],
      ["Console", lesson.output],
    ]);
    displayValue(desk, lesson.output);
    illuminate(desk, "monitor");
  }
  answer.onfocus = () => answer.select();
  answer.oninput = () => {
    feedback.textContent = "";
    answer.removeAttribute("aria-invalid");
  };
  $("#basicAnswer").onsubmit = (e) => {
    e.preventDefault();
    const correct =
      (n === 0 ? answer.value : answer.value.trim()) === lesson.to;
    answer.setAttribute("aria-invalid", !correct);
    if (!correct) {
      feedback.className = "retry";
      feedback.textContent =
        "Try again. Edit only the highlighted part of line " +
        lesson.line +
        ". " +
        (n === 0
          ? "Keep the capital W."
          : "Aim for the console to display " + lesson.output + ".");
      answer.focus();
      answer.select();
      return;
    }
    pauseBasics();
    const fresh = !basicsDone.includes(n);
    if (fresh) basicsDone.push(n);
    earnedBasics = basicsDone.length;
    showChange();
    if (fresh) confetti($("#basicTask"));
    if (!days.includes(dateKey(new Date()))) days.push(dateKey(new Date()));
    saveBasics();
    save();
    stats();
    beep(780);
    refreshProgress();
    feedback.className = "correct";
    feedback.innerHTML = `<div class="changedLine"><span>${esc(lesson.from)}</span> ${icon("arrow-right")} <strong>${esc(lesson.to)}</strong> ${icon("arrow-right")} ${icon("terminal")} ${esc(lesson.output)}</div>${lesson.why}`;
    $("#unitNext").className = "primary";
    const compare = document.createElement("button");
    compare.id = "seeEdit";
    compare.textContent = "See on the machine ↑";
    compare.onclick = () => {
      showChange();
      $(".workbench").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    feedback.append(compare);
  };
  refreshProgress();
  showFrame(0);
  window.scrollTo(0, 0);
}
$("#basicsNav").onclick = () => openBasics();
$("#projectLink").onclick = () => openFiles("service");
function followLabLink() {
  switch (location.hash) {
    case "#basics":
      openBasics();
      break;
    case "#threads":
      openThreads();
      break;
    case "#files":
      openFiles();
      break;
    case "#service":
      openFiles("service");
      break;
    case "#missions":
      roadmap();
      break;
    case "#playground":
    case "#lab":
      loadMission(index);
      break;
    case "":
      if (
        !("index" in saved) ||
        (!done.length &&
          basicsDone.length < foundations.length &&
          localStorageHasBasics())
      )
        openBasics();
  }
}
function localStorageHasBasics() {
  try {
    return !!localStorage.getItem("corelab.basics");
  } catch {
    return false;
  }
}
window.addEventListener("hashchange", followLabLink);
followLabLink();
