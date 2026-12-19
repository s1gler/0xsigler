import { createNumbaGame } from "./numba-go-up.js?v=cabinet-3d";

const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

function prefersReduce() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) {
    return false;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl") || c.getContext("experimental-webgl"));
  } catch (err) {
    return false;
  }
}

function canvasTex(THREE, canvas, nearest) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (nearest) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
  }
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function paintMarquee() {
  const c = makeCanvas(1024, 256);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#120c08";
  ctx.fillRect(0, 0, 1024, 256);
  const grd = ctx.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, "#3a2410");
  grd.addColorStop(0.5, "#1a1008");
  grd.addColorStop(1, "#2a180c");
  ctx.fillStyle = grd;
  ctx.fillRect(18, 18, 988, 220);
  ctx.strokeStyle = "#ffb347";
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, 968, 200);
  ctx.font = "bold 132px Impact, Haettenschweiler, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.lineWidth = 18;
  ctx.strokeStyle = "#1a0a04";
  ctx.strokeText("NEKOADZ", 512, 132);
  const fill = ctx.createLinearGradient(0, 50, 0, 210);
  fill.addColorStop(0, "#ffe566");
  fill.addColorStop(0.45, "#ff9a1f");
  fill.addColorStop(1, "#ff6a00");
  ctx.fillStyle = fill;
  ctx.fillText("NEKOADZ", 512, 132);
  ctx.fillStyle = "rgba(255, 230, 140, 0.28)";
  ctx.fillText("NEKOADZ", 512, 124);
  return c;
}

function paintSide() {
  const c = makeCanvas(512, 1024);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b1210";
  ctx.fillRect(0, 0, 512, 1024);
  ctx.fillStyle = "#101a18";
  for (let i = 0; i < 80; i += 1) {
    ctx.fillRect((i * 67) % 512, (i * 97) % 1024, 18, 10);
  }
  ctx.fillStyle = "#d6ff4a";
  ctx.beginPath();
  ctx.arc(360, 150, 78, 0.35, Math.PI * 1.55);
  ctx.arc(392, 138, 62, Math.PI * 1.5, 0.4, true);
  ctx.fill();
  const letters = [
    ["N", "#ff9a3c"],
    ["E", "#d6ff4a"],
    ["K", "#5eefd4"],
    ["O", "#ff6ad5"],
    ["A", "#ffe566"],
    ["D", "#8ab4ff"],
    ["Z", "#7dff6a"],
  ];
  ctx.font = "bold 54px Impact, sans-serif";
  ctx.textAlign = "center";
  letters.forEach(function (pair, i) {
    ctx.fillStyle = pair[1];
    ctx.fillText(pair[0], 78, 210 + i * 78);
  });
  function mush(x, y, cap) {
    ctx.fillStyle = "#f4e2c4";
    ctx.fillRect(x + 10, y + 22, 12, 28);
    ctx.fillStyle = cap;
    ctx.beginPath();
    ctx.ellipse(x + 16, y + 20, 24, 16, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = "#fff6";
    ctx.fillRect(x + 10, y + 12, 6, 6);
  }
  mush(300, 280, "#ff6ad5");
  mush(360, 340, "#c084fc");
  mush(250, 390, "#5eefd4");
  ctx.fillStyle = "#7dff6a";
  ctx.beginPath();
  ctx.ellipse(340, 520, 46, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#10140c";
  ctx.fillRect(318, 508, 10, 6);
  ctx.fillRect(348, 508, 10, 6);
  ctx.fillStyle = "#ff9a3c";
  for (let i = 0; i < 7; i += 1) {
    ctx.beginPath();
    ctx.arc(300 + Math.cos(i) * 70, 700 + Math.sin(i * 1.4) * 50, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 ? "#5eefd4" : "#ff6ad5";
  }
  ctx.fillStyle = "#d6ff4a";
  ctx.font = "bold 28px monospace";
  ctx.fillText("SWAMP", 340, 900);
  return c;
}

function paintDeck() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1a1410";
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 900; i += 1) {
    ctx.fillStyle = i % 3 ? "#241c16" : "#2c2218";
    ctx.fillRect((i * 47) % 1024, (i * 29) % 512, 3, 3);
  }
  ctx.strokeStyle = "#5eefd4";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 976, 464);
  ctx.fillStyle = "#d6ff4a";
  ctx.font = "bold 28px monospace";
  ctx.fillText("◀  ▶", 430, 120);
  ctx.fillStyle = "#ff9a3c";
  ctx.fillText("NEKOADZ", 400, 430);
  return c;
}

