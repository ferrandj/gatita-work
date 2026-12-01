---
id: si-c2-ch2-l5
title: RECHERCHEV
summary: Chercher une valeur dans la 1re colonne d’un tableau et renvoyer une info de la même ligne.
---

::: cours Le principe
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | La fonction RECHERCHEV permet de rechercher un élément dans la première colonne

**RECHERCHEV** cherche une valeur **dans la première colonne** d’un tableau, et renvoie ce qu’il y a **sur la même ligne**, dans la colonne de numéro donné.

```
=RECHERCHEV(valeur cherchée;zone de recherche;numéro de colonne;valeur proche)
```

- **valeur cherchée** : souvent une cellule (le code saisi) ;
- **zone** : tout le tableau, de préférence **absolue** (`$A$4:$B$8`) ou **nommée** (`Tranche`) ;
- **numéro de colonne** : 1 = la 1re colonne de la zone, 2 = la 2e… ;
- **valeur proche** : **FAUX** = correspondance **exacte** ; **VRAI** = approchée (tranches).
:::

::: formule si-c2-ch2-l5-e1
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV — Application no 4 suite | Les correspondances doivent ici être exactes
niveau: 1
feuille: colonies
cellule: J13
recopie: J13:J17
== question
En **J13** (recopiée jusqu’en J17), le **taux de réduction** de l’enfant : cherche sa tranche (E13) dans le tableau nommé **Tranche** et renvoie la 2e colonne. Correspondance **exacte**.
== solution
=RECHERCHEV(E13;Tranche;2;FAUX)
== explication
`E13` est relatif (chaque ligne cherche sa propre tranche) ; `Tranche` est un nom, donc fixe ; 2 = 2e colonne ; FAUX = recherche exacte.
:::

::: cours Exacte (FAUX) ou approchée (VRAI) ?
ref: 27 | Chap. 2 · I. C. 1. RECHERCHEV — attention | Si aucun paramètre n’est mentionné, Excel considère par défaut la valeur VRAI

- avec **FAUX** : si la valeur n’est pas trouvée exactement, l’erreur **#N/A** s’affiche (valeur non attribuée) ;
- avec **VRAI** : si elle n’est pas trouvée, Excel garde **la ligne de la valeur inférieure la plus proche** → parfait pour des **tranches** (barème) ;
- **sans** 4e argument, Excel prend **VRAI** par défaut.

> Avec VRAI, la **première colonne doit être triée par ordre croissant**.
:::

::: qcm si-c2-ch2-l5-e2
ref: 27 | Chap. 2 · I. C. 1. RECHERCHEV — attention | Si ce paramètre a pour valeur FAUX et qu’Excel ne trouve pas la valeur exacte
niveau: 1
== question
Avec FAUX en 4e argument, que se passe-t-il si la valeur cherchée n’existe pas ?
== choix
- [ ] Excel renvoie la ligne la plus proche
- [x] Excel affiche l’erreur #N/A
- [ ] Excel renvoie 0
- [ ] Excel affiche #REF!
== explication
Recherche exacte infructueuse = #N/A (valeur non attribuée).
:::

::: qcm si-c2-ch2-l5-e3
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV — attention | La première colonne de la zone de recherche doit être triée dans l’ordre croissant
niveau: 2
== question
Pour une recherche **approchée** (VRAI) dans un barème, quelle condition doit respecter le tableau ?
== choix
- [x] Sa première colonne doit être triée par ordre croissant
- [ ] Il doit avoir exactement deux colonnes
- [ ] Il doit être nommé
- [ ] Sa dernière colonne doit être triée
== explication
Avec VRAI, la première colonne doit être triée dans l’ordre croissant.
:::

::: formule si-c2-ch2-l5-e4
ref: 28 | Chap. 2 · I. C. 1. RECHERCHEV | Ceci nous donne en B5
niveau: 2
feuille: remises
cellule: B5
== question
En **B5**, affiche le **numéro de barème** du client : cherche son code (B3) dans **Type_client**, 4e colonne, recherche exacte.
== solution
=RECHERCHEV(B3;Type_client;4;FAUX)
== explication
Le code client doit exister exactement : FAUX.
:::

::: formule si-c2-ch2-l5-e5
ref: 28 | Chap. 2 · I. C. 1. RECHERCHEV | Ce qui nous donne en B6
niveau: 3
feuille: remises
cellule: B6
== question
En **B6**, le **taux de remise** : cherche le montant (B4) dans **Bareme_remise** (recherche **approchée**). Le barème trouvé en B5 indique la colonne : barème 1 en colonne 3, barème 2 en colonne 4… donc **B5 + 2**.
== solution
=RECHERCHEV(B4;Bareme_remise;B5+2;VRAI)
== essais
B5=1
B4=950
B4=12000
== explication
Les montants sont des tranches : VRAI garde la ligne du mini immédiatement inférieur (4 500 € → tranche 3 000 €). Le numéro de colonne peut être un calcul : B5+2 saute les colonnes Mini et Maxi.
:::

::: cours Les RECHERCHEV imbriquées
ref: 28 | Chap. 2 · I. C. 1. b. Les RECHERCHEV imbriquées | il suffit pour cela d’imbriquer les fonctions de recherche

On peut se passer de B5 en mettant la 1re recherche **dans** la 2e, à la place du numéro de colonne :

```
=RECHERCHEV(B4;Bareme_remise;RECHERCHEV(B3;Type_client;4;FAUX)+2;VRAI)
```

La recherche intérieure renvoie le barème (3 pour un commerçant), + 2 → colonne 5.
:::

::: formule si-c2-ch2-l5-e6
ref: 28 | Chap. 2 · I. C. 1. b. Les RECHERCHEV imbriquées | Ainsi, en B6, nous pourrions écrire la
niveau: 3
feuille: remises
cellule: B6
== question
Écris en **B6** le taux de remise **sans utiliser B5** : imbrique la recherche du barème (code B3 dans Type_client, colonne 4) dans la recherche du taux (montant B4 dans Bareme_remise).
== solution
=RECHERCHEV(B4;Bareme_remise;RECHERCHEV(B3;Type_client;4;FAUX)+2;VRAI)
== essais
B3=GC
B3=P ; B4=1500
== explication
La RECHERCHEV exacte donne le barème ; +2 donne la colonne du taux dans Bareme_remise ; la RECHERCHEV approchée trouve la tranche.
:::

::: ordre si-c2-ch2-l5-e7
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | =RECHERCHEV (valeur cherchée ; zone de recherche
niveau: 1
== question
Remets les arguments de RECHERCHEV dans l’ordre.
== ordre
valeur cherchée
zone de recherche
numéro de colonne
valeur proche (VRAI/FAUX)
== explication
Quoi chercher, où, quelle colonne renvoyer, exact ou approché.
:::

::: qcm si-c2-ch2-l5-e8
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | Les correspondances entre les tranches et le taux de réduction sont indiquées dans le tableau tranche
niveau: 2
== question
On recopie `=RECHERCHEV(E13;A4:B8;2;FAUX)` vers le bas. Quel problème ?
== choix
- [x] La zone A4:B8 se décale (A5:B9…) : il faut $A$4:$B$8 ou un nom
- [ ] E13 ne change pas
- [ ] Le 2 devient 3
- [ ] Aucun problème
== explication
La zone de recherche doit rester fixe : références absolues ou zone nommée (Tranche).
:::
