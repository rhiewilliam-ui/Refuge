const MENUS = {
    citoyen: [['accueil', 'Carte'], ['alertes', 'Alertes'], ['connexion', 'Connexion']],
    utilisateur: [['accueil', 'Carte'], ['alertes', 'Alertes'], ['u-zones', 'Mes zones'], ['u-favoris', 'Mes favoris'], ['u-besoins', 'Mes besoins'], ['u-compte', 'Mon compte'], ['deconnexion', 'Déconnexion']],
    agent: [['accueil', 'Carte'], ['a-centres', 'Centres'], ['a-incidents', 'Incidents'], ['a-alertes', 'Alertes'], ['deconnexion', 'Déconnexion']],
    admin: [['accueil', 'Carte'], ['ad-agents', 'Comptes agents'], ['ad-parametres', 'Paramètres'], ['ad-journal', 'Journal'], ['deconnexion', 'Déconnexion']]
};

const LIB_ETAT = { OUVERT: 'Ouvert', COMPLET: 'Complet', FERME: 'Fermé' };
const COULEUR_ETAT = { OUVERT: '#2e7d32', COMPLET: '#ef6c00', FERME: '#757575' };
const LIB_TYPE_ALERTE = { INFORMATION: 'Information', RECOMMANDATION: 'Recommandation', ALERTE: 'Alerte', CONSIGNE_OFFICIELLE: 'Consigne officielle' };
const LIB_NIVEAU = { FAIBLE: 'Faible', MODERE: 'Modéré', ELEVE: 'Élevé', CRITIQUE: 'Critique' };
const LIB_STATUT = { EN_COURS: 'En cours', MAITRISE: 'Maîtrisé', CLOS: 'Clos' };
const LIB_TYPE_FEU = { FEU_FORET: 'Feu de forêt', FEU_CULTURES: 'Feu de cultures', FEU_HABITATION: "Feu d'habitation", FEU_INDUSTRIEL: 'Feu industriel', AUTRE: 'Autre' };

let role = localStorage.getItem('role') || 'citoyen';
if (document.body.dataset.espace) {
    role = document.body.dataset.espace;
}

function changerRole(nouveau) {
    role = nouveau;
    localStorage.setItem('role', role);
    document.getElementById('choix-role').value = role;
    let html = '';
    for (const lien of MENUS[role]) {
        html += `<a href="../${lien[0]}/index.html">${lien[1]}</a>`;
    }
    document.getElementById('menu').innerHTML = html;
}

function idDansUrl() {
    return Number(new URLSearchParams(location.search).get('id'));
}

function commune(code) {
    return COMMUNES.find(c => c.code_insee === code);
}

function centre(id) {
    return CENTRES.find(c => c.id === id);
}

function incendie(id) {
    return INCENDIES.find(i => i.id === id);
}

function etatHtml(etat) {
    return `<span class="etat etat-${etat.toLowerCase()}">${LIB_ETAT[etat]}</span>`;
}

function niveauHtml(niveau) {
    return `<span class="niveau niveau-${niveau.toLowerCase()}">${LIB_NIVEAU[niveau]}</span>`;
}

function fraicheurHtml(minutes) {
    let texte = 'il y a ' + minutes + ' min';
    if (minutes >= 60) {
        texte = 'il y a ' + Math.round(minutes / 60) + ' h';
    }
    if (minutes > 360) {
        return `<span class="fraicheur ancienne">⚠ Information ancienne : mise à jour ${texte}</span>`;
    }
    if (minutes > 60) {
        return `<span class="fraicheur verifier">Mise à jour ${texte} (à vérifier)</span>`;
    }
    return `<span class="fraicheur">Mise à jour ${texte}</span>`;
}

function alerteHtml(a) {
    let lien = '';
    if (a.incendie) {
        lien = ` · <a href="../incident/index.html?id=${a.incendie}">Voir l'incendie</a>`;
    }
    return `<li class="alerte alerte-${a.type.toLowerCase()}">
        <span class="type-alerte">${LIB_TYPE_ALERTE[a.type]}</span>
        <strong>${a.titre}</strong>
        <p>${a.message}</p>
        <small>${a.emetteur} · ${a.date}${lien}</small>
    </li>`;
}

function centreHtml(c, distance) {
    let infos = commune(c.code_insee).nom;
    if (distance !== undefined) {
        infos += ' · ' + distance.toFixed(1) + ' km';
    }
    infos += ' · ' + c.places + ' places';
    if (c.pmr) infos += ' · PMR';
    if (c.animaux) infos += ' · Animaux';
    if (c.resto) infos += ' · Repas';
    return `<li><a href="../centre/index.html?id=${c.id}" class="ligne-centre">
        <span class="ligne-haut"><strong>${c.nom}</strong>${etatHtml(c.etat)}</span>
        <span>${infos}</span>
        ${fraicheurHtml(c.maj_min)}
    </a></li>`;
}

function remplirSelectCommunes(id, avecToutes) {
    let html = '';
    if (avecToutes) {
        html = '<option value="">Toutes les communes</option>';
    }
    for (const c of COMMUNES) {
        html += `<option value="${c.code_insee}">${c.nom} (${c.cp})</option>`;
    }
    document.getElementById(id).innerHTML = html;
}

function distanceKm(lat1, lon1, lat2, lon2) {
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(a));
}

function enZoneDanger(c) {
    for (const inc of INCENDIES) {
        if (inc.statut === 'CLOS') continue;
        for (const z of inc.cercles) {
            if (distanceKm(c.lat, c.lon, z.lat, z.lon) <= z.rayon) return true;
        }
    }
    return false;
}

function creerCarte(id, lat, lon, zoom) {
    const carte = L.map(id).setView([lat, lon], zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(carte);
    return carte;
}

function ajouterCentre(carte, c) {
    L.circleMarker([c.lat, c.lon], { radius: 9, color: '#fff', weight: 2, fillColor: COULEUR_ETAT[c.etat], fillOpacity: 1 })
        .addTo(carte)
        .bindPopup(`<strong>${c.nom}</strong><br>${LIB_ETAT[c.etat]} · ${c.places} places<br><a href="../centre/index.html?id=${c.id}">Voir la fiche</a>`);
}

function ajouterZones(carte, inc) {
    for (const z of inc.cercles) {
        L.circle([z.lat, z.lon], { radius: z.rayon * 1000, color: '#c62828', fillColor: '#e53935', fillOpacity: 0.25 })
            .addTo(carte)
            .bindPopup(`<strong>${inc.titre}</strong><br>Niveau ${LIB_NIVEAU[inc.niveau]}<br><a href="../incident/index.html?id=${inc.id}">Voir l'incendie</a>`);
    }
}

function toast(texte) {
    const t = document.getElementById('toast');
    t.textContent = texte;
    t.hidden = false;
    setTimeout(() => t.hidden = true, 3000);
}

changerRole(role);

document.getElementById('choix-role').addEventListener('change', function () {
    changerRole(this.value);
    location.href = '../accueil/index.html';
});

document.getElementById('btn-menu').addEventListener('click', function () {
    document.getElementById('menu').classList.toggle('ouvert');
});

document.addEventListener('submit', function (e) {
    if (e.target.classList.contains('formulaire-simule')) {
        e.preventDefault();
        toast(e.target.dataset.message);
    }
});

document.addEventListener('click', function (e) {
    if (e.target.classList.contains('action-simulee')) {
        toast(e.target.dataset.message);
    }
});
