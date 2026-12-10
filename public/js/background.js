(function () {
      if (localStorage.getItem("theme") === "dark") {
        var root = document.documentElement;
        root.setAttribute("data-bs-theme", "dark");
        root.classList.add("dark-mode", "no-theme-transition");
        root.style.backgroundColor = "#07080f";
        root.style.colorScheme = "dark";
      }
    })();