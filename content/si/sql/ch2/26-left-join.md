---
id: sql-26
title: 26. Garder toutes les lignes : LEFT JOIN
summary: Garder toutes les lignes de la table de gauche, même sans correspondance (NULL à droite).
---

::: cours Cours
`LEFT JOIN` garde **toutes les lignes de la table de gauche** ; quand il n’y a pas de correspondance, les colonnes de droite valent **NULL**.

```
SELECT f.libelle, e.nom
FROM filieres f
LEFT JOIN etudiants e ON e.filiere = f.code;
```

Pour trouver ce qui **n’a pas** de correspondance : `LEFT JOIN … WHERE droite.id IS NULL`.
:::

::: sql sql-26-e1
base: ecole
niveau: 1
== question
Affiche **toutes les filières** (libellé) et le nom de leurs étudiants, **y compris** les filières sans étudiant.
== solution
SELECT f.libelle, e.nom FROM filieres f LEFT JOIN etudiants e ON e.filiere = f.code;
== indice
FROM filieres f LEFT JOIN etudiants e ON …
== explication
La filière Langues apparaît avec NULL.
:::

::: sql sql-26-e2
base: ecole
niveau: 2
== question
Affiche le **libellé** des filières **qui n’ont aucun étudiant**.
== solution
SELECT f.libelle FROM filieres f LEFT JOIN etudiants e ON e.filiere = f.code WHERE e.id IS NULL;
== explication
LEFT JOIN puis IS NULL côté droit.
:::

::: sql sql-26-e3
base: ecole
niveau: 3
== question
Affiche **chaque étudiant** (prénom, nom) et son **nombre de notes**, y compris ceux qui n’en ont aucune (0).
== solution
SELECT e.prenom, e.nom, COUNT(n.note) FROM etudiants e LEFT JOIN notes n ON n.etudiant_id = e.id GROUP BY e.id, e.prenom, e.nom;
== explication
COUNT(n.note) compte 0 quand il n’y a pas de note (COUNT(*) compterait 1).
:::

::: qcm sql-26-e4
niveau: 2
== question
Quelle jointure garde les cours qui n’ont encore aucune note ?
== choix
- [ ] notes INNER JOIN cours
- [x] cours LEFT JOIN notes
- [ ] notes LEFT JOIN cours
== explication
La table dont on veut toutes les lignes se met à gauche du LEFT JOIN.
:::
