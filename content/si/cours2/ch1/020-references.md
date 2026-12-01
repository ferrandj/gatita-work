---
id: si-c2-ch1-l2
title: Recopier une formule : références relatives et absolues
summary: Ce qui bouge et ce qui ne bouge pas quand on recopie, et le rôle du $.
---

::: cours La recopie « relative » (par défaut)
ref: 12 | Chap. 1 · II. A. 1. Références relatives | Une référence relative de cellule change lorsqu’elle est copiée

Quand on recopie une formule (avec la **poignée de recopie**, le petit carré en bas à droite de la cellule), ses références **se décalent** d’autant que la formule s’est déplacée.

`=A1+B1` en C1, recopiée en C2, devient `=A2+B2` : une ligne plus bas, toutes les lignes +1.

C’est le comportement **par défaut** : ces références sont dites **relatives**.
:::

::: formule si-c2-ch1-l2-e1
ref: 15 | Chap. 1 · II. B. Application no 3 | Ainsi C5 =A5*B5 et C6 =A6*B6
niveau: 1
feuille: tva-2013-2014
cellule: C4
recopie: C4:C6
== question
Écris en **C4** le montant HT (prix × quantité), une formule qu’on pourra **recopier jusqu’en C6**.
== solution
=A4*B4
== explication
Recopiée vers le bas, `=A4*B4` devient `=A5*B5` puis `=A6*B6` : les références relatives suivent la ligne. Regarde le tableau de correction : il montre la formule recopiée dans chaque cellule.
:::

::: qcm si-c2-ch1-l2-e2
ref: 12 | Chap. 1 · II. A. 1. Références relatives | si l’on a la formule =A1+B1 dans la cellule C1
niveau: 1
== question
La formule `=A1+B1` est en C1. On la recopie en **C3**. Que devient-elle ?
== choix
- [ ] =A1+B1
- [ ] =A2+B2
- [x] =A3+B3
- [ ] =C3+D3
== explication
Deux lignes plus bas : toutes les lignes relatives augmentent de 2.
:::

::: cours Le piège : un taux qui se décale
ref: 12 | Chap. 1 · II. A. Application no 1 | car la référence au taux de TVA de la cellule D4 est translatée

Application no 1 : la TVA de D5 se calcule par `=C5*D4` (le taux est en **D4**). Recopiée en D6, la formule devient `=C6*D5`… mais **D5 n’est pas le taux** ! Les résultats sont faux.

Le taux doit **rester en D4** quelle que soit la cellule où l’on recopie : il faut le **verrouiller**.
:::

::: cours La référence absolue : le $
ref: 12 | Chap. 1 · II. A. 2. Références absolues | Une référence absolue reste constante lorsqu’elle est copiée

Un **$** devant la colonne **et** devant la ligne bloque la référence : `$D$4` reste `$D$4` partout où l’on recopie.

```
D5 =C5*$D$4
D6 =C6*$D$4
D7 =C7*$D$4
```

C5 change de ligne (relative), `$D$4` ne bouge pas (absolue).

> Un **paramètre** (taux de TVA…) se met dans **une cellule** à part, et non directement dans la formule, pour pouvoir le changer facilement.
:::

::: formule si-c2-ch1-l2-e3
ref: 13 | Chap. 1 · II. A. Application no 1 | Il est nécessaire de verrouiller les références de la cellule du taux de TVA
niveau: 1
feuille: tva-cadres
cellule: D5
recopie: D5:D8
== question
Application no 1 : écris en **D5** la TVA (HT × taux), recopiable **jusqu’en D8**. Le taux est en D4.
== solution
=C5*$D$4
== indice
Le taux doit rester D4 dans toutes les lignes : verrouille-le avec des $.
== explication
`=C5*$D$4` : C5 suit la ligne, `$D$4` reste fixe. Sans $, D6 calculerait `=C6*D5` et le résultat serait faux.
:::

::: formule si-c2-ch1-l2-e4
ref: 15 | Chap. 1 · II. B. Application no 3 | D4 =C4*(1+$B$2)
niveau: 2
feuille: tva-2013-2014
cellule: D4
recopie: D4:D6
== question
Montant **TTC 2013** en **D4**, recopiable jusqu’en D6 : TTC = HT × (1 + taux). Le taux 2013 est en **B2**.
== solution
=C4*(1+$B$2)
== explication
`=C4*(1+$B$2)` : le taux est verrouillé. Recopiée sans $, la formule de D5 deviendrait `=C5*(1+B3)` : faux.
:::

::: formule si-c2-ch1-l2-e5
ref: 13 | Chap. 1 · II. A. Application no 1 | Il est nécessaire de verrouiller les références
niveau: 2
feuille: tva-cadres
cellule: E5
recopie: E5:E8
== question
Le **TTC** en **E5** (HT + TVA), recopiable jusqu’en E8. La TVA de chaque ligne vaut HT × taux (taux en D4).
== solution
=C5+C5*$D$4
== indice
TTC = HT + HT × taux. Seul le taux doit être verrouillé.
== explication
`=C5+C5*$D$4` (ou `=C5*(1+$D$4)`) : les deux écritures donnent le même résultat. Seul le taux est absolu.
:::

::: qcm si-c2-ch1-l2-e6
ref: 12 | Chap. 1 · II. A. 2. Références absolues | Si l’on recopie la formule =$A$1+$B$1 n’importe où
niveau: 1
== question
On recopie `=$A$1+$B$1` dix lignes plus bas et trois colonnes à droite. Que devient-elle ?
== choix
- [x] =$A$1+$B$1
- [ ] =$D$11+$E$11
- [ ] =A11+B11
- [ ] =$A$11+$B$11
== explication
Avec un $ devant la colonne et la ligne, la référence est absolue : elle ne change jamais.
:::

::: qcm si-c2-ch1-l2-e7
ref: 12 | Chap. 1 · II. A. 2. Références absolues — Remarque | Les cellules nommées fonctionnent par nature comme des références absolues
niveau: 2
== question
Le taux de TVA en D4 est nommé **Taux**. On recopie `=C5*Taux` jusqu’en D8. Le résultat est-il juste ?
== choix
- [x] Oui : une cellule nommée fonctionne comme une référence absolue
- [ ] Non : il faut écrire =C5*$Taux$
- [ ] Non : un nom se décale comme une référence relative
== explication
Les cellules nommées fonctionnent par nature comme des références absolues.
:::
