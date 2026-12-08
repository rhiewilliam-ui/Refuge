const c = centre(idDansUrl()) || CENTRES[0];

document.getElementById('c-nom').textContent = c.nom;
document.getElementById('c-etat').innerHTML = etatHtml(c.etat);
document.getElementById('c-fraicheur').innerHTML = fraicheurHtml(c.maj_min);
document.getElementById('c-adresse').textContent = c.adresse + ', ' + c.cp + ' ' + commune(c.code_insee).nom;
document.getElementById('c-places').textContent = c.places + ' / ' + c.capacite;
document.getElementById('c-jauge').style.width = Math.round((c.capacite - c.places) / c.capacite * 100) + '%';

if (enZoneDanger(c)) {
    document.getElementById('c-distance').textContent = "⚠ Ce centre est dans une zone d'incendie : il n'est pas proposé.";
}

const services = [['Accès PMR', c.pmr], ['Animaux acceptés', c.animaux], ['Sanitaires', c.sanitaires], ['Restauration', c.resto]];
let html = '';
for (const s of services) {
    if (s[1]) {
        html += `<li class="oui">✓ ${s[0]}</li>`;
    } else {
        html += `<li class="non">✗ ${s[0]}</li>`;
    }
}
document.getElementById('c-services').innerHTML = html;

const bouton = document.getElementById('btn-favori');

function afficherBouton() {
    bouton.hidden = role !== 'utilisateur';
    bouton.textContent = FAVORIS.includes(c.id) ? '★ Dans mes favoris' : '☆ Ajouter aux favoris';
}

bouton.addEventListener('click', function () {
    if (FAVORIS.includes(c.id)) {
        FAVORIS.splice(FAVORIS.indexOf(c.id), 1);
    } else {
        FAVORIS.push(c.id);
    }
    afficherBouton();
});

afficherBouton();

const carte = creerCarte('carte-centre', c.lat, c.lon, 14);
ajouterCentre(carte, c);
