const inc = incendie(idDansUrl()) || INCENDIES[0];

document.getElementById('i-titre').textContent = inc.titre;
document.getElementById('i-niveau').innerHTML = niveauHtml(inc.niveau);
document.getElementById('i-infos').textContent = `${LIB_TYPE_FEU[inc.type]} · ${LIB_STATUT[inc.statut]} · début ${inc.debut} · ${inc.surface} ha`;
document.getElementById('i-description').textContent = inc.description;
document.getElementById('i-communes').textContent = inc.communes.map(code => commune(code).nom).join(', ');

let html = '';
for (const id of inc.evacues) {
    html += centreHtml(centre(id));
}
document.getElementById('i-evacues').innerHTML = html;

html = '';
for (const a of ALERTES) {
    if (a.incendie === inc.id) html += alerteHtml(a);
}
document.getElementById('i-alertes').innerHTML = html || '<li class="vide">Aucune alerte.</li>';

const carte = creerCarte('carte-incident', inc.cercles[0].lat, inc.cercles[0].lon, 11);
ajouterZones(carte, inc);
