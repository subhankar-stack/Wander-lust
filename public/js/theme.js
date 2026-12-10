// =========================================
// THEME TOGGLE & ZERO-FLASH SYNC
// =========================================
(() => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const moonIcon = document.getElementById("moon-icon");
  const sunIcon = document.getElementById("sun-icon");

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-bs-theme", theme);
    document.documentElement.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("dark-mode", isDark);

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