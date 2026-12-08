const carte = creerCarte('carte-accueil', 49.95, 2.3, 9);
let marqueur = null;

for (const c of CENTRES) {
    ajouterCentre(carte, c);
}
for (const inc of INCENDIES) {
    if (inc.statut !== 'CLOS') ajouterZones(carte, inc);
}

let html = '';
for (const c of CENTRES.filter(c => c.etat === 'OUVERT').slice(0, 5)) {
    html += centreHtml(c);
}
document.getElementById('liste-centres').innerHTML = html;

html = '';
for (const a of ALERTES.slice(0, 2)) {
    html += alerteHtml(a);
}
document.getElementById('alertes-accueil').innerHTML = html;

html = '';
for (const c of COMMUNES) {
    html += `<option value="${c.nom}">`;
}
document.getElementById('liste-communes').innerHTML = html;

function rechercher(lat, lon, libelle) {
    const pmr = document.getElementById('f-pmr').checked;
    const animaux = document.getElementById('f-animaux').checked;
    const resto = document.getElementById('f-resto').checked;

    let resultats = [];
    for (const c of CENTRES) {
        if (c.etat === 'FERME' || enZoneDanger(c)) continue;
        if (pmr && !c.pmr) continue;
        if (animaux && !c.animaux) continue;
        if (resto && !c.resto) continue;
        const distance = distanceKm(lat, lon, c.lat, c.lon);
        if (distance <= 30) resultats.push({ centre: c, distance: distance });
    }

    resultats.sort(function (a, b) {
        if (a.centre.etat !== b.centre.etat) {
            return a.centre.etat === 'OUVERT' ? -1 : 1;
        }
        return a.distance - b.distance;
    });
    resultats = resultats.slice(0, 5);

    document.getElementById('titre-liste').textContent = 'Centres proches de ' + libelle;
    let html = '';
    for (const r of resultats) {
        html += centreHtml(r.centre, r.distance);
    }
    if (html === '') {
        html = '<li class="vide">Aucun centre ouvert à moins de 30 km. Essayez sans filtre ou une autre commune.</li>';
    }
    document.getElementById('liste-centres').innerHTML = html;

    if (marqueur) carte.removeLayer(marqueur);
    marqueur = L.marker([lat, lon]).addTo(carte).bindPopup(libelle);
    carte.setView([lat, lon], 11);
}

document.getElementById('btn-position').addEventListener('click', function () {
    document.getElementById('message-recherche').textContent = "Position simulée à Amiens (maquette). Elle n'est pas enregistrée.";
    rechercher(49.894, 2.295, 'votre position');
});

document.getElementById('form-recherche').addEventListener('submit', function (e) {
    e.preventDefault();
    const texte = document.getElementById('commune').value.trim().toLowerCase();
    const message = document.getElementById('message-recherche');
    if (texte === '') {
        message.textContent = 'Tapez une adresse ou une commune.';
        return;
    }
    const c = COMMUNES.find(x => x.nom.toLowerCase().startsWith(texte) || x.cp === texte);
    if (!c) {
        message.textContent = "Commune introuvable. Vérifiez l'orthographe.";
        return;
    }
    message.textContent = '';
    rechercher(c.lat, c.lon, c.nom);
});
