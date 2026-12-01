---
id: si-c2-ch2-l6
title: RECHERCHEH, INDEX et EQUIV
summary: Chercher dans un tableau horizontal, renvoyer l’intersection d’une ligne et d’une colonne.
---

::: cours RECHERCHEH : la même chose, à l’horizontale
ref: 29 | Chap. 2 · I. C. 2. RECHERCHEH | fonctionne de manière identique à la fonction RECHERCHEV

**RECHERCHEH** cherche dans la **première ligne** d’un tableau et renvoie la valeur de la même colonne, à la **ligne** de numéro donné :

```
=RECHERCHEH(valeur cherchée;tableau;numéro de ligne;valeur proche)
```

On l’utilise quand le tableau est « couché » : attributs **en lignes**, enregistrements **en colonnes**. C’est rare : la présentation verticale est plus pratique (défilement, nombre de lignes bien supérieur au nombre de colonnes : 1 048 576 contre 16 384, outils d’analyse).
:::

::: formule si-c2-ch2-l6-e1
ref: 30 | Chap. 2 · I. C. 2. RECHERCHEH | Dans notre exemple, la fonction RECHERCHEH reposerait sur le contenu suivant
niveau: 2
feuille: produits-horizontal
cellule: B2
== question
En **B2**, affiche le **libellé** du produit dont le code est en **A1** : les codes sont sur la 1re ligne de **B4:D10** (nommée Produits), le libellé sur la **2e ligne**.
== solution
=RECHERCHEH(A1;B4:D10;2;FAUX)
== essais
A1=P003
== explication
RECHERCHEH(A1;Produits;2;FAUX) marche aussi : la zone est nommée.
:::

::: formule si-c2-ch2-l6-e2
ref: 30 | Chap. 2 · I. C. 2. RECHERCHEH | Ou bien en nommant le tableau
niveau: 2
feuille: produits-horizontal
cellule: B3
== question
En **B3**, le **prix** du produit de code A1 (3e ligne du tableau nommé **Produits**).
== solution
=RECHERCHEH(A1;Produits;3;FAUX)
== explication
Libellé = 2e ligne, prix = 3e ligne de la zone.
:::

::: cours INDEX : l’intersection
ref: 30 | Chap. 2 · I. C. 3. INDEX et EQUIV | Il est également possible de retourner précisément l’intersection

```
=INDEX(zone;numéro de ligne;numéro de colonne)
```

renvoie la cellule à l’**intersection** de la ligne et de la colonne **de la zone** (pas de la feuille). Dans les colonies, `=INDEX(Tranche;3;2)` renvoie 30 % (3e ligne, 2e colonne de Tranche).
:::

::: formule si-c2-ch2-l6-e3
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV — Application no 4 suite | retourne 30
niveau: 1
feuille: colonies
cellule: N28
== question
En **N28**, avec **INDEX**, affiche le taux de réduction de la **tranche 3** : 3e ligne, 2e colonne de la zone **Tranche**.
== solution
=INDEX(Tranche;3;2)
== explication
INDEX compte les lignes et colonnes à partir du coin de la zone.
:::

::: cours EQUIV : la position
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | La fonction EQUIV retourne la position d’une valeur dans une plage de cellules

```
=EQUIV(valeur cherchée;zone;type)
```

renvoie la **position** (1, 2, 3…) de la valeur dans une zone d’**une seule ligne ou colonne**. Le type :

- **0** : correspondance **exacte** (sinon #N/A) ;
- **1** : la plus grande valeur **inférieure ou égale** (zone triée par ordre croissant) ;
- **-1** : la plus petite valeur **supérieure ou égale** (zone triée par ordre décroissant).

> Attention : la liste de la page 31 du cours inverse 1 et -1 ; l’exemple de la page 32 (« type inférieure ou égale… =1 ») et Excel suivent bien la règle ci-dessus.
:::

::: cours INDEX + EQUIV
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | C’est un INDEX qui utilise deux EQUIV

On combine les deux : EQUIV trouve la ligne, un autre EQUIV la colonne, INDEX renvoie l’intersection.

```
C11 =INDEX(Notes;EQUIV(C9;B4:B7;0);EQUIV(C10;C3:E3;0))
```

→ la note de l’élève saisi en C9, dans l’épreuve saisie en C10.
:::

::: formule si-c2-ch2-l6-e4
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | La note du candidat dont le nom a été saisi en C9
niveau: 3
feuille: notes-examen
cellule: C11
== question
En **C11**, affiche la note de l’élève saisi en **C9**, dans l’épreuve saisie en **C10**. La zone des notes C4:E7 est nommée **Notes**, les prénoms sont en B4:B7, les épreuves en C3:E3.
== solution
=INDEX(Notes;EQUIV(C9;B4:B7;0);EQUIV(C10;C3:E3;0))
== essais
C9=Denise ; C10=Français
C9=Charles ; C10=Anglais
== explication
Deux EQUIV exacts (0) donnent le numéro de ligne et de colonne dans Notes ; INDEX renvoie la note.
:::

::: formule si-c2-ch2-l6-e5
ref: 32 | Chap. 2 · I. C. 3. INDEX et EQUIV | Cette fois, la recherche est de type inférieure ou égale pour la ligne
niveau: 3
feuille: tarif-location
cellule: D12
== question
En **D12**, le **prix de la journée** pour le type saisi en **D10** et le kilométrage saisi en **D11**. Tarif = D5:F8, Types = D4:F4, paliers de kilométrage en C5:C8 (on prend le palier **inférieur ou égal**).
== solution
=INDEX(Tarif;EQUIV(D11;C5:C8;1);EQUIV(D10;Types;0))
== essais
D10=Minibus ; D11=650
D10=Berline ; D11=800
== explication
Pour la ligne, EQUIV de type 1 (palier inférieur ou égal : 220 km → palier 200) ; pour la colonne, EQUIV exact (0).
:::

::: qcm si-c2-ch2-l6-e6
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | La zone de recherche est forcément une ligne ou une colonne
niveau: 2
== question
B4:B7 contient Albertine, Bernard, Charles, Denise. Que donne `=EQUIV("Charles";B4:B7;0)` ?
== choix
- [ ] 6
- [x] 3
- [ ] B6
- [ ] Charles
== explication
EQUIV renvoie la position dans la zone : Charles est le 3e.
:::

::: qcm si-c2-ch2-l6-e7
ref: 30 | Chap. 2 · I. C. 2. RECHERCHEH | Excel gère un nombre de lignes très largement supérieur au nombre de colonnes
niveau: 2
== question
Pourquoi préfère-t-on présenter les données à la verticale (enregistrements en lignes) ?
== choix
- [x] Le défilement vertical est plus simple, il y a beaucoup plus de lignes que de colonnes, et les outils d’analyse s’appuient dessus
- [ ] Parce que RECHERCHEH n’existe plus
- [ ] Parce qu’Excel ne peut pas trier les colonnes
== explication
Ce sont les trois raisons données par le cours.
:::
