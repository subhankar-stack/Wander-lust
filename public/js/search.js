// Navbar Live Search & Clear Button
  const searchForm = document.getElementById("navbarSearchForm");
  const searchInput = document.getElementById("navbarSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  if (searchInput) {
    const toggleClearBtn = () => {
      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle("d-none", searchInput.value.trim() === "");
      }
    };

    const filterCardsBySearch = () => {
      const cols = document.querySelectorAll(".listing-col");
      if (cols.length === 0) return; // Not on index page; let form submit normally

      const term = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      cols.forEach((col) => {
        const searchable = [
          col.getAttribute("data-title") || "",
          col.getAttribute("data-location") || "",
          col.getAttribute("data-category") || "",
          col.getAttribute("data-desc") || "",
        ].join(" ").toLowerCase();

        const matches = term === "" || searchable.includes(term);
        col.style.display = matches ? "" : "none";
        if (matches) visibleCount++;
      });

      const emptyBox = document.getElementById("categoryEmptyState");
      if (emptyBox) {
        emptyBox.classList.toggle("d-none", visibleCount > 0);
      }
    };

    toggleClearBtn();
    searchInput.addEventListener("input", () => {
      toggleClearBtn();
      filterCardsBySearch();
    });

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        toggleClearBtn();
        if (document.querySelectorAll(".listing-col").length > 0) {
          filterCardsBySearch();
          // If page was loaded with ?q=..., reset URL cleanly
          if (window.location.search.includes("q=")) {
            window.location.href = "/listings";
          }
        } else {
          searchInput.focus();
        }
      });
    }

    // If already on /listings, filter immediately without page reload on submit
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        if (document.querySelectorAll(".listing-col").length > 0 && !window.location.search.includes("q=")) {
          e.preventDefault();
          filterCardsBySearch();
        }
      });
    }
  }