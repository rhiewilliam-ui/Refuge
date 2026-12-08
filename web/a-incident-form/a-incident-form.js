const carte = creerCarte('carte-incident-form', 50.1, 2.2, 9);
const nouveauxCercles = L.layerGroup().addTo(carte);
let cercles = [];

for (const inc of INCENDIES) {
    ajouterZones(carte, inc);
}

carte.on('click', function (e) {
    const rayon = Number(document.getElementById('fi-rayon').value) || 1;
    cercles.push({ lat: e.latlng.lat, lon: e.latlng.lng });
    L.circle(e.latlng, { radius: rayon * 1000, color: '#ef6c00', fillOpacity: 0.3 }).addTo(nouveauxCercles);
    afficherNbCercles();
});

function afficherNbCercles() {
    if (cercles.length === 0) {
        document.getElementById('nb-cercles').textContent = 'Aucun cercle.';
    } else {
        document.getElementById('nb-cercles').textContent = cercles.length + ' cercle(s) dans la zone.';
    }

    let doublon = false;
    for (const s of cercles) {
        for (const inc of INCENDIES) {
            if (inc.statut === 'CLOS') continue;
            for (const z of inc.cercles) {
                if (distanceKm(s.lat, s.lon, z.lat, z.lon) < 5) doublon = true;
            }
        }
    }
    document.getElementById('doublon').hidden = !doublon;
}

document.getElementById('btn-effacer-cercles').addEventListener('click', function () {
    cercles = [];
    nouveauxCercles.clearLayers();
    afficherNbCercles();
});
