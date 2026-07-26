const map = L.map('map').setView([20, 0], 2); // [lat, lng], zoom level

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
  maxZoom: 19,
  noWrap: true
}).addTo(map);
map.setView([20, 0], 3);