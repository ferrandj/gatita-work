---
id: si-c2-ch2-l10
title: Gérer les erreurs et les cellules vides
summary: ESTNA, ESTVIDE, ESTNUM, ESTTEXTE et SIERREUR pour remplacer #N/A par un message clair.
---

::: cours Le problème du #N/A
ref: 40 | Chap. 2 · I. D. 5. a. ESTNA | #N/A s’affiche en J15, car aucune tranche n’est définie en E15

Une RECHERCHEV exacte recopiée sur des lignes **pas encore remplies** affiche **#N/A** (valeur non attribuée). Les messages d’erreur d’Excel commencent toujours par **#**.

Les **fonctions d’information** testent une cellule et renvoient VRAI ou FAUX :

- **ESTNA(…)** : VRAI si c’est l’erreur #N/A (souvent appliquée à une RECHERCHE) ;
- **ESTVIDE(cellule)** : VRAI si la cellule est vide ;
- **ESTNUM(…)** : VRAI si c’est un nombre ;
- **ESTTEXTE(…)** : VRAI si c’est du texte.
:::

::: formule si-c2-ch2-l10-e1
ref: 40 | Chap. 2 · I. D. 5. a. ESTNA — Application no 4 suite | Donc, en J13, la formule sera
niveau: 2
feuille: colonies
cellule: J13
recopie: J13:J17
== question
En **J13** (recopiée jusqu’en J17) : si la recherche de la tranche (E13 dans Tranche, colonne 2, exacte) donne #N/A, affiche « **tranche non trouvée** », sinon le taux.
== solution
=SI(ESTNA(RECHERCHEV(E13;Tranche;2;FAUX));"tranche non trouvée";RECHERCHEV(E13;Tranche;2;FAUX))
== essais
E14=7
E15=
== explication
On écrit la recherche deux fois : une fois dans ESTNA pour tester, une fois pour afficher le résultat.
:::

::: formule si-c2-ch2-l10-e2
ref: 40 | Chap. 2 · I. D. 5. b. ESTVIDE | Ainsi, la formule en J13 sera
niveau: 2
feuille: colonies
cellule: J13
recopie: J13:J17
== question
En **J13** (recopiée jusqu’en J17) : si la tranche (E13) est **vide**, affiche « **tranche non indiquée** », sinon cherche le taux dans Tranche.
== solution
=SI(ESTVIDE(E13);"tranche non indiquée";RECHERCHEV(E13;Tranche;2;FAUX))
== essais
E15=
== explication
ESTVIDE ne gère que l’absence de saisie ; une tranche erronée (7) donnerait encore #N/A.
:::

::: cours Les deux à la fois
ref: 41 | Chap. 2 · I. D. 5. b. ESTVIDE | L’idéal serait de combiner les deux cas

On teste d’abord si c’est vide, puis l’erreur :

```
=SI(ESTVIDE(E13);"";SI(ESTNA(RECHERCHEV(E13;Tranche;2;FAUX));"tranche erronée";RECHERCHEV(E13;Tranche;2;FAUX)))
```

Une ligne prévue mais pas remplie reste vide (`""`), une tranche inexistante affiche un message.
:::

::: cours SIERREUR : plus simple
ref: 41 | Chap. 2 · I. D. 5. e. SIERREUR | Une manière simple et efficace de traiter les erreurs

```
=SIERREUR(expression;valeur si l’expression est une erreur)
```

renvoie le résultat s’il n’y a pas d’erreur, sinon le 2e argument. La recherche n’est écrite **qu’une fois** :

```
=SIERREUR(RECHERCHEV(B4;TARIF;2;FAUX);"Erreur de code")
```
:::

::: formule si-c2-ch2-l10-e3
ref: 41 | Chap. 2 · I. D. 5. e. SIERREUR | retour
niveau: 2
feuille: colonies
cellule: J13
recopie: J13:J17
== question
En **J13** (recopiée jusqu’en J17), avec **SIERREUR** : le taux de la tranche E13 (Tranche, colonne 2, exacte), ou « **tranche erronée** » en cas d’erreur.
== solution
=SIERREUR(RECHERCHEV(E13;Tranche;2;FAUX);"tranche erronée")
== essais
E14=7
== explication
SIERREUR évite d’écrire la recherche deux fois.
:::

::: formule si-c2-ch2-l10-e4
ref: 41 | Chap. 2 · I. D. 5. b. ESTVIDE | Il faut donc pré
niveau: 3
feuille: colonies
cellule: J13
recopie: J13:J17
== question
En **J13** (recopiée jusqu’en J17), la formule « complète » : **vide** si E13 est vide ; « **tranche erronée** » si la tranche n’existe pas ; sinon le taux.
== solution
=SI(ESTVIDE(E13);"";SIERREUR(RECHERCHEV(E13;Tranche;2;FAUX);"tranche erronée"))
== essais
E14=7
E15=
== explication
D’abord le test de la cellule vide, puis la gestion de l’erreur. La version du cours avec SI(ESTNA(…)) est aussi juste.
:::

::: qcm si-c2-ch2-l10-e5
ref: 40 | Chap. 2 · I. D. 5. a. ESTNA — Remarque | N/A signifie valeur non attribuée
niveau: 1
== question
Que signifie **#N/A** ?
== choix
- [ ] Nombre absent
- [x] Valeur non attribuée (non trouvée)
- [ ] Nom inconnu
- [ ] Division par zéro
== explication
#N/A = valeur non attribuée, typiquement une recherche exacte qui ne trouve pas.
:::

::: qcm si-c2-ch2-l10-e6
ref: 42 | Chap. 2 · I. D. 6. Application no 5 — Remarque | Si la cellule paraît vide, elle ne l’est pas
niveau: 3
== question
C7 contient la formule `=SI(ESTVIDE(B7);"";…)` et B7 est vide. Que donnent `ESTVIDE(C7)` et `ESTTEXTE(C7)` ?
== choix
- [ ] VRAI et FAUX
- [x] FAUX et VRAI
- [ ] VRAI et VRAI
- [ ] FAUX et FAUX
== explication
La cellule paraît vide mais contient une formule qui renvoie une chaîne vide "" : ce n’est pas vide, c’est du texte.
:::

::: formule si-c2-ch2-l10-e7
ref: 41 | Chap. 2 · I. D. 5. c. ESTNUM | Cette fonction permet de tester si une cellule contient une valeur numérique
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), affiche « **âge OK** » si l’âge en C13 est bien un **nombre**, sinon « **âge à vérifier** ».
== solution
=SI(ESTNUM(C13);"âge OK";"âge à vérifier")
== essais
C14=douze
== explication
ESTNUM renvoie VRAI pour un nombre ; un âge saisi en lettres est du texte.
:::
