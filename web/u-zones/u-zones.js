remplirSelectCommunes('z-commune', false);

const carte = creerCarte('carte-zones', 50.0, 2.1, 9);
const cercles = L.layerGroup().addTo(carte);

function afficherZones() {
    let html = '';
    cercles.clearLayers();

    ZONES.forEach(function (z, i) {
        const com = commune(z.commune);
        let nb = 0;
        for (const a of ALERTES) {
            const ca = commune(a.commune);
            if (distanceKm(com.lat, com.lon, ca.lat, ca.lon) <= z.rayon) nb++;
        }
        const alertes = nb > 0 ? `<span class="badge">${nb} active(s)</span>` : 'aucune';
        html += `<tr>
            <td>${z.nom}</td><td>${com.nom}</td><td>${z.rayon} km</td><td>${alertes}</td>
            <td><button type="button" class="btn btn-petit" onclick="supprimerZone(${i})">Supprimer</button></td>
        </tr>`;
        L.circle([com.lat, com.lon], { radius: z.rayon * 1000, color: '#1f4e79', fillOpacity: 0.15 }).addTo(cercles).bindPopup(z.nom);
    });

    document.getElementById('tab-zones').innerHTML = html;
}

function supprimerZone(i) {
    ZONES.splice(i, 1);
    afficherZones();
    toast('Zone supprimée (simulation).');
}

afficherZones();
