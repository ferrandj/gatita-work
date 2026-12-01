---
id: si-c2-ch1-l3
title: Les références mixtes (A$1, $A1)
summary: Bloquer seulement la ligne ou seulement la colonne pour recopier dans les deux sens.
---

::: cours Un seul $ : la référence mixte
ref: 13 | Chap. 1 · II. A. 3. Références mixtes | Une référence mixte n’a que la lettre de la colonne ou le nombre de la ligne qui est verrouillé

Une référence **mixte** n’a qu’**un seul** $ :

- `A$1` : la **ligne 1 est bloquée**, la colonne bouge. Recopiée de la colonne B à la colonne C, `=A$1` devient `=B$1` ;
- `$A1` : la **colonne A est bloquée**, la ligne bouge. Recopiée sur la ligne 5, `=$A1` devient `=$A5`.

Règle : le $ se met **devant ce qui ne doit pas bouger**.
:::

::: qcm si-c2-ch1-l3-e1
ref: 13 | Chap. 1 · II. A. 3. Références mixtes | la ligne 1 est absolue, mais la colonne A est relative
niveau: 1
== question
Dans `A$1`, qu’est-ce qui est bloqué ?
== choix
- [ ] La colonne A
- [x] La ligne 1
- [ ] Les deux
- [ ] Rien
== explication
Le $ est devant le 1 : la ligne est absolue, la colonne reste relative.
:::

::: qcm si-c2-ch1-l3-e2
ref: 13 | Chap. 1 · II. A. 3. Références mixtes | Si l’on copie cette formule dans n’importe quelle colonne sur la ligne 5
niveau: 2
== question
`=$A1` est en B1. On la recopie en **D5**. Que devient-elle ?
== choix
- [ ] =$A1
- [x] =$A5
- [ ] =$C5
- [ ] =C$1
== explication
La colonne A est bloquée ($A), la ligne suit : 4 lignes plus bas, 1 → 5.
:::

::: cours La touche F4
ref: 13 | Chap. 1 · II. A. 3. Références mixtes — Remarque | la touche F4 permet d’ajouter facilement des $

Le curseur sur une référence, la touche **F4** ajoute les $ à ta place. Chaque appui passe à l’état suivant :

`A1` → `$A$1` (absolue) → `A$1` (ligne bloquée) → `$A1` (colonne bloquée) → `A1`.
:::

::: ordre si-c2-ch1-l3-e3
ref: 13 | Chap. 1 · II. A. 3. Références mixtes — Remarque | La frappe de cette touche fait successivement passer la référence
niveau: 2
== question
Remets dans l’ordre les états successifs d’une référence quand on appuie sur F4.
== ordre
A1
$A$1
A$1
$A1
== explication
Relative → absolue → ligne verrouillée → colonne verrouillée (puis retour à relative).
:::

::: cours Recopier dans les deux sens (application no 2)
ref: 14 | Chap. 1 · II. B. Application no 2 | On note que le tarif de base est toujours dans la colonne C

On convertit des tarifs (colonne C) avec des taux de change (ligne 4) : la formule de D6 doit être recopiée **à droite et en bas** (D6:F9).

- le tarif est **toujours en colonne C** → on bloque la colonne : `$C6` ;
- le taux est **toujours sur la ligne 4** → on bloque la ligne : `D$4`.

```
D6 =$C6*D$4
```

Recopiée en F9 : `=$C9*F$4`.
:::

::: formule si-c2-ch1-l3-e4
ref: 14 | Chap. 1 · II. B. Application no 2 | Avec ce verrouillage sélectif qui produit des références mixtes
niveau: 2
feuille: devises
cellule: D6
recopie: D6:F9
== question
Application no 2 : écris en **D6** le montant converti (tarif × taux de change), une formule qu’on recopiera sur **D6:F9**.
== solution
=$C6*D$4
== indice
Le tarif est toujours en colonne C, les taux toujours en ligne 4 : un $ à chaque fois, au bon endroit.
== explication
`$C6` : colonne bloquée, ligne libre. `D$4` : ligne bloquée, colonne libre. Avec `=C6*D4` (tout relatif), les résultats sont faux dès la 2e cellule.
:::

::: cours Deux taux, deux colonnes (application no 3)
ref: 16 | Chap. 1 · II. B. Application no 3 | Désormais, D4 =$C4*(1+B$2)

On veut le TTC avec le taux 2013 (B2) en colonne D **et** avec le taux 2014 (C2) en colonne E, en recopiant D4 vers la droite et vers le bas.

- le montant HT est toujours en colonne C → `$C4` ;
- le taux est toujours sur la ligne 2, mais passe de B à C → `B$2`.

```
D4 =$C4*(1+B$2)
E4 =$C4*(1+C$2)
```
:::

::: formule si-c2-ch1-l3-e5
ref: 16 | Chap. 1 · II. B. Application no 3 | Désormais, D4 =$C4*(1+B$2)
niveau: 3
feuille: tva-2013-2014
cellule: D4
recopie: D4:E6
== question
Écris en **D4** le TTC 2013, une formule qu’on recopiera sur **D4:E6** pour obtenir aussi le TTC 2014 en colonne E (taux 2013 en B2, taux 2014 en C2).
== solution
=$C4*(1+B$2)
== explication
Le HT reste en colonne C (`$C4`), le taux reste sur la ligne 2 mais doit passer de B à C (`B$2`). Avec `$B$2`, la colonne E utiliserait encore le taux 2013 : c’est le résultat erroné décrit par le cours.
:::

::: qcm si-c2-ch1-l3-e6
ref: 16 | Chap. 1 · II. B. Application no 3 | Le recours à la poignée de recopie de D4 vers E4 nous donne un résultat erroné
niveau: 3
== question
D4 contient `=C4*(1+$B$2)`. On la recopie en E4. Qu’obtient-on ?
== choix
- [x] =D4*(1+$B$2) : faux, on applique la TVA au TTC avec le mauvais taux
- [ ] =C4*(1+C$2) : juste
- [ ] =C4*(1+$B$2) : identique
- [ ] Une erreur #REF!
== explication
C4 est relatif : une colonne à droite il devient D4 (le TTC 2013). $B$2 ne bouge pas : toujours le taux 2013.
:::
