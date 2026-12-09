---
id: sql-17
title: 17. Remplacer les vides avec COALESCE
summary: COALESCE(a, b, …) renvoie la première valeur non vide : afficher une valeur par défaut à la place de NULL.
---

::: cours Cours
`COALESCE(valeur1, valeur2, …)` renvoie la **première valeur qui n’est pas NULL**.

```
SELECT nom, COALESCE(telephone, 'non renseigné') FROM etudiants;
```

Utile pour afficher une valeur par défaut, ou pour calculer quand une valeur manque (`COALESCE(moyenne, 0)`). Variantes : `IFNULL(a, b)` (deux valeurs), `NULLIF(a, b)` (NULL si a = b).
:::

::: sql sql-17-e1
base: ecole
niveau: 1
== question
Affiche le **nom** et le **téléphone** des étudiants, en écrivant **« non renseigné »** quand il manque.
== solution
SELECT nom, COALESCE(telephone, 'non renseigné') FROM etudiants;
== indice
COALESCE(telephone, '…')
== explication
COALESCE remplace NULL par le texte.
:::

::: sql sql-17-e2
base: ecole
niveau: 2
== question
Affiche le **nom** et un **contact** : l’email s’il existe, sinon le téléphone, sinon « aucun ».
== solution
SELECT nom, COALESCE(email, telephone, 'aucun') FROM etudiants;
== explication
COALESCE essaie les valeurs dans l’ordre.
:::

::: sql sql-17-e3
base: ecole
niveau: 3
== question
Calcule la **moyenne des moyennes** en comptant **0** pour l’étudiant qui n’en a pas (arrondie à 2 décimales).
== solution
SELECT ROUND(AVG(COALESCE(moyenne, 0)), 2) FROM etudiants;
== explication
Sans COALESCE, AVG ignorerait la ligne NULL (12,8) ; avec, elle compte pour 0 (11,64).
:::
