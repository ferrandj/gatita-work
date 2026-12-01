---
id: si-c2-ch1-l1
title: C’est quoi un tableur ?
summary: Cellules, feuilles, classeur, formules et noms : le vocabulaire de base.
---

::: cours Un logiciel de tableaux qui calcule
ref: 10 | Chap. 1 · I. A. La définition du tableur | Un tableur est un logiciel bureautique qui permet de manipuler

Un **tableur** (Excel, par exemple) est un logiciel qui manipule des informations rangées en **lignes** et en **colonnes**.

- chaque case, à l’intersection d’une ligne et d’une colonne, est une **cellule** ;
- une cellule contient une **donnée** (texte, nombre, date…) ou le **résultat d’une formule** ;
- grâce aux formules, les cellules peuvent **se référencer** les unes les autres.

On s’en sert pour calculer, gérer des listes, faire de la planification financière, des graphiques… On peut aussi automatiser des tâches avec des **macrocommandes**.
:::

::: cours Trois niveaux : classeur, feuille, cellule
ref: 10 | Chap. 1 · I. B. La structure du tableur | Un tableur est structuré en trois niveaux

1. le **classeur** : l’ensemble des feuilles d’un même projet ; c’est **le fichier** enregistré. Avec Excel : extension **.xlsx**, ou **.xlsm** s’il contient de la programmation (macros) ;
2. la **feuille de calcul** : une page faite d’une grille de lignes et de colonnes, celle qu’on voit à l’écran ;
3. la **cellule** : l’unité de base, repérée par **la lettre de sa colonne puis le numéro de sa ligne** : A1, B25…
:::

::: qcm si-c2-ch1-l1-e1
ref: 10 | Chap. 1 · I. B. La structure du tableur | qui combine la lettre de la colonne et le numéro de la ligne
niveau: 1
== question
Que désigne la référence **C7** ?
== choix
- [x] La cellule de la colonne C, ligne 7
- [ ] La cellule de la ligne C, colonne 7
- [ ] La 7e feuille du classeur C
- [ ] Le classeur C7.xlsx
== explication
Une référence combine **la lettre de la colonne** puis **le numéro de la ligne**.
:::

::: qcm si-c2-ch1-l1-e2
ref: 10 | Chap. 1 · I. B. La structure du tableur | ou .xlsm s’il contient des éléments de programmation
niveau: 1
== question
Un classeur Excel qui contient des **macros** a l’extension…
== choix
- [ ] .xlsx
- [x] .xlsm
- [ ] .csv
- [ ] .txt
== explication
.xlsx pour un classeur simple, **.xlsm** s’il contient des éléments de programmation.
:::

::: ordre si-c2-ch1-l1-e3
ref: 10 | Chap. 1 · I. B. La structure du tableur | Un tableur est structuré en trois niveaux
niveau: 1
== question
Range du plus grand au plus petit niveau.
== ordre
Classeur
Feuille de calcul
Cellule
== explication
Le classeur contient des feuilles, qui contiennent des cellules.
:::

::: cours Le recalcul automatique
ref: 11 | Chap. 1 · I. B. La structure du tableur | Lorsqu’une cellule est modifiée, toutes

Quand une cellule change, **toutes les cellules qui en dépendent sont recalculées**, dans toutes les feuilles du classeur. C’est ce calcul automatique qui fait la force du tableur pour analyser des données.
:::

::: cours Nommer des cellules
ref: 11 | Chap. 1 · I. B. La structure du tableur — Nommage des cellules | Le nommage des cellules est une fonctionnalité

On peut donner un **nom** explicite à une cellule ou à une plage : `Taux_TVA` au lieu de `B2`, `Tranche` au lieu de `A4:B8`.

Les formules deviennent **plus lisibles** : `=C4*Taux_TVA` se comprend mieux que `=C4*$B$2`.

> Une cellule nommée fonctionne comme une **référence absolue** (elle ne bouge pas quand on recopie la formule).
:::

::: qcm si-c2-ch1-l1-e4
ref: 11 | Chap. 1 · I. B. La structure du tableur — Nommage des cellules | Avec des noms, les formules sont plus lisibles
niveau: 1
== question
Quel est l’intérêt principal de **nommer** une plage de cellules ?
== choix
- [ ] Accélérer les calculs
- [x] Rendre les formules plus lisibles et plus faciles à comprendre
- [ ] Protéger la plage par un mot de passe
- [ ] Pouvoir trier la plage
== explication
Avec des noms, les formules sont plus lisibles, contrairement aux références comme A1 ou B2.
:::

::: qcm si-c2-ch1-l1-e5
ref: 10 | Chap. 1 · I. A. La définition du tableur | Elle peut contenir des données ou
niveau: 1
== question
Que peut contenir une cellule ? (plusieurs réponses)
== choix
- [x] Une donnée saisie (texte, nombre, date)
- [x] Le résultat d’une formule
- [ ] Une feuille de calcul
- [ ] Un classeur
== explication
Une cellule contient une constante saisie ou le résultat d’une formule sous-jacente.
:::

::: formule si-c2-ch1-l1-e6
ref: 14 | Chap. 1 · II. B. Application no 3 | La cellule C4 a donc pour valeur
niveau: 1
feuille: tva-2013-2014
cellule: C4
== question
Ta première formule ! Le **montant HT** = prix unitaire × quantité. Écris la formule de **C4**. Une formule commence toujours par **=**.
== solution
=A4*B4
== indice
Le prix est en A4, la quantité en B4 ; « fois » s’écrit *.
== explication
`=A4*B4` : le signe = annonce une formule, puis on désigne les cellules par leur référence. Si on change la quantité en B4, C4 se recalcule tout seul.
:::
