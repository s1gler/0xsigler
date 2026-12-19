import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { createNumbaGame } from "./numba-go-up.js?v=cabinet-glb";

const MODEL_URL = "media/nekoadz/arcade-cabinet.glb";
const DRACO_PATH = "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/";
const LIME = "#d6ff4a";
const TEAL = "#5eefd4";
const INK = "#070908";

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
    return !!(c.getContext("webgl2") || c.getContext("webgl") || c.getContext("experimental-webgl"));
  } catch (err) {
    return false;
  }
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function imageCanvas(image, scale) {
  const w = Math.max(1, Math.round((image.width || image.naturalWidth || 512) * scale));
  const h = Math.max(1, Math.round((image.height || image.naturalHeight || 512) * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingEnabled = scale > 1;
  ctx.drawImage(image, 0, 0, w, h);
  return { canvas: canvas, ctx: ctx };
}

function readPixels(ctx, canvas) {
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function putPixels(ctx, data) {
  ctx.putImageData(data, 0, 0);
}

function copyTextureSettings(THREE, source, canvas, renderer, nearest) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = source ? source.flipY : false;
  if (source) {
    tex.wrapS = source.wrapS;
    tex.wrapT = source.wrapT;
    tex.repeat.copy(source.repeat);
    tex.offset.copy(source.offset);
    tex.rotation = source.rotation;
    tex.center.copy(source.center);
    tex.channel = source.channel;
  }
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  tex.anisotropy = maxAniso;
  if (nearest) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
  } else {
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
  }
  tex.needsUpdate = true;
  return tex;
}

function paintSides(image) {
  const pack = imageCanvas(image, 2);
  const data = readPixels(pack.ctx, pack.canvas);
  const pix = data.data;
  const w = pack.canvas.width;
  const h = pack.canvas.height;
  for (let i = 0; i < pix.length; i += 4) {
    const r = pix[i];
    const g = pix[i + 1];
    const b = pix[i + 2];
    const x = (i / 4) % w;
    const y = (i / 4) / w | 0;
    const pink = r > 140 && b > 100 && g < 210 && r > g + 8;
    const red = r > 130 && g < 110 && b < 110;
    if (!pink && !red) continue;
    const grain = ((x * 13 + y * 7) % 17) / 17;
    const speckle = (x * 3 + y * 5) % 47 === 0;
    pix[i] = speckle ? 94 : 12 + grain * 8;
    pix[i + 1] = speckle ? 239 : 16 + grain * 7;
    pix[i + 2] = speckle ? 212 : 14 + grain * 6;
  }
  putPixels(pack.ctx, data);

  function motif(x0, y0, x1, y1, turn) {
    const sx = 2;
    pack.ctx.save();
    pack.ctx.beginPath();
    pack.ctx.rect(x0 * sx, y0 * sx, (x1 - x0) * sx, (y1 - y0) * sx);
    pack.ctx.clip();
    const iw = (x1 - x0) * sx;
    const ih = (y1 - y0) * sx;
    pack.ctx.translate((x0 + (x1 - x0) / 2) * sx, (y0 + (y1 - y0) / 2) * sx);
    pack.ctx.rotate(turn);
    pack.ctx.scale(-1, 1);
    pack.ctx.translate(-iw / 2, -ih / 2);
    pack.ctx.strokeStyle = TEAL;
    pack.ctx.globalAlpha = 0.9;
    pack.ctx.lineWidth = 3;
    pack.ctx.beginPath();
    pack.ctx.arc(iw * 0.22, ih * 0.24, 28, 0.45, Math.PI * 1.5);
    pack.ctx.stroke();
    pack.ctx.fillStyle = LIME;
    pack.ctx.font = "700 36px Impact, Haettenschweiler, sans-serif";
    pack.ctx.textAlign = "center";
    pack.ctx.textBaseline = "middle";
    pack.ctx.fillText("NEKOADZ", iw / 2, ih * 0.5);
    for (let n = 0; n < 6; n += 1) {
      const tx = 24 + (n % 3) * 36;
      const ty = ih * 0.72 + (n > 2 ? 26 : 0);
      pack.ctx.fillStyle = n % 2 ? TEAL : LIME;
      pack.ctx.fillRect(tx, ty, 18, 12);
      pack.ctx.fillStyle = INK;
      pack.ctx.fillRect(tx + 3, ty + 3, 4, 2);
      pack.ctx.fillRect(tx + 11, ty + 3, 4, 2);
    }
    pack.ctx.restore();
  }

  motif(152, 199, 428, 335, 0);
  motif(153, 337, 428, 472, 0);
  return pack.canvas;
}

function paintBody(image) {
  const pack = imageCanvas(image, 4);
  const data = readPixels(pack.ctx, pack.canvas);
  const pix = data.data;
  const w = pack.canvas.width;
  for (let i = 0; i < pix.length; i += 4) {
    const r = pix[i];
    const g = pix[i + 1];
    const b = pix[i + 2];
    const x = (i / 4) % w;
    const y = (i / 4) / w | 0;
    const lum = (r * 0.3 + g * 0.5 + b * 0.2) / 255;
    const grain = ((x * 17 + y * 9) % 23) / 23;
    const tone = clamp(lum * 0.42 + grain * 0.04, 0.03, 0.55);
    pix[i] = Math.round(7 + tone * 28);
    pix[i + 1] = Math.round(9 + tone * 34);
    pix[i + 2] = Math.round(8 + tone * 30);
  }
  putPixels(pack.ctx, data);

  function marquee(x, y, bw, bh) {
    const sx = 4;
    pack.ctx.save();
    pack.ctx.translate((x + bw / 2) * sx, (y + bh / 2) * sx);
    pack.ctx.scale(1, -1);
    pack.ctx.translate((-bw / 2) * sx, (-bh / 2) * sx);
    const rw = bw * sx;
    const rh = bh * sx;
    const glow = pack.ctx.createLinearGradient(0, 0, rw, 0);
    glow.addColorStop(0, "#0e2420");
    glow.addColorStop(0.5, "#12302a");
    glow.addColorStop(1, "#0e2420");
    pack.ctx.fillStyle = glow;
    pack.ctx.fillRect(0, 0, rw, rh);
    pack.ctx.fillStyle = LIME;
    pack.ctx.font = "700 " + Math.max(18, Math.round(rh * 0.72)) + "px Impact, Haettenschweiler, sans-serif";
    pack.ctx.textAlign = "center";
    pack.ctx.textBaseline = "middle";
    pack.ctx.shadowColor = TEAL;
    pack.ctx.shadowBlur = Math.max(4, rh * 0.35);
    pack.ctx.fillText("NEKOADZ", rw / 2, rh / 2);
    pack.ctx.restore();
  }

  marquee(14, 78, 86, 18);
  return pack.canvas;
}

function paintEmissive(image, hotRects) {
  const pack = imageCanvas(image, 4);
  const data = readPixels(pack.ctx, pack.canvas);
  const pix = data.data;
  const w = pack.canvas.width;
  const h = pack.canvas.height;
  for (let i = 0; i < pix.length; i += 4) {
    pix[i] = 0;
    pix[i + 1] = 0;
    pix[i + 2] = 0;
  }
  putPixels(pack.ctx, data);
  hotRects.forEach(function (rect) {
    const sx = 4;
    pack.ctx.save();
    pack.ctx.translate((rect.x + rect.w / 2) * sx, (rect.y + rect.h / 2) * sx);
    pack.ctx.rotate(Math.PI);
    pack.ctx.translate((-rect.w / 2) * sx, (-rect.h / 2) * sx);
    const grd = pack.ctx.createLinearGradient(0, 0, rect.w * sx, 0);
    grd.addColorStop(0, "#0b3a32");
    grd.addColorStop(0.5, "#d6ff4a");
    grd.addColorStop(1, "#1a6a5c");
    pack.ctx.fillStyle = grd;
    pack.ctx.fillRect(rect.w * sx * 0.08, rect.h * sx * 0.2, rect.w * sx * 0.84, rect.h * sx * 0.6);
    pack.ctx.restore();
  });
  return pack.canvas;
}

function recolorControls(image, mode) {
  const pack = imageCanvas(image, 2);
  const data = readPixels(pack.ctx, pack.canvas);
  const pix = data.data;
  for (let i = 0; i < pix.length; i += 4) {
    const r = pix[i];
    const g = pix[i + 1];
    const b = pix[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = (r + g + b) / 3;
    const sat = max - min;
    if (sat < 28) {
      const metal = lum * (mode === "stick" ? 0.28 : 0.22);
      pix[i] = metal;
      pix[i + 1] = metal + 2;
      pix[i + 2] = metal + 1;
      continue;
    }
    let hue = 0;
    if (max === r) hue = ((g - b) / sat) % 6;
    else if (max === g) hue = (b - r) / sat + 2;
    else hue = (r - g) / sat + 4;
    hue = (hue * 60 + 360) % 360;
    const lime = hue < 80 || hue > 300;
    const target = lime ? [214, 255, 74] : [94, 239, 212];
    const shade = clamp(lum / 140, 0.65, 1.35);
    pix[i] = clamp(target[0] * shade, 0, 255);
    pix[i + 1] = clamp(target[1] * shade, 0, 255);
    pix[i + 2] = clamp(target[2] * shade, 0, 255);
  }
  putPixels(pack.ctx, data);
  return pack.canvas;
}

function darkenMetal(image, lift) {
  const pack = imageCanvas(image, 1);
  const data = readPixels(pack.ctx, pack.canvas);
  const pix = data.data;
  for (let i = 0; i < pix.length; i += 4) {
    const lum = (pix[i] + pix[i + 1] + pix[i + 2]) / 3;
    const v = lum * 0.34 + lift;
    pix[i] = v;
    pix[i + 1] = v + 2;
    pix[i + 2] = v + 1;
  }
  putPixels(pack.ctx, data);
  return pack.canvas;
}

function makeScreenCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  return canvas;
}

function paintScreen(screenCanvas, gameCanvas) {
  const ctx = screenCanvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#050705";
  ctx.fillRect(0, 0, 1024, 1024);
  const x = 8;
  const y = 8;
  const rw = 1008;
  const rh = Math.round((322 / 512) * 1024) - 16;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, rw, rh);
  ctx.clip();
  ctx.translate(x, y + rh);
  ctx.scale(1, -1);
  const scale = Math.min(rw / gameCanvas.width, rh / gameCanvas.height);
  const dw = Math.round(gameCanvas.width * scale);
  const dh = Math.round(gameCanvas.height * scale);
  const ox = Math.round((rw - dw) / 2);
  const oy = Math.round((rh - dh) / 2);
  ctx.fillStyle = "#050705";
  ctx.fillRect(0, 0, rw, rh);
  ctx.drawImage(gameCanvas, ox, oy, dw, dh);
  ctx.restore();
  ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
  for (let row = y; row < y + rh; row += 3) ctx.fillRect(x, row, rw, 1);
  const vg = ctx.createRadialGradient(x + rw / 2, y + rh / 2, rh * 0.2, x + rw / 2, y + rh / 2, rh * 0.72);
  vg.addColorStop(0, "rgba(94, 239, 212, 0)");
  vg.addColorStop(1, "rgba(0, 0, 0, 0.38)");
  ctx.fillStyle = vg;
  ctx.fillRect(x, y, rw, rh);
}

