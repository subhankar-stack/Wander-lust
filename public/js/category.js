// Category Drawer Toggle Controls
const categoryDrawer = document.getElementById("categoryDrawer");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const openSidebarBtn = document.getElementById("openSidebarBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const activeCategoryLabel = document.getElementById("activeCategoryLabel");

if (categoryDrawer && sidebarBackdrop && openSidebarBtn) {
  const categoryButtons = categoryDrawer.querySelectorAll(".category-pill-item");

  const openDrawer = () => {
    categoryDrawer.classList.add("open");
    sidebarBackdrop.classList.add("show");
    categoryDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    categoryDrawer.classList.remove("open");
    sidebarBackdrop.classList.remove("show");
    categoryDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openSidebarBtn.addEventListener("click", openDrawer);
  if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeDrawer);
  sidebarBackdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && categoryDrawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  // Highlight selected category, filter listings (supports multiple categories), update badge & close drawer
  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // 1. Move .active highlight to the clicked category
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // 2. Update the badge label on the Categories trigger button
      if (activeCategoryLabel) {
        const labelSpan = btn.querySelector("span");
        activeCategoryLabel.textContent = labelSpan ? labelSpan.textContent : "All";
      }

      // 3. Filter listing cards by selected category (supports comma-separated multi-categories)
      const selectedCategory = (btn.getAttribute("data-category") || "all").toLowerCase();
      document.querySelectorAll(".listing-col").forEach((col) => {
        const cardCategories = (col.getAttribute("data-category") || "")
          .toLowerCase()
          .split(",")
          .map((c) => c.trim());
        const isMatch = selectedCategory === "all" || cardCategories.includes(selectedCategory);
        col.style.display = isMatch ? "" : "none";
      });

      closeDrawer();
    });
  });
}