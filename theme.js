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

  document.documentElement.dataset.theme = dark ? "dark" : "light";

  function syncButton(btn) {
    var isDark = document.documentElement.dataset.theme === "dark";
    btn.textContent = isDark ? "[light]" : "[dark]";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    syncButton(btn);
    btn.addEventListener("click", function () {
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      syncButton(btn);
    });
  });
})();