function retintMaterial(THREE, material, canvas, renderer, opts) {
  const map = copyTextureSettings(THREE, material.map, canvas, renderer, false);
  material.map = map;
  if (opts.emissiveCanvas) {
    material.emissiveMap = copyTextureSettings(THREE, material.emissiveMap || material.map, opts.emissiveCanvas, renderer, false);
    material.emissive = new THREE.Color(opts.emissive || "#ffffff");
    material.emissiveIntensity = opts.emissiveIntensity == null ? 1 : opts.emissiveIntensity;
  } else if (opts.clearEmissive) {
    material.emissive = new THREE.Color(0x000000);
    material.emissiveIntensity = 0;
    material.emissiveMap = null;
  }
  if (opts.roughness != null) material.roughness = opts.roughness;
  if (opts.metalness != null) material.metalness = opts.metalness;
  if (opts.color) material.color = new THREE.Color(opts.color);
  material.envMapIntensity = opts.env == null ? 1 : opts.env;
  material.needsUpdate = true;
  return map;
}

function buildStudio(THREE) {
  const room = new THREE.Scene();
  const shell = new THREE.Mesh(
    new THREE.BoxGeometry(14, 8, 14),
    new THREE.MeshStandardMaterial({ color: 0x101614, roughness: 0.92, metalness: 0, side: THREE.BackSide })
  );
  room.add(shell);
  function softbox(color, width, height, intensity, x, y, z) {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: intensity,
        roughness: 1,
        metalness: 0,
        side: THREE.DoubleSide,
      })
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 1.1, 0);
    room.add(mesh);
  }
  softbox(0xfff6e8, 4.2, 2.2, 6, -1.6, 3.4, 3.4);
  softbox(0x5eefd4, 0.45, 2.8, 8, 3.4, 1.6, -0.4);
  softbox(0xd6ff4a, 0.4, 2.4, 5, -3.3, 1.5, 0.6);
  softbox(0x9ad7ff, 2.4, 0.4, 3, 0, 3.7, 0.2);
  return room;
}

