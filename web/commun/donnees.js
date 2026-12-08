const COMMUNES = [
    { code_insee: '80021', nom: 'Amiens',            cp: '80000', lat: 49.894, lon: 2.295 },
    { code_insee: '80001', nom: 'Abbeville',         cp: '80100', lat: 50.105, lon: 1.833 },
    { code_insee: '80016', nom: 'Albert',            cp: '80300', lat: 50.001, lon: 2.652 },
    { code_insee: '80620', nom: 'Péronne',           cp: '80200', lat: 49.932, lon: 2.936 },
    { code_insee: '80253', nom: 'Doullens',          cp: '80600', lat: 50.157, lon: 2.341 },
    { code_insee: '80561', nom: 'Montdidier',        cp: '80500', lat: 49.648, lon: 2.570 },
    { code_insee: '80212', nom: 'Corbie',            cp: '80800', lat: 49.909, lon: 2.508 },
    { code_insee: '80222', nom: 'Crécy-en-Ponthieu', cp: '80150', lat: 50.252, lon: 1.881 },
    { code_insee: '80688', nom: 'Rue',               cp: '80120', lat: 50.272, lon: 1.669 },
    { code_insee: '80410', nom: 'Ham',               cp: '80400', lat: 49.747, lon: 3.073 }
];

const CENTRES = [
    { id: 1, nom: 'Gymnase Jean Moulin', adresse: '12 rue de la Paix', cp: '80000', code_insee: '80021', lat: 49.886, lon: 2.302, capacite: 200, places: 64, etat: 'OUVERT', pmr: true, animaux: false, sanitaires: true, resto: true, maj_min: 12 },
    { id: 2, nom: 'Salle polyvalente du Pigeonnier', adresse: '3 avenue de Grèce', cp: '80000', code_insee: '80021', lat: 49.875, lon: 2.270, capacite: 120, places: 0, etat: 'COMPLET', pmr: true, animaux: true, sanitaires: true, resto: false, maj_min: 35 },
    { id: 3, nom: 'Lycée Delambre', adresse: '1 boulevard Faidherbe', cp: '80000', code_insee: '80021', lat: 49.900, lon: 2.285, capacite: 300, places: 210, etat: 'OUVERT', pmr: true, animaux: true, sanitaires: true, resto: true, maj_min: 150 },
    { id: 4, nom: 'Salle des fêtes de Corbie', adresse: 'Place de la République', cp: '80800', code_insee: '80212', lat: 49.910, lon: 2.510, capacite: 80, places: 22, etat: 'OUVERT', pmr: false, animaux: true, sanitaires: true, resto: false, maj_min: 45 },
    { id: 5, nom: 'Gymnase municipal d\'Albert', adresse: '8 rue Jean Jaurès', cp: '80300', code_insee: '80016', lat: 50.003, lon: 2.648, capacite: 150, places: 150, etat: 'FERME', pmr: true, animaux: false, sanitaires: true, resto: false, maj_min: 600 },
    { id: 6, nom: 'Espace culturel d\'Abbeville', adresse: '20 rue des Capucins', cp: '80100', code_insee: '80001', lat: 50.107, lon: 1.830, capacite: 250, places: 180, etat: 'OUVERT', pmr: true, animaux: false, sanitaires: true, resto: true, maj_min: 480 },
    { id: 7, nom: 'Salle Pierre Coubertin', adresse: '2 rue du Stade', cp: '80150', code_insee: '80222', lat: 50.245, lon: 1.890, capacite: 90, places: 90, etat: 'FERME', pmr: false, animaux: false, sanitaires: true, resto: false, maj_min: 20 },
    { id: 8, nom: 'Collège de Péronne', adresse: '5 rue Saint-Fursy', cp: '80200', code_insee: '80620', lat: 49.930, lon: 2.940, capacite: 180, places: 75, etat: 'OUVERT', pmr: true, animaux: true, sanitaires: true, resto: true, maj_min: 8 },
    { id: 9, nom: 'Salle des sports de Doullens', adresse: '14 route d\'Arras', cp: '80600', code_insee: '80253', lat: 50.160, lon: 2.345, capacite: 110, places: 4, etat: 'OUVERT', pmr: false, animaux: false, sanitaires: true, resto: false, maj_min: 70 },
    { id: 10, nom: 'Halle de Montdidier', adresse: 'Place du Marché', cp: '80500', code_insee: '80561', lat: 49.650, lon: 2.568, capacite: 140, places: 98, etat: 'OUVERT', pmr: true, animaux: true, sanitaires: false, resto: true, maj_min: 25 }
];

