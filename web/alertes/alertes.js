remplirSelectCommunes('alerte-commune', true);

function afficherAlertes() {
    const code = document.getElementById('alerte-commune').value;
    let html = '';
    for (const a of ALERTES) {
        if (code === '' || a.commune === code) html += alerteHtml(a);
    }
    document.getElementById('liste-alertes').innerHTML = html || '<li class="vide">Aucune alerte active pour cette commune.</li>';
}

document.getElementById('alerte-commune').addEventListener('change', afficherAlertes);
afficherAlertes();

let html = '';
for (const inc of INCENDIES) {
    html += `<li><a href="../incident/index.html?id=${inc.id}" class="ligne-centre">
        <span class="ligne-haut"><strong>${inc.titre}</strong>${niveauHtml(inc.niveau)}</span>
        <span>${LIB_STATUT[inc.statut]} · depuis le ${inc.debut}</span>
    </a></li>`;
}
document.getElementById('liste-incidents-public').innerHTML = html;
