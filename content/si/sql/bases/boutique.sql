-- title: Boutique en ligne (clients, produits, commandes, abonnements, employés)
-- note: Base d’entraînement inventée. fiche (caractéristiques) et tags sont du JSON ; email, telephone et parrain_id peuvent être vides.
-- schema:
--   clients(id, prenom, nom, ville, email, telephone, date_inscription, parrain_id)
--   produits(id, nom, categorie, prix, stock, fiche, tags)
--   commandes(id, client_id, date_commande, statut)
--   lignes(commande_id, produit_id, quantite, prix_unitaire)
--   evenements(client_id, etape, date_evt)          étapes : visite, panier, paiement
--   abonnements(client_id, mois, montant)            mois au format AAAA-MM
--   employes(id, nom, service, salaire, manager_id)
CREATE TABLE clients(id INTEGER PRIMARY KEY, prenom TEXT, nom TEXT, ville TEXT, email TEXT, telephone TEXT, date_inscription TEXT, parrain_id INTEGER);
CREATE TABLE produits(id INTEGER PRIMARY KEY, nom TEXT, categorie TEXT, prix REAL, stock INTEGER, fiche TEXT, tags TEXT);
CREATE TABLE commandes(id INTEGER PRIMARY KEY, client_id INTEGER, date_commande TEXT, statut TEXT);
CREATE TABLE lignes(commande_id INTEGER, produit_id INTEGER, quantite INTEGER, prix_unitaire REAL);
CREATE TABLE evenements(client_id INTEGER, etape TEXT, date_evt TEXT);
CREATE TABLE abonnements(client_id INTEGER, mois TEXT, montant REAL);
CREATE TABLE employes(id INTEGER PRIMARY KEY, nom TEXT, service TEXT, salaire REAL, manager_id INTEGER);
INSERT INTO clients VALUES
 (1,'Alice','Martin','Paris','alice.martin@mail.fr','06 12 34 56 78','2024-01-15',NULL),
 (2,'Bruno','Leroy','Lyon','bruno.leroy@mail.fr','07 98 76 54 32','2024-02-03',1),
 (3,'Chloé','Faure','Paris','chloe.faure@mail.fr','06 11 22 33 44','2024-02-20',1),
 (4,'David','Morel','Nantes',NULL,'0612','2024-03-11',2),
 (5,'Emma','Girard','Lyon','emma.girard@mail.fr','06 55 44 33 22','2024-05-07',NULL),
 (6,'Farid','Benali','Lille','farid.benali@mail','07 10 20 30 40','2024-06-30',5),
 (7,'Gaëlle','Robin','Paris','gaelle.robin@mail.fr',NULL,'2025-01-09',3),
 (8,'Hugo','Lambert','Bordeaux','hugo@lambert','06 00 00 00 0','2025-02-14',NULL),
 (9,'Inès','Caron','Nantes','ines.caron@mail.fr','07 77 88 99 00','2025-03-02',7),
 (10,'Jules','Perrin','Lille',NULL,NULL,'2025-04-18',NULL);
INSERT INTO produits VALUES
 (1,'Clavier mécanique','Informatique',89.9,25,'{"marque":"Keyo","couleur":"noir","garantie":2}','["gaming","usb"]'),
 (2,'Souris sans fil','Informatique',29.9,60,'{"marque":"Keyo","couleur":"gris","garantie":1}','["bureau","sans-fil"]'),
 (3,'Écran 27 pouces','Informatique',249.0,8,'{"marque":"Visio","couleur":"noir","garantie":3}','["bureau"]'),
 (4,'Lampe de bureau','Maison',39.0,15,'{"marque":"Lumo","couleur":"blanc"}','["bureau","led"]'),
 (5,'Fauteuil ergonomique','Maison',199.0,0,'{"marque":"Assis","couleur":"noir","garantie":5}','[]'),
 (6,'Carnet A5','Papeterie',6.5,200,'{"marque":"Papyr"}','["école"]'),
 (7,'Stylo plume','Papeterie',24.0,40,'{"marque":"Papyr","couleur":"bleu"}','["école","cadeau"]'),
 (8,'Casque audio','Informatique',129.0,12,'{"marque":"Sonix","couleur":"rouge","garantie":2}','["gaming","sans-fil"]');
