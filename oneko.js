(function () {
  const nekoFile =
    (document.currentScript && document.currentScript.dataset.cat) ||
    "static/oneko.gif";

  let nekoEl = null;
  let nekoPosX = 36;
  let nekoPosY = 36;
  let mousePosX = 36;
  let mousePosY = 36;
  let parked = false;
  let frameCount = 0;
  let idleTime = 0;
  let idleAnimation = null;
  let idleAnimationFrame = 0;
  const nekoSpeed = 6;
  const idleFrameRate = 2;
  let idleFrameCounter = 0;
  const spriteWidth = 48;
  const spriteHeight = 48;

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

  let active = false;
  let rafId = 0;
  let lastFrameTimestamp;

  function onMouseMove(event) {
    mousePosX = event.clientX;
    mousePosY = event.clientY;
  }

  function setSprite(name, frame) {
    const sprite = spriteSets[name][frame % spriteSets[name].length];
    nekoEl.style.backgroundPosition =
      "-" + sprite[0] * spriteWidth + "px -" + sprite[1] * spriteHeight + "px";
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
          idleAnimationFrame < spriteSet.length
            ? idleAnimationFrame
            : idleAnimationFrame - loopStartIndex
        );
        idleAnimationFrame += 1;
        if (idleAnimationFrame >= spriteSet.length) {
          idleAnimationFrame = loopStartIndex;
        }
      }
    }

    idleFrameCounter = (idleFrameCounter + 1) % idleFrameRate;
  }

  function frame() {
    frameCount += 1;
    const diffX = nekoPosX - mousePosX;
    const diffY = nekoPosY - mousePosY;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

    if (distance < nekoSpeed || distance < spriteWidth) {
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

    nekoPosX -= (diffX / distance) * nekoSpeed;
    nekoPosY -= (diffY / distance) * nekoSpeed;

    nekoPosX = Math.min(Math.max(spriteWidth / 2, nekoPosX), window.innerWidth - spriteWidth / 2);
    nekoPosY = Math.min(Math.max(spriteHeight / 2, nekoPosY), window.innerHeight - spriteHeight / 2);

    nekoEl.style.left = nekoPosX - spriteWidth / 2 + "px";
    nekoEl.style.top = nekoPosY - spriteHeight / 2 + "px";
  }

  function onAnimationFrame(timestamp) {
    if (!active || !nekoEl || !nekoEl.isConnected) return;
    if (!lastFrameTimestamp) lastFrameTimestamp = timestamp;
    if (timestamp - lastFrameTimestamp > 100) {
      lastFrameTimestamp = timestamp;
      frame();
    }
    rafId = window.requestAnimationFrame(onAnimationFrame);
  }

  function parkInCorner() {
    if (parked) return;
    nekoPosX = Math.max(spriteWidth, window.innerWidth - 36);
    nekoPosY = Math.max(spriteHeight, window.innerHeight - 40);
    mousePosX = nekoPosX;
    mousePosY = nekoPosY;
    parked = true;
  }

  function createElement() {
    parkInCorner();
    nekoEl = document.createElement("div");
    nekoEl.id = "oneko";
    nekoEl.setAttribute("aria-hidden", "true");
    nekoEl.style.width = spriteWidth + "px";
    nekoEl.style.height = spriteHeight + "px";
    nekoEl.style.position = "fixed";
    nekoEl.style.pointerEvents = "none";
    nekoEl.style.imageRendering = "pixelated";
    nekoEl.style.backgroundRepeat = "no-repeat";
    nekoEl.style.left = nekoPosX - spriteWidth / 2 + "px";
    nekoEl.style.top = nekoPosY - spriteHeight / 2 + "px";
    nekoEl.style.zIndex = "2147483647";
    nekoEl.style.backgroundImage = "url(" + nekoFile + ")";
    document.body.appendChild(nekoEl);
    document.addEventListener("mousemove", onMouseMove, { passive: true });
  }

  function start() {
    if (active) return;
    active = true;
    if (!nekoEl || !nekoEl.isConnected) createElement();
    lastFrameTimestamp = undefined;
    rafId = window.requestAnimationFrame(onAnimationFrame);
  }

  function stop() {
    active = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = 0;
    document.removeEventListener("mousemove", onMouseMove);
    if (nekoEl) {
      nekoEl.remove();
      nekoEl = null;
    }
  }

  window.onekoCompanion = { start: start, stop: stop };
})();
