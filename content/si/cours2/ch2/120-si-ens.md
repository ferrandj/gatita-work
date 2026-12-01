---
id: si-c2-ch2-l12
title: MOYENNE.SI et les fonctions .ENS
summary: Moyenne avec condition, et compter / additionner / moyenner avec plusieurs conditions.
---

::: cours MOYENNE.SI
ref: 45 | Chap. 2 · II. C. La fonction MOYENNE.SI | Cette fonction ajoute une condition pour qu’une valeur soit intégrée à la moyenne

```
=MOYENNE.SI(plage;critère;[plage moyenne])
```

Si la plage à moyenner est la même que la plage du critère, le 3e argument est facultatif : `=MOYENNE.SI(Note_anglais;">=12")`.
:::

::: formule si-c2-ch2-l12-e1
ref: 45 | Chap. 2 · II. C. La fonction MOYENNE.SI | Si la plage moyenne est la même que la plage critère
niveau: 2
feuille: langues
cellule: E4
== question
En **E4**, la **moyenne d’anglais** des salariés qui ont **au moins 12** en anglais (plage nommée Note_anglais).
== solution
=MOYENNE.SI(Note_anglais;">=12")
== explication
Plage du critère = plage à moyenner : 2 arguments suffisent.
:::

::: cours Les fonctions .ENS : plusieurs conditions
ref: 45 | Chap. 2 · II. D. Les fonctions avec un ensemble de conditions | Ces fonctions évaluent tous les critères en parallèle

**NB.SI.ENS**, **SOMME.SI.ENS**, **MOYENNE.SI.ENS**, **MIN.SI.ENS**, **MAX.SI.ENS** prennent en compte une ligne seulement si **toutes** les conditions sont vraies.

```
=NB.SI.ENS(plage critère 1;critère 1;plage critère 2;critère 2;…)
=SOMME.SI.ENS(plage à additionner;plage critère 1;critère 1;…)
```

- NB.SI.ENS n’a **que** des couples (plage ; critère) : elle compte ;
- les autres commencent par **la plage à traiter** (à additionner, moyenner, ou dont on veut le min/max).

> Toutes les plages doivent avoir **la même taille**.
:::

::: qcm si-c2-ch2-l12-e2
ref: 46 | Chap. 2 · II. D. NB.SI.ENS | Contrairement aux autres fonctions, NB.SI.ENS n’a comme paramètres que les critères
niveau: 2
== question
Quelle différence entre NB.SI.ENS et SOMME.SI.ENS dans leurs arguments ?
== choix
- [x] SOMME.SI.ENS commence par la plage à additionner ; NB.SI.ENS n’a que des couples plage/critère
- [ ] NB.SI.ENS commence par la plage à compter
- [ ] Aucune
- [ ] SOMME.SI.ENS n’accepte qu’un critère
== explication
NB.SI.ENS se contente de compter les lignes où tous les critères sont vrais.
:::

::: formule si-c2-ch2-l12-e3
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C4 =NB.SI.ENS
niveau: 2
feuille: langues
cellule: C4
== question
Application no 6. En **C4**, le **nombre de reçus** : anglais ≥ 12, espagnol ≥ 10 et assiduité ≥ 80 % (plages nommées Note_anglais, Note_espagnol, Taux_assiduité).
== solution
=NB.SI.ENS(Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")
== explication
Trois couples plage/critère. (Le corrigé du cours écrit ">12" pour l’anglais alors que l’énoncé dit « 12 ou plus » : ">=12" est la traduction exacte ; ici le résultat est le même car personne n’a 12.)
:::

::: formule si-c2-ch2-l12-e4
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C5 =MOYENNE(Taux_assiduité)
niveau: 1
feuille: langues
cellule: C5
== question
En **C5**, l’**assiduité moyenne** de l’ensemble des salariés.
== solution
=MOYENNE(Taux_assiduité)
== explication
Pas de condition : une simple MOYENNE sur la plage nommée.
:::

::: formule si-c2-ch2-l12-e5
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C6 =MOYENNE.SI.ENS
niveau: 3
feuille: langues
cellule: C6
== question
En **C6**, l’**assiduité moyenne des reçus** (mêmes trois conditions).
== solution
=MOYENNE.SI.ENS(Taux_assiduité;Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")
== explication
La plage à moyenner d’abord, puis les trois couples plage/critère (la plage d’assiduité sert deux fois).
:::

::: formule si-c2-ch2-l12-e6
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C7 =SOMME.SI.ENS
niveau: 3
feuille: langues
cellule: C7
== question
En **C7**, le **total des primes** : 10 % de la somme des salaires mensuels des reçus.
== solution
=SOMME.SI.ENS(Salaire_mensuel;Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")*10%
== explication
SOMME.SI.ENS additionne les salaires des reçus, puis × 10 %.
:::

::: formule si-c2-ch2-l12-e7
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C8 =MIN.SI.ENS
niveau: 3
feuille: langues
cellule: C8
== question
En **C8**, la **plus petite prime** à verser (10 % du plus petit salaire parmi les reçus).
== solution
=MIN.SI.ENS(Salaire_mensuel;Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")*10%
== explication
MIN.SI.ENS n’a pas d’équivalent à une seule condition.
:::

::: formule si-c2-ch2-l12-e8
ref: 48 | Chap. 2 · II. D. Application no 6 — les formules | C9 =MAX.SI.ENS
niveau: 3
feuille: langues
cellule: C9
== question
En **C9**, la **plus grande prime** à verser.
== solution
=MAX.SI.ENS(Salaire_mensuel;Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")*10%
== explication
Même structure que MIN.SI.ENS.
:::
