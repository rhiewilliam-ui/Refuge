function afficherAgents() {
    let html = '';
    AGENTS.forEach(function (a, i) {
        const etat = a.actif ? '<span class="etat etat-ouvert">Actif</span>' : '<span class="etat etat-ferme">Désactivé</span>';
        html += `<tr>
            <td>${a.prenom} ${a.nom}</td>
            <td>${a.email}</td>
            <td>${a.service || '-'}</td>
            <td>${a.role}</td>
            <td>${a.derniere}</td>
            <td>${etat}</td>
            <td class="actions">
                <button type="button" class="btn btn-petit" onclick="basculer(${i})">${a.actif ? 'Désactiver' : 'Réactiver'}</button>
                <button type="button" class="btn btn-petit action-simulee" data-message="Double authentification réinitialisée (simulation).">Réinitialiser 2FA</button>
            </td>
        </tr>`;
    });
    document.getElementById('tab-agents').innerHTML = html;
}

function basculer(i) {
    AGENTS[i].actif = !AGENTS[i].actif;
    afficherAgents();
    toast('Compte mis à jour (simulation).');
}

afficherAgents();
