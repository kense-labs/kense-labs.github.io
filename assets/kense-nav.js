(function initKenseUnifiedMega() {
  var cluster = document.querySelector("[data-kense-nav-cluster]");
  var veil = document.querySelector("[data-kense-nav-veil]");
  if (!cluster || cluster.hasAttribute("data-nav-bound")) return;
  cluster.setAttribute("data-nav-bound", "");
  var openKey = null, timer = 0;
  function clearTimer() { if (timer) { clearTimeout(timer); timer = 0; } }
  function clearHl(scope) {
    if (!scope) return;
    scope.querySelectorAll("[data-mega-col]").forEach(function (col) {
      col.removeAttribute("data-has-highlight");
      var hl = col.querySelector(".kense-mega-highlight");
      if (hl) hl.style.opacity = "0";
    });
  }
  function moveHl(entry) {
    var col = entry.closest("[data-mega-col]");
    if (!col) return;
    var panel = col.closest(".kense-mega-panel");
    if (panel) panel.querySelectorAll("[data-mega-col]").forEach(function (o) {
      if (o !== col) { o.removeAttribute("data-has-highlight"); var h = o.querySelector(".kense-mega-highlight"); if (h) h.style.opacity = "0"; }
    });
    var hl = col.querySelector(".kense-mega-highlight");
    if (!hl) return;
    var cr = col.getBoundingClientRect(), er = entry.getBoundingClientRect();
    col.setAttribute("data-has-highlight", "");
    hl.style.width = er.width.toFixed(1) + "px";
    hl.style.height = er.height.toFixed(1) + "px";
    hl.style.transform = "translate3d(" + (er.left - cr.left).toFixed(1) + "px," + (er.top - cr.top).toFixed(1) + "px,0)";
    hl.style.opacity = "1";
  }
  function setMenu(next) {
    clearTimer();
    if (openKey === next) return;
    openKey = next;
    if (next) cluster.setAttribute("data-menu-active", ""); else cluster.removeAttribute("data-menu-active");
    cluster.querySelectorAll("[data-kense-menu-toggle]").forEach(function (b) {
      b.setAttribute("aria-expanded", b.getAttribute("data-kense-menu-toggle") === next ? "true" : "false");
    });
    cluster.querySelectorAll("[data-kense-mega]").forEach(function (p) {
      var on = p.getAttribute("data-kense-mega") === next;
      if (on) { p.setAttribute("data-open", ""); p.removeAttribute("inert"); p.setAttribute("aria-hidden", "false"); }
      else { p.removeAttribute("data-open"); p.setAttribute("inert", ""); p.setAttribute("aria-hidden", "true"); clearHl(p); }
    });
    if (veil) { if (next) veil.setAttribute("data-open", ""); else veil.removeAttribute("data-open"); }
  }
  cluster.addEventListener("pointerover", function (e) {
    if (e.pointerType === "touch") return;
    clearTimer();
    var btn = e.target.closest && e.target.closest("[data-kense-menu-toggle]");
    if (btn) { clearHl(cluster); if ((window.innerWidth || 1024) >= 760) setMenu(btn.getAttribute("data-kense-menu-toggle")); return; }
    if (e.target.closest && e.target.closest(".company-nav-link")) { setMenu(null); return; }
    var entry = e.target.closest && e.target.closest("[data-mega-entry]");
    if (entry) moveHl(entry); else clearHl(cluster);
  });
  cluster.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "touch") return;
    clearHl(cluster);
    if (!openKey) return;
    clearTimer();
    timer = setTimeout(function () { setMenu(null); timer = 0; }, 175);
  });
  cluster.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-kense-menu-toggle]");
    if (btn) { e.preventDefault(); var k = btn.getAttribute("data-kense-menu-toggle"); setMenu(openKey === k ? null : k); return; }
    if (e.target.closest && e.target.closest(".kense-mega-panel a")) setMenu(null);
  });
  if (veil) veil.addEventListener("click", function () { setMenu(null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && openKey) setMenu(null); });
})();
