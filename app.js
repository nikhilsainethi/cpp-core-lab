const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const pad = (n) => String(n).padStart(2, "0");
const icon = (n) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`;
$$("[data-icon]").forEach((i) => (i.outerHTML = icon(i.dataset.icon)));
const dialog = $("dialog");
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem("corelab.v1")) || {};
} catch {}
let { done = [], days = [], sound = false, index = 0 } = saved;
let pos = 0,
  speed = 1,
  timer,
  timeout,
  audioCtx,
  playing = false,
  replayTimer,
  runId = 0;
const portable = document.documentElement.hasAttribute("data-static");
const offline =
  location.protocol === "file:" ||
  document.documentElement.hasAttribute("data-offline");
if (offline || portable) $("#run").innerHTML = icon("play") + "Show output";
let custom = null;
const current = () => custom || course[index];
const state = () => current().steps[pos];
const save = () => {
  try {
    localStorage.setItem(
      "corelab.v1",
      JSON.stringify({ done, days, sound, index }),
    );
  } catch {}
};
const label = (el, t) => {
  el.title = t;
  el.setAttribute("aria-label", t);
};
function beep(freq = 510) {
  if (!sound || !window.AudioContext) return;
  audioCtx ??= new AudioContext();
  const tone = audioCtx.createOscillator(),
    vol = audioCtx.createGain();
  tone.frequency.value = freq;
  tone.connect(vol);
  vol.connect(audioCtx.destination);
  vol.gain.setValueAtTime(0.045, audioCtx.currentTime);
  vol.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.14);
  tone.start();
  tone.stop(audioCtx.currentTime + 0.15);
}
function toast(t) {
  $("#toast").textContent = t;
  $("#toast").classList.add("show");
  clearTimeout(timeout);
  timeout = setTimeout(() => $("#toast").classList.remove("show"), 1900);
}
const dateKey = (d) =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
function streak() {
  const d = new Date();
  let total = 0;
  for (let i = 0; i < days.length * 2 + 8; i++, d.setDate(d.getDate() - 1)) {
    if (days.includes(dateKey(d))) total++;
    else if (i > 0 && d.getDay() % 6 !== 0) break;
  }
  return total;
}
function stats() {
  const count = streak();
  $("#streak span").textContent = count + " day streak";
  $("#streak span").dataset.count = count;
  $("#xp span").textContent = totalXP() + " XP";
  $("#sound").innerHTML = icon(sound ? "volume-2" : "volume-x");
  label($("#sound"), sound ? "Mute sounds" : "Turn on sounds");
  $("#challenge").innerHTML = done.includes(index)
    ? "Replay challenge " + icon("rotate-ccw")
    : "Start challenge " + icon("arrow-right");
}
$("#sound").onclick = () => {
  sound = !sound;
  stats();
  save();
  beep();
};
const tokens =
  /(#include|<\w+>(?=$)|"(?:[^"\\]|\\.)*"|'[^']*'|\b(?:int|auto|return|if|bool|const|struct|try|catch|unsigned|char|using|false|true)\b|\bstd\b|\b\d+\b|\w+(?=\(|<)|::|<<|[{}();,=*&])/g;
function syntax(line) {
  return line
    .split(tokens)
    .map((t, i) => {
      if (!(i % 2)) return esc(t);
      let c = "fun";
      if (t.startsWith("#")) c = "pre";
      else if (/^["']/.test(t) || /^<\w/.test(t)) c = "str";
      else if (/^\d/.test(t)) c = "num";
      else if (t === "std") c = "ns";
      else if (/^[^\w]/.test(t)) c = "sym";
      else if (
        /^(int|auto|return|if|bool|const|struct|try|catch|unsigned|char|using|false|true)$/.test(
          t,
        )
      )
        c = "keyword";
      return `<span class="${c}">${esc(t)}</span>`;
    })
    .join("");
}
function rich(t) {
  return esc(t).replace(
    /\b(?:worker = request|std::\w+|make_unique|request|worker|reset\(\)|string_view|fetch_add|lock_guard|from_chars|at\(\)|shards.size\(\)|join\(\)|vector::at|operator\[\]|route|reserve|capacity|shared_ptr|auto)(?!\w)/g,
    "<code>$&</code>",
  );
}
function render() {
  stop();
  pos = 0;
  runId++;
  $("#run").disabled = false;
  const m = current();
  $("#number").textContent = "MISSION " + pad(index + 1);
  $("#area").textContent = m.area;
  $("#duration").innerHTML =
    icon("clock-3") + (index < 4 ? "10 min" : index < 8 ? "12 min" : "15 min");
  $("h1").textContent = m.title;
  $("#goal").textContent = m.goal;
  $("#bridge").innerHTML = rich(m.bridge);
  $("#source").innerHTML =
    '<div class="listing">' +
    m.src
      .split("\n")
      .map((s, i) => {
        const actionable = m.steps.some((a) => a[0] === i + 1);
        return `<div class="row" ${actionable ? 'data-line="' + (i + 1) + '" title="Jump to this instruction"' : ""}><span class="ln">${i + 1}</span><span class="statement">${syntax(s)}</span></div>`;
      })
      .join("") +
    "</div>";
  $("#output").textContent = portable
    ? "Edit code to compile and trace in your browser."
    : offline
      ? "Download to run locally, or preview the result."
      : "Run the code to see its output.";
  $("#forward").innerHTML =
    index + 1 === course.length
      ? "See progress " + icon("arrow-right")
      : "Next: " + course[index + 1].title + icon("arrow-right");
  $("#scrub").max = m.steps.length - 1;
  stats();
  step(0);
  save();
}
$("#source").onclick = (e) => {
  const row = e.target.closest("[data-line]");
  if (row) {
    stop();
    const target = current().steps.findIndex(
      (a, i) =>
        a[0] === +row.dataset.line &&
        (!custom?.sources || custom.events[i].file === custom.file),
    );
    if (state()[0] === +row.dataset.line) explainLine();
    else {
      step(target);
      beep();
    }
  }
};
$("#diagram").innerHTML = machinePanel("lab");
function exploreLab(initial = "") {
  const diagram = $("#diagram");
  const output = () => diagram.querySelector(".crtOutput").textContent;
  const trace = (delta) => {
    const m = current();
    const count = m.steps.length;
    if (delta) go((pos + delta + count) % count);
    const line = state()[0];
    return {
      line: m.src.split("\n")[line - 1].trim(),
      position:
        (m.file || "main.cpp") +
        " · Line " +
        line +
        " · " +
        (pos + 1) +
        " / " +
        count,
      unit: diagram.dataset.flow,
      details: m.threaded
        ? threadDetails(m.events[pos])
        : regions.map(
            (id) => parts[id][0] + " · " + $("#value-" + id).textContent,
          ),
      output: output(),
      title: $("#caption").textContent,
      description: $("#explanation").textContent,
    };
  };
  exploreMachine(
    initial,
    false,
    true,
    output(),
    coding() && !custom ? null : trace,
  );
}
$("#orbitLab").onclick = () => exploreLab();

const regions = Object.keys(parts);
for (const id of regions) {
  for (const el of $$(".board ." + id)) {
    el.style.setProperty("--color", parts[id][1]);
    el.style.setProperty("--glow", parts[id][1] + "55");
  }
}
function step(n) {
  const m = current(),
    max = m.steps.length - 1;
  pos = Math.min(max, Math.max(0, n));
  if (m.sources && m.file !== m.events[pos].file) {
    m.file = m.events[pos].file;
    m.src = m.sources[m.file];
    $("#editorName").textContent = m.file;
    $("#download").title = "Download " + m.file;
    for (const b of $$("#traceFiles button")) {
      b.classList.toggle("on", b.dataset.path === m.file);
      if (b.dataset.path === m.file) {
        const el = $("#traceFiles");
        if (
          b.offsetLeft < el.scrollLeft ||
          b.offsetLeft + b.offsetWidth > el.scrollLeft + el.clientWidth
        )
          el.scrollLeft = b.offsetLeft - 8;
      }
    }
    $("#source").scrollLeft = 0;
    listSource(m.src, m.events, m.file);
  }
  const [line, active, title, explain, ...values] = state();
  $("#scrub").value = pos;
  $("#scrub").style.setProperty("--pct", (pos / (max || 1)) * 100 + "%");
  $("#step").textContent = pos + 1 + " / " + (max + 1);
  $("#stepLabel").textContent = "STEP " + pad(pos + 1) + " · LINE " + line;
  if (m.sources)
    $("#stepLabel").textContent =
      m.file + " · LINE " + line + " · STEP " + (pos + 1);
  $("#caption").textContent = title;
  $("#mobileLine").innerHTML = syntax(m.src.split("\n")[line - 1].trim());
  $("#explanation").innerHTML = rich(explain);
  $("#back").disabled = !pos;
  $("#next").disabled = pos === max;
  $$(".row").forEach((r, i) => r.classList.toggle("active", line === i + 1));
  const row = $(".row.active"),
    source = $("#source");
  if (n === 0) source.scrollTop = 0;
  if (
    row.offsetTop - source.offsetTop < source.scrollTop ||
    row.offsetTop - source.offsetTop + row.offsetHeight >
      source.scrollTop + source.clientHeight
  )
    source.scrollTop =
      row.offsetTop - source.offsetTop - source.clientHeight / 2;
  regions.forEach((id, i) => {
    $("#value-" + id).textContent = values[i];
    $$(".board ." + id).forEach((el) =>
      el.classList.toggle("active", active === id),
    );
  });
  displayValue($("#diagram"), values[3]);
  $("#diagram").dataset.flow = {
    heap: "ram",
    stack: "ram",
    io: "monitor",
    cpu: "chip",
  }[active];
  if (pos === max) stop();
  if (custom) paintWatch(pos);
}
function stop() {
  clearInterval(timer);
  playing = false;
  $("#play").innerHTML = icon("play");
  label($("#play"), "Play trace (space)");
}
function play() {
  if (playing) {
    stop();
    return;
  }
  if (pos === current().steps.length - 1) step(0);
  playing = true;
  $("#play").innerHTML = icon("pause");
  label($("#play"), "Pause trace (space)");
  timer = setInterval(() => {
    step(pos + 1);
    beep(415 + pos * 55);
  }, 3800 / speed);
}
$("#play").onclick = play;
$("#speed").onclick = () => {
  speed = { 1: 1.5, 1.5: 2, 2: 0.5, 0.5: 1 }[speed];
  $("#speed").textContent = speed + "×";
  if (playing) {
    stop();
    play();
  }
};
$("#scrub").oninput = (e) => {
  stop();
  step(+e.target.value);
};
const go = (n) => {
  stop();
  step(n);
  beep(415 + pos * 55);
};
$("#back").onclick = () => go(pos - 1);
$("#next").onclick = () => go(pos + 1);
$("#reset").onclick = () => go(0);
$("#expand").onclick = () => {
  const big = $(".hardware").classList.toggle("expanded");
  $("#expand").innerHTML = icon(big ? "minimize-2" : "maximize-2");
  label($("#expand"), big ? "Collapse machine view" : "Expand machine view");
};
document.addEventListener("keydown", (e) => {
  if (
    $("#lab").hidden ||
    dialog.open ||
    e.target.matches("textarea,select") ||
    $("#play").disabled
  )
    return;
  if (e.key === "Escape" && $(".expanded")) $("#expand").click();
  if (e.target.matches("input")) return;
  if (e.key === "ArrowRight") go(pos + 1);
  if (e.key === "ArrowLeft") go(pos - 1);
  if (e.code === "Space" && !e.target.closest("button,a")) {
    e.preventDefault();
    play();
  }
});
function download(solution = false) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([(solution ? current().fixed : editorSource()) + "\n"], {
      type: "text/plain",
    }),
  );
  a.download = solution ? "solution.cpp" : custom?.file || "main.cpp";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
$("#download").onclick = () => download();
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(editorSource());
    toast("Copied " + (custom?.file || "main.cpp"));
  } catch {
    toast("Clipboard unavailable. Use Download instead.");
  }
};
async function run(solution, out, btn) {
  const m = current(),
    id = ++runId;
  btn.disabled = true;
  out.textContent = "Running…";
  try {
    if (offline || portable) throw Error();
    const res = await fetch(
      "./run/" + pad(index + 1) + "/" + (solution ? "solution" : "main"),
      { method: "POST" },
    );
    if (!res.ok) throw Error();
    const data = await res.json();
    if (id !== runId) return;
    out.innerHTML = `<b>${esc(data.output)}</b> · C++20 · exit ${data.exit}`;
    beep(715);
  } catch {
    if (id === runId)
      out.innerHTML =
        "Expected output · <b>" +
        esc(solution ? m.solout : m.output) +
        "</b> · " +
        (offline ? "offline" : portable ? "example" : "runner unavailable");
  } finally {
    btn.disabled = false;
  }
}
$("#run").onclick = () => run(false, $("#output"), $("#run"));
function modal(kicker, title, body) {
  stop();
  clearInterval(replayTimer);
  $("#modal").innerHTML =
    `<button id="close" class="icon" aria-label="Close">${icon("x")}</button><div class="kicker">${kicker}</div><h2 id="modalTitle">${esc(title)}</h2>` +
    body;
  dialog.setAttribute("aria-labelledby", "modalTitle");
  $("#close").onclick = () => dialog.close();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $("#close").focus({ preventScroll: true });
}
dialog.onclose = () => {
  clearInterval(replayTimer);
  if (!dialog.open) closeViewer();
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
function loadMission(i) {
  if (!$("#basicsLab").hidden) closeBasics();
  if (!$("#filesLab").hidden) closeFiles();
  if (document.body.classList.contains("coding")) leaveEditor();
  index = i;
  dialog.close();
  render();
  window.scrollTo(0, 0);
}
function roadmap() {
  modal(
    "COURSE MAP",
    "Backend missions",
    '<p>New to C++? <button id="beginMap">Start with Basics</button> before the missions. Each two-part mission earns 100 XP once.</p>' +
      course
        .map(
          (m, i) =>
            `<button class="mission ${i === index ? "current" : ""}" data-id="${i}"><span>${pad(i + 1)}</span><b>${m.title}<small>${m.area} · ${i < 4 ? "Foundations" : i < 8 ? "Intermediate" : "Advanced"}</small></b><div class="spacer"></div>${icon(done.includes(i) ? "circle-check" : "chevron-right")}</button>`,
        )
        .join(""),
  );
  $("#beginMap").onclick = () => openBasics();
  $$(".mission").forEach(
    (el) => (el.onclick = () => loadMission(+el.dataset.id)),
  );
}
function progress() {
  const todo = course.findIndex((_, i) => !done.includes(i));
  modal(
    "LOCAL PROGRESS",
    done.length + " of " + course.length + " missions complete",
    `<p>${totalXP()} XP · ${streak()} day streak · Weekends are optional.</p><h3>Basics · ${basicsDone.length}/${foundations.length}</h3><progress aria-label="Basics" value="${basicsDone.length}" max="${foundations.length}"></progress>` +
      [...new Set(course.map((m) => m.area))]
        .map((a) => {
          const ids = course
              .map((m, i) => (m.area === a ? i : -1))
              .filter((i) => i >= 0),
            n = ids.filter((i) => done.includes(i)).length;
          return `<h3>${a} · ${n}/${ids.length}</h3><progress aria-label="${a}" value="${n}" max="${ids.length}"></progress>`;
        })
        .join("") +
      `<p class="hint">Progress is saved in this browser. Complete a challenge to extend your streak.</p><div class="flex actions"><button id="cont" class="primary">${todo === -1 ? "Review missions" : "Continue learning"} ${icon("arrow-right")}</button></div>`,
  );
  if (!learnRoot.hidden && basicsDone.length < foundations.length) {
    $("#cont").innerHTML = "Continue basics " + icon("arrow-right");
    $("#cont").onclick = () =>
      openBasics(foundations.findIndex((_, n) => !basicsDone.includes(n)));
  } else
    $("#cont").onclick = () => (todo === -1 ? roadmap() : loadMission(todo));
}
$("#progress").onclick = $("#xp").onclick = $("#streak").onclick = progress;
$("#browse").onclick = $("#missions").onclick = $("#number").onclick = roadmap;
$("#forward").onclick = () =>
  index + 1 === course.length ? progress() : loadMission(index + 1);
$("#labNav").onclick = () => {
  window.scrollTo(0, 0);
  if (!$("#play").disabled) play();
};
$("#help").onclick = () =>
  modal(
    "QUICK START",
    "How to play",
    `
 <h3>Explore the computer</h3><p>Open Explore 3D, drag to rotate, then choose Explode to separate the parts. Play Hardware hunt to earn 30 XP and solve each Basics lesson for 10 XP. Each reward counts once.</p>
 <h3>Start from zero</h3><p>In Basics, choose Next step to follow a line. Change the highlighted part under Your turn, check your answer and open the explained solution. Use Files → Worker service to trace a complete example across files.</p>
 <h3>Write your own C++</h3><p>Edit a mission or use Write C++ for your own draft. Run &amp; trace compiles a single C++20 file in your browser. Use Ctrl+Enter or ⌘+Enter to start. You can step through up to 400 events. Choose Threads for a simulated two-core schedule or Files to build a small multi-file project.</p>
 <h3>1. Follow the glowing part</h3><p>Press play or use ← and → to walk through the code. Select a traced line to jump there. Tap a component to inspect its state.</p>
 <h3>2. Read the result</h3><p>Guided missions offer example output. The editor runs your changes with Clang. Addresses shown are inside WebAssembly. The diagram is a teaching model of selected instructions. Real memory layouts and thread schedules can vary.</p>
 <h3>3. Take the challenge</h3><p>Identify a component, then patch one line. Replay the solution to compare both paths. Download either file to try your own edits.</p>
 <pre class="answerCode">g++ -std=c++20 -pthread main.cpp -o lab\n./lab</pre>
 <p>∅ means empty. A and B stand for memory locations. An arrow shows where a pointer leads or how a value changes.</p>`,
  );
function inspect(id) {
  if (document.body.classList.contains("coding") && !custom) {
    modal("MACHINE VIEW", parts[id][0], "<p>" + esc(parts[id][2]) + "</p>");
    return;
  }
  const [name, c, desc] = parts[id],
    s = state(),
    value = s[4 + regions.indexOf(id)];
  modal(
    "MACHINE VIEW · STEP " + pad(pos + 1),
    name,
    `
 <div class="inspect" style="--color:${c}">${icon({ stack: "layers", cpu: "cpu", heap: "memory-stick", io: "network" }[id])}<b>${esc(value)}</b></div>
 <p>${desc}</p><h3>${s[2]}</h3><p>${rich(s[3])}</p>
 <div class="flex actions"><button id="resume" class="secondary">Back to machine</button><button class="primary" id="advance">${pos === current().steps.length - 1 ? "Restart" : "Next step"} ${icon("arrow-right")}</button></div>`,
  );
  $("#resume").onclick = () => dialog.close();
  $("#advance").onclick = () => {
    go((pos + 1) % current().steps.length);
    inspect(id);
  };
}
$("#diagram").onclick = (e) => {
  const id = e.target.closest("[data-part]")?.dataset.part;
  if (id) inspect(id);
  else if (e.target.closest("[data-unit-id]"))
    exploreLab(e.target.closest("[data-unit-id]").dataset.unitId);
};
function challenge(stage = 0) {
  const m = current(),
    patch = stage === 1;
  const options = patch ? m.options : regions;
  modal(
    "MISSION " + pad(index + 1) + " · " + (stage + 1) + " / 2",
    patch ? "Patch the code" : "Pick the component",
    `
 <p>${esc(patch ? m.task : m.question)}</p>
 ${patch ? '<h3>Replace this line</h3><pre class="answerCode">' + syntax(m.old) + "</pre><h3>Choose a replacement</h3>" : ""}
 <div class="${patch ? "patch" : "choices"}">${options
   .map((v, i) =>
     patch
       ? `<button class="choice"><span>${"ABC"[i]}</span><code>${esc(v)}</code></button>`
       : `<button class="choice" style="--color:${parts[v][1]}"><span>${icon(["layers", "cpu", "memory-stick", "network"][i])}</span>${parts[v][0]}</button>`,
   )
   .join("")}</div>
 <div id="feedback" role="status"></div>
 <div class="actions flex"><button id="reveal" class="secondary">${icon("book-open")} View solution</button><button id="proceed" class="primary" disabled>${patch ? "Finish mission" : "Continue"} ${icon("arrow-right")}</button></div>`,
  );
  $("#reveal").onclick = () => solution(stage);
  $$(".choice").forEach(
    (el, i) =>
      (el.onclick = () => {
        const right = patch ? m.correct === i : options[i] === m.answer;
        el.classList.add(right ? "right" : "wrong");
        beep(right ? 855 : 215);
        if (!right) {
          $("#feedback").textContent = patch
            ? "Try another patch. " + hints[index][i]
            : parts[options[i]][2] + " Try another component.";
          return;
        }
        $$(".choice").forEach((b) => {
          b.disabled = true;
        });
        el.style.opacity = 1;
        $("#feedback").innerHTML =
          '<span class="good">Correct! ' +
          esc(patch ? "Your patch meets the requirement." : m.why) +
          "</span>";
        $("#proceed").disabled = false;
        $("#proceed").focus();
      }),
  );
  $("#proceed").onclick = () => (patch ? finish() : challenge(1));
}
const hints = [
  [
    "A unique pointer cannot be copied.",
    "",
    "Resetting request leaves worker in charge.",
  ],
  ["", "A reference follows the edit.", "This prints the pointer address."],
  ["Returning here skips the query.", "Validation still fails.", ""],
  [
    "What if the table has only two entries?",
    "",
    "Capacity does not give a valid index.",
  ],
  [
    "Overflow can still consume every digit.",
    "This accepts partially consumed input.",
    "",
  ],
  ["", "The read can race with the worker.", "Detaching removes the wait."],
  [
    "Two separate operations can lose an update.",
    "",
    "Both threads would write 2.",
  ],
  [
    "",
    "reserve does not enforce a maximum.",
    "A queue of size 1 still passes this check.",
  ],
  [
    "This adds eight elements before the loop.",
    "This does not reserve space.",
    "",
  ],
  [
    "A const value still makes a copy.",
    "",
    "An rvalue reference will not bind to body.",
  ],
  ["", "The pointed-to integer is const.", "This leaves the main owner empty."],
  ["This selects rank 9.", "This picks the fastest request.", ""],
];
function finish() {
  const first = !done.includes(index);
  if (first) done.push(index);
  const today = dateKey(new Date());
  if (!days.includes(today)) days.push(today);
  save();
  stats();
  beep(840);
  modal(
    "MISSION " + pad(index + 1) + " COMPLETE",
    first ? "You earned 100 XP!" : "Practice complete",
    `
 <div class="inspect" style="--color:#ffbd70">${icon("trophy")} ${done.length} / ${course.length} missions</div>
 <p>${esc(current().why)}</p><div class="flex actions"><button id="review" class="primary">${icon("play")} Replay the fix</button><button id="continue" class="secondary">${index + 1 === course.length ? "Progress" : "Next mission"} ${icon("arrow-right")}</button></div>`,
  );
  $("#review").onclick = () => solution(2);
  $("#continue").onclick = () => $("#forward").click();
}
function solution(from) {
  const m = current();
  let frame = 0;
  modal(
    "EXPLAINED SOLUTION · " + pad(index + 1),
    m.title,
    `
 <p>${esc(m.task)}</p>
 <div class="compare"><div><small>Original</small><code>${esc(m.old)}</code></div><div><small>Patch</small><code>${esc(m.options[m.correct])}</code></div></div>
 <div class="flex replaybar"><button class="icon" id="prevFrame" aria-label="Previous frame">${icon("chevron-left")}</button><b id="frameName"></b><button class="icon" id="nextFrame" aria-label="Next frame">${icon("chevron-right")}</button></div>
 <div class="compare" id="frames"></div><p id="narration" aria-live="polite"></p>
 <button class="secondary" id="animate"></button>
 <details><summary>Why it works &amp; full solution</summary><p>${esc(m.solution)}</p>
 <pre class="answerCode">${m.fixed.split("\n").map(syntax).join("\n")}</pre>
 <div class="flex"><button class="secondary" id="saveFix">${icon("download")} solution.cpp</button><button class="secondary" id="runFix">${icon("play")} ${offline || portable ? "Show output" : "Run solution"}</button></div><p class="hint" id="fixedOut" role="status"></p></details>
 <div class="flex actions"><button class="primary" id="return">${from === 2 ? "Continue" : "Try challenge"} ${icon("arrow-right")}</button></div>`,
  );
  function draw() {
    const [name, before, after, why] = m.replay[frame];
    $("#frameName").textContent =
      frame + 1 + " / " + m.replay.length + " · " + name;
    $("#frames").innerHTML = [before, after]
      .map((lane, j) => "<div>" + visualize(lane, j, frame) + "</div>")
      .join("");
    $("#narration").textContent = why;
    $("#prevFrame").disabled = !frame;
    $("#nextFrame").disabled = frame === m.replay.length - 1;
    $("#animate").innerHTML = replayTimer
      ? icon("pause") + "Pause"
      : icon("play") +
        (frame === m.replay.length - 1 ? "Replay" : "Play comparison");
  }
  function halt() {
    clearInterval(replayTimer);
    replayTimer = null;
  }
  halt();
  draw();
  $("#prevFrame").onclick = () => {
    halt();
    frame--;
    draw();
  };
  $("#nextFrame").onclick = () => {
    halt();
    frame++;
    draw();
  };
  $("#animate").onclick = () => {
    if (replayTimer) halt();
    else {
      if (frame === m.replay.length - 1) frame = 0;
      replayTimer = setInterval(() => {
        frame++;
        if (frame === m.replay.length - 1) halt();
        draw();
      }, 4200);
    }
    draw();
  };
  $("#saveFix").onclick = () => download(true);
  $("#runFix").onclick = () => run(true, $("#fixedOut"), $("#runFix"));
  $("#return").onclick = () =>
    from === 2 ? $("#forward").click() : challenge(from);
}
$("#challenge").onclick = () => challenge();
const dictionary = [
  [
    "(42)",
    "The number 42 stands in for the contents of a request. Here the handler and worker are local pointers in one function.",
  ],
  [
    "std::make_shared",
    "Create an object with shared ownership. The last owner destroys it.",
  ],
  [
    "std::lock_guard",
    "Lock a mutex when this object is created and unlock when it goes out of scope.",
  ],
  [
    "[&]",
    "The function between braces is a lambda. Here it can use the surrounding local variables by reference.",
  ],
  ["fetch_add", "Read the old counter and add to it in one atomic operation."],
  [
    ".reserve",
    "Request enough room for future elements. This does not change how many elements are stored.",
  ],
  [".push_back", "Append an element after the current last element."],
  [
    ".at(",
    "Read the element at a checked position. The first element has index 0.",
  ],
  [".size()", "Count the elements currently stored."],
  [".data()", "Get a pointer to the start of the underlying data."],
  [
    "std::from_chars",
    "Convert characters into a number and report where parsing stopped and whether it succeeded.",
  ],
  ["std::sort", "Rearrange the elements of this range into ascending order."],
  ["!valid", "The exclamation mark flips true to false and false to true."],
  [
    "?",
    "A conditional expression picks the value after ? if the condition is true and the one after : otherwise.",
  ],
  [
    "std::atomic",
    "Operations such as load and fetch_add on this object are indivisible with respect to other atomic operations on it.",
  ],
  [
    "#include",
    "Bring in library declarations from a header before compilation.",
  ],
  [
    "std::",
    "Find the following name inside the C++ standard library namespace. The double colon selects a name within a scope.",
  ],
  [
    "auto",
    "Let the compiler infer the variable type from its initializer. The type is fixed at compile time.",
  ],
  [
    "make_unique",
    "Allocate and construct one object, then return a pointer responsible for destroying it.",
  ],
  ["<int>", "Here the template is specialized for int, a whole number type."],
  [
    "std::move",
    "Allow the destination to take resources. The move constructor or assignment performs the transfer.",
  ],
  [
    "*worker",
    "Follow the pointer to read its integer. The pointer must refer to a live object.",
  ],
  [
    "<<",
    "With an output stream, insert the value on the right into the stream.",
  ],
  [
    "reset()",
    "Give up ownership. If this was the last owner of the object, destroy it.",
  ],
  ["return", "Leave the function. In main, 0 usually means success."],
  ["const", "Prevent changes through this name or access path."],
  [
    "&",
    "In a declaration this can mean a reference, another name for an existing object. In a lambda capture [&] it borrows used locals.",
  ],
  [
    "[",
    "Square brackets may select an element, introduce structured bindings, or specify what a lambda captures.",
  ],
  [
    "join()",
    "Wait until this thread finishes and synchronize with its completion.",
  ],
  [
    "std::thread",
    "A handle to a thread of execution. A joinable thread must be joined or detached before destruction.",
  ],
  [
    "std::vector",
    "A resizable array with contiguous elements. The vector owns the storage.",
  ],
  [
    "std::string_view",
    "A borrowed range of characters. It cannot extend their lifetime.",
  ],
  ["std::cout", "The standard output stream. Its text appears under Output."],
  [";", "End this C++ statement."],
];
function explainLine() {
  const [line, focus, title, body, ...values] = state(),
    code = current().src.split("\n")[line - 1].trim();
  modal(
    (custom?.file ? custom.file + " · " : "") + "LINE " + line,
    title,
    `<pre class="answerCode">${syntax(code)}</pre>
 <div class="inspect" style="--color:${parts[focus][1]}">${parts[focus][0]} ${icon("arrow-right")} ${esc(values[regions.indexOf(focus)])}</div>
 <p>${esc(body)}</p>${dictionary
   .filter(([term]) => code.includes(term))
   .map(
     ([term, desc]) =>
       `<div class="term"><code>${esc(term)}</code><p>${desc}</p></div>`,
   )
   .join("")}
 <div class="flex actions"><button class="secondary" id="return">Back to lab</button><button class="primary" id="walk">${pos === current().steps.length - 1 ? "Restart" : "Next step"} ${icon("arrow-right")}</button></div>`,
  );
  $("#return").onclick = () => dialog.close();
  $("#walk").onclick = () => {
    go((pos + 1) % current().steps.length);
    explainLine();
  };
}
$("#explain").onclick = explainLine;
$("#direct").onclick = () => solution(0);
const narrow = matchMedia("(max-width:820px)");
function placeGuide() {
  const guide = $(".guide");
  if (narrow.matches) $(".hardware").after(guide);
  else $(".workspace").after(guide);
}
narrow.addEventListener("change", placeGuide);
placeGuide();

$$("button[title]").forEach((el) => label(el, el.title));
render();
