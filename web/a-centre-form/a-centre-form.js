remplirSelectCommunes('fc-commune', false);

const c = centre(idDansUrl());

if (c) {
    document.getElementById('titre-form-centre').textContent = 'Modifier : ' + c.nom;
    document.getElementById('fc-nom').value = c.nom;
    document.getElementById('fc-adresse').value = c.adresse;
    document.getElementById('fc-cp').value = c.cp;
    document.getElementById('fc-commune').value = c.code_insee;
    document.getElementById('fc-lat').value = c.lat;
    document.getElementById('fc-lon').value = c.lon;
    document.getElementById('fc-etat').value = c.etat;
    document.getElementById('fc-capacite').value = c.capacite;
    document.getElementById('fc-places').value = c.places;
    document.getElementById('fc-pmr').checked = c.pmr;
    document.getElementById('fc-animaux').checked = c.animaux;
    document.getElementById('fc-sanitaires').checked = c.sanitaires;
    document.getElementById('fc-resto').checked = c.resto;
}

document.getElementById('fc-places').addEventListener('input', function () {
    if (this.value === '0') {
        document.getElementById('fc-etat').value = 'COMPLET';
    }
});
