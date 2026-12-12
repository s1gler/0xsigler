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
})();