function boot() {
  const figure = document.getElementById("nekoadz-cabinet");
  if (!figure) return;
  const stage = figure.querySelector(".arcade-stage");
  const view = figure.querySelector(".arcade-view");
  const gameCanvas = figure.querySelector(".arcade-game");
  if (!stage || !view || !gameCanvas) return;
  if (prefersReduce() || !hasWebGL()) return;

  start(figure, stage, view, gameCanvas).catch(function () {
    figure.classList.remove("is-live");
    stage.hidden = true;
  });
}

function start(figure, stage, view, gameCanvas) {
  const game = createNumbaGame(gameCanvas);
  const renderer = new THREE.WebGLRenderer({
    canvas: view,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x070908, 1);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070908);
  scene.fog = new THREE.Fog(0x070908, 7.5, 14);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(buildStudio(THREE), 0.04).texture;
  scene.environment = env;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 40);
  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath(DRACO_PATH);
  loader.setDRACOLoader(draco);

  return new Promise(function (resolve, reject) {
    loader.load(MODEL_URL, function (gltf) {
      try {
        mount(gltf, renderer, scene, camera, figure, stage, view, game, gameCanvas);
        resolve();
      } catch (err) {
        reject(err);
      }
    }, undefined, reject);
  });
}

function mount(gltf, renderer, scene, camera, figure, stage, view, game, gameCanvas) {
  const root = gltf.scene;
  const byName = {};
  root.traverse(function (obj) {
    if (obj.name) byName[obj.name] = obj;
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  const body = byName.Body_Body_0;
  const sides = byName.SidePanels_BodyLateral_0;
  const buttons = byName.RightButtons_Buttons_0;
  const stick = byName.RightStick_Stick_0;
  const glass = byName.Screen_Glass_0;
  const screen = byName.Screen_Screen_0;
  const coin = byName.CoinPlate_BodyMetal_0;
  const ficheiro = byName.FicheiroL_FicheiroBody_0;
  const speaker = byName["Plane.001_Speaker_0"];
  const fan = byName.FanSupport_Fan_0;
  const lock = byName["MaintenanceDoor.001_KeyLockMetal_0"];

  if (!body || !sides || !screen || !glass || !buttons || !stick) {
    throw new Error("Cabinet mesh is missing expected parts.");
  }

  retintMaterial(THREE, body.material, paintBody(body.material.map.image), renderer, {
    emissiveCanvas: paintEmissive(body.material.emissiveMap ? body.material.emissiveMap.image : body.material.map.image, [
      { x: 14, y: 78, w: 86, h: 18 },
    ]),
    emissive: "#ffffff",
    emissiveIntensity: 1.35,
    roughness: 0.62,
    metalness: 0.18,
    color: "#ffffff",
    env: 0.85,
  });

  retintMaterial(THREE, sides.material, paintSides(sides.material.map.image), renderer, {
    clearEmissive: true,
    roughness: 0.48,
    metalness: 0.12,
    color: "#ffffff",
    env: 0.7,
  });

  retintMaterial(THREE, buttons.material, recolorControls(buttons.material.map.image, "buttons"), renderer, {
    emissiveCanvas: recolorControls(buttons.material.emissiveMap ? buttons.material.emissiveMap.image : buttons.material.map.image, "buttons"),
    emissiveIntensity: 1.15,
    roughness: 0.22,
    metalness: 0.62,
    env: 1.35,
  });

  retintMaterial(THREE, stick.material, recolorControls(stick.material.map.image, "stick"), renderer, {
    emissiveCanvas: recolorControls(stick.material.emissiveMap ? stick.material.emissiveMap.image : stick.material.map.image, "stick"),
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.7,
    env: 1.2,
  });

  [coin, ficheiro, speaker, fan, lock].forEach(function (part) {
    if (!part || !part.material || !part.material.map) return;
    const metal = part === coin || part === lock;
    retintMaterial(THREE, part.material, darkenMetal(part.material.map.image, metal ? 18 : 8), renderer, {
      clearEmissive: true,
      roughness: metal ? 0.32 : 0.55,
      metalness: metal ? 0.86 : 0.45,
      env: metal ? 1.3 : 0.8,
    });
  });

  const screenCanvas = makeScreenCanvas();
  paintScreen(screenCanvas, gameCanvas);
  const screenMap = copyTextureSettings(THREE, screen.material.map, screenCanvas, renderer, false);
  screen.material.map = screenMap;
  screen.material.emissiveMap = screenMap;
  screen.material.emissive = new THREE.Color("#ffffff");
  screen.material.emissiveIntensity = 1.65;
  screen.material.roughness = 0.42;
  screen.material.metalness = 0;
  screen.material.envMapIntensity = 0.25;
  screen.material.toneMapped = false;
  screen.material.needsUpdate = true;
  screen.castShadow = false;

  const glassMat = glass.material;
  glassMat.color = new THREE.Color("#d7fff4");
  glassMat.roughness = 0.08;
  glassMat.metalness = 0.04;
  glassMat.transparent = true;
  glassMat.opacity = 0.22;
  glassMat.envMapIntensity = 1.6;
  glassMat.depthWrite = false;
  if ("transmission" in glassMat) {
    glassMat.transmission = 0.86;
    glassMat.thickness = 0.35;
    glassMat.ior = 1.45;
    glassMat.opacity = 1;
  }
  glassMat.needsUpdate = true;
  glass.castShadow = false;
  glass.raycast = function () {};

  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(root);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  const fit = 2.45 / size.y;
  root.scale.setScalar(fit);
  root.position.set(-center.x * fit, -bounds.min.y * fit, -center.z * fit);
  scene.add(root);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(3.2, 64),
    new THREE.MeshStandardMaterial({
      color: 0x0c100e,
      roughness: 0.72,
      metalness: 0.18,
      envMapIntensity: 0.28,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  scene.add(floor);

  const hemi = new THREE.HemisphereLight(0xc9ddd4, 0x070908, 0.28);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff3df, 2.15);
  key.position.set(-2.4, 4.6, 3.1);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 0.4;
  key.shadow.camera.far = 12;
  key.shadow.camera.left = -2.2;
  key.shadow.camera.right = 2.2;
  key.shadow.camera.top = 2.6;
  key.shadow.camera.bottom = -0.4;
  key.shadow.bias = -0.00035;
  scene.add(key);
  const tealRim = new THREE.DirectionalLight(0x5eefd4, 0.85);
  tealRim.position.set(2.8, 2.2, -2.4);
  scene.add(tealRim);
  const limeRim = new THREE.DirectionalLight(0xd6ff4a, 0.32);
  limeRim.position.set(-2.8, 2.1, -1.8);
  scene.add(limeRim);

  root.updateMatrixWorld(true);
  const screenBox = new THREE.Box3().setFromObject(screen);
  const screenCenter = screenBox.getCenter(new THREE.Vector3());
  const normal = new THREE.Vector3();
  const geoN = screen.geometry.attributes.normal;
  normal.set(geoN.getX(0), geoN.getY(0), geoN.getZ(0)).transformDirection(screen.matrixWorld);
  if (normal.z < 0) normal.negate();
  const crt = new THREE.PointLight(0xb6ff8a, 1.35, 1.35, 2);
  crt.position.copy(screenCenter).add(normal.clone().multiplyScalar(0.22));
  scene.add(crt);
  const coinBox = coin ? new THREE.Box3().setFromObject(coin) : null;
  if (coinBox) {
    const slot = new THREE.PointLight(0xd6ff4a, 1.4, 0.7, 2);
    slot.position.copy(coinBox.getCenter(new THREE.Vector3()));
    slot.position.z += 0.08;
    scene.add(slot);
  }

  const target = new THREE.Vector3(0, 1.22, 0);
  const orbit = { yaw: 0.72, pitch: 0.06, yawGoal: 0.72, pitchGoal: 0.06, dist: 5.35 };
  const pointer = { down: false, dragged: false, x: 0, y: 0 };
  const keys = { x: 0, y: 0, action: false };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let focused = false;
  let last = performance.now();
  let running = true;
  const stickRest = stick.rotation.clone();
  const buttonRest = buttons.position.clone();

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const mobile = w < 720;
    camera.fov = mobile ? 32 : 26;
    orbit.dist = mobile ? 5.55 : 5.35;
    camera.updateProjectionMatrix();
  }

  function applyCamera() {
    camera.position.set(
      Math.sin(orbit.yaw) * Math.cos(orbit.pitch) * orbit.dist,
      target.y + Math.sin(orbit.pitch) * orbit.dist,
      Math.cos(orbit.yaw) * Math.cos(orbit.pitch) * orbit.dist
    );
    camera.lookAt(target);
  }

  function hitScreen(clientX, clientY) {
    const rect = view.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObject(screen, false);
    if (!hits.length || !hits[0].uv) return null;
    return hits[0].uv;
  }

  view.addEventListener("pointerdown", function (event) {
    pointer.down = true;
    pointer.dragged = false;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    try { view.setPointerCapture(event.pointerId); } catch (err) {}
    view.focus();
  });
  view.addEventListener("pointermove", function (event) {
    const rect = view.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    if (!pointer.down) {
      orbit.yawGoal = 0.72 + px * 0.12;
      orbit.pitchGoal = 0.06 - py * 0.06;
      return;
    }
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (Math.hypot(dx, dy) > 7) pointer.dragged = true;
    if (!pointer.dragged) return;
    orbit.yawGoal = clamp(orbit.yawGoal - dx * 0.005, 0.15, 1.25);
    orbit.pitchGoal = clamp(orbit.pitchGoal + dy * 0.004, -0.08, 0.28);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  function endPointer(event) {
    if (!pointer.down) return;
    pointer.down = false;
    if (pointer.dragged) return;
    const uv = hitScreen(event.clientX, event.clientY);
    if (!uv) return;
    const contentV = (322 / 512);
    const localV = clamp((1 - uv.y) / contentV, 0, 1);
    game.pointer(uv.x, localV, true);
    keys.action = true;
    window.setTimeout(function () { keys.action = false; game.setKeys(keys); }, 90);
  }
  view.addEventListener("pointerup", endPointer);
  view.addEventListener("pointercancel", function () { pointer.down = false; });
  view.addEventListener("focus", function () { focused = true; });
  view.addEventListener("blur", function () {
    focused = false;
    keys.x = 0;
    keys.y = 0;
    keys.action = false;
    game.setKeys(keys);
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
    game.setKeys(keys);
  });
  window.addEventListener("keyup", function (event) {
    const k = event.key;
    if ((k === "ArrowLeft" || k === "a" || k === "A") && keys.x < 0) keys.x = 0;
    else if ((k === "ArrowRight" || k === "d" || k === "D") && keys.x > 0) keys.x = 0;
    else if ((k === "ArrowUp" || k === "w" || k === "W") && keys.y < 0) keys.y = 0;
    else if ((k === "ArrowDown" || k === "s" || k === "S") && keys.y > 0) keys.y = 0;
    else if (k === " " || k === "Enter") keys.action = false;
    game.setKeys(keys);
  });

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    game.tick(dt);
    figure.dataset.mode = game.mode;
    paintScreen(screenCanvas, gameCanvas);
    screenMap.needsUpdate = true;
    const input = game.input;
    stick.rotation.x = stickRest.x + input.y * 0.35;
    stick.rotation.z = stickRest.z - input.x * 0.4;
    const press = input.action ? 0.012 * fit : 0;
    buttons.position.copy(buttonRest);
    buttons.position.y -= press;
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
  if (typeof ResizeObserver === "function") new ResizeObserver(resize).observe(stage);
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
