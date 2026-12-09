-- title: École (étudiants, filières, cours, notes)
-- note: Base d’entraînement inventée. moyenne, email, telephone et filiere peuvent être vides (NULL).
-- schema:
--   etudiants(id, prenom, nom, email, ville, age, filiere, moyenne, date_inscription, telephone)
--   filieres(code, libelle, responsable)
--   cours(id, intitule, filiere, coefficient)
--   notes(etudiant_id, cours_id, note)
CREATE TABLE filieres(code TEXT PRIMARY KEY, libelle TEXT, responsable TEXT);
CREATE TABLE etudiants(id INTEGER PRIMARY KEY, prenom TEXT, nom TEXT, email TEXT, ville TEXT, age INTEGER, filiere TEXT, moyenne REAL, date_inscription TEXT, telephone TEXT);
CREATE TABLE cours(id INTEGER PRIMARY KEY, intitule TEXT, filiere TEXT, coefficient INTEGER);
CREATE TABLE notes(etudiant_id INTEGER, cours_id INTEGER, note REAL);
INSERT INTO filieres VALUES ('GEA','Gestion des entreprises','Mme Roux'),('INFO','Informatique','M. Petit'),('DROIT','Droit','Mme Blanc'),('LANG','Langues','M. Weber');
INSERT INTO etudiants VALUES
 (1,'Léa','Bernard','lea.bernard@ecole.fr','Paris',20,'GEA',14.5,'2023-09-04','0601020304'),
 (2,'Hugo','Petit','hugo.petit@ecole.fr','Lyon',22,'INFO',11.0,'2023-09-04',NULL),
 (3,'Manon','Durand','manon.durand@ecole.fr','Paris',19,'INFO',16.25,'2024-09-02','0611223344'),
 (4,'Nathan','Lopez',NULL,'Marseille',24,'DROIT',9.5,'2022-09-05',NULL),
 (5,'Camille','Roussel','camille.roussel@ecole.fr','Lyon',21,'GEA',12.0,'2023-09-04','0622334455'),
 (6,'Yasmine','Benoit','yasmine.benoit@ecole.fr','Lille',20,'DROIT',15.0,'2024-09-02',NULL),
 (7,'Lucas','Martin','lucas.martin@ecole.fr','Paris',23,'INFO',8.75,'2022-09-05','0633445566'),
 (8,'Sarah','Klein','sarah.klein@ecole.fr','Strasbourg',19,'GEA',17.5,'2024-09-02','0644556677'),
 (9,'Théo','Masson',NULL,'Lyon',25,'INFO',13.0,'2021-09-06',NULL),
 (10,'Julie','Morel','julie.morel@ecole.fr','Marseille',22,'DROIT',10.5,'2023-09-04','0655667788'),
 (11,'Adam','Chevalier','adam.chevalier@ecole.fr','Paris',20,NULL,NULL,'2025-09-01',NULL);
INSERT INTO cours VALUES (1,'Comptabilité','GEA',3),(2,'Économie','GEA',2),(3,'SQL','INFO',4),(4,'Algorithmique','INFO',3),(5,'Droit civil','DROIT',4),(6,'Anglais',NULL,1);
INSERT INTO notes VALUES (1,1,15),(1,2,14),(1,6,13),(2,3,10),(2,4,12),(3,3,17),(3,4,15.5),(3,6,16),(4,5,9),(4,6,10),(5,1,12),(5,2,12),
 (6,5,15),(6,6,15),(7,3,8),(7,4,9.5),(8,1,18),(8,2,17),(9,3,13),(9,4,13),(10,5,10.5);
