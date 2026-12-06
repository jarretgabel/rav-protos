(function () {
  var root = document.documentElement;
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("ready"); }); });

  // Mobile drawer
  var menu = document.querySelector(".hdr-menu");
  var drawer = document.getElementById("drawer");
  function setOpen(open) {
    drawer.hidden = !open;
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  }
  menu.addEventListener("click", function () { setOpen(drawer.hidden); });
  drawer.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });

  // Review controls: type pairing and palette. Read from ?type=&palette=, then saved choice.
  var OPTIONS = { type: ["typewriter", "classic", "gallery", "minimal"], palette: ["bone", "mist", "walnut"] };
  var params = new URLSearchParams(location.search);
  function saved(k) { try { return localStorage.getItem("rav15-" + k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem("rav15-" + k, v); } catch (e) {} }

  function apply(k, v) {
    if (OPTIONS[k].indexOf(v) < 0) return;
    root.setAttribute("data-" + k, v);
    var input = document.querySelector('.rc input[name="' + k + '"][value="' + v + '"]');
    if (input) input.checked = true;
  }
  Object.keys(OPTIONS).forEach(function (k) { apply(k, params.get(k) || saved(k) || root.getAttribute("data-" + k)); });

  document.querySelectorAll(".rc input").forEach(function (input) {
    input.addEventListener("change", function () {
      apply(input.name, input.value);
      save(input.name, input.value);
      var p = new URLSearchParams(location.search);
      p.set(input.name, input.value);
      history.replaceState(null, "", location.pathname + "?" + p.toString() + location.hash);
    });
  });

  var toggle = document.querySelector(".rc-toggle");
  var panel = document.getElementById("rc-panel");
  toggle.addEventListener("click", function () {
    var open = panel.hidden;
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });
})();
