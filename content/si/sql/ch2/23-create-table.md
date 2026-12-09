---
id: sql-23
title: 23. Créer une table avec CREATE TABLE
summary: Définir une table : colonnes, types, clé primaire, NOT NULL, valeur par défaut.
---

::: cours Cours
```
CREATE TABLE salles (
  numero INTEGER PRIMARY KEY,
  batiment TEXT NOT NULL,
  places INTEGER DEFAULT 30
);
```

- chaque colonne a un **type** : `INTEGER`, `REAL` (décimal), `TEXT`, `DATE`… ;
- `PRIMARY KEY` : l’identifiant unique de chaque ligne ;
- `NOT NULL` : valeur obligatoire ; `DEFAULT` : valeur si on n’en donne pas ;
- `REFERENCES autre_table(colonne)` : une **clé étrangère**.

L’appli vérifie la structure obtenue (noms et types des colonnes).
:::

::: sql sql-23-e1
base: ecole
niveau: 1
== question
Crée la table **salles** : `numero` (entier, clé primaire), `batiment` (texte, obligatoire), `places` (entier, 30 par défaut).
== solution
CREATE TABLE salles (numero INTEGER PRIMARY KEY, batiment TEXT NOT NULL, places INTEGER DEFAULT 30);
== verification
SELECT name, type, [notnull], dflt_value, pk FROM pragma_table_info('salles');
== indice
CREATE TABLE salles (numero INTEGER PRIMARY KEY, …);
== explication
Une colonne par ligne de définition, séparées par des virgules.
:::

::: sql sql-23-e2
base: ecole
niveau: 2
== question
Crée la table **absences** : `etudiant_id` (entier, obligatoire), `jour` (DATE), `justifiee` (INTEGER, 0 par défaut).
== solution
CREATE TABLE absences (etudiant_id INTEGER NOT NULL, jour DATE, justifiee INTEGER DEFAULT 0);
== verification
SELECT name, type, [notnull], dflt_value, pk FROM pragma_table_info('absences');
== explication
Pas de clé primaire demandée ici.
:::

::: ordre sql-23-e3
niveau: 1
== question
Remets dans l’ordre la création de la table villes (code clé primaire, nom).
== ordre
CREATE TABLE villes (
code TEXT PRIMARY KEY,
nom TEXT
);
== explication
CREATE TABLE nom ( colonne type contrainte, … );
:::
