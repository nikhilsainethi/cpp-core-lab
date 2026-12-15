// The projected points refer to design/machine.py's orthographic camera.
const machineParts = {
  monitor: [
    "Display",
    "The screen shows text your program sends to the console. Try std::cout to print a message.",
    "square-terminal",
  ],
  chip: [
    "Processor",
    "The CPU follows instructions. It can read numbers from memory, add them and store the result.",
    "cpu",
  ],
  ram: [
    "Memory",
    "RAM holds data while your program runs. Local variables and dynamically allocated objects can both live here.",
    "memory-stick",
  ],
  keys: [
    "Keyboard",
    "A keyboard supplies input. In the playground, type your input in stdin for std::cin to read.",
    "panel-top",
  ],
  socket: [
    "Ports",
    "These sockets connect external devices. Reading a keyboard and writing a file are both forms of input and output.",
    "network",
  ],
  deck: [
    "Motherboard",
    "Copper traces link the processor, memory and ports. Watch the moving dots to follow a simplified path through the machine.",
    "layers",
  ],
  bot: [
    "Bit, your lab guide",
    "I’ll help you explore this computer. Try Hardware hunt to find each part by what it does.",
    "sparkles",
  ],
};
const modelArtwork = "machine/desk.webp";
let earnedBasics = 0,
  huntComplete = false;
