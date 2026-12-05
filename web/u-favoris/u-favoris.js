let html = '';
for (const id of FAVORIS) {
    html += centreHtml(centre(id));
}
document.getElementById('liste-favoris').innerHTML = html || "<li class=\"vide\">Aucun favori. Ajoutez-en depuis la fiche d'un centre.</li>";
