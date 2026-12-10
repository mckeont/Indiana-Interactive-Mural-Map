var map = L.map('map', {
    center: [39.815434056673546, -86.14474102611857],
    zoom: 10
});

var tiles = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors'
    }
);

tiles.addTo(map);
