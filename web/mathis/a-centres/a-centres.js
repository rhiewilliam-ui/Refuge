function afficherCentres() {
    const seulementObsoletes = document.getElementById('f-obsoletes').checked;
    let html = '';
    for (const c of CENTRES) {
        if (seulementObsoletes && c.maj_min <= 60) continue;
        html += `<tr>
            <td>${c.nom}</td>
            <td>${commune(c.code_insee).nom}</td>
            <td>${etatHtml(c.etat)}</td>
            <td>${c.places} / ${c.capacite}</td>
            <td>${fraicheurHtml(c.maj_min)}</td>
            <td class="actions">
                <a href="../a-centre-form/index.html?id=${c.id}" class="btn btn-petit">Modifier</a>
                <button type="button" class="btn btn-petit" onclick="confirmer(${c.id})">Confirmer</button>
            </td>
        </tr>`;
    }
    document.getElementById('tab-centres').innerHTML = html;
}

function confirmer(id) {
    centre(id).maj_min = 0;
    afficherCentres();
    toast('Informations confirmées sans modification (simulation).');
}

document.getElementById('f-obsoletes').addEventListener('change', afficherCentres);
afficherCentres();
