let html = '';
for (const p of PARAMETRES) {
    const type = typeof p.valeur === 'number' ? 'number' : 'text';
    html += `<label for="p-${p.cle}">${p.libelle}</label>
        <input type="${type}" id="p-${p.cle}" value="${p.valeur}">`;
}
document.getElementById('liste-parametres').innerHTML = html;