function paintDoor() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#14110e";
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = "#1d1914";
  ctx.fillRect(36, 36, 440, 440);
  ctx.strokeStyle = "#3a3328";
  ctx.lineWidth = 10;
  ctx.strokeRect(48, 48, 416, 416);
  ctx.fillStyle = "#ff7a1a";
  ctx.fillRect(150, 110, 70, 28);
  ctx.fillRect(292, 110, 70, 28);
  ctx.fillStyle = "#2a2218";
  ctx.fillRect(168, 118, 34, 12);
  ctx.fillRect(310, 118, 34, 12);
  ctx.strokeStyle = "#8a8174";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 300, 28, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#8a8174";
  ctx.fillRect(248, 300, 16, 46);
  return c;
}

function paintBody() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#121614";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 ? "#161c19" : "#101412";
    ctx.fillRect(0, y, 256, 3);
  }
  return c;
}

function curvedScreen(THREE, w, h) {
  const geo = new THREE.PlaneGeometry(w, h, 28, 20);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i) / (w * 0.5);
    const y = pos.getY(i) / (h * 0.5);
    const z = 0.045 * (1 - x * x) * (1 - y * y);
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildCabinet(THREE, screenTex, maps) {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    map: maps.body,
    color: 0xc5d0c6,
    roughness: 0.62,
    metalness: 0.16,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x1a221e,
    roughness: 0.5,
    metalness: 0.28,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x2a3530,
    roughness: 0.38,
    metalness: 0.42,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    map: maps.side,
    roughness: 0.62,
    metalness: 0.12,
  });
  const marqueeMat = new THREE.MeshStandardMaterial({
    map: maps.marquee,
    emissive: 0xff8a1a,
    emissiveMap: maps.marquee,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    metalness: 0.1,
  });
  const deckMat = new THREE.MeshStandardMaterial({
    map: maps.deck,
    roughness: 0.7,
    metalness: 0.08,
  });
  const doorMat = new THREE.MeshStandardMaterial({
    map: maps.door,
    roughness: 0.48,
    metalness: 0.4,
  });

  function box(w, h, d, mat, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
    return mesh;
  }

  box(1.18, 0.1, 0.92, darkMat, 0, 0.05, 0);
  box(1.12, 1.18, 0.86, bodyMat, 0, 0.69, 0);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 1.16), sideMat);
  left.position.set(-0.561, 0.7, 0);
  left.rotation.y = -Math.PI / 2;
  root.add(left);
  const right = left.clone();
  right.position.x = 0.561;
  right.rotation.y = Math.PI / 2;
  root.add(right);

  box(1.14, 1.22, 0.08, trimMat, 0, 1.82, 0.4);
  box(1.16, 0.34, 0.78, darkMat, 0, 2.54, 0.02);
  const marquee = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 0.26), marqueeMat);
  marquee.position.set(0, 2.54, 0.42);
  root.add(marquee);

  const bezel = box(0.98, 0.84, 0.08, darkMat, 0, 1.86, 0.42);
  const screen = new THREE.Mesh(
    curvedScreen(THREE, 0.86, 0.66),
    new THREE.MeshBasicMaterial({ map: screenTex, fog: false, toneMapped: false })
  );
  screen.position.set(0, 1.86, 0.47);
  screen.name = "crt";
  root.add(screen);

  const glass = new THREE.Mesh(
    curvedScreen(THREE, 0.88, 0.68),
    new THREE.MeshBasicMaterial({
      color: 0x9dffe8,
      transparent: true,
      opacity: 0.05,
      depthWrite: false,
      fog: false,
    })
  );
  glass.position.set(0, 1.86, 0.49);
  root.add(glass);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.5), deckMat);
  deck.position.set(0, 1.22, 0.52);
  deck.rotation.x = -0.42;
  deck.castShadow = true;
  deck.receiveShadow = true;
  root.add(deck);

  const stickBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.07, 0.04, 16),
    trimMat
  );
  stickBase.position.set(-0.28, 1.33, 0.56);
  root.add(stickBase);
  const stick = new THREE.Group();
  stick.position.copy(stickBase.position);
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.016, 0.018, 0.16, 12),
    new THREE.MeshStandardMaterial({ color: 0x222826, metalness: 0.6, roughness: 0.3 })
  );
  shaft.position.y = 0.09;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x151918, roughness: 0.35, metalness: 0.2 })
  );
  ball.position.y = 0.18;
  stick.add(shaft, ball);
  root.add(stick);

  const buttonColors = [0xff4d4d, 0xffe566, 0x7dff6a, 0x5eefd4];
  const buttons = [];
  buttonColors.forEach(function (color, i) {
    const btn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.046, 0.048, 0.034, 18),
      new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.42,
        roughness: 0.35,
      })
    );
    btn.position.set(0.1 + (i % 2) * 0.13, 1.34 - Math.floor(i / 2) * 0.015, 0.5 + Math.floor(i / 2) * 0.11);
    btn.userData.restY = btn.position.y;
    root.add(btn);
    buttons.push(btn);
  });

  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.5), doorMat);
  door.position.set(0, 0.52, 0.432);
  root.add(door);

  return {
    root: root,
    screen: screen,
    stick: stick,
    buttons: buttons,
    bezel: bezel,
  };
}

