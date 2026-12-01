---
id: si-c2-ch2-l2
title: ARRONDI, MIN, MAX et NB
summary: Arrondir un résultat, trouver le plus petit, le plus grand, compter les cellules.
---

::: cours ARRONDI
ref: 19 | Chap. 2 · I. A. 3. ARRONDI | La fonction ARRONDI prend deux arguments en paramètres

`=ARRONDI(valeur;nombre de chiffres)`

Le 2e argument dit **où** arrondir par rapport à la virgule :

| 2e argument | Arrondi à… | 424,75 devient |
|---|---|---|
| 0 | l’entier | 425 |
| 1 | au dixième | 424,8 |
| -1 | la dizaine | 420 |

On la combine souvent avec une autre fonction : `=ARRONDI(MOYENNE(K13:K21);0)`.
:::

::: cours Le basculement à 0,5
ref: 20 | Chap. 2 · I. A. 3. ARRONDI — Remarque | La fonction ARRONDI() bascule à la valeur supérieure à partir de 0,5

ARRONDI passe à la valeur **supérieure à partir de 0,5** : `=ARRONDI(10,4;0)` → 10, `=ARRONDI(10,5;0)` → 11.

Pour forcer le sens :
- **ARRONDI.INF** : toujours vers le bas, `=ARRONDI.INF(10,9;0)` → 10 ;
- **ARRONDI.SUP** : toujours vers le haut, `=ARRONDI.SUP(10,1;0)` → 11.
:::

::: formule si-c2-ch2-l2-e1
ref: 19 | Chap. 2 · I. A. 3. ARRONDI — Application no 4 suite | aura pour valeur 425
niveau: 1
feuille: colonies
cellule: N24
== question
En **N24**, le prix moyen (K13:K21) **arrondi à l’entier**.
== solution
=ARRONDI(MOYENNE(K13:K21);0)
== explication
On met MOYENNE **à l’intérieur** d’ARRONDI, puis le nombre de chiffres : 0 pour l’entier.
:::

::: qcm si-c2-ch2-l2-e2
ref: 19 | Chap. 2 · I. A. 3. ARRONDI | –1 pour arrondir à la dizaine
niveau: 1
== question
Que donne `=ARRONDI(424,75;-1)` ?
== choix
- [ ] 424,8
- [ ] 425
- [x] 420
- [ ] 400
== explication
-1 arrondit à la dizaine.
:::

::: qcm si-c2-ch2-l2-e3
ref: 20 | Chap. 2 · I. A. 3. ARRONDI — Remarque | Il est possible de forcer le résultat à la valeur inférieure
niveau: 2
== question
Que donne `=ARRONDI.SUP(10,1;0)` ?
== choix
- [ ] 10
- [x] 11
- [ ] 10,1
== explication
ARRONDI.SUP force toujours vers la valeur supérieure.
:::

::: cours MIN et MAX
ref: 20 | Chap. 2 · I. A. 4. MIN | La fonction MIN retourne le plus petit élément

- **MIN** retourne le **plus petit** élément de la liste : `=MIN(K13:K21)` ;
- **MAX** retourne le **plus grand** : `=MAX(K13:K21)`.

Les deux acceptent une plage ou une liste de cellules et de plages.
:::

::: formule si-c2-ch2-l2-e4
ref: 20 | Chap. 2 · I. A. 4. MIN — Application no 4 suite | La formule pour calculer le prix minimal en N25 sera
niveau: 1
feuille: colonies
cellule: N25
== question
En **N25**, le **prix minimal** payé (K13:K21).
== solution
=MIN(K13:K21)
== explication
MIN ignore les cellules vides.
:::

::: formule si-c2-ch2-l2-e5
ref: 20 | Chap. 2 · I. A. 5. MAX — Application no 4 suite | La formule pour calculer le prix maximal en N26 sera
niveau: 1
feuille: colonies
cellule: N26
== question
En **N26**, le **prix maximal** payé (K13:K21).
== solution
=MAX(K13:K21)
== explication
MAX retourne le plus grand élément de la liste.
:::

::: cours NB, NBVAL, NB.VIDE
ref: 21 | Chap. 2 · I. A. 6. NB | La fonction NB permet de compter

Trois fonctions qui **comptent des cellules** :

- **NB** : les cellules contenant des **valeurs numériques** ;
- **NBVAL** : les cellules **non vides** (nombres **ou** textes) ;
- **NB.VIDE** : les cellules **vides** (ni donnée ni formule).

Pour compter les réservations, on compte les nombres de la colonne des tarifs : `=NB(H13:H21)`.
:::

::: formule si-c2-ch2-l2-e6
ref: 21 | Chap. 2 · I. A. 6. NB — Application no 4 suite | il serait judicieux de compter le
niveau: 1
feuille: colonies
cellule: N28
== question
En **N28**, compte le nombre de **réservations** : le nombre de valeurs numériques dans **H13:H21**.
== solution
=NB(H13:H21)
== explication
NB compte les cellules qui contiennent un nombre ; les lignes vides (texte vide) ne comptent pas.
:::

::: formule si-c2-ch2-l2-e7
ref: 21 | Chap. 2 · I. A. 6. NB | NBVAL permet de compter les cellules non vides
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, compte le nombre d’**enfants inscrits** : les cellules **non vides** de la colonne des noms (A13:A21).
== solution
=NBVAL(A13:A21)
== explication
Les noms sont du texte : NB donnerait 0. Il faut NBVAL, qui compte toutes les cellules non vides.
:::

::: qcm si-c2-ch2-l2-e8
ref: 21 | Chap. 2 · I. A. 6. NB | À l’inverse, NB.VIDE compte les cellules ne contenant ni donnée ni formule
niveau: 2
== question
A1 contient 12, A2 contient « Lyon », A3 est vide. Que donnent `NB(A1:A3)`, `NBVAL(A1:A3)` et `NB.VIDE(A1:A3)` ?
== choix
- [x] 1, 2, 1
- [ ] 2, 2, 1
- [ ] 1, 3, 0
- [ ] 3, 2, 1
== explication
NB ne compte que les nombres (1), NBVAL tout ce qui n’est pas vide (2), NB.VIDE les vides (1).
:::
