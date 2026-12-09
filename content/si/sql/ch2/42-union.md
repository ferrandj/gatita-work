---
id: sql-42
title: 42. Empiler deux résultats : UNION
summary: Mettre bout à bout les lignes de deux requêtes (UNION sans doublons, UNION ALL avec).
---

::: cours Cours
`UNION` **empile** les lignes de deux requêtes qui ont le **même nombre de colonnes** (de types compatibles) :

```
SELECT ville FROM clients
UNION
SELECT 'Paris';
```

- `UNION` supprime les doublons ; `UNION ALL` les garde (et va plus vite) ;
- un seul `ORDER BY`, à la fin.
:::

::: sql sql-42-e1
base: boutique
niveau: 1
== question
Affiche en une colonne la **liste des noms** des clients **et** des employés, sans doublon.
== solution
SELECT nom FROM clients UNION SELECT nom FROM employes;
== indice
SELECT … FROM clients UNION SELECT … FROM employes
== explication
Même nombre de colonnes des deux côtés.
:::

::: sql sql-42-e2
base: boutique
niveau: 2
== question
Affiche le prénom des clients de **Paris** et celui des clients de **Lyon** avec `UNION ALL` (une colonne prénom, une colonne ville).
== solution
SELECT prenom, ville FROM clients WHERE ville = 'Paris' UNION ALL SELECT prenom, ville FROM clients WHERE ville = 'Lyon';
== explication
UNION ALL empile tout (ici, un simple IN suffirait : c’est pour s’entraîner).
:::

::: sql sql-42-e3
base: boutique
niveau: 3
== question
Affiche une liste **type / nom** : « client » + nom des clients de Lille, puis « employé » + nom des employés du service Ventes.
== solution
SELECT 'client', nom FROM clients WHERE ville = 'Lille' UNION ALL SELECT 'employé', nom FROM employes WHERE service = 'Ventes';
== explication
Une colonne de texte fixe permet de savoir d’où vient chaque ligne.
:::
