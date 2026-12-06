let html = '';
for (const inc of INCENDIES) {
    html += `<tr>
        <td>${inc.titre}</td>
        <td>${LIB_TYPE_FEU[inc.type]}</td>
        <td>${niveauHtml(inc.niveau)}</td>
        <td>${LIB_STATUT[inc.statut]}</td>
        <td>${inc.debut}</td>
        <td class="actions">
            <a href="../incident/index.html?id=${inc.id}" class="btn btn-petit">Voir</a>
            <a href="../a-incident-form/index.html" class="btn btn-petit">Modifier</a>
        </td>
    </tr>`;
}
document.getElementById('tab-incidents').innerHTML = html;
