// The WebGL model loads only on request. The lesson uses the matching Cycles render.
import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const offsets = {
  monitor: [-1.1, 1.8, -0.2],
  keys: [-1, 0.48, 0.52],
  chip: [-0.23, 1.16, 0.48],
  ram: [1.1, 1.35, 0],
  socket: [0.05, 0.1, 0.74],
  bot: [0.35, 2.32, -0.6],
  eyes: [0.35, 2.32, -0.6],
  deck: [0, 0, 0],
};
async function geometry() {
  const src = window.embeddedMachine || "machine/corelab.glb.gz";
  const res = await fetch(src);
  if (!res.ok) throw Error("Unable to load the model");
  let bytes = await res.arrayBuffer();
  if (new Uint8Array(bytes)[0] === 31)
    bytes = await new Response(
      new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
  const result = await new GLTFLoader().parseAsync(bytes, "");
  return result.scene;
}

export async function mount(host, select, signal, screen) {
  const model = await geometry();
  if (signal.aborted) return;
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  const el = renderer.domElement;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  el.setAttribute(
    "aria-label",
    "3D computer. Drag to rotate, scroll or pinch to zoom. Select a part to inspect it.",
  );
  const scene = new T.Scene();
  scene.add(model);
  const cam = new T.OrthographicCamera(-6, 6, 4, -4, 0.01, 160);
  const controls = new OrbitControls(cam, el);
  controls.enablePan = false;
  controls.minZoom = 0.65;
  controls.maxZoom = 2.7;
  controls.maxPolarAngle = Math.PI * 0.54;
  const lights = [new T.HemisphereLight(0xfff7ee, 0xb6c8f3, 1.65)];
  for (const [x, y, z, k, tint] of [
    [-3, 7, 4, 2.2, 0xffeedb],
    [4, 3, 3, 0.78, 0xd4e8ff],
    [3, 5, -5, 2, 0xfff3e5],
  ]) {
    const sun = new T.DirectionalLight(tint, k);
    sun.position.set(x, y, z);
    lights.push(sun);
  }
  // The camera can orbit without re-rendering the directional shadow map.
  const key = lights[1];
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 0.1,
    far: 24,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.024;
  key.shadow.bias = -0.00035;
  key.shadow.intensity = 0.64;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  scene.add(...lights);
  const groups = model.children.filter((c) => Object.hasOwn(offsets, c.name));
  const mixers = [];
  for (const part of groups)
    part.traverse((o) => {
      if (!o.isMesh) return;
      o.userData.unit = part.name === "eyes" ? "bot" : part.name;
      o.castShadow = o.receiveShadow = true;
      o.material = o.material.clone();
      o.material.metalness *= 0.56;
      mixers.push([o, o.material.emissive.clone()]);
    });
  // Mount the live console on the same glass as in the rendered view.
  const label = document.createElement("canvas");
  label.width = 600;
  label.height = 320;
  const ctx = label.getContext("2d");
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.font = "bold 122px monospace";
  ctx.fillStyle = "#57ffce";
  const map = new T.CanvasTexture(label);
  function updateScreen(value) {
    ctx.clearRect(0, 0, 600, 320);
    ctx.fillText(value || ">_", 300, 160, 550);
    map.needsUpdate = true;
  }
  updateScreen(screen);
  map.colorSpace = T.SRGBColorSpace;
  const face = new T.Mesh(
    new T.PlaneGeometry(2.6, 1.45),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  face.position.set(
    -1.991 + 0.967 * Math.sin(0.132),
    1.803,
    -0.797 + 0.967 * Math.cos(0.132),
  );
  face.rotation.y = 0.132;
  face.userData.unit = "monitor";
  model.getObjectByName("monitor").add(face);
  const original = new Map(groups.map((o) => [o, o.position.clone()]));
  let spread = 0,
    goal = 0,
    raf = 0,
    active = "";
  function setSpread(value) {
    renderer.shadowMap.needsUpdate = true;
    spread = value;
    for (const part of groups) {
      const a = offsets[part.name];
      part.position
        .copy(original.get(part))
        .addScaledVector(new T.Vector3(...a), spread);
    }
    controls.target.y = 1.12 + 0.93 * value;
    cam.position.y += 0.93 * value - (cam.userData.prevY || 0);
    cam.userData.prevY = 0.93 * value;
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    const width = Math.max(11.5, (7.4 * w) / h),
      height = (width * h) / w;
    Object.assign(cam, {
      left: -width / 2,
      right: width / 2,
      top: height / 2,
      bottom: -height / 2,
    });
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    draw();
  }
  // A resize, orbit update and trace change can all arrive in the same frame.
  let pendingDraw = 0;
  function draw() {
    if (pendingDraw || signal.aborted) return;
    pendingDraw = requestAnimationFrame(() => {
      pendingDraw = 0;
      if (!signal.aborted) renderer.render(scene, cam);
    });
  }
  function explode(enabled) {
    goal = enabled ? 1 : 0;
    cancelAnimationFrame(raf);
    const start = performance.now(),
      from = spread;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 510;
    function tick() {
      if (signal.aborted) return;
      const t = duration
        ? Math.min(1, (performance.now() - start) / duration)
        : 1;
      const previous = spread;
      setSpread(from + (goal - from) * t * t * (3 - 2 * t));
      cam.zoom = T.MathUtils.clamp(
        (cam.zoom * (1 - 0.17 * spread)) / (1 - 0.17 * previous),
        controls.minZoom,
        controls.maxZoom,
      );
      cam.updateProjectionMatrix();
      draw();
      if (t < 1) raf = requestAnimationFrame(tick);
    }
    tick();
  }
  function focus(name) {
    active = name;
    for (const [o, base] of mixers) {
      o.material.emissive.copy(base);
      if (
        o.userData.unit === active &&
        !/^(Display|Visor)/.test(o.material.name)
      )
        o.material.emissive.add(new T.Color(0x532200));
    }
    draw();
  }
  function reset() {
    cancelAnimationFrame(raf);
    goal = 0;
    setSpread(0);
    cam.position.set(6.6, 10.22, 15);
    cam.zoom = 1;
    cam.updateProjectionMatrix();
    controls.target.set(0, 1.12, 0);
    controls.update();
    focus("");
  }
  const ray = new T.Raycaster();
  let down = null;
  el.onpointerdown = (e) => {
    down = [e.clientX, e.clientY];
  };
  el.onpointerup = (e) => {
    if (!down || Math.hypot(down[0] - e.clientX, down[1] - e.clientY) > 5)
      return;
    const r = el.getBoundingClientRect();
    ray.setFromCamera(
      {
        x: (2 * (e.clientX - r.x)) / r.width - 1,
        y: 1 - (2 * (e.clientY - r.y)) / r.height,
      },
      cam,
    );
    const pick = ray.intersectObject(model)[0];
    if (pick) select(pick.object.userData.unit);
  };
  const observer = new ResizeObserver(resize);
  const clean = () => {
    observer.disconnect();
    cancelAnimationFrame(pendingDraw);
    cancelAnimationFrame(raf);
    controls.dispose();
    for (const [o] of mixers) {
      o.geometry.dispose();
      o.material.dispose();
    }
    face.geometry.dispose();
    face.material.dispose();
    map.dispose();
    key.shadow.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    el.remove();
  };
  signal.addEventListener("abort", clean, { once: true });
  el.addEventListener("webglcontextlost", (e) => {
    if (!signal.aborted) {
      e.preventDefault();
      host.dispatchEvent(new Event("lostview"));
    }
  });
  controls.addEventListener("change", draw);
  host.append(el);
  observer.observe(host);
  reset();
  resize();
  return {
    focus,
    explode,
    reset,
    updateScreen,
    turn(direction) {
      const v = cam.position.clone().sub(controls.target);
      v.applyAxisAngle(new T.Vector3(0, 1, 0), (direction * Math.PI) / 6);
      cam.position.copy(controls.target).add(v);
      controls.update();
    },
  };
}
