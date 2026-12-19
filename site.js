(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("toad-toggle");
  var customizeBtn = document.getElementById("toad-customize-btn");
  var nav = document.getElementById("site-nav");
  var menu = document.getElementById("menu-toggle");
  var KEY = "toad-companion";

  function setToad(on, persist) {
    root.dataset.toad = on ? "on" : "off";
    if (toggle) {
      toggle.setAttribute("aria-pressed", on ? "true" : "false");
      toggle.setAttribute("aria-label", on ? "Hide the cursor toad" : "Show the cursor toad");
    }
    if (window.onekoCompanion) {
      if (on) window.onekoCompanion.start();
      else window.onekoCompanion.stop();
    }
    if (persist) {
      try {
        localStorage.setItem(KEY, on ? "on" : "off");
      } catch (err) {
        /* Preference still applies for this visit. */
      }
    }
  }

  function setMenu(open) {
    if (!nav || !menu) return;
    nav.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", open ? "true" : "false");
  }

  setToad(root.dataset.toad !== "off", false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      setToad(toggle.getAttribute("aria-pressed") !== "true", true);
    });
  }

  if (customizeBtn) {
    customizeBtn.addEventListener("click", function () {
      if (window.onekoCompanion && typeof window.onekoCompanion.openCustomize === "function") {
        window.onekoCompanion.openCustomize();
      }
    });
  }

  if (menu && nav) {
    menu.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || menu.contains(event.target)) return;
      setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  var artGrid = document.querySelector(".art-grid");
  if (artGrid) {
    var tiles = Array.prototype.slice.call(artGrid.children);
    for (var i = tiles.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = tiles[i];
      tiles[i] = tiles[j];
      tiles[j] = tmp;
    }
    tiles.forEach(function (tile) {
      artGrid.appendChild(tile);
    });
  }

  window.startSiteMotion = function () {
    if (window.startSiteMotion.done || !window.Motion) return;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", window.startSiteMotion, { once: true });
      return;
    }
    window.startSiteMotion.done = true;
    initMotion();
  };
  window.startSiteMotion();

  function initMotion() {
    var late = false;
    try {
      late = window.performance && window.performance.now() > 1800;
    } catch (errLate) {
      late = false;
    }
    function onScreen(el) {
      if (!el || !el.getBoundingClientRect) return false;
      var rect = el.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    }
    var reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (err) {
      reduce = false;
    }

    var motion = window.Motion;
    if (reduce || !motion || typeof motion.animate !== "function" || typeof motion.inView !== "function") {
      return;
    }

    var animate = motion.animate;
    var inView = motion.inView;
    var stagger = motion.stagger;
    var hover = motion.hover;
    var press = motion.press;
    var ease = [0.22, 1, 0.36, 1];
    var lift = { type: "spring", stiffness: 420, damping: 28, mass: 0.7 };
    var tap = { type: "spring", stiffness: 640, damping: 36, mass: 0.55 };

    function list(nodes) {
      if (!nodes) return [];
      if (nodes.nodeType === 1) return [nodes];
      return Array.prototype.slice.call(nodes).filter(Boolean);
    }

    function clearMotion(el) {
      if (!el || !el.style) return;
      el.style.opacity = "";
      el.style.transform = "";
    }

    function play(target, keyframes, options) {
      var nodes = list(target);
      if (!nodes.length) return null;
      try {
        var animation = animate(nodes.length === 1 ? nodes[0] : nodes, keyframes, options);
        var finished = animation && animation.finished;
        if (finished && typeof finished.then === "function") {
          finished.then(function () {}, function () {
            nodes.forEach(function (el) {
              var opacity = parseFloat(window.getComputedStyle(el).opacity);
              if (opacity < 0.2) clearMotion(el);
            });
          });
        }
        return animation;
      } catch (err) {
        nodes.forEach(clearMotion);
        return null;
      }
    }

    function hide(nodes) {
      list(nodes).forEach(function (el) {
        el.style.opacity = "0";
      });
    }

    function guard(nodes) {
      var pending = list(nodes).filter(function (el) {
        var rect = el.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      });
      if (!pending.length) return;
      window.setTimeout(function () {
        pending.forEach(function (el) {
          if (parseFloat(window.getComputedStyle(el).opacity) < 0.05) clearMotion(el);
        });
      }, 2400);
    }

    function revealWhenSeen(section, targets, keyframes, options) {
      var nodes = list(targets);
      if (!section || !nodes.length) return;
      if (late && (onScreen(section) || nodes.some(onScreen))) return;
      hide(nodes);
      try {
        inView(section, function () {
          play(nodes, keyframes, options);
        }, { amount: "some", margin: "0px 0px 12% 0px" });
      } catch (err) {
        nodes.forEach(clearMotion);
      }
      guard(nodes);
    }

    var heroTitle = document.querySelector(".hero h1");
    var heroLede = document.querySelector(".hero .lede");
    if (!late) {
      if (heroTitle) {
        hide(heroTitle);
        play(heroTitle, { opacity: [0, 1], y: [12, 0] }, { duration: 0.7, ease: ease });
      }
      if (heroLede) {
        hide(heroLede);
        play(heroLede, { opacity: [0, 1], y: [10, 0] }, { duration: 0.7, delay: 0.1, ease: ease });
      }
      guard([heroTitle, heroLede]);
    }

    var feature = document.querySelector(".feature");
    var about = document.querySelector(".about");
    var archive = document.querySelector(".archive");
    var featureSeen = false;
    if (feature) {
      var featureRect = feature.getBoundingClientRect();
      featureSeen = featureRect.top < window.innerHeight * 0.92 && featureRect.bottom > 0;
    }

    revealWhenSeen(feature, feature, { opacity: [0, 1], y: [18, 0] }, {
      duration: 0.72,
      ease: ease,
      delay: featureSeen ? 0.14 : 0
    });
    revealWhenSeen(about, about, { opacity: [0, 1], y: [16, 0] }, { duration: 0.68, ease: ease });

    if (archive) {
      revealWhenSeen(
        archive,
        archive.querySelectorAll(":scope > .kicker, :scope > h2, :scope > .collection-grid"),
        { opacity: [0, 1], y: [16, 0] },
        { duration: 0.64, ease: ease, delay: typeof stagger === "function" ? stagger(0.07) : 0 }
      );
    }

    var artGrid = document.querySelector(".art-grid");
    var artTiles = artGrid ? artGrid.querySelectorAll(":scope > li") : [];
    if (artGrid && artTiles.length && typeof stagger === "function") {
      revealWhenSeen(artGrid, artTiles, { opacity: [0, 1], y: [14, 0] }, {
        duration: 0.48,
        ease: ease,
        delay: stagger(0.038)
      });
    }

    if (typeof hover !== "function" && typeof press !== "function") return;

    var fine = false;
    try {
      fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    } catch (err2) {
      fine = false;
    }

    document.documentElement.classList.add("has-motion");

    function springTo(el, hovering, pressed) {
      var tile = el.classList.contains("collection") || !!el.closest(".art-grid");
      var y = pressed ? 0 : hovering ? (tile ? -4 : -2) : 0;
      var scale = pressed ? (tile ? 0.985 : 0.97) : 1;
      play(el, { y: y, scale: scale }, pressed ? tap : lift);
    }

    try {
      list(document.querySelectorAll(".art-grid a, .collection, .btn-primary")).forEach(function (el) {
        var state = { hover: false, press: false };
        function render() {
          springTo(el, state.hover, state.press);
        }
        if (fine && typeof hover === "function") {
          hover(el, function () {
            state.hover = true;
            render();
            return function () {
              state.hover = false;
              render();
            };
          });
        }
        if (typeof press === "function") {
          press(el, function () {
            state.press = true;
            render();
            return function () {
              state.press = false;
              render();
            };
          });
        }
      });
    } catch (err3) {
      document.documentElement.classList.remove("has-motion");
    }
  }
})();
