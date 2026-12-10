// Inside openDrawer():
document.body.style.overflow = "hidden";

// Inside closeDrawer():
document.body.style.overflow = "";

// Inside searchForm submit handler (after filterCardsBySearch()):
const navbarCollapse = document.getElementById("navbarNavAltMarkup");
if (navbarCollapse && navbarCollapse.classList.contains("show")) {
  bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
}