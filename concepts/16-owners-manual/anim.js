(function () {
  var root = document.documentElement;
  if (!root.classList.contains("anim")) return; // reduced motion, or the head script didn't run

  var C = window.RAV_ANIM || {};
  function all(sel) { return sel ? Array.prototype.slice.call(document.querySelectorAll(sel)) : []; }
  function mark(sel, cls, step, cap) {
    var groups = new Map();
    all(sel).forEach(function (el) {
      el.classList.add(cls);
      var p = el.parentNode, n = groups.get(p) || 0;
      el.style.setProperty("--d", Math.min(n * (step || 90), cap || 450) + "ms");
      groups.set(p, n + 1);
    });
  }
  mark(C.hero, "rv-hero", 130, 800);
  mark(C.reveal, "rv", 90, 450);
  mark(C.images, "rv-img", 120, 360);
  mark(C.lines, "rv-line", 0, 0);
  all(C.hoverImg).forEach(function (el) { el.classList.add("hov-img"); });
  all(C.hoverCard).forEach(function (el) { el.classList.add("hov"); });
  all(C.underline).forEach(function (el) { el.classList.add("uline"); });

  // Start the hero after the first paint so it actually animates
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("loaded"); }); });

  // Reveal once, as each element comes into view
  var targets = all(".rv, .rv-img, .rv-line");
  if (!("IntersectionObserver" in window)) { targets.forEach(function (el) { el.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  targets.forEach(function (el) { io.observe(el); });

  // Clear the image hold once revealed, so hover zoom isn't delayed
  all(".rv-img").forEach(function (el) {
    el.addEventListener("transitionend", function (ev) { if (ev.propertyName === "clip-path") el.style.setProperty("--d", "0ms"); }, true);
  });

  // Header shadow after scrolling
  var onScroll = function () { root.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
