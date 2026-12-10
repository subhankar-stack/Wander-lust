mapboxgl.accessToken = mapToken;

const isDark =
  document.documentElement.getAttribute("data-bs-theme") === "dark" ||
  document.body.classList.contains("dark-mode");

const map = new mapboxgl.Map({
  container: "map",
  style: isDark
    ? "mapbox://styles/mapbox/dark-v11"
    : "mapbox://styles/mapbox/streets-v12",
  center: listings.geometry.coordinates,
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
const marker = new mapboxgl.Marker({ color: isDark ? "#ff2a6d" : "#fe424d" })
  .setLngLat(listings.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h5>${listings.title}</h5><p>Exact location provided after booking</p>`
    )
  )
  .addTo(map);