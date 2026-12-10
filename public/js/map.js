mapboxgl.accessToken = mapToken;

const isDarkTheme = () =>
  document.documentElement.getAttribute("data-bs-theme") === "dark" ||
  document.body.classList.contains("dark-mode");

const getMapStyle = () =>
  isDarkTheme()
    ? "mapbox://styles/mapbox/dark-v11"
    : "mapbox://styles/mapbox/streets-v12";

// Fallback coordinates if an older listing has no saved geometry
const coordinates =
  listings &&
  listings.geometry &&
  Array.isArray(listings.geometry.coordinates) &&
  listings.geometry.coordinates.length === 2
    ? listings.geometry.coordinates
    : [77.209, 28.6139];

const map = new mapboxgl.Map({
  container: "map",
  style: getMapStyle(),
  center: coordinates,
  zoom: 9,
});

// Add zoom and rotation controls
map.addControl(new mapboxgl.NavigationControl(), "top-right");

// Force Mapbox WebGL canvas to stretch to 100% container width
const syncMapSize = () => {
  map.resize();
};

map.on("load", syncMapSize);
window.addEventListener("load", syncMapSize);
window.addEventListener("resize", syncMapSize);
setTimeout(syncMapSize, 250);

const mapContainer = document.getElementById("map");
if (mapContainer && typeof ResizeObserver !== "undefined") {
  new ResizeObserver(syncMapSize).observe(mapContainer);
}

// Listing Location Marker & Popup
const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
  `<h5>${listings.title}</h5><p>Exact location provided after booking</p>`
);

let marker = new mapboxgl.Marker({ color: isDarkTheme() ? "#ff2a6d" : "#fe424d" })
  .setLngLat(coordinates)
  .setPopup(popup)
  .addTo(map);

// Switch Mapbox style & marker color live when toggling Bright / Dark Mode
const themeToggleBtn = document.getElementById("theme-toggle");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    requestAnimationFrame(() => {
      const dark = isDarkTheme();
      map.setStyle(getMapStyle());

      marker.remove();
      marker = new mapboxgl.Marker({ color: dark ? "#ff2a6d" : "#fe424d" })
        .setLngLat(coordinates)
        .setPopup(popup)
        .addTo(map);
    });
  });
}