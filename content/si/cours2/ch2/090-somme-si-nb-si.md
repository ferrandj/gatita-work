---
id: si-c2-ch2-l9
title: SOMME.SI, NB.SI et RANG
summary: Additionner ou compter seulement les lignes qui vérifient un critère ; classer.
---

::: cours SOMME.SI
ref: 38 | Chap. 2 · I. D. 2. SOMME.SI | additionner toutes les cellules d’une plage donnée qui vérifient un critère

```
=SOMME.SI(zone de test;test;cellules à additionner)
```

Elle additionne les cellules de la 3e zone **sur les lignes** où la zone de test vérifie le critère.

Recette du centre M13 :

```
=SOMME.SI($F$13:$F$21;M13;$K$13:$K$21)
```

Les zones sont **absolues** pour recopier la formule sur les autres centres ; le critère (M13) reste relatif.
:::

::: formule si-c2-ch2-l9-e1
ref: 38 | Chap. 2 · I. D. 2. SOMME.SI — Application no 4 suite | Ainsi, en O13 la formule sera
niveau: 2
feuille: colonies
cellule: O13
recopie: O13:O16
== question
En **O13** (recopiée jusqu’en O16), la **recette** de chaque centre : somme des totaux payés (K13:K21) des enfants dont le centre (F13:F21) est celui de la colonne M.
== solution
=SOMME.SI($F$13:$F$21;M13;$K$13:$K$21)
== explication
Les deux zones sont verrouillées ; M13 suit la ligne pour prendre chaque centre.
:::

::: cours NB.SI
ref: 39 | Chap. 2 · I. D. 3. NB.SI | il s’agit de compter le nombre d’appari

```
=NB.SI(zone de test;test)
```

compte les cellules qui vérifient le critère. Nombre d’enfants de la tranche M18 : `=NB.SI(E$13:E$21;M18)`.

Le critère peut être une cellule, un texte (`"Lyon"`), ou une comparaison entre guillemets : `">=10"`, `"<>Paris"`. L’étoile `*` remplace n’importe quels caractères : `"L*"`.
:::

::: formule si-c2-ch2-l9-e2
ref: 39 | Chap. 2 · I. D. 3. NB.SI — Application no 4 suite | Pour indiquer en N18 le nombre d’enfants correspondant à la tranche 1
niveau: 1
feuille: colonies
cellule: N18
recopie: N18:N22
== question
En **N18** (recopiée jusqu’en N22), le **nombre d’enfants** de la tranche indiquée en colonne M (tranches en E13:E21).
== solution
=NB.SI(E$13:E$21;M18)
== explication
La plage des tranches est bloquée en lignes (E$13:E$21) ; M18 suit la ligne.
:::

::: formule si-c2-ch2-l9-e3
ref: 39 | Chap. 2 · I. D. 3. NB.SI | NB.SI fonctionne de manière similaire à SOMME.SI
niveau: 2
feuille: colonies
cellule: N13
recopie: N13:N16
== question
En **N13** (recopiée jusqu’en N16), le **nombre d’enfants** inscrits dans chaque centre de la colonne M (centres des enfants en F13:F21).
== solution
=NB.SI($F$13:$F$21;M13)
== explication
Même logique que la recette, mais on compte au lieu d’additionner.
:::

::: formule si-c2-ch2-l9-e4
ref: 39 | Chap. 2 · I. D. 3. NB.SI | =NB.SI (zone de test ; test)
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, compte les enfants qui ont **au moins 10 ans** (âges en C13:C21).
== solution
=NB.SI(C13:C21;">=10")
== explication
Une comparaison comme critère s’écrit entre guillemets : ">=10".
:::

::: formule si-c2-ch2-l9-e5
ref: 38 | Chap. 2 · I. D. 2. SOMME.SI | =SOMME.SI (zone de test ; test ; cellules à additionner)
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le total des **frais d’acheminement** (I13:I21) payés par les enfants qui ont demandé l’acheminement (« oui » en G13:G21).
== solution
=SOMME.SI(G13:G21;"oui";I13:I21)
== explication
Zone de test G, critère "oui", cellules à additionner I.
:::

::: cours RANG
ref: 39 | Chap. 2 · I. D. 4. RANG | RANG permet d’indiquer la position d’un élément dans une liste donnée

`=RANG(valeur;zone)` donne la **position** d’une valeur dans une liste, la plus grande étant 1re (ordre décroissant par défaut).

`=RANG(B4;B4:B8)` → 1 : 50 % est le premier taux de réduction de la liste.
:::

::: formule si-c2-ch2-l9-e6
ref: 39 | Chap. 2 · I. D. 4. RANG | Ainsi, la formule =RANG(B4;B4:B8) retourne
niveau: 2
feuille: colonies
cellule: C4
recopie: C4:C8
== question
En **C4** (recopiée jusqu’en C8), le **rang** de chaque taux de réduction (B4 à B8) dans la liste des taux.
== solution
=RANG(B4;$B$4:$B$8)
== explication
La valeur suit la ligne, la liste doit être fixe : $B$4:$B$8.
:::

::: qcm si-c2-ch2-l9-e7
ref: 38 | Chap. 2 · I. D. 2. SOMME.SI — Application no 4 suite | On notera ici la présence des références absolues
niveau: 2
== question
Pourquoi les zones de `=SOMME.SI($F$13:$F$21;M13;$K$13:$K$21)` sont-elles absolues ?
== choix
- [x] Pour recopier la formule sur les autres centres sans que les zones se décalent
- [ ] Parce que SOMME.SI l’exige toujours
- [ ] Pour que M13 reste fixe
== explication
Les zones de données ne bougent pas ; seul le critère (M13) change d’une ligne à l’autre.
:::
