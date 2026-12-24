/* Portfolio interactions: reveal animation, scroll spy, copy email, F fullscreen */
(function () {
  "use strict";

  /* 1. AI panel reveal */
  var panel = document.querySelector(".portfolio-ai-panel");
  if (panel) {
    var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && "IntersectionObserver" in window) {
      panel.classList.add("js-reveal");
      try {
        var revealObserver = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              panel.classList.add("is-revealed");
              revealObserver.disconnect();
              break;
            }
          }
        }, { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
        revealObserver.observe(panel);
      } catch (err) {
        panel.classList.remove("js-reveal");
      }
    }
  }

  /* 2. Active nav link scroll spy */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.masthead .visible-links a[href*="#"]')
  ).filter(function (link) {
    return !link.closest(".masthead__menu-home-item");
  });

  if (navLinks.length && "IntersectionObserver" in window) {
    var sections = [];
    navLinks.forEach(function (link) {
      var hash = link.getAttribute("href").split("#")[1];
      var el = hash ? document.getElementById(hash) : null;
      if (el) sections.push({ id: hash, el: el, link: link });
    });

    var setActive = function (id) {
      navLinks.forEach(function (l) {
        var h = l.getAttribute("href").split("#")[1];
        if (h === id) l.classList.add("is-active");
        else l.classList.remove("is-active");
      });
    };

    try {
      var spyObserver = new IntersectionObserver(function (entries) {
        var visible = entries
          .filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (visible.length) {
          setActive(visible[0].target.id);
        }
      }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] });

      sections.forEach(function (s) { spyObserver.observe(s.el); });
    } catch (err) {}
  }

  /* 3. Copy email button */
  var copyButtons = document.querySelectorAll("[data-copy-email]");
  Array.prototype.forEach.call(copyButtons, function (btn) {
    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-copy-email") || "";
      var label = btn.querySelector("[data-copy-label]") || btn;
      var original = label.textContent;

      function confirmCopied() {
        btn.classList.add("is-copied");
        label.textContent = "Copied ✓";
        window.setTimeout(function () {
          btn.classList.remove("is-copied");
          label.textContent = original;
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(confirmCopied).catch(function () {
          fallbackCopy(email, confirmCopied);
        });
      } else {
        fallbackCopy(email, confirmCopied);
      }
    });
  });

  function fallbackCopy(text, done) {
    try {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      done();
    } catch (err) {}
  }

  /* 4. F key fullscreen toggle (kept from original site) */
  function currentFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function settle(result) {
    if (result && typeof result.catch === "function") {
      result.catch(function () {});
    }
  }

  document.addEventListener("keydown", function (event) {
    try {
      if (event.key !== "f" && event.key !== "F") return;
      if (event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;

      var target = event.target;
      if (target && target.nodeType === 1) {
        var tag = (target.tagName || "").toLowerCase();
        if (tag === "input" || tag === "textarea" || tag === "select" || target.isContentEditable) return;
        if (target.closest && target.closest('[contenteditable=""], [contenteditable="true"]')) return;
      }

      if (currentFullscreenElement()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) settle(exit.call(document));
      } else {
        var root = document.documentElement;
        var request = root.requestFullscreen || root.webkitRequestFullscreen;
        if (request) settle(request.call(root));
      }
    } catch (err) {}
  });
})();
