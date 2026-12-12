(function () {
  var saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {}

  var dark =
    saved === "dark" ||
    (saved !== "light" &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  function syncThemeColor(isDark) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#121315" : "#f4f4f2");
  }

  document.documentElement.dataset.theme = dark ? "dark" : "light";
  syncThemeColor(dark);

  function syncButton(btn) {
    var isDark = document.documentElement.dataset.theme === "dark";
    btn.textContent = isDark ? "[light]" : "[dark]";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncThemeColor(document.documentElement.dataset.theme === "dark");
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    syncButton(btn);
    btn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      syncThemeColor(next === "dark");
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncButton(btn);
    });
  });
})();
