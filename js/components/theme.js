// Pengelola tema dark/light bersama untuk semua halaman.
(function () {
  "use strict";

  var themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  function currentTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function syncThemeLabel() {
    var label = currentTheme() === "dark" ? "Switch to light theme" : "Switch to dark theme";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
  }

  themeBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeLabel();
  });

  syncThemeLabel();
})();
