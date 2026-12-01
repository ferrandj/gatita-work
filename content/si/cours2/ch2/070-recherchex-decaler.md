---
id: si-c2-ch2-l7
title: RECHERCHEX et DECALER
summary: La recherche moderne, et les plages qui s’agrandissent toutes seules.
---

::: cours RECHERCHEX
ref: 32 | Chap. 2 · I. C. 4. RECHERCHEX | RECHERCHEX repose sur trois arguments fondamentaux

Ajoutée en 2019, **RECHERCHEX** simplifie les recherches :

```
=RECHERCHEX(valeur cherchée;tableau de recherche;tableau du résultat)
```

On donne **la colonne où chercher** et **la colonne à renvoyer**, sans numéro de colonne. Elle n’est pas dans la liste des fonctions à connaître au minimum le jour de l’épreuve, mais peut être proposée dans les annexes.
:::

::: formule si-c2-ch2-l7-e1
ref: 33 | Chap. 2 · I. C. 4. RECHERCHEX | On dispose d’une base de données et on voudrait extraire la durée
niveau: 1
feuille: produits
cellule: B8
== question
En **B8**, avec **RECHERCHEX**, la **durée de vie** du produit dont le code est en **B7** (codes en A2:A4, durées en D2:D4).
== solution
=RECHERCHEX(B7;A2:A4;D2:D4)
== explication
Où chercher (A2:A4), quoi renvoyer (D2:D4) : pas besoin de compter les colonnes.
:::

::: cours Deux arguments de plus
ref: 34 | Chap. 2 · I. C. 4. RECHERCHEX | Si_non_trouvé permet d’indiquer la réponse à renvoyer

```
=RECHERCHEX(valeur;tableau recherche;tableau résultat;si_non_trouvé;mode)
```

- **si_non_trouvé** : le texte à afficher au lieu de #N/A ;
- **mode** : 0 exacte (par défaut) ; -1 exacte sinon la valeur **inférieure** suivante ; 1 exacte sinon la **supérieure** suivante ; **2** générique, avec **\*** (n’importe quels caractères) et **?** (un caractère).

Ses avantages : elle marche **à la verticale comme à l’horizontale**, peut chercher **vers la gauche**, gère l’erreur **dans la formule**, et ne casse pas si l’on **insère** une colonne.
:::

::: formule si-c2-ch2-l7-e2
ref: 34 | Chap. 2 · I. C. 4. RECHERCHEX | Illustration 1 : l’ajout d’un message d’erreur personnalisé
niveau: 2
feuille: produits
cellule: B8
== question
En **B8**, le **libellé** (B2:B4) du produit de code B7 ; si le code n’existe pas, affiche « **erreur de saisie du code** ».
== solution
=RECHERCHEX(B7;A2:A4;B2:B4;"erreur de saisie du code")
== essais
B7=P005
B7=F004
== explication
Le 4e argument remplace #N/A par un message clair.
:::

::: formule si-c2-ch2-l7-e3
ref: 34 | Chap. 2 · I. C. 4. RECHERCHEX | la possibilité de rechercher vers la gauche
niveau: 3
feuille: produits
cellule: B11
== question
En **B11**, retrouve le **code produit** (colonne A) à partir du **libellé** saisi en **B10** (colonne B). Si le libellé n’existe pas, affiche « **libellé inconnu** ».
== solution
=RECHERCHEX(B10;B2:B4;A2:A4;"libellé inconnu")
== essais
B10=Ecran 15'
B10=Ecran 99'
== explication
Le résultat (codes) est **à gauche** de la colonne de recherche (libellés) : RECHERCHEV ne sait pas faire, RECHERCHEX oui.
:::

::: qcm si-c2-ch2-l7-e4
ref: 34 | Chap. 2 · I. C. 4. RECHERCHEX | 2 : correspondance générique
niveau: 2
== question
Quel mode de RECHERCHEX permet de chercher « le premier code qui commence par F » avec `F*` ?
== choix
- [ ] 0
- [ ] -1
- [ ] 1
- [x] 2
== explication
Le mode 2 est la correspondance générique : * remplace aucun, un ou plusieurs caractères.
:::

