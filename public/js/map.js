mapboxgl.accessToken = mapToken;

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
  style: "mapbox://styles/mapbox/streets-v12",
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

new mapboxgl.Marker({ color: "#fe424d" })
  .setLngLat(coordinates)
  .setPopup(popup)
  .addTo(map);