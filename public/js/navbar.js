// =========================================
// MOBILE BOTTOM DOCK & SLIDE-UP ACCOUNT SHEET
// =========================================
(() => {
  const openBtn = document.getElementById("openMobileAccountSheet");
  const closeBtn = document.getElementById("closeMobileAccountSheet");
  const sheet = document.getElementById("mobileAccountSheet");
  const backdrop = document.getElementById("mobileSheetBackdrop");
  const dockItems = document.querySelectorAll(".mobile-bottom-dock .dock-item");

  // Highlight active route in the mobile bottom dock
  const currentPath = window.location.pathname;
  dockItems.forEach((item) => {
    const route = item.getAttribute("data-dock-route");
    if (
      (route === "/listings/new" && currentPath === "/listings/new") ||
      (route === "/profile" && (currentPath.startsWith("/profile") || currentPath === "/login" || currentPath === "/signup")) ||
      (route === "/listings" && currentPath.startsWith("/listings") && currentPath !== "/listings/new")
    ) {
      item.classList.add("active");
    }
  });

  if (!openBtn || !sheet || !backdrop) return;

  const openSheet = () => {
    sheet.classList.add("show");
    backdrop.classList.add("show");
    document.body.style.overflow = "hidden";
  };

  const closeSheet = () => {
    sheet.classList.remove("show");
    backdrop.classList.remove("show");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openSheet);
  if (closeBtn) closeBtn.addEventListener("click", closeSheet);
  backdrop.addEventListener("click", closeSheet);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet.classList.contains("show")) {
      closeSheet();
    }
  });
})();