const INCENDIES = [
    { id: 1, titre: 'Feu de forêt de Crécy', type: 'FEU_FORET', niveau: 'ELEVE', statut: 'EN_COURS', surface: 340, debut: '2026-11-25 09:40',
      description: 'Incendie dans la forêt de Crécy, poussé par le vent d\'ouest. Routes D111 et D938 fermées.',
      communes: ['80222', '80688'], evacues: [7],
      cercles: [ { lat: 50.230, lon: 1.900, rayon: 3 }, { lat: 50.250, lon: 1.950, rayon: 2 } ] },
    { id: 2, titre: 'Feu de cultures près d\'Albert', type: 'FEU_CULTURES', niveau: 'MODERE', statut: 'MAITRISE', surface: 45, debut: '2026-11-24 16:15',
      description: 'Feu de champ maîtrisé, surveillance en cours.',
      communes: ['80016'], evacues: [5],
      cercles: [ { lat: 50.020, lon: 2.680, rayon: 1.5 } ] }
];

const ALERTES = [
    { id: 1, type: 'CONSIGNE_OFFICIELLE', titre: 'Évacuation de Crécy-en-Ponthieu (nord)', message: 'Les habitants au nord de la D938 doivent rejoindre un centre d\'accueil ouvert.', emetteur: 'Préfecture de la Somme', date: '2026-11-25 10:05', fin: '2026-11-26 10:00', incendie: 1, commune: '80222' },
    { id: 2, type: 'ALERTE', titre: 'Fumées sur Abbeville', message: 'Fermez portes et fenêtres, limitez les déplacements.', emetteur: 'SDIS 80', date: '2026-11-25 11:30', fin: '2026-11-25 20:00', incendie: 1, commune: '80001' },
    { id: 3, type: 'INFORMATION', titre: 'Feu maîtrisé près d\'Albert', message: 'Le feu de cultures est maîtrisé. Le gymnase reste fermé par précaution.', emetteur: 'Mairie d\'Albert', date: '2026-11-24 19:00', fin: '2026-11-26 19:00', incendie: 2, commune: '80016' },
    { id: 4, type: 'RECOMMANDATION', titre: 'Préparez un sac d\'urgence', message: 'Papiers, médicaments, chargeur, eau : gardez un sac prêt en cas d\'évacuation.', emetteur: 'Préfecture de la Somme', date: '2026-11-25 08:00', fin: '2026-11-30 08:00', incendie: null, commune: '80021' }
];

const ZONES = [
    { nom: 'Maison', commune: '80021', rayon: 5 },
    { nom: 'Parents', commune: '80001', rayon: 10 }
];
const FAVORIS = [1, 3, 6];

const AGENTS = [
    { nom: 'Martin', prenom: 'Julie', email: 'j.martin@somme.gouv.fr', service: 'Préfecture de la Somme', role: 'AGENT', derniere: '2026-11-25 10:02', actif: true },
    { nom: 'Lefèvre', prenom: 'Thomas', email: 't.lefevre@sdis80.fr', service: 'SDIS 80', role: 'AGENT', derniere: '2026-11-25 11:28', actif: true },
    { nom: 'Bernard', prenom: 'Sophie', email: 's.bernard@amiens.fr', service: 'Mairie d\'Amiens', role: 'AGENT', derniere: '2026-10-02 09:15', actif: false },
    { nom: 'Petit', prenom: 'Marc', email: 'm.petit@refuge.fr', service: '', role: 'ADMIN', derniere: '2026-11-25 08:30', actif: true }
];

const PARAMETRES = [
    { cle: 'seuil_a_verifier_min', libelle: 'Information « à vérifier » après (minutes)', valeur: 60 },
    { cle: 'seuil_ancienne_min', libelle: 'Information « ancienne » après (minutes)', valeur: 360 },
    { cle: 'rayon_recherche_km', libelle: 'Rayon de recherche par défaut (km)', valeur: 30 },
    { cle: 'nb_resultats', libelle: 'Nombre de résultats proposés', valeur: 5 },
    { cle: 'conservation_jours', libelle: 'Conservation des comptes inactifs (jours)', valeur: 365 },
    { cle: 'texte_bandeau', libelle: 'Texte du bandeau', valeur: 'EXERCICE - prototype pédagogique' }
];

const JOURNAL = [
    { date: '2026-11-25 11:30', qui: 'Thomas Lefèvre', action: 'PUBLICATION', objet: 'ALERTE n° 2' },
    { date: '2026-11-25 10:05', qui: 'Julie Martin', action: 'PUBLICATION', objet: 'ALERTE n° 1' },
    { date: '2026-11-25 09:52', qui: 'Julie Martin', action: 'CREATION', objet: 'INCENDIE n° 1' },
    { date: '2026-11-25 09:20', qui: 'inconnu', action: 'CONNEXION_ECHOUEE', objet: 'UTILISATEUR' },
    { date: '2026-11-24 19:10', qui: 'Thomas Lefèvre', action: 'CHANGEMENT_ETAT', objet: 'CENTRE n° 5' },
    { date: '2026-11-24 16:30', qui: 'Thomas Lefèvre', action: 'CREATION', objet: 'INCENDIE n° 2' }
];
