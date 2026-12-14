// Isometric schematic. Hardware and logical storage are intentionally layered.
const parts = {
  stack: [
    "Stack",
    "#56baff",
    "Local variables live in a function frame in this model. Each thread has its own stack. An owning pointer can live here while its target lives elsewhere.",
  ],
  cpu: [
    "CPU",
    "#43f5cf",
    "A core executes the compiled instructions. Threads can share a core or run on different cores. Real builds may keep local values in registers.",
  ],
  heap: [
    "Heap",
    "#b794ff",
    "These RAM modules represent dynamically allocated storage. Both stack and heap can use the same physical RAM. Caches and virtual addresses are simplified here.",
  ],
  io: [
    "I/O",
    "#ffbf68",
    "Service boundaries include network sockets, disks and logs. Here the port shows standard output. The example writes to a stream, not a physical network card.",
  ],
};
function motherboard() {
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const poly = (p, fill, stroke = "none", width = 1) =>
    `<polygon points="${p}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const line = (p, color, w = 1) =>
    `<polyline points="${p}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
  const dot = (x, y, c, r = 2) => `<circle cx="${x}" cy="${y}" fill="${c}"/>`;
  const pt = (x, y, u, v, h = 0) =>
    [x + u - v, y + (u + v) * 0.49 - h].map((n) => +n.toFixed(1)).join(",");
  function tile(x, y, w, d, h, top, west, east, edge = "none") {
    const p = (a, b, c) => pt(x, y, (a * w) / 2, (b * d) / 2, c);
    const a = p(-1, -1, h),
      b = p(1, -1, h),
      c = p(1, 1, h),
      l = p(-1, 1, h),
      f = p(1, 1, 0);
    return (
      poly([l, c, f, p(-1, 1, 0)].join(" "), west) +
      poly([c, b, p(1, -1, 0), f].join(" "), east) +
      poly([a, b, c, l].join(" "), top, edge, 0.85)
    );
  }
  const glow = (x, y, rx, ry, c) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#glow-${c})"/>`;
  const chip = (x, y, n) =>
    tile(x, y, n, n, 4, "#243447", "#131f2c", "#0b1019", "#3e5368") +
    tile(
      x,
      y - 4,
      n * 0.78,
      n * 0.78,
      3,
      "#142230",
      "#081523",
      "#101b24",
      "#324659",
    );
  const button = (id, content) =>
    `<g class="part ${id}" data-part="${id}" tabindex="0" role="button" aria-label="Inspect ${parts[id][0]}">${content}</g>`;
  const gradients = {
    socket: ["#35465c", "#121c2e", "#52677f"],
    steel: ["#e2eeff", "#7c9bb6", "#ccdded"],
    processor: ["#317775", "#144147", "#122832"],
    core: ["#205557", "#113037", "#205557"],
    slab: ["#256392", "#163e68", "#193951"],
    ram: ["#442a75", "#211c46", "#624b98"],
    die: ["#263143", "#121421", "#23293b"],
    port: ["#a47638", "#463624", "#e6aa55"],
  };
  let svg = `<svg viewBox="0 0 720 376" class="board" xmlns="http://www.w3.org/2000/svg" aria-label="Interactive machine schematic">
 <defs>${Object.entries(gradients)
   .map(
     ([id, g]) =>
       `<linearGradient id="${id}" x2="95%" y2="68%"><stop stop-color="${g[0]}"/><stop offset=".57" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient>`,
   )
   .join("")}
 ${Object.keys(parts)
   .map(
     (id) =>
       `<radialGradient id="glow-${id}"><stop stop-color="${parts[id][1]}" stop-opacity=".34"/><stop offset="1" stop-color="${parts[id][1]}" stop-opacity="0"/></radialGradient>`,
   )
   .join("")}
 <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".8" fill="#526985" opacity=".39"/></pattern>
 <linearGradient id="edge"><stop stop-color="#070c12"/><stop offset=".2" stop-color="white"/><stop offset=".8" stop-color="white"/><stop offset="1" stop-color="#070c12"/></linearGradient>
 <mask id="fade"><rect width="720" height="376" fill="url(#edge)"/></mask>
 </defs><rect width="720" height="376" fill="url(#dots)"/><g mask="url(#fade)">`;
  // Etched signal buses with 45-degree bends and solder pads.
  const traces = [
    [
      [-20, 92],
      [46, 124],
      [165, 124],
      [335, 207],
    ],
    [
      [-10, 309],
      [112, 249],
      [215, 249],
      [329, 193],
    ],
    [
      [20, 375],
      [193, 290],
      [254, 290],
      [324, 256],
      [324, 203],
    ],
    [
      [88, 14],
      [201, 69],
      [275, 69],
      [363, 112],
      [363, 202],
    ],
    [
      [740, 36],
      [597, 106],
      [514, 106],
      [359, 182],
    ],
    [
      [740, 323],
      [588, 249],
      [477, 249],
      [359, 192],
    ],
    [
      [736, 364],
      [601, 298],
      [499, 298],
      [365, 233],
    ],
    [
      [225, 385],
      [341, 328],
      [405, 328],
      [472, 295],
      [472, 261],
      [363, 207],
    ],
    [
      [536, 13],
      [430, 65],
      [430, 101],
      [353, 139],
    ],
    [
      [-10, 206],
      [48, 234],
      [89, 234],
      [179, 190],
      [332, 190],
    ],
    [
      [740, 166],
      [648, 211],
      [539, 211],
      [395, 142],
    ],
    [
      [451, 393],
      [343, 340],
      [267, 340],
      [221, 317],
      [99, 317],
      [12, 360],
    ],
  ];
  for (const [i, t] of traces.entries()) {
    svg += range(6, (j) => {
      const points = t.map(([x, y], k) => [
        x + j * 4 + (k === 0 && j % 3 === 0 ? 18 : 0),
        y + j * 5,
      ]);
      const [x, y] = points[0];
      return (
        line(
          points.join(" "),
          j % 3 === 0 ? "#32485e" : "#213448",
          j % 3 === 0 ? 1.4 : 1,
        ) +
        dot(x, y, "#415369", 2) +
        dot(x, y, "#111a23", 1)
      );
    });
  }
  svg += range(22, (i) => {
    let x =
      [51, 184, 258, 456, 603, 659, 127, 239, 511, 290, 71][i % 11] +
      (i < 11 ? 0 : 23);
    let y =
      [159, 97, 308, 101, 259, 181, 283, 120, 277, 343, 246][i % 11] +
      (i < 11 ? 0 : 8);
    return i % 4 === 0
      ? chip(x, y, 13)
      : range(3, (j) =>
          tile(
            x + j * 5,
            y + j * 2.5,
            2.6,
            8,
            2,
            "#485566",
            "#1b263a",
            "#303549",
            "#5b6c81",
          ),
        );
  });
  const paths = {
    stack: "M355 198 L270 239 L225 239 L139 197",
    heap: "M353 201 L453 152 L516 152 L581 185",
    io: "M357 199 L443 241 L443 259 L353 303",
    cpu: "M351 189 L435 148 L435 112 L493 84",
  };
  for (const [id, d] of Object.entries(paths)) {
    svg += `<g class="bus ${id}">${range(3, (j) => `<path d="${d}" transform="translate(0 ${j * 6})" fill="none" stroke="${parts[id][1]}" stroke-width="1.5" opacity=".7"/>`)}
   <path d="${d}" fill="none" class="pulse" stroke="${parts[id][1]}" stroke-width="3" stroke-dasharray="14 90"/></g>`;
  }
  svg += "</g>";
  // Socket, contact rows and heat spreader.
  let cpu =
    glow(351, 196, 175, 111, "cpu") +
    tile(
      351,
      210,
      127,
      127,
      9,
      "url(#socket)",
      "#142336",
      "#081321",
      "#476378",
    );
  cpu += tile(
    351,
    201,
    121,
    121,
    5,
    "#182738",
    "#263945",
    "#233d4c",
    "#8ba3b5",
  );
  for (const sign of [-1, 1]) {
    cpu += range(22, (i) =>
      tile(
        351 + sign * (5 + i * 5.15),
        263 - i * 2.53,
        3,
        3,
        10,
        "#ffdf9a",
        "#b37a44",
        "#fbbd6a",
      ),
    );
  }
  cpu += tile(
    351,
    189,
    116,
    116,
    9,
    "#257877",
    "#104747",
    "#18605b",
    "#54ffda",
  );
  cpu += tile(
    351,
    181,
    110,
    110,
    6,
    "url(#steel)",
    "#617689",
    "#384c60",
    "#adcedd",
  );
  cpu += tile(
    351,
    175,
    102,
    102,
    11,
    "url(#processor)",
    "#123638",
    "#0f262c",
    "#60e8d5",
  );
  cpu += tile(
    351,
    164,
    92,
    92,
    1,
    "url(#core)",
    "#3ab3aa",
    "#185b61",
    "#63ffda",
  );
  cpu += range(4, (i) =>
    dot(
      ...[
        [351, 117],
        [444, 164],
        [351, 210],
        [258, 164],
      ][i],
      "#95daca",
      1.6,
    ),
  );
  cpu +=
    '<text x="351" y="174" text-anchor="middle" fill="#84ffe0" font-size="32" font-weight="800" letter-spacing="-2" style="filter:drop-shadow(0 0 9px #26ddba)">C++</text>';
  svg += button("cpu", cpu);
  let stack =
    glow(140, 201, 113, 73, "stack") +
    tile(140, 210, 69, 69, 8, "url(#socket)", "#172539", "#07131e", "#41566b");
  stack += range(4, (i) => {
    const y = 201 - 15 * i;
    return (
      tile(140, y, 59, 59, 9, "url(#slab)", "#205383", "#142f50", "#74caff") +
      line(`81,${y - 3} 140,${y + 26} 199,${y - 3}`, "#51baff", 1.5) +
      range(3, (k) => dot(95 + k * 6, y + 4 + k * 3, "#98dcff", 1.3))
    );
  });
  stack += tile(
    140,
    147,
    46,
    46,
    1,
    "#256198",
    "#277cca",
    "#206899",
    "#5ac3fc",
  );
  stack += range(4, (i) =>
    line(
      `${117 + 7 * i},${143 + 3.5 * i} ${135 + 7 * i},${134 + 3.5 * i}`,
      "#83d6ff",
      2,
    ),
  );
  svg += button("stack", stack);
  let ram = glow(562, 196, 123, 90, "heap");
  for (let i = 0; i < 2; i++) {
    const x = 560 + i * 38,
      y = 194 + i * 19;
    ram += tile(
      x,
      y,
      21,
      136,
      8,
      "url(#socket)",
      "#202338",
      "#11182a",
      "#68718b",
    );
    ram += tile(
      x,
      y - 8,
      9,
      126,
      54,
      "#b89aff",
      "#44316e",
      "url(#ram)",
      "#ddc4ff",
    );
    ram += line(`${x - 58},${y - 28} ${x + 67},${y - 89}`, "#c399ff", 2);
    ram += range(7, (j) => {
      const a = x - 45 + 16 * j,
        b = y + 7 - 7.84 * j;
      return (
        tile(a, b, 4, 13, 31, "#635a80", "#131524", "url(#die)", "#9083ad") +
        line(`${a - 3},${b - 5} ${a + 7},${b - 10}`, "#60587e")
      );
    });
    ram += range(27, (j) =>
      line(
        `${x - 55 + j * 4.45},${y + 19 - j * 2.18} ${x - 55 + j * 4.45},${y + 14 - j * 2.18}`,
        "#ffc672",
        2.6,
      ),
    );
    ram += tile(
      x - 63,
      y + 31,
      18,
      8,
      15,
      "#8c93ae",
      "#505772",
      "#303447",
      "#afb6c8",
    );
    ram += tile(
      x + 63,
      y - 31,
      18,
      8,
      15,
      "#8c93ae",
      "#505772",
      "#303447",
      "#afb6c8",
    );
  }
  svg += button("heap", ram);
  let io =
    glow(354, 315, 104, 50, "io") +
    tile(354, 322, 70, 51, 7, "url(#socket)", "#263445", "#131923", "#495a6d");
  io += tile(
    354,
    315,
    64,
    46,
    21,
    "url(#port)",
    "#6b543a",
    "#a4713a",
    "#ffce83",
  );
  io += tile(354, 294, 52, 35, 1, "#40352a", "#ffdc9b", "#8a7348", "#f8c77e");
  io += range(2, (i) => {
    let x = 315 + i * 29,
      y = 294 + i * 14.2;
    return (
      poly(
        `${x},${y} ${x + 23},${y + 11} ${x + 23},${y + 25} ${x},${y + 14}`,
        "#15191b",
        "#ce9c5e",
      ) +
      range(6, (j) =>
        line(
          `${x + 4 + j * 3},${y + 9 + j * 1.46} ${x + 4 + j * 3},${y + 13 + j * 1.46}`,
          "#edb463",
          1.5,
        ),
      )
    );
  });
  io += range(3, (i) => dot(386 + i * 8, 301 - i * 4, "#ffe6a3", 2));
  svg += button("io", io);
  const labels = {
    stack: [81, 56, "140,80 140,106 140,116"],
    cpu: [295, 30, "351,54 351,113"],
    heap: [519, 52, "575,76 575,94 599,106"],
    io: [492, 313, "487,315 465,315 447,307 419,307"],
  };
  for (const [id, [x, y, p]] of Object.entries(labels)) {
    const [name, c] = parts[id];
    svg += `<g data-part="${id}" class="label ${id}">${line(p, c, 1.2)}${dot(...p.split(" ").pop().split(","), c, 3)}
    <rect x="${x - 3}" y="${y - 23}" width="118" height="49" rx="8" fill="#101822" stroke="#304052"/>
    <text x="${x + 56}" y="${y - 4}" text-anchor="middle" fill="${c}" font-size="14" font-weight="650">${name}</text>
    <text x="${x + 56}" y="${y + 15}" text-anchor="middle" font-family="Mono,monospace" font-size="12" fill="#dce4ec" id="value-${id}"></text></g>`;
  }
  return svg + "</svg>";
}
