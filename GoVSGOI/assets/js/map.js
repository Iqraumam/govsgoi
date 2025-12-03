// Initial map setup
var map = L.map('map').setView([26.7906, 80.8742], 14);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

// Bus icon
var busIcon = L.icon({
    iconUrl: '../assets/images/bus.png',
    iconSize: [40, 40],
});

// Marker
var busMarker = L.marker([26.7906, 80.8742], { icon: busIcon }).addTo(map);

// Simulated live movement
let lat = 26.7906;
let lng = 80.8742;

setInterval(() => {
    lat += (Math.random() - 0.5) * 0.001;
    lng += (Math.random() - 0.5) * 0.001;

    busMarker.setLatLng([lat, lng]);
    map.panTo([lat, lng]);

}, 3000);
