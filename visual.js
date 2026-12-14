// Lanes share the same clock. The geometry of the object diagram stays
// fixed so changes in the arrows reflect the change in ownership.
function visualize(lane, patched, frame) {
  const graphic = (body, height = 108) =>
    `<svg class="scene" aria-hidden="true" viewBox="0 0 212 ${height}">${body}</svg>`;
  const text = (x, y, t, c = "currentColor") =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="12" font-family="Mono,monospace">${esc(t)}</text>`;
  const rect = (x, y, w, h, c) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" fill-opacity=".12" stroke="${c}"/>`;
  const connect = (x, y, end) =>
    `<path class="wire" d="M ${x} ${y} H 101 L 123 ${end} H 139" fill="none" stroke="currentColor" stroke-width="2"/><path d="M135 ${end - 4}l6 4-6 4Z" fill="currentColor"/>`;
  let scene = "";
  if (index === 0 || index === 9 || index === 10) {
    const owners = [
      ["worker", "request"],
      ["src", "data"],
      ["read", "route"],
    ][index === 0 ? 0 : index - 8];
    let targets;
    if (index === 0)
      targets = frame === 0 ? [1, 0] : frame === 1 && patched ? [0, 1] : [0, 0];
    if (index === 9) targets = !frame ? [1, 0] : [1, patched ? 1 : 2];
    if (index === 10) targets = [1, !frame ? 1 : patched ? 2 : 0];
    const vals =
      index === 0
        ? ["A · 42"]
        : index === 9
          ? ["A·4KiB", "B·4KiB"]
          : ["A · 7", "B · 9"];
    const two = targets.includes(2);
    for (let i = 0; i < 2; i++) {
      const y = i * 53 + 12,
        dest = targets[i],
        c = dest ? "#62c3ff" : "#70869e";
      const name = index === 9 && !frame ? ["body", "—"][i] : owners[i];
      scene += rect(2, y, 83, 31, c) + text(43, y + 20, name, c);
      if (dest) scene += connect(85, y + 15, two ? (dest === 1 ? 27 : 80) : 54);
    }
    for (let i = 0; i < (two ? 2 : 1); i++) {
      const y = two ? 12 + i * 53 : 39,
        c = targets.includes(i + 1) ? "#c0a5ff" : "#7e879a";
      scene +=
        rect(143, y, 67, 31, c) +
        text(176, y + 20, targets.includes(i + 1) ? vals[i] : "freed", c);
    }
    scene = graphic(scene);
  } else if (index === 8 || index === 3 || index === 11 || index === 7) {
    const capacity =
      index === 8
        ? patched
          ? 8
          : [2, 4, 8][frame]
        : index === 3
          ? 3
          : index === 7
            ? 2
            : 10;
    const filled =
      index === 8
        ? [0, 3, 8][frame]
        : index === 7
          ? Math.min(frame, patched ? 1 : 2)
          : capacity;
    const width = Math.min(45, 200 / capacity);
    for (let i = 0; i < capacity; i++) {
      let c = i < filled ? "#84caff" : "#45586a";
      if (
        (index === 11 && frame && i === (patched ? 9 : 4)) ||
        (index === 3 && patched && i === 2)
      )
        c = "currentColor";
      const h = index === 11 ? [12, 14, 16, 18, 20, 22, 24, 26, 28, 77][i] : 34;
      const x = (212 - width * capacity) / 2 + i * width;
      scene += rect(x, 84 - h, width - 4, h, c);
      if (i < filled)
        scene += text(
          x + width / 2 - 2,
          index === 11 ? 100 : 72,
          index === 3
            ? [3, 7, 9][i]
            : index === 7
              ? 7
              : index === 11
                ? i === 9
                  ? 90
                  : i + 1
                : i,
          c,
        );
    }
    if (index === 3)
      scene += text(patched ? 149 : 192, 39, patched ? "↓" : "✕");
    scene = graphic(scene);
  } else if (index === 6 || index === 5) {
    const count =
      index === 6 ? (patched ? 2 : 1) * frame : patched && frame === 2 ? 2 : 1;
    for (let i = 0; i < 4; i++) {
      const c = i < count ? "currentColor" : "#3b4b5a";
      scene +=
        rect(17 + i * 46, 28, 37, 42, c) +
        text(35 + i * 46, 53, index === 5 ? "21" : "+1", c);
    }
    scene = graphic(scene, 86);
  }
  return (
    scene +
    lane
      .split("|")
      .map(
        (cell) => "<b>" + esc(cell).replaceAll("→", "<span>→</span>") + "</b>",
      )
      .join("")
  );
}
