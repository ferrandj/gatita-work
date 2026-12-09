---
id: sql-47
title: 47. Les requêtes récursives
summary: WITH RECURSIVE : parcourir une hiérarchie (employés et managers, parrainages) ou générer une suite.
---

::: cours Cours
`WITH RECURSIVE` répète une requête jusqu’à ce qu’elle ne trouve plus rien :

```
WITH RECURSIVE equipe(id, nom, niveau) AS (
  SELECT id, nom, 0 FROM employes WHERE manager_id IS NULL      -- point de départ
  UNION ALL
  SELECT e.id, e.nom, q.niveau + 1                              -- étape suivante
  FROM employes e JOIN equipe q ON e.manager_id = q.id
)
SELECT * FROM equipe;
```

Une partie **de départ**, `UNION ALL`, une partie **récursive** qui se joint à la CTE elle-même.
:::

::: sql sql-47-e1
base: boutique
niveau: 1
== question
Génère les **nombres de 1 à 10** (une colonne).
== solution
WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 10) SELECT x FROM n;
== indice
WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM n WHERE x < 10) SELECT x FROM n;
== explication
Départ 1, puis x + 1 tant que x < 10.
:::

::: sql sql-47-e2
base: boutique
niveau: 2
== question
Affiche **toute la hiérarchie** des employés : id, nom et **niveau** (0 pour la directrice, 1 pour ses managers directs…).
== solution
WITH RECURSIVE equipe(id, nom, niveau) AS (SELECT id, nom, 0 FROM employes WHERE manager_id IS NULL UNION ALL SELECT e.id, e.nom, q.niveau + 1 FROM employes e JOIN equipe q ON e.manager_id = q.id) SELECT id, nom, niveau FROM equipe;
== explication
Départ : l’employée sans manager ; étape : ceux dont le manager est déjà dans la liste.
:::

::: sql sql-47-e3
base: boutique
niveau: 3
== question
Affiche tous les employés (id, nom) qui dépendent, directement ou non, de **Marc Lefèvre** (id 2), sans lui.
== solution
WITH RECURSIVE sous(id, nom) AS (SELECT id, nom FROM employes WHERE manager_id = 2 UNION ALL SELECT e.id, e.nom FROM employes e JOIN sous s ON e.manager_id = s.id) SELECT id, nom FROM sous;
== explication
On part de ses subordonnés directs, puis on descend.
:::

::: sql sql-47-e4
base: boutique
niveau: 3
== question
Affiche la **chaîne de parrainage** de la cliente **Inès** (id 9) : son parrain, le parrain de celui-ci… (id, prénom), sans Inès.
== solution
WITH RECURSIVE chaine(id, prenom, parrain_id) AS (SELECT id, prenom, parrain_id FROM clients WHERE id = (SELECT parrain_id FROM clients WHERE id = 9) UNION ALL SELECT c.id, c.prenom, c.parrain_id FROM clients c JOIN chaine ch ON c.id = ch.parrain_id) SELECT id, prenom FROM chaine;
== explication
On remonte : Gaëlle (7), puis Chloé (3), puis Alice (1).
:::
