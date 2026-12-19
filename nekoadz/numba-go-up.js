const W = 320;
const H = 240;
const HI_KEY = "nekoadz-cabinet-hi";

const PALETTE = [
  "#d6ff4a",
  "#5eefd4",
  "#7dff6a",
  "#ffe566",
  "#ff9a3c",
  "#ff6ad5",
  "#8ab4ff",
  "#c084fc",
  "#f4f7c8",
  "#ff5d6c",
];

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function rand(a, b) {
  return a + Math.random() * (b - a);
}

function readHi() {
  try {
    const n = Number(localStorage.getItem(HI_KEY));
    return Number.isFinite(n) && n > 0 ? n : 2433;
  } catch (err) {
    return 2433;
  }
}

function writeHi(n) {
  try {
    localStorage.setItem(HI_KEY, String(Math.floor(n)));
  } catch (err) {
    /* High score stays in memory for this visit. */
  }
}

function formatScore(n) {
  const v = Math.max(0, n);
  if (v >= 1000) return v.toFixed(v >= 10000 ? 0 : 1);
  return v.toFixed(v < 10 ? 1 : 0);
}

function drawPixelToad(ctx, x, y, scale, color, blink, facing) {
  const s = scale;
  const px = Math.round(x);
  const py = Math.round(y);
  ctx.fillStyle = color;
  ctx.fillRect(px + 2 * s, py + 1 * s, 6 * s, 2 * s);
  ctx.fillRect(px + 1 * s, py + 3 * s, 8 * s, 4 * s);
  ctx.fillRect(px + 2 * s, py + 7 * s, 6 * s, 2 * s);
  ctx.fillRect(px + 1 * s, py + 8 * s, 2 * s, 2 * s);
  ctx.fillRect(px + 7 * s, py + 8 * s, 2 * s, 2 * s);
  ctx.fillStyle = "#10140c";
  if (!blink) {
    const eye = facing < 0 ? 2 : 5;
    ctx.fillRect(px + eye * s, py + 3 * s, 2 * s, 1 * s);
    ctx.fillRect(px + (eye === 2 ? 6 : 3) * s, py + 3 * s, 1 * s, 1 * s);
  } else {
    ctx.fillRect(px + 3 * s, py + 4 * s, 4 * s, 1 * s);
  }
  ctx.fillRect(px + 3 * s, py + 6 * s, 4 * s, 1 * s);
  ctx.fillStyle = "#ff6b6b";
  ctx.fillRect(px + 2 * s, py + 5 * s, 1 * s, 1 * s);
  ctx.fillRect(px + 7 * s, py + 5 * s, 1 * s, 1 * s);
}

function makeToad(opts) {
  return {
    x: opts.x,
    y: opts.y,
    vx: opts.vx || 0,
    vy: opts.vy || 0,
    idle: !!opts.idle,
    color: opts.color || PALETTE[(Math.random() * PALETTE.length) | 0],
    scale: opts.scale || 2,
    phase: Math.random() * Math.PI * 2,
    blink: 0,
    king: !!opts.king,
  };
}