INSERT INTO commandes VALUES
 (1,1,'2024-01-20','livrée'),(2,2,'2024-02-10','livrée'),(3,1,'2024-03-05','livrée'),(4,3,'2024-03-18','livrée'),(5,4,'2024-04-02','annulée'),
 (6,5,'2024-05-12','livrée'),(7,2,'2024-06-08','livrée'),(8,6,'2024-07-01','livrée'),(9,3,'2024-09-15','livrée'),(10,1,'2024-11-28','livrée'),
 (11,7,'2025-01-12','livrée'),(12,2,'2025-02-03','livrée'),(13,8,'2025-02-20','en cours'),(14,5,'2025-03-09','livrée'),(15,9,'2025-03-25','livrée'),
 (16,1,'2025-04-14','livrée'),(17,3,'2025-05-06','en cours'),(18,6,'2025-06-01','livrée');
INSERT INTO lignes VALUES
 (1,1,1,89.9),(1,6,3,6.5),(2,3,1,249.0),(3,2,2,29.9),(4,5,1,199.0),(4,4,1,39.0),(5,8,1,129.0),(6,7,2,24.0),(6,6,5,6.5),
 (7,1,1,89.9),(7,2,1,29.9),(8,8,1,129.0),(9,3,1,249.0),(10,6,10,6.5),(10,7,1,24.0),(11,4,2,39.0),(12,8,1,129.0),(12,2,1,29.9),
 (13,1,1,89.9),(14,5,1,199.0),(15,7,3,24.0),(16,3,2,249.0),(17,6,4,6.5),(18,1,1,89.9),(18,8,1,129.0);
INSERT INTO evenements VALUES
 (1,'visite','2025-03-01'),(2,'visite','2025-03-01'),(3,'visite','2025-03-02'),(4,'visite','2025-03-02'),(5,'visite','2025-03-03'),
 (6,'visite','2025-03-03'),(7,'visite','2025-03-04'),(8,'visite','2025-03-04'),(9,'visite','2025-03-05'),(10,'visite','2025-03-05'),
 (1,'panier','2025-03-01'),(2,'panier','2025-03-02'),(3,'panier','2025-03-02'),(5,'panier','2025-03-04'),(6,'panier','2025-03-04'),
 (7,'panier','2025-03-05'),(8,'panier','2025-03-06'),(9,'panier','2025-03-06'),
 (1,'paiement','2025-03-01'),(2,'paiement','2025-03-03'),(3,'paiement','2025-03-03'),(5,'paiement','2025-03-05'),(7,'paiement','2025-03-06'),(9,'paiement','2025-03-07');
INSERT INTO abonnements VALUES
 (1,'2025-01',20),(1,'2025-02',20),(1,'2025-03',20),(1,'2025-04',20),(1,'2025-05',20),(1,'2025-06',20),
 (2,'2025-01',20),(2,'2025-02',20),(2,'2025-03',20),
 (3,'2025-02',30),(3,'2025-03',30),(3,'2025-04',30),(3,'2025-05',30),(3,'2025-06',30),
 (5,'2025-01',20),(5,'2025-02',20),(5,'2025-03',20),(5,'2025-04',30),(5,'2025-05',30),(5,'2025-06',30),
 (7,'2025-04',20),(7,'2025-05',20),(7,'2025-06',20),
 (9,'2025-03',30),(9,'2025-04',30);
INSERT INTO employes VALUES (1,'Sophie Durand','Direction',6000,NULL),(2,'Marc Lefèvre','Ventes',4200,1),(3,'Nadia Haddad','Informatique',4500,1),
 (4,'Paul Simon','Ventes',2800,2),(5,'Léa Moreau','Ventes',3000,2),(6,'Tom Garcia','Informatique',3200,3),(7,'Yanis Roux','Informatique',3500,3),
 (8,'Zoé Fabre','Ventes',2600,4);
