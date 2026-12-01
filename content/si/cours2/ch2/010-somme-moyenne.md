---
id: si-c2-ch2-l1
title: Les fonctions, SOMME et MOYENNE
summary: Ce qu’est une fonction, ses arguments séparés par « ; », et les deux premières fonctions.
---

::: cours Une fonction, c’est un calcul tout prêt
ref: 17 | Chap. 2 · Introduction | Les fonctions sont des traitements prédéfinis et codés dans Excel

Une **fonction** est un traitement **prédéfini** : on l’appelle par son nom, on lui donne des **arguments** entre parenthèses, **séparés par des « ; »**, et elle **retourne un seul résultat** qui s’affiche dans la cellule.

```
=NOM_DE_LA_FONCTION(argument1;argument2;…)
```

On peut **combiner** plusieurs fonctions (une fonction dans une autre). Le bouton « Insérer une fonction » (fx), à gauche de la barre de formule, donne la liste.

> Pense à adapter le **format** de la cellule au type de résultat (nombre, %, date…).
:::

::: qcm si-c2-ch2-l1-e1
ref: 17 | Chap. 2 · Introduction | Une fonction prend en entrée un (ou plusieurs) argument(s) séparé(s) par des « ; »
niveau: 1
== question
Dans un Excel en français, comment sont séparés les arguments d’une fonction ?
== choix
- [ ] par des virgules
- [x] par des points-virgules « ; »
- [ ] par des espaces
- [ ] par des deux-points « : »
== explication
Une fonction prend un ou plusieurs arguments séparés par des « ; ». Les « : » servent aux plages (A1:A5).
:::

::: cours SOMME
ref: 18 | Chap. 2 · I. A. 1. SOMME | La fonction SOMME permet d’additionner toutes les valeurs des cellules

**SOMME** additionne les valeurs des cellules données en arguments.

- une **plage** : `=SOMME(H13:H21)` (de H13 **à** H21) ;
- ou une **liste** de cellules ou de plages séparées par des « ; » : `=SOMME(H13;H14;H15)`.
:::

::: formule si-c2-ch2-l1-e2
ref: 18 | Chap. 2 · I. A. 1. SOMME — Application no 4 suite | H22  =SOMME(H13:H21)
niveau: 1
feuille: colonies
cellule: H22
== question
Colonies de vacances : en **H22**, le total des **tarifs de base** (H13 à H21).
== solution
=SOMME(H13:H21)
== explication
Le « : » désigne toute la plage de H13 à H21. Les lignes encore vides ne gênent pas.
:::

::: formule si-c2-ch2-l1-e3
ref: 18 | Chap. 2 · I. A. 1. SOMME — Application no 4 suite | K22  =SOMME(K13:K21)
niveau: 1
feuille: colonies
cellule: H22
recopie: H22:I22
== question
Écris en **H22** le total de la colonne, une formule qu’on recopiera en **I22** (total de l’acheminement).
== solution
=SOMME(H13:H21)
== explication
Recopiée d’une colonne vers la droite, `=SOMME(H13:H21)` devient `=SOMME(I13:I21)` : ici, des références relatives sont exactement ce qu’il faut.
:::

::: cours MOYENNE
ref: 19 | Chap. 2 · I. A. 2. MOYENNE | La fonction MOYENNE permet de calculer la moyenne arithmétique

**MOYENNE** calcule la moyenne arithmétique des valeurs : `=MOYENNE(K13:K21)`.

Comme SOMME, elle accepte une plage ou une liste séparée par des « ; ». Les cellules vides ou contenant du texte sont **ignorées**.
:::

::: formule si-c2-ch2-l1-e4
ref: 19 | Chap. 2 · I. A. 2. MOYENNE — Application no 4 suite | La formule pour calculer le prix moyen en N24 sera
niveau: 1
feuille: colonies
cellule: N24
== question
En **N24**, le **prix moyen** payé (colonne K, lignes 13 à 21).
== solution
=MOYENNE(K13:K21)
== explication
`=MOYENNE(K13:K21)` : les lignes vides sont ignorées.
:::

::: ordre si-c2-ch2-l1-e5
ref: 19 | Chap. 2 · I. A. 1. SOMME | Ainsi, en H22, nous aurions pu écrire
niveau: 1
== question
Remets dans l’ordre la somme de trois cellules séparées.
== ordre
=SOMME(
H13
;
H14
;
H15
)
== explication
Une liste de cellules se sépare par des « ; ».
:::

::: qcm si-c2-ch2-l1-e6
ref: 18 | Chap. 2 · I. A. 1. SOMME | La fonction SOMME permet d’additionner
niveau: 1
== question
Que calcule `=SOMME(B2:B5)` ?
== choix
- [ ] B2 + B5
- [x] B2 + B3 + B4 + B5
- [ ] La moyenne de B2 à B5
- [ ] Le nombre de cellules de B2 à B5
== explication
B2:B5 est la plage de B2 à B5 : toutes ses cellules sont additionnées.
:::