export function createNumbaGame(canvas) {
  const ctx = canvas.getContext("2d", { alpha: false });
  canvas.width = W;
  canvas.height = H;
  ctx.imageSmoothingEnabled = false;

  const state = {
    mode: "attract",
    score: 0,
    high: readHi(),
    peak: 1,
    combo: 1,
    comboUntil: 0,
    croak: 0,
    needed: 5,
    time: 0,
    roundLeft: 45,
    flash: 0,
    callout: "",
    calloutUntil: 0,
    cursor: { x: 160, y: 140 },
    keys: { x: 0, y: 0, action: false },
    actionLatch: false,
    toads: [],
    flies: [],
    pops: [],
    attractClock: 0,
    demoAction: 0,
  };

  function spawnSwarm(count) {
    state.toads = [];
    for (let i = 0; i < count; i += 1) {
      state.toads.push(
        makeToad({
          x: rand(24, W - 40),
          y: rand(48, H - 36),
          idle: Math.random() < 0.45,
          vx: rand(-28, 28),
          vy: rand(-22, 22),
        })
      );
    }
  }

  function spawnFlies(count) {
    state.flies = [];
    for (let i = 0; i < count; i += 1) {
      state.flies.push({
        x: rand(16, W - 16),
        y: rand(44, H - 20),
        p: Math.random() * Math.PI * 2,
      });
    }
  }

  function resetAttract() {
    state.mode = "attract";
    state.score = 1860 + Math.random() * 400;
    state.peak = 12;
    state.combo = 8;
    state.croak = 18;
    state.needed = 5;
    state.time = 0;
    state.roundLeft = 45;
    state.callout = "";
    spawnSwarm(22);
    spawnFlies(7);
    state.cursor.x = 160;
    state.cursor.y = 140;
  }

  function startPlay() {
    state.mode = "play";
    state.score = 0;
    state.peak = 1;
    state.combo = 1;
    state.comboUntil = 0;
    state.croak = 0;
    state.needed = 5;
    state.time = 0;
    state.roundLeft = 45;
    state.flash = 0.4;
    state.callout = "CROAK";
    state.calloutUntil = 0.9;
    spawnSwarm(16);
    spawnFlies(8);
    state.cursor.x = 160;
    state.cursor.y = 140;
  }

  function endRound() {
    state.mode = "over";
    if (state.score > state.high) {
      state.high = state.score;
      writeHi(state.high);
    }
    state.callout = "NUMBA UP";
    state.calloutUntil = 99;
  }

  function addScore(amount, x, y, label) {
    const gained = amount * state.combo;
    state.score += gained;
    if (state.score > state.high) state.high = state.score;
    state.pops.push({
      x: x,
      y: y,
      text: label || "+" + Math.round(gained),
      life: 0.8,
    });
  }

  function bumpCombo() {
    const now = state.time;
    if (now <= state.comboUntil) state.combo = Math.min(24, state.combo + 1);
    else state.combo = 1;
    state.comboUntil = now + 0.69;
    if (state.combo > state.peak) state.peak = state.combo;
  }

  function croakAt(x, y) {
    const hit = [];
    for (let i = 0; i < state.toads.length; i += 1) {
      const t = state.toads[i];
      const dx = t.x + 8 - x;
      const dy = t.y + 8 - y;
      if (dx * dx + dy * dy < 34 * 34) hit.push(t);
    }
    if (!hit.length) {
      if (state.score >= 69 && state.toads.length < 36) {
        state.score -= 69;
        state.toads.push(
          makeToad({
            x: clamp(x - 8, 12, W - 28),
            y: clamp(y - 8, 44, H - 28),
            idle: false,
            vx: rand(-40, 40),
            vy: rand(-30, 30),
          })
        );
        state.pops.push({ x: x, y: y, text: "-69", life: 0.7 });
      }
      return { moved: false, action: true };
    }
    bumpCombo();
    let idleN = 0;
    for (let i = 0; i < hit.length; i += 1) {
      const t = hit[i];
      if (t.idle) idleN += 1;
      t.idle = false;
      t.vx = rand(-50, 50);
      t.vy = rand(-40, 40);
    }
    const n = hit.length;
    let name = "";
    if (n >= 8) name = "SLUDGE";
    else if (n >= 6) name = "HYPE";
    else if (n >= 4) name = "VIBE";
    else if (n >= 2) name = "CROAK";
    if (name) {
      state.callout = name + (n >= 6 ? " XL" : "");
      state.calloutUntil = state.time + 0.85;
    }
    state.croak += idleN || 1;
    state.needed = Math.max(0, 5 - (state.croak % 6));
    addScore(18 * n * n, x, y - 10, name ? name : "+" + Math.round(18 * n * n * state.combo));
    state.flash = 0.18;
    return { moved: false, action: true };
  }

  function nearestIdle() {
    let best = null;
    let bestD = 1e9;
    for (let i = 0; i < state.toads.length; i += 1) {
      const t = state.toads[i];
      if (!t.idle) continue;
      const d = (t.x - state.cursor.x) ** 2 + (t.y - state.cursor.y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = t;
      }
    }
    return best;
  }

  function tickAttract(dt) {
    state.attractClock += dt;
    const target = nearestIdle() || state.toads[(state.attractClock * 3) % state.toads.length | 0];
    if (target) {
      state.cursor.x += (target.x + 8 - state.cursor.x) * Math.min(1, dt * 3.2);
      state.cursor.y += (target.y + 8 - state.cursor.y) * Math.min(1, dt * 3.2);
    }
    state.demoAction = 0;
    if (state.attractClock > 0.85) {
      state.attractClock = 0;
      croakAt(state.cursor.x, state.cursor.y);
      state.demoAction = 1;
    }
    if (state.score > 4200) state.score = 2100 + Math.random() * 200;
  }

  function tickPlay(dt) {
    state.roundLeft -= dt;
    const speed = 118;
    let mx = state.keys.x;
    let my = state.keys.y;
    if (mx || my) {
      const len = Math.hypot(mx, my) || 1;
      state.cursor.x = clamp(state.cursor.x + (mx / len) * speed * dt, 10, W - 10);
      state.cursor.y = clamp(state.cursor.y + (my / len) * speed * dt, 36, H - 10);
    }
    if (state.keys.action && !state.actionLatch) {
      croakAt(state.cursor.x, state.cursor.y);
      state.actionLatch = true;
    }
    if (!state.keys.action) state.actionLatch = false;
    if (state.time > state.comboUntil) state.combo = 1;
    if (state.roundLeft <= 0) endRound();
  }

  function tickWorld(dt) {
    for (let i = 0; i < state.toads.length; i += 1) {
      const t = state.toads[i];
      t.phase += dt * 6;
      t.blink -= dt;
      if (t.blink <= 0 && Math.random() < 0.01) t.blink = 0.12;
      if (t.idle) continue;
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      if (t.x < 8 || t.x > W - 28) t.vx *= -1;
      if (t.y < 40 || t.y > H - 28) t.vy *= -1;
      t.x = clamp(t.x, 8, W - 28);
      t.y = clamp(t.y, 40, H - 28);
      if (Math.random() < dt * 0.35) t.idle = true;
      if (state.mode !== "attract") {
        state.score += dt * 3.4 * state.combo;
      } else {
        state.score += dt * 8;
      }
    }
    for (let i = state.flies.length - 1; i >= 0; i -= 1) {
      const f = state.flies[i];
      f.p += dt * 7;
      f.x += Math.cos(f.p) * 18 * dt;
      f.y += Math.sin(f.p * 1.3) * 12 * dt;
      for (let j = 0; j < state.toads.length; j += 1) {
        const t = state.toads[j];
        if (t.idle) continue;
        const dx = t.x + 8 - f.x;
        const dy = t.y + 8 - f.y;
        if (dx * dx + dy * dy < 14 * 14) {
          if (state.mode !== "attract") addScore(12, f.x, f.y, "+FLY");
          state.flies[i] = {
            x: rand(16, W - 16),
            y: rand(44, H - 20),
            p: Math.random() * Math.PI * 2,
          };
          if (state.toads.length < 34 && Math.random() < 0.45) {
            state.toads.push(
              makeToad({
                x: t.x,
                y: t.y,
                idle: false,
                vx: rand(-36, 36),
                vy: rand(-28, 28),
              })
            );
          }
          break;
        }
      }
    }
    for (let i = state.pops.length - 1; i >= 0; i -= 1) {
      state.pops[i].life -= dt;
      state.pops[i].y -= 18 * dt;
      if (state.pops[i].life <= 0) state.pops.splice(i, 1);
    }
    if (state.flash > 0) state.flash -= dt;
  }

  function drawHud() {
    ctx.fillStyle = "#050705";
    ctx.fillRect(0, 0, W, 34);
    ctx.fillStyle = "#d6ff4a";
    ctx.font = "bold 18px monospace";
    ctx.fillText(formatScore(state.score), 10, 17);
    ctx.fillStyle = "#5eefd4";
    ctx.font = "11px monospace";
    ctx.fillText("HI " + formatScore(state.high), 10, 29);
    ctx.fillStyle = "#d6ff4a";
    ctx.fillText("PEAK x" + state.peak, 118, 14);
    ctx.fillStyle = "#ffe566";
    ctx.fillText("CROAK " + state.croak, 118, 28);
    ctx.fillStyle = "#ff9a3c";
    ctx.fillText("NEED " + state.needed, 214, 14);
    ctx.fillStyle = "#c3d4c9";
    const clock = state.mode === "play" ? Math.max(0, Math.ceil(state.roundLeft)) : "DEMO";
    ctx.fillText(String(clock), 214, 28);
    ctx.fillStyle = "#5eefd4";
    ctx.fillText("x" + state.combo, 286, 20);
  }

  function draw() {
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#07110c";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#0c1c14";
    for (let y = 36; y < H; y += 8) {
      for (let x = 0; x < W; x += 8) {
        if (((x + y) / 8) % 2 === 0) ctx.fillRect(x, y, 8, 8);
      }
    }
    ctx.fillStyle = "#123024";
    ctx.fillRect(0, H - 10, W, 10);

    for (let i = 0; i < state.flies.length; i += 1) {
      const f = state.flies[i];
      ctx.fillStyle = "#f4f7c8";
      ctx.fillRect(Math.round(f.x), Math.round(f.y), 2, 2);
    }

    const ordered = state.toads.slice().sort(function (a, b) {
      return a.y - b.y;
    });
    for (let i = 0; i < ordered.length; i += 1) {
      const t = ordered[i];
      const bob = t.idle ? 0 : Math.sin(t.phase) * 1.2;
      drawPixelToad(ctx, t.x, t.y + bob, t.scale, t.color, t.blink > 0, t.vx);
    }

    ctx.strokeStyle = state.mode === "play" ? "#d6ff4a" : "#5eefd4";
    ctx.lineWidth = 1;
    const cx = Math.round(state.cursor.x);
    const cy = Math.round(state.cursor.y);
    ctx.strokeRect(cx - 7, cy - 7, 14, 14);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.fillRect(cx - 1, cy - 9, 2, 4);
    ctx.fillRect(cx - 1, cy + 5, 2, 4);
    ctx.fillRect(cx - 9, cy - 1, 4, 2);
    ctx.fillRect(cx + 5, cy - 1, 4, 2);

    drawHud();

    if (state.callout && state.time < state.calloutUntil) {
      ctx.fillStyle = "#d6ff4a";
      ctx.font = "bold 18px monospace";
      ctx.fillText(state.callout, 96, 128);
    }

    for (let i = 0; i < state.pops.length; i += 1) {
      const p = state.pops[i];
      ctx.fillStyle = "#ffe566";
      ctx.font = "10px monospace";
      ctx.fillText(p.text, Math.round(p.x), Math.round(p.y));
    }

    if (state.mode === "attract") {
      const blink = Math.floor(state.time * 2) % 2 === 0;
      ctx.fillStyle = "rgba(7, 9, 8, 0.45)";
      ctx.fillRect(48, 168, 224, 52);
      ctx.fillStyle = "#ffb347";
      ctx.font = "bold 14px monospace";
      ctx.fillText("NUMBA GO UP", 96, 188);
      if (blink) {
        ctx.fillStyle = "#d6ff4a";
        ctx.font = "11px monospace";
        ctx.fillText("TAP SCREEN TO PLAY", 86, 208);
      }
    } else if (state.mode === "over") {
      ctx.fillStyle = "rgba(7, 9, 8, 0.62)";
      ctx.fillRect(40, 86, 240, 90);
      ctx.fillStyle = "#d6ff4a";
      ctx.font = "bold 16px monospace";
      ctx.fillText("ROUND OVER", 100, 116);
      ctx.font = "12px monospace";
      ctx.fillStyle = "#5eefd4";
      ctx.fillText("SCORE " + formatScore(state.score), 108, 138);
      ctx.fillStyle = "#ffe566";
      ctx.fillText("TAP TO PLAY AGAIN", 88, 160);
    }

    if (state.flash > 0) {
      ctx.fillStyle = "rgba(214, 255, 74," + Math.min(0.18, state.flash) + ")";
      ctx.fillRect(0, 0, W, H);
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
    for (let y = 0; y < H; y += 2) ctx.fillRect(0, y, W, 1);
    const vg = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 190);
    vg.addColorStop(0, "rgba(0,0,0,0)");
    vg.addColorStop(1, "rgba(0,0,0,0.42)");
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  resetAttract();
  draw();

  return {
    canvas: canvas,
    width: W,
    height: H,
    get mode() {
      return state.mode;
    },
    get input() {
      return {
        x: state.keys.x || (state.mode === "attract" ? Math.sin(state.time * 2.1) * 0.6 : 0),
        y: state.keys.y || (state.mode === "attract" ? Math.cos(state.time * 1.6) * 0.45 : 0),
        action: state.keys.action || state.demoAction > 0,
      };
    },
    startPlay: startPlay,
    setKeys: function (keys) {
      state.keys.x = keys.x || 0;
      state.keys.y = keys.y || 0;
      state.keys.action = !!keys.action;
    },
    pointer: function (nx, ny, tap) {
      state.cursor.x = clamp(nx * W, 10, W - 10);
      state.cursor.y = clamp(ny * H, 36, H - 10);
      if (!tap) return;
      if (state.mode !== "play") startPlay();
      else croakAt(state.cursor.x, state.cursor.y);
    },
    tick: function (dt) {
      const step = Math.min(0.05, dt);
      state.time += step;
      if (state.demoAction > 0) state.demoAction -= step;
      if (state.mode === "attract") tickAttract(step);
      else if (state.mode === "play") tickPlay(step);
      tickWorld(step);
      if (state.mode === "over" && state.keys.action && !state.actionLatch) {
        startPlay();
        state.actionLatch = true;
      }
      draw();
    },
  };
}
