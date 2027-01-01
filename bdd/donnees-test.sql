SET NAMES utf8mb4;

INSERT INTO MUNICIPALITY VALUES
('80021', 'Amiens', '80000', '80', 49.894, 2.295),
('80001', 'Abbeville', '80100', '80', 50.105, 1.833),
('80016', 'Albert', '80300', '80', 50.001, 2.652),
('80620', 'Péronne', '80200', '80', 49.932, 2.936),
('80253', 'Doullens', '80600', '80', 50.157, 2.341),
('80561', 'Montdidier', '80500', '80', 49.648, 2.570),
('80212', 'Corbie', '80800', '80', 49.909, 2.508),
('80222', 'Crécy-en-Ponthieu', '80150', '80', 50.252, 1.881),
('80489', 'Longueau', '80330', '80', 49.870, 2.357),
('80799', 'Villers-Bretonneux', '80800', '80', 49.868, 2.518),
('80164', 'Camon', '80450', '80', 49.888, 2.344),
('80725', 'Salouël', '80480', '80', 49.870, 2.243),
('80570', 'Moreuil', '80110', '80', 49.772, 2.483),
('80674', 'Rivery', '80136', '80', 49.901, 2.321),
('80131', 'Boves', '80440', '80', 49.845, 2.391),
('80318', 'Flixecourt', '80420', '80', 50.015, 2.081),
('80685', 'Roye', '80700', '80', 49.698, 2.789),
('80630', 'Poix-de-Picardie', '80290', '80', 49.775, 1.985),
('60104', 'Breteuil', '60120', '60', 49.634, 2.296),
('62080', 'Bapaume', '62450', '62', 50.104, 2.850);

INSERT INTO SHELTER (center_id, center_name, center_address, center_postal_code, center_latitude, center_longitude,
    max_capacity, availables_places, center_state, prm_access, pet_friendly_evacuation_shelter,
    sanitary, restoration, code_insee)
VALUES
(1, 'Gymnase Jean Moulin', '12 rue de la Paix', '80000', 49.886, 2.302, 200, 64, 'OUVERT', 1, 0, 1, 1, '80021'),
(2, 'Salle polyvalente du Pigeonnier', '3 avenue de Grèce', '80000', 49.875, 2.270, 120, 0, 'COMPLET', 1, 1, 1, 0, '80021'),
(3, 'Lycée Delambre', '1 boulevard Faidherbe', '80000', 49.900, 2.285, 300, 210, 'OUVERT', 1, 1, 1, 1, '80021'),
(4, 'Salle des fêtes de Corbie', 'Place de la République', '80800', 49.910, 2.510, 80, 22, 'OUVERT', 0, 1, 1, 0, '80212'),
(5, 'Gymnase municipal d''Albert', '8 rue Jean Jaurès', '80300', 50.003, 2.648, 150, 150, 'FERME', 1, 0, 1, 0, '80016'),
(6, 'Espace culturel d''Abbeville', '20 rue des Capucins', '80100', 50.107, 1.830, 250, 180, 'OUVERT', 1, 0, 1, 1, '80001'),
(7, 'Salle Pierre Coubertin', '2 rue du Stade', '80150', 50.245, 1.890, 90, 90, 'FERME', 0, 0, 1, 0, '80222'),
(8, 'Collège de Péronne', '5 rue Saint-Fursy', '80200', 49.930, 2.940, 180, 75, 'OUVERT', 1, 1, 1, 1, '80620'),
(9, 'Salle des sports de Doullens', '14 route d''Arras', '80600', 50.160, 2.345, 110, 4, 'OUVERT', 0, 0, 1, 0, '80253'),
(10, 'Halle de Montdidier', 'Place du Marché', '80500', 49.650, 2.568, 140, 98, 'OUVERT', 1, 1, 0, 1, '80561');

INSERT INTO FIRE (fire_id, fire_title, fire_type, fire_description, fire_level, fire_status, fire_size, fire_start)
VALUES
(1, 'Feu de forêt de Crécy', 'FEU_FORET', 'Incendie dans la forêt de Crécy, poussé par le vent d''ouest. Routes D111 et D938 fermées.', 'ELEVE', 'EN_COURS', 340, '2026-11-25 09:40:00'),
(2, 'Feu de cultures près d''Albert', 'FEU_CULTURES', 'Feu de champ maîtrisé, surveillance en cours.', 'MODERE', 'MAITRISE', 45, '2026-11-24 16:15:00');

INSERT INTO DANGER_CIRCLE (circle_latitude, circle_longitude, circle_radius_km, circle_order, fire_id)
VALUES
(50.230, 1.900, 3, 1, 1),
(50.250, 1.950, 2, 2, 1),
(50.020, 2.680, 1.5, 1, 2);