function boot() {
  const figure = document.getElementById("nekoadz-cabinet");
  if (!figure) return;
  const stage = figure.querySelector(".arcade-stage");
  const view = figure.querySelector(".arcade-view");
  const gameCanvas = figure.querySelector(".arcade-game");
  if (!stage || !view || !gameCanvas) return;
  if (prefersReduce() || !hasWebGL()) return;

  import(THREE_URL)
    .then(function (THREE) {
      try {
        start(THREE, figure, stage, view, gameCanvas);
      } catch (err) {
        figure.classList.remove("is-live");
        stage.hidden = true;
      }
    })
    .catch(function () {
      /* Keep the static cabinet image if the CDN is unavailable. */
    });
}

function start(THREE, figure, stage, view, gameCanvas) {
  const game = createNumbaGame(gameCanvas);
  const screenTex = canvasTex(THREE, gameCanvas, true);
  screenTex.magFilter = THREE.NearestFilter;
  screenTex.minFilter = THREE.NearestFilter;
  screenTex.generateMipmaps = false;
  const maps = {
    marquee: canvasTex(THREE, paintMarquee(), false),
    side: canvasTex(THREE, paintSide(), false),
    deck: canvasTex(THREE, paintDeck(), false),
    door: canvasTex(THREE, paintDoor(), false),
    body: canvasTex(THREE, paintBody(), false),
  };

  const renderer = new THREE.WebGLRenderer({
    canvas: view,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x070908, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x070908, 8, 16);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
  const cabinet = buildCabinet(THREE, screenTex, maps);
  scene.add(cabinet.root);

  const hemi = new THREE.HemisphereLight(0xb7e7ff, 0x1a120c, 0.85);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff1d0, 1.45);
  key.position.set(-2.2, 4.2, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xb56bff, 0.55);
  fill.position.set(2.8, 1.6, 1.2);
  scene.add(fill);
  const front = new THREE.DirectionalLight(0xd6ff4a, 0.22);
  front.position.set(0.2, 1.8, 3.6);
  scene.add(front);
  const rim = new THREE.DirectionalLight(0x5eefd4, 0.35);
  rim.position.set(0.2, 2.4, -2.4);
  scene.add(rim);
  const crtGlow = new THREE.PointLight(0x9dff7a, 1.35, 2.4, 2);
  crtGlow.position.set(0, 1.82, 0.72);
  scene.add(crtGlow);
  const marqueeGlow = new THREE.PointLight(0xff9a3c, 0.7, 2.2, 2);
  marqueeGlow.position.set(0, 2.52, 0.7);
  scene.add(marqueeGlow);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(2.4, 32),
    new THREE.MeshStandardMaterial({ color: 0x090c0b, roughness: 0.9, metalness: 0.05 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const target = new THREE.Vector3(0.02, 1.28, 0.08);
  const orbit = {
    yaw: 0.42,
    pitch: 0.06,
    yawGoal: 0.42,
    pitchGoal: 0.06,
    dist: 5.55,
  };
  const pointer = {
    down: false,
    dragged: false,
    x: 0,
    y: 0,
    id: null,
  };
  const keys = { x: 0, y: 0, action: false };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let focused = false;
  let last = performance.now();
  let running = true;

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const mobile = w < 720;
    camera.fov = mobile ? 36 : 31;
    orbit.dist = mobile ? 4.85 : 5.48;
    camera.updateProjectionMatrix();
  }

  function applyCamera() {
    const yaw = orbit.yaw;
    const pitch = orbit.pitch;
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * orbit.dist,
      target.y + Math.sin(pitch) * orbit.dist,
      Math.cos(yaw) * Math.cos(pitch) * orbit.dist
    );
    camera.lookAt(target);
  }

  function hitScreen(clientX, clientY) {
    const rect = view.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObject(cabinet.screen, false);
    if (!hits.length || !hits[0].uv) return null;
    return hits[0].uv;
  }

  function setKeyState() {
    game.setKeys(keys);
  }

  view.addEventListener("pointerdown", function (event) {
    pointer.down = true;
    pointer.dragged = false;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.id = event.pointerId;
    try {
      view.setPointerCapture(event.pointerId);
    } catch (err) {}
    view.focus();
  });

  view.addEventListener("pointermove", function (event) {
    const rect = view.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    if (!pointer.down) {
      orbit.yawGoal = 0.42 + px * 0.16;
      orbit.pitchGoal = 0.06 - py * 0.08;
      return;
    }
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (Math.hypot(dx, dy) > 7) pointer.dragged = true;
    if (!pointer.dragged) return;
    orbit.yawGoal = clamp(orbit.yawGoal - dx * 0.005, -0.42, 0.72);
    orbit.pitchGoal = clamp(orbit.pitchGoal + dy * 0.004, -0.12, 0.28);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });

  function endPointer(event) {
    if (!pointer.down) return;
    pointer.down = false;
    if (pointer.dragged) return;
    const uv = hitScreen(event.clientX, event.clientY);
    if (!uv) return;
    game.pointer(uv.x, 1 - uv.y, true);
    keys.action = true;
    window.setTimeout(function () {
      keys.action = false;
      setKeyState();
    }, 90);
  }

  view.addEventListener("pointerup", endPointer);
  view.addEventListener("pointercancel", function () {
    pointer.down = false;
  });

  view.addEventListener("focus", function () {
    focused = true;
  });
  view.addEventListener("blur", function () {
    focused = false;
    keys.x = 0;
    keys.y = 0;
    keys.action = false;
    setKeyState();
  });

  window.addEventListener("keydown", function (event) {
    if (!focused && game.mode !== "play") return;
    const k = event.key;
    if (k === "ArrowLeft" || k === "a" || k === "A") keys.x = -1;
    else if (k === "ArrowRight" || k === "d" || k === "D") keys.x = 1;
    else if (k === "ArrowUp" || k === "w" || k === "W") keys.y = -1;
    else if (k === "ArrowDown" || k === "s" || k === "S") keys.y = 1;
    else if (k === " " || k === "Enter") {
      keys.action = true;
      if (game.mode !== "play") game.startPlay();
    } else return;
    event.preventDefault();
    setKeyState();
  });

  window.addEventListener("keyup", function (event) {
    const k = event.key;
    if (k === "ArrowLeft" || k === "a" || k === "A") {
      if (keys.x < 0) keys.x = 0;
    } else if (k === "ArrowRight" || k === "d" || k === "D") {
      if (keys.x > 0) keys.x = 0;
    } else if (k === "ArrowUp" || k === "w" || k === "W") {
      if (keys.y < 0) keys.y = 0;
    } else if (k === "ArrowDown" || k === "s" || k === "S") {
      if (keys.y > 0) keys.y = 0;
    } else if (k === " " || k === "Enter") keys.action = false;
    setKeyState();
  });

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    game.tick(dt);
    figure.dataset.mode = game.mode;
    screenTex.needsUpdate = true;

    const input = game.input;
    cabinet.stick.rotation.z = -input.x * 0.38;
    cabinet.stick.rotation.x = input.y * 0.32;
    cabinet.buttons.forEach(function (btn, i) {
      const press = input.action && (i === 2 || game.mode === "play");
      btn.position.y = btn.userData.restY - (press ? 0.012 : 0);
    });

    orbit.yaw += (orbit.yawGoal - orbit.yaw) * Math.min(1, dt * 6);
    orbit.pitch += (orbit.pitchGoal - orbit.pitch) * Math.min(1, dt * 6);
    applyCamera();
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  stage.hidden = false;
  figure.classList.add("is-live");
  resize();
  applyCamera();
  window.addEventListener("resize", resize);
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(resize).observe(stage);
  }
  last = performance.now();
  requestAnimationFrame(frame);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) return;
    if (!running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
