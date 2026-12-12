(function oneko() {
  const isReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isReducedMotion) return;

  const nekoEl = document.createElement("div");

  let nekoPosX = 32;
  let nekoPosY = 32;

  let mousePosX = 32;
  let mousePosY = 32;

  let frameCount = 0;
  let idleTime = 0;
  let idleAnimation = null;
  let idleAnimationFrame = 0;

  const nekoSpeed = 10;
  const idleFrameRate = 2;
  let idleFrameCounter = 0;
  let held = false;

  const CDN =
    (document.currentScript &&
      document.currentScript.dataset &&
      document.currentScript.dataset.cdn) ||
    "https://nekoadz.vercel.app";

  function absUrl(url) {
    if (!url) return "";
    if (/^(?:https?:|data:|blob:)/i.test(url)) return url;
    if (url.startsWith("//")) return window.location.protocol + url;
    if (url.startsWith("/")) return CDN + url;
    return CDN + "/" + url;
  }


  function resolveSize() {
    const raw = document.currentScript && document.currentScript.dataset
      ? Number(document.currentScript.dataset.size)
      : 128;
    return raw === 64 || raw === 192 ? raw : 128;
  }

  function resolveDelay() {
    const raw = document.currentScript && document.currentScript.dataset
      ? Number(document.currentScript.dataset.delay)
      : 120;
    return Number.isFinite(raw) && raw > 0 ? raw : 120;
  }

  let frameDelay = resolveDelay();
  let spriteWidth = resolveSize();
  let spriteHeight = spriteWidth;
  const spriteSets = {
    idleS: [
      [0, 0],
      [4, 0], [5, 0], [6, 0], [7, 0],
      [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7],
    ],
    idleN: [
      [1, 0],
      [4, 0], [5, 0], [6, 0], [7, 0],
      [0, 7], [1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [7, 7],
    ],
    idleE: [[0, 6], [1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6]],
    idleW: [[0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5]],
    E: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1]],
    N: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2]],
    S: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3]],
    W: [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4]],
  };

  function resolveSheet() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.cat) {
      return curScript.dataset.cat;
    }
    return absUrl("/companions/normal.png");
  }

  function resolveOverlay() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.overlay) {
      return curScript.dataset.overlay;
    }
    return "";
  }

  function resolveMouth() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.mouth) {
      return curScript.dataset.mouth;
    }
    return "";
  }

  function resolveAccI() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.acci) {
      return curScript.dataset.acci;
    }
    return "";
  }

  function resolveAccII() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.accii) {
      return curScript.dataset.accii;
    }
    return "";
  }

  function resolveHead() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.head) {
      return curScript.dataset.head;
    }
    return "";
  }

  function resolveClothes() {
    const curScript = document.currentScript;
    if (curScript && curScript.dataset && curScript.dataset.clothes) {
      return curScript.dataset.clothes;
    }
    return "";
  }

  let bodySheet = resolveSheet();
  let overlaySheet = resolveOverlay();
  let mouthSheet = resolveMouth();
  let accISheet = resolveAccI();
  let accIISheet = resolveAccII();
  let headSheet = resolveHead();
  let clothesSheet = resolveClothes();

  function bodyKind(url) {
    const file = (url || "").split("/").pop() || "";
    const withMouth = /-mouth\.png$/i.test(file);
    const id = file.replace(/-mouth\.png$/i, "").replace(/\.png$/i, "");
    if (id === "bone" || id === "blood-bone" || id === "ghost-bone") {
      return withMouth ? "bone-mouth" : "bone";
    }
    if (id === "alien") return "alien";
    if (id === "ape" || id === "chimp" || id === "toadbot") return id;
    return "";
  }

  function stripVariant(url, kind) {
    return url.replace(
      new RegExp(`/${kind}/(?:bone-mouth|bone|alien|toadbot|ape|chimp)/`),
      `/${kind}/`,
    );
  }

  function withVariant(url, kind, folder) {
    if (!url) return url;
    const base = stripVariant(url, kind);
    if (!folder) return base;
    if (kind === "mouths") {
      if (folder === "ape" || folder === "chimp" || folder === "toadbot") return base;
      if (folder === "bone-mouth") folder = "bone";
    }
    if (kind === "eyes" && (folder === "ape" || folder === "chimp")) return base;
    return base.replace(`/${kind}/`, `/${kind}/${folder}/`);
  }

  function retargetAccI(url) {
    if (!url) return url;
    const base = stripVariant(url, "accessories-i");
    const folder = bodyKind(bodySheet);
    if (/drive-thru\.png$/i.test(base)) {
      if (folder === "bone" || folder === "bone-mouth") {
        return base.replace("/accessories-i/", "/accessories-i/bone/");
      }
      if (folder === "alien") {
        return base.replace("/accessories-i/", "/accessories-i/alien/");
      }
      return base;
    }
    if (/fly-lick\.png$/i.test(base)) {
      if (folder === "ape" || folder === "chimp" || folder === "toadbot") {
        return base.replace("/accessories-i/", `/accessories-i/${folder}/`);
      }
      return base;
    }
    if (!/mysterious-hoodie\.png$/i.test(base)) return base;
    if (folder === "bone" || folder === "bone-mouth" || folder === "toadbot") {
      return base.replace("/accessories-i/", `/accessories-i/${folder}/`);
    }
    return base;
  }

  function retargetOverlays() {
    const folder = bodyKind(bodySheet);
    overlaySheet = withVariant(overlaySheet, "eyes", folder);
    mouthSheet = withVariant(mouthSheet, "mouths", folder);
    accISheet = retargetAccI(accISheet);
  }

  retargetOverlays();

  function currentPosition() {
    const raw = nekoEl.style.backgroundPosition || "0px 0px";
    return raw.split(",")[0].trim();
  }

  function layerUrls() {
    const layers = [];
    const explorerOnTop = /\/explorer\.png(?:\?|$)/i.test(accISheet || "");
    if (explorerOnTop && accISheet) layers.push(accISheet);
    if (accIISheet) layers.push(accIISheet);
    if (!explorerOnTop && accISheet) layers.push(accISheet);
    if (overlaySheet) layers.push(overlaySheet);
    if (headSheet) layers.push(headSheet);
    if (clothesSheet) layers.push(clothesSheet);
    if (mouthSheet) layers.push(mouthSheet);
    layers.push(bodySheet);
    return layers.map(absUrl);
  }

  function applySheets() {
    const layers = layerUrls();
    const size = `${spriteWidth * 8}px ${spriteHeight * 8}px`;
    const pos = currentPosition();
    nekoEl.style.backgroundImage = layers.map((url) => `url("${url}")`).join(", ");
    nekoEl.style.backgroundSize = layers.map(() => size).join(", ");
    nekoEl.style.backgroundPosition = layers.map(() => pos).join(", ");
  }

  function vibePx() {
    return Math.round(spriteWidth / 2);
  }

  function applySize(px) {
    const next = Number(px);
    if (next !== 64 && next !== 128 && next !== 192) return;
    spriteWidth = next;
    spriteHeight = next;
    if (!nekoEl.id) return;
    nekoEl.style.width = `${spriteWidth}px`;
    nekoEl.style.height = `${spriteHeight}px`;
    nekoEl.style.setProperty("--neko-vibe", `${vibePx()}px`);
    applySheets();
    nekoEl.style.left = `${nekoPosX - spriteWidth / 2}px`;
    nekoEl.style.top = `${nekoPosY - spriteHeight / 2}px`;
  }

  function applySheet(url) {
    bodySheet = url;
    retargetOverlays();
    applySheets();
  }

  function applyOverlay(url) {
    overlaySheet = url || "";
    retargetOverlays();
    applySheets();
  }

  function applyMouth(url) {
    mouthSheet = url || "";
    retargetOverlays();
    applySheets();
  }

  function applyAccI(url) {
    accISheet = url || "";
    accISheet = retargetAccI(accISheet);
    applySheets();
  }

  function applyAccII(url) {
    accIISheet = url || "";
    applySheets();
  }

  function applyHead(url) {
    headSheet = url || "";
    applySheets();
  }

  function applyClothes(url) {
    clothesSheet = url || "";
    applySheets();
  }

  function init() {
    nekoEl.id = "oneko";
    nekoEl.setAttribute("role", "button");
    nekoEl.setAttribute("aria-label", "Nekoad");
    nekoEl.style.width = `${spriteWidth}px`;
    nekoEl.style.height = `${spriteHeight}px`;
    nekoEl.style.position = "fixed";
    nekoEl.style.pointerEvents = "auto";
    nekoEl.style.cursor = "pointer";
    nekoEl.style.imageRendering = "pixelated";
    nekoEl.style.backgroundRepeat = "no-repeat";
    nekoEl.style.left = `${nekoPosX - spriteWidth / 2}px`;
    nekoEl.style.top = `${nekoPosY - spriteHeight / 2}px`;
    nekoEl.style.zIndex = 2147483647;
    nekoEl.style.setProperty("--neko-vibe", `${vibePx()}px`);

    applySheets();

    const bubble = document.createElement("div");
    bubble.className = "nekoadz-bubble";
    nekoEl.appendChild(bubble);

    let hideTimer = 0;
    function speak() {
      window.clearTimeout(hideTimer);
      bubble.replaceChildren();
      bubble.classList.remove("is-on", "is-sticker");
      const img = document.createElement("img");
      img.alt = "";
      img.width = vibePx();
      img.height = vibePx();
      img.className = "pixel";
      img.decoding = "async";
      img.onload = function () {
        bubble.replaceChildren(img);
        bubble.classList.add("is-sticker", "is-on");
        hideTimer = window.setTimeout(function () {
          bubble.classList.remove("is-on", "is-sticker");
          bubble.replaceChildren();
        }, 1800);
      };
      img.onerror = function () {
        bubble.replaceChildren();
        bubble.classList.remove("is-on", "is-sticker");
      };
      img.src = absUrl("/vibe.gif") + "?t=" + Date.now();
    }

    nekoEl.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      event.stopPropagation();
      held = true;
      try {
        nekoEl.setPointerCapture(event.pointerId);
      } catch {
        /* Safari */
      }
      speak();
    });
    nekoEl.addEventListener("pointerup", function () {
      held = false;
    });
    nekoEl.addEventListener("pointercancel", function () {
      held = false;
    });
    nekoEl.addEventListener("lostpointercapture", function () {
      held = false;
    });

    document.body.appendChild(nekoEl);

    window.addEventListener("nekoadz:companion", function (event) {
      if (typeof event.detail === "string" && event.detail) {
        applySheet(event.detail);
      }
    });
    window.addEventListener("nekoadz:eyes", function (event) {
      if (typeof event.detail === "string") {
        applyOverlay(event.detail);
      }
    });
    window.addEventListener("nekoadz:mouth", function (event) {
      if (typeof event.detail === "string") {
        applyMouth(event.detail);
      }
    });
    window.addEventListener("nekoadz:accessory-i", function (event) {
      if (typeof event.detail === "string") {
        applyAccI(event.detail);
      }
    });
    window.addEventListener("nekoadz:accessory-ii", function (event) {
      if (typeof event.detail === "string") {
        applyAccII(event.detail);
      }
    });
    window.addEventListener("nekoadz:head", function (event) {
      if (typeof event.detail === "string") {
        applyHead(event.detail);
      }
    });
    window.addEventListener("nekoadz:clothes", function (event) {
      if (typeof event.detail === "string") {
        applyClothes(event.detail);
      }
    });
    window.addEventListener("nekoadz:size", function (event) {
      applySize(event.detail);
    });
    window.addEventListener("nekoadz:speed", function (event) {
      const next = Number(event.detail);
      if (Number.isFinite(next) && next > 0) frameDelay = next;
    });

    function followPointer(x, y) {
      mousePosX = x;
      mousePosY = y;
    }

    document.addEventListener("mousemove", function (event) {
      followPointer(event.clientX, event.clientY);
    });

    document.addEventListener(
      "touchstart",
      function (event) {
        const touch = event.touches[0];
        if (touch) followPointer(touch.clientX, touch.clientY);
      },
      { passive: true },
    );

    document.addEventListener(
      "touchmove",
      function (event) {
        const touch = event.touches[0];
        if (touch) followPointer(touch.clientX, touch.clientY);
      },
      { passive: true },
    );

    window.requestAnimationFrame(onAnimationFrame);
  }

  let lastFrameTimestamp;

  function onAnimationFrame(timestamp) {
    if (!nekoEl.isConnected) {
      return;
    }
    if (!lastFrameTimestamp) {
      lastFrameTimestamp = timestamp;
    }
    if (timestamp - lastFrameTimestamp > frameDelay) {
      lastFrameTimestamp = timestamp;
      frame();
    }
    window.requestAnimationFrame(onAnimationFrame);
  }

  function setSprite(name, frame) {
    const sprite = spriteSets[name][frame % spriteSets[name].length];
    const pos = `-${sprite[0] * spriteWidth}px -${sprite[1] * spriteHeight}px`;
    nekoEl.style.backgroundPosition = layerUrls()
      .map(() => pos)
      .join(", ");
  }

  function resetIdleAnimation() {
    idleAnimation = null;
    idleAnimationFrame = 0;
    idleFrameCounter = 0;
  }

  function idle(direction) {
    idleTime += 1;

    if (idleAnimation !== direction) {
      idleAnimation = direction;
      idleAnimationFrame = 0;
      idleFrameCounter = 0;
    }

    const spriteSet = spriteSets[idleAnimation];

    if (direction === "idleE" || direction === "idleW") {
      if (idleFrameCounter === 0) {
        setSprite(idleAnimation, idleAnimationFrame);
        idleAnimationFrame = (idleAnimationFrame + 1) % spriteSet.length;
      }
    } else {
      const loopStartIndex = 5;

      if (idleFrameCounter === 0) {
        setSprite(
          idleAnimation,
          idleAnimationFrame < spriteSet.length ? idleAnimationFrame : idleAnimationFrame - loopStartIndex
        );
        idleAnimationFrame += 1;

        if (idleAnimationFrame >= spriteSet.length) {
          idleAnimationFrame = loopStartIndex;
        }
      }
    }

    idleFrameCounter = (idleFrameCounter + 1) % idleFrameRate;
  }

  function wellTarget() {
    const well = document.querySelector("[data-neko-well]");
    if (!well) return null;
    const box = well.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) return null;
    return {
      x: box.left + box.width / 2,
      y: box.top + box.height * 0.7,
      radius: Math.max(260, spriteWidth * 2.8),
    };
  }

  function frame() {
    frameCount += 1;
    const well = wellTarget();
    let tx = mousePosX;
    let ty = mousePosY;
    let pull = 0;
    if (well) {
      const dw = Math.hypot(well.x - nekoPosX, well.y - nekoPosY);
      if (dw < well.radius && dw > 0.5) {
        pull = (1 - dw / well.radius) ** 2;
        const a = Math.min(1, pull * 1.45);
        tx = mousePosX + (well.x - mousePosX) * a;
        ty = mousePosY + (well.y - mousePosY) * a;
      }
    }
    const diffX = nekoPosX - tx;
    const diffY = nekoPosY - ty;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);
    const stopAt = pull > 0.08 ? Math.max(6, spriteWidth * 0.16) : spriteWidth;

    if (held || distance < nekoSpeed || distance < stopAt) {
      if (Math.abs(diffX) > Math.abs(diffY)) {
        idle(diffX > 0 ? "idleW" : "idleE");
      } else {
        idle(diffY > 0 ? "idleN" : "idleS");
      }
      return;
    }

    idleTime = 0;
    resetIdleAnimation();

    let direction = "";
    if (diffY / distance > 0.5) direction = "N";
    if (diffY / distance < -0.5) direction = "S";
    if (diffX / distance > 0.5) direction += "W";
    if (diffX / distance < -0.5) direction += "E";

    if (direction.length > 1) {
      direction = direction[0];
    }

    setSprite(direction, frameCount);

    const step = nekoSpeed * (pull > 0.18 ? 1.4 : 1);
    nekoPosX -= (diffX / distance) * step;
    nekoPosY -= (diffY / distance) * step;

    nekoPosX = Math.min(
      Math.max(spriteWidth / 2, nekoPosX),
      window.innerWidth - spriteWidth / 2,
    );
    nekoPosY = Math.min(
      Math.max(spriteHeight / 2, nekoPosY),
      window.innerHeight - spriteHeight / 2,
    );

    nekoEl.style.left = `${nekoPosX - spriteWidth / 2}px`;
    nekoEl.style.top = `${nekoPosY - spriteHeight / 2}px`;
  }

  init();
})();