try {
  earnedBasics =
    JSON.parse(localStorage.getItem("corelab.basics"))?.done?.length || 0;
  huntComplete = localStorage.getItem("corelab.hunt") === "done";
} catch {}
function totalXP() {
  return done.length * 100 + earnedBasics * 10 + (huntComplete ? 30 : 0);
}
function machinePanel(mode = "lesson") {
  const lab = mode === "lab";
  const markers = [
    ["monitor", "io", "Output", "97,252 166,252 213,205 248,205", 248, 205],
    ["ram", "heap", "Memory", "889,123 844,123 793,174 793,262", 793, 262],
    ["chip", "cpu", "CPU", "495,505 495,448 531,415 531,383", 531, 383],
    lab
      ? ["ram", "stack", "Stack", "841,475 781,475 696,390 696,342", 696, 342]
      : ["keys", "stack", "Input", "123,450 198,450 241,405 241,367", 241, 367],
  ];
  const tags = markers
    .map(([id, region, title]) => {
      const name = lab ? parts[region][0] : title;
      return `<button class="label pin-${id} ${lab ? region : ""}" data-unit-id="${id}" ${lab ? 'data-part="' + region + '"' : ""}><i></i><span>${name}</span>${lab ? '<small id="value-' + region + '"></small>' : ""}</button>`;
    })
    .join("");
  const routes = markers
    .map(
      ([unit, region, , points, x, y]) =>
        `<g data-track="${unit}" class="${lab ? region : ""}"><polyline points="${points}"/><circle cx="${x}" cy="${y}" r="5"/></g>`,
    )
    .join("");
  return `<div class="deskScene ${lab ? "board" : ""}">
 <img draggable="false" alt="A miniature computer with a monitor, CPU, keyboard, two memory sticks and Bit the robot" class="benchImage" src="${modelArtwork}">
 <svg class="deskLayer" viewBox="0 0 1000 550" aria-hidden="true">
 <g transform="matrix(1 .141 0 1 256.71 134.95)">
   <g class="crtLines">${Array.from({ length: 27 }, (_, n) => '<path d="M0 ' + n * 4 + 'h203"/>').join("")}</g>
   <text class="crtOutput" x="101" y="65" text-anchor="middle">&gt;_</text>
 </g>
 <g class="dataTraces">
 <path data-flow="keys" d="M342 398l73 14 37-26"/>
 <path data-flow="ram" d="M609 368l32 6 29-23 24 5"/>
 <path data-flow="monitor" d="M457 356l-33-29 24-23"/>
 </g>
 <g class="leaders">${routes}</g>
 </svg>
 ${Object.entries(machineParts)
   .map(
     ([id, [name]]) =>
       `<button class="hit hit-${id}" aria-label="Inspect ${name}" data-unit-id="${id}" ${lab && ["monitor", "ram", "chip"].includes(id) ? 'data-part="' + { monitor: "io", ram: "heap", chip: "cpu" }[id] + '"' : ""}></button>`,
   )
   .join("")}
 ${tags}
 </div>`;
}
function displayValue(root, value) {
  const crt = root.querySelector(".crtOutput");
  if (!crt) return;
  const v = String(value ?? "").trim();
  const label =
    v && v !== "idle" && v !== "empty" && v !== "—" && v !== "∅" ? v : ">_";
  const chars = Array.from(label);
  crt.textContent =
    chars.length > 12 ? chars.slice(0, 11).join("") + "…" : label;
  crt.setAttribute(
    "font-size",
    Math.min(52, 290 / Math.max(chars.length > 12 ? 12 : chars.length, 1)),
  );
  crt.classList.toggle("ready", label === ">_");
}
function illuminate(root, active) {
  root
    .querySelectorAll(".label,[data-track]")
    .forEach((el) =>
      el.classList.toggle(
        "lit",
        (el.dataset.unitId || el.dataset.track) === active,
      ),
    );
  root.dataset.flow = active;
}
function confetti(root) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#ff621a", "#0bb198", "#ffcc49", "#8e74ec"];
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("i");
    p.className = "confetto";
    p.style.background = colors[i % colors.length];
    p.style.left = 8 + Math.random() * 84 + "%";
    root.append(p);
    const y = -(20 + Math.random() * 68);
    p.animate(
      [
        { transform: "translateY(0) rotate(0)" },
        { transform: "translateY(" + y + "px) rotate(150deg)", offset: 0.36 },
        { transform: "translateY(56px) rotate(330deg)", opacity: 0 },
      ],
      { duration: 750 + Math.random() * 480, easing: "ease-out" },
    ).onfinish = () => p.remove();
  }
}
const huntQuestions = [
  ["chip", "Which part runs the instructions inside main()?"],
  [
    "ram",
    "Your program needs a place to keep data while it runs. Find the memory sticks.",
  ],
  ["keys", "You want to type a number for std::cin. Find the input device."],
  [
    "monitor",
    "You wrote std::cout << 42. Where would you look for the result?",
  ],
];
let rendererReady, viewSession;
function loadViewer() {
  if (window.CoreOrbit) return Promise.resolve();
  if (rendererReady) return rendererReady;
  rendererReady = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "machine/orbit.js";
    s.onload = resolve;
    s.onerror = () => {
      rendererReady = null;
      s.remove();
      reject(Error("3D module unavailable"));
    };
    document.head.append(s);
  });
  return rendererReady;
}
function closeViewer() {
  viewSession?.abort();
  viewSession = null;
  dialog.classList.remove("viewModal");
}
function exploreMachine(
  initial = "",
  game = false,
  rotate = true,
  screen = "",
  trace = null,
) {
  if (typeof pauseBasics === "function") pauseBasics();
  closeViewer();
  const session = (viewSession = new AbortController());
  dialog.classList.add("viewModal");
  modal(
    game ? "MINIGAME · 30 XP" : "CORELAB • INTERACTIVE MODEL",
    game ? "Hardware hunt" : "Inside the machine",
    `
 <div class="viewerTop"><span id="viewHint">Select any part to inspect it.</span>
 <div class="modelButtons"><button id="spinLeft" class="icon" title="Rotate left">${icon("chevron-left")}</button>
 <button id="spinRight" class="icon" title="Rotate right">${icon("chevron-right")}</button>
 <button id="separate">${icon("layers")} Explode</button><button class="icon" id="homeView" title="Reset camera">${icon("rotate-ccw")}</button></div></div>
 <div class="modelStage"><div id="modelMount"></div><div class="flatStage">${machinePanel()}</div></div>
 <section id="modelTrace" hidden>
    <button id="modelBack" class="icon" title="Previous code step">${icon("arrow-left")}</button>
    <div><span id="modelPosition"></span><code id="modelLine"></code><div id="modelState"></div></div>
    <button id="modelNext" class="icon" title="Next code step">${icon("arrow-right")}</button>
 </section>
 <div class="exploreParts">${Object.entries(machineParts)
   .map(
     ([id, [name, , symbol]]) =>
       `<button data-pick="${id}">${icon(symbol)}${name.split(",")[0]}</button>`,
   )
   .join("")}</div>
 <div class="viewExplain" aria-live="polite"><h3></h3><p></p></div>
 <div class="gameBar"><button id="switchGame" class="secondary">${game ? icon("cpu") + " Explore parts" : icon("pad") + " Hardware hunt"}</button>
 <button id="keepPlaying" class="primary"></button></div>`,
  );
  const stage = $(".modelStage"),
    host = $("#modelMount"),
    caption = $(".viewExplain h3"),
    desc = $(".viewExplain p"),
    next = $("#keepPlaying");
  let model = null,
    split = false,
    selected = initial,
    round = 0,
    solved = false;
  const questions = huntQuestions.slice();
  for (let i = questions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  const paint = (unit) => {
    selected = unit;
    model?.focus(unit);
    illuminate($(".flatStage"), unit);
    $$(".exploreParts button").forEach((b) =>
      b.classList.toggle("on", b.dataset.pick === unit),
    );
  };
  function prompt() {
    solved = false;
    paint("");
    caption.textContent = "Round " + (round + 1) + " of " + questions.length;
    desc.textContent =
      "Choose a part on the computer or use one of the buttons above. You can try as many times as you like.";
    $("#viewHint").textContent = questions[round][1];
    next.hidden = true;
    $(".viewExplain").className = "viewExplain";
  }
  function pick(unit) {
    if (!machineParts[unit] || solved) return;
    const [name, info] = machineParts[unit];
    paint(unit);
    if (!game) {
      caption.textContent = name;
      desc.textContent = info;
      beep(460);
      return;
    }
    solved = questions[round][0] === unit;
    caption.textContent =
      (solved ? "Correct! " : "Try again. You picked ") + name;
    desc.textContent = info;
    $(".viewExplain").className =
      "viewExplain " + (solved ? "hitGood" : "hitMiss");
    if (solved) {
      const last = round === questions.length - 1;
      next.hidden = false;
      next.innerHTML =
        (last ? "Finish hunt" : "Next round") + " " + icon("arrow-right");
      if (last) {
        $("#viewHint").textContent = huntComplete
          ? "All four parts found!"
          : "All four parts found! +30 XP";
        huntComplete = true;
        if (!days.includes(dateKey(new Date()))) days.push(dateKey(new Date()));
        try {
          localStorage.setItem("corelab.hunt", "done");
        } catch {}
        save();
        stats();
        confetti(stage);
      }
      beep(840);
    } else beep(240);
  }
  function followStep(delta) {
    const frame = trace(delta);
    screen = frame.output;
    displayValue(stage, screen);
    model?.updateScreen(screen);
    paint(frame.unit);
    $("#modelPosition").textContent = frame.position;
    $("#modelLine").textContent = frame.line;
    $("#modelLine").scrollLeft = 0;
    $("#modelState").replaceChildren(
      ...frame.details.map((detail) => {
        const value = document.createElement("span");
        value.textContent = detail;
        return value;
      }),
    );
    caption.textContent = frame.title;
    desc.textContent = frame.description;
  }
  displayValue(stage, screen);
  $$(".exploreParts button").forEach(
    (b) => (b.onclick = () => pick(b.dataset.pick)),
  );
  $(".flatStage").onclick = (e) =>
    pick(e.target.closest("[data-unit-id]")?.dataset.unitId);
  if (game) prompt();
  else {
    if (trace) {
      $("#modelTrace").hidden = false;
      $("#modelBack").onclick = () => followStep(-1);
      $("#modelNext").onclick = () => followStep(1);
      followStep(0);
    }
    if (initial || !trace) pick(initial || "bot");
    next.textContent = "Back to lab";
  }
  next.onclick = () => {
    if (!game || round === questions.length - 1) dialog.close();
    else {
      round++;
      prompt();
    }
  };
  $("#switchGame").onclick = () =>
    exploreMachine("", !game, rotate, screen, trace);
  $(".modelButtons").hidden = true;
  const fallback = () => {
    if (session.signal.aborted) return;
    host.hidden = true;
    $(".flatStage").hidden = false;
    $(".modelButtons").hidden = true;
    if (!game)
      $("#viewHint").textContent =
        "2D view · Select a component to inspect it.";
  };
  host.addEventListener("lostview", fallback, { once: true });
  if (!rotate) {
    fallback();
    return;
  }
  if (!game) $("#viewHint").textContent = "Loading model…";
  loadViewer()
    .then(async () => {
      if (session.signal.aborted) return;
      model = await window.CoreOrbit.mount(host, pick, session.signal, screen);
      if (session.signal.aborted) return;
      $(".modelButtons").hidden = false;
      $(".flatStage").hidden = true;
      if (!game)
        $("#viewHint").textContent =
          "Drag to rotate · Scroll or pinch to zoom · Tap a part";
      model.updateScreen(screen);
      if (selected) model.focus(selected);
      $("#spinLeft").onclick = () => model.turn(-1);
      $("#spinRight").onclick = () => model.turn(1);
      const splitLabel = () =>
        ($("#separate").innerHTML =
          icon("layers") + (split ? " Assemble" : " Explode"));
      $("#separate").onclick = () => {
        split = !split;
        splitLabel();
        model.explode(split);
      };
      $("#homeView").onclick = () => {
        model.reset();
        split = false;
        splitLabel();
        paint(selected);
      };
    })
    .catch(fallback);
}
