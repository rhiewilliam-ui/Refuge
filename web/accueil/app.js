const carte = L.map('carte').setView([49.894, 2.295], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(carte);

const message = document.getElementById('message');


document.getElementById('btn-position').addEventListener('click', function () {
    if (!navigator.geolocation) {
        message.textContent = "La géolocalisation n'est pas disponible.";
        return;
    }
    navigator.geolocation.getCurrentPosition(
        function (pos) {
            const lat = pos.coords.latitude;
            const lon = pos.coords.longitude;
            L.marker([lat, lon]).addTo(carte).bindPopup('Vous êtes ici');
            carte.setView([lat, lon], 12);
            message.textContent = '';
        },
        function () {
            message.textContent = 'Position refusée : tapez une commune.';
        }
    );
});


document.getElementById('form-commune').addEventListener('submit', function (e) {
    e.preventDefault();
    const commune = document.getElementById('commune').value.trim();
    if (commune === '') {
        message.textContent = 'Tapez une adresse ou une commune.';
        return;
    }
    message.textContent = 'Recherche bientôt disponible.'
});