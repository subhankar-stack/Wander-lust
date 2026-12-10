// =========================================
// THEME TOGGLE & ZERO-FLASH SYNC
// =========================================
(() => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const moonIcon = document.getElementById("moon-icon");
  const sunIcon = document.getElementById("sun-icon");

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    const root = document.documentElement;

    root.setAttribute("data-bs-theme", theme);
    root.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("dark-mode", isDark);

    root.style.backgroundColor = isDark ? "#07080f" : "";
    root.style.colorScheme = isDark ? "dark" : "light";

    if (moonIcon && sunIcon) {
      moonIcon.classList.toggle("d-none", isDark);
      sunIcon.classList.toggle("d-none", !isDark);
    }
  };

  // Load saved theme (defaults to bright/light mode)
  const savedTheme = localStorage.getItem("theme") || "light";
  applyTheme(savedTheme);

  // Re-enable smooth CSS transitions after initial paint completes
  requestAnimationFrame(() => {
    document.documentElement.classList.remove("no-theme-transition");
  });

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-bs-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", nextTheme);
      applyTheme(nextTheme);
    });
  }
})();