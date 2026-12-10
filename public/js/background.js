(function () {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.setAttribute("data-bs-theme", "dark");
      document.documentElement.classList.add("dark-mode", "no-theme-transition");
    }
  })();