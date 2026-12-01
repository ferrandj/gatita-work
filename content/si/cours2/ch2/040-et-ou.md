---
id: si-c2-ch2-l4
title: ET, OU et les combinaisons
summary: Tester plusieurs conditions à la fois, puis combiner avec SI pour un message clair.
---

::: cours ET : toutes les conditions
ref: 23 | Chap. 2 · I. B. 2. ET | La fonction ET permet de tester la réalisation simultanée

`=ET(test 1;test 2;…)` retourne **VRAI** si **toutes** les conditions sont vraies, **FAUX** si au moins une est fausse.

Un prix « compris entre 12 € et 16 € » = supérieur ou égal à 12 **et** inférieur ou égal à 16 :

```
=ET(A4>=12;A4<=16)
```
:::

::: formule si-c2-ch2-l4-e1
ref: 24 | Chap. 2 · I. B. 2. ET | Ce qui nous donne en B4
niveau: 1
feuille: commande
cellule: B4
recopie: B4:B6
== question
En **B4** (recopiée jusqu’en B6), affiche VRAI si le prix unitaire (A4) est **compris entre 12 € et 16 €** (bornes comprises).
== solution
=ET(A4>=12;A4<=16)
== explication
Les deux conditions doivent être vraies en même temps : ET.
:::

::: cours OU : au moins une condition
ref: 24 | Chap. 2 · I. B. 3. OU | il suffit qu’un seul des tests soit vrai

`=OU(test 1;test 2;…)` retourne **VRAI** dès qu’**un seul** test est vrai.

Frais de port gratuits si la quantité totale (D7) dépasse 10 **ou** si le total HT (E7) dépasse 250 € :

```
=OU(D7>10;E7>250)
```
:::

::: formule si-c2-ch2-l4-e2
ref: 24 | Chap. 2 · I. B. 3. OU — Application no 3 suite | La cellule B10 aura donc pour valeur
niveau: 1
feuille: commande
cellule: B10
== question
En **B10**, affiche VRAI si le port est **gratuit** : quantité totale (D7) supérieure à 10 **ou** total HT (E7) supérieur à 250 €.
== solution
=OU(D7>10;E7>250)
== explication
Une seule condition suffit : OU.
:::

::: cours Combiner SI avec OU (ou ET)
ref: 26 | Chap. 2 · I. B. 4. Combinaison de plusieurs fonctions | La formule en B10 devient alors

Plutôt que VRAI/FAUX, on affiche un message utile : « Gratuit », sinon les frais (2 % du HT) :

```
=SI(OU(D7>10;E7>250);"Gratuit";E7*0,02)
```

Le OU devient le **test** du SI. Le cours montre aussi une solution avec deux SI :

```
=SI(D7>10;"Gratuit";SI(E7>250;"Gratuit";0,02*E7))
```
:::

::: formule si-c2-ch2-l4-e3
ref: 26 | Chap. 2 · I. B. 4. Combinaison de plusieurs fonctions | Le premier argument est un test
niveau: 2
feuille: commande
cellule: B10
== question
En **B10**, affiche « **Gratuit** » si le port est gratuit (quantité D7 > 10 ou total HT E7 > 250), sinon le montant du port : **2 % du total HT**.
== solution
=SI(OU(D7>10;E7>250);"Gratuit";E7*0,02)
== essais
E4=1
D4=20
== explication
Le OU sert de test au SI. L’appli a aussi testé ta formule avec d’autres quantités et montants (« essais »), pour vérifier qu’elle marche dans tous les cas.
:::

::: qcm si-c2-ch2-l4-e4
ref: 23 | Chap. 2 · I. B. 2. ET | Si au moins une condition n’est pas vérifiée, alors elle retourne FAUX
niveau: 1
== question
A1 vaut 15. Que donne `=ET(A1>10;A1>20)` ?
== choix
- [ ] VRAI
- [x] FAUX
- [ ] 15
== explication
A1>20 est faux : il suffit d’une condition fausse pour que ET renvoie FAUX.
:::

::: qcm si-c2-ch2-l4-e5
ref: 24 | Chap. 2 · I. B. 3. OU | il suffit qu’un seul des tests soit vrai
niveau: 1
== question
A1 vaut 15. Que donne `=OU(A1>10;A1>20)` ?
== choix
- [x] VRAI
- [ ] FAUX
- [ ] #VALEUR!
== explication
A1>10 est vrai : un seul test vrai suffit pour OU.
:::

::: formule si-c2-ch2-l4-e6
ref: 26 | Chap. 2 · I. B. 4. Combinaison de plusieurs fonctions | Une autre solution consiste à combiner plusieurs fonctions SI
niveau: 3
feuille: commande
cellule: C4
recopie: C4:C6
== question
En **C4** (recopiée jusqu’en C6) : affiche « **Remise** » si le prix (A4) est compris entre 12 et 16 € **et** que la quantité (D4) est d’au moins 2 ; sinon « **Non** ».
== solution
=SI(ET(A4>=12;A4<=16;D4>=2);"Remise";"Non")
== explication
ET accepte plus de deux conditions. Il sert de test au SI.
:::
