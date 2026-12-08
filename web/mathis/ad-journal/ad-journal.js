let html = '';
for (const j of JOURNAL) {
    html += `<tr><td>${j.date}</td><td>${j.qui}</td><td>${j.action}</td><td>${j.objet}</td></tr>`;
}
document.getElementById('tab-journal').innerHTML = html;
