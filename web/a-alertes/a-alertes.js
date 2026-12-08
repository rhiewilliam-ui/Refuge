let html = '<option value="">Aucun (zone libre)</option>';
for (const inc of INCENDIES) {
    html += `<option value="${inc.id}">${inc.titre}</option>`;
}
document.getElementById('al-incendie').innerHTML = html;

html = '';
for (const a of ALERTES) {
    html += alerteHtml(a).replace('</li>', `
        <div class="actions">
            <button type="button" class="btn btn-petit action-simulee" data-message="Alerte modifiée (simulation).">Modifier</button>
            <button type="button" class="btn btn-petit btn-danger action-simulee" data-message="Alerte retirée (simulation).">Retirer</button>
        </div>
    </li>`);
}
document.getElementById('liste-alertes-agent').innerHTML = html;