::: cours DECALER : une plage qui bouge
ref: 35 | Chap. 2 · I. C. 4. DECALER | La fonction DECALER ne renvoie pas une valeur directement, mais une référence

**DECALER** ne renvoie pas une valeur mais **une plage**, placée à un certain nombre de lignes et de colonnes d’une cellule de départ :

```
=DECALER(cellule de départ;lignes;colonnes;[hauteur];[largeur])
```

- lignes : + vers le bas, − vers le haut ; colonnes : + vers la droite, − vers la gauche ;
- hauteur et largeur (facultatives) : la taille de la plage renvoyée.

On la met **dans** SOMME, MOYENNE… pour obtenir une **plage dynamique** : elle s’agrandit quand on ajoute des données. **NBVAL** donne le nombre de cellules remplies, donc la hauteur.
:::

::: formule si-c2-ch2-l7-e5
ref: 36 | Chap. 2 · I. C. 4. DECALER | qui allonge la plage utilisée pour faire la somme
niveau: 3
feuille: ventes-mensuelles
cellule: E1
== question
En **E1**, le **total des ventes** qui s’adapte tout seul quand on ajoute un mois en bas de la colonne B. La plage part de **B2** ; sa hauteur = nombre de cellules remplies de la colonne B (**NBVAL(B:B)**) moins 1 (le titre « Ventes »).
== solution
=SOMME(DECALER(B2;0;0;NBVAL(B:B)-1;1))
== essais
B8=20000
B8=20000 ; B9=5000
== explication
DECALER(B2;0;0;hauteur;1) renvoie B2 à la dernière vente. L’appli a ajouté des mois (essais) : ta formule doit les prendre en compte sans être modifiée. (Dans le cours, la formule imprimée contient un argument en trop : `…NBVAL(B:B)-1;0;0)` ; la forme correcte est celle-ci.)
:::

::: formule si-c2-ch2-l7-e6
ref: 36 | Chap. 2 · I. C. 4. DECALER | Pour le second exemple qui calcule de façon dynamique les 3 derniers mois
niveau: 3
feuille: ventes-mensuelles
cellule: E3
== question
En **E3**, le **total des 3 derniers mois**, qui se décale à chaque nouvel ajout. Départ **B2**, décalage de **NBVAL(B:B)-4** lignes (titre compris), hauteur **3**, largeur 1.
== solution
=SOMME(DECALER(B2;NBVAL(B:B)-4;0;3;1))
== essais
B8=20000
B8=20000 ; B9=5000
== explication
Avec 7 cellules remplies (titre + 6 mois), le décalage vaut 3 : la plage va de B5 à B7. Chaque nouveau mois fait glisser la plage d’un cran. (Le cours écrit une hauteur NBVAL(B:B)-2, qui ne donne 3 mois que dans son exemple ; 3 est la valeur sûre.)
:::

::: formule si-c2-ch2-l7-e7
ref: 36 | Chap. 2 · I. C. 4. DECALER | Syntaxe de la fonction DECALER
niveau: 3
feuille: ventes-mensuelles
cellule: E4
== question
En **E4**, la **moyenne des 3 derniers mois**, dynamique comme en E3.
== solution
=MOYENNE(DECALER(B2;NBVAL(B:B)-4;0;3;1))
== essais
B8=20000
== explication
Même plage glissante, mais dans MOYENNE.
:::

::: qcm si-c2-ch2-l7-e8
ref: 35 | Chap. 2 · I. C. 4. DECALER | ne renvoie pas une valeur directement, mais une référence
niveau: 2
== question
Que renvoie DECALER ?
== choix
- [ ] Une valeur calculée
- [x] Une référence à une cellule ou une plage
- [ ] Un texte
- [ ] Le numéro d’une ligne
== explication
DECALER pointe vers une plage : on l’utilise dans une autre fonction (SOMME, MOYENNE…).
:::
