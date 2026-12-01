---
id: si-c2-ch4-l4
title: Les messages d’erreur et les outils d’audit
summary: Reconnaître #DIV/0!, #NOM?, #REF!, #NOMBRE!, #VALEUR!, #NUL!, #N/A, et utiliser les outils du menu Formules.
---

::: cours Les sept messages d’erreur
ref: 69 | Chap. 4 · III. A. Les messages d’erreurs | Excel propose des messages d’erreurs types

| Message | Cause |
|---|---|
| **#DIV/0!** | division par 0 (souvent une cellule pas encore saisie) |
| **#NOM?** | nom de fonction mal écrit, nom de cellule/plage inexistant, texte oublié sans guillemets |
| **#REF!** | référence qui n’existe plus (cellules supprimées) |
| **#NOMBRE!** | donnée non numérique pour une fonction qui en attend, ou nombre trop grand |
| **#VALEUR!** | cellule utilisée qui contient elle-même une erreur, ou mélange texte/nombre |
| **#NUL!** | zones sans partie commune (plage mal délimitée) |
| **#N/A** | valeur absente, typiquement une recherche qui ne trouve pas |
:::

::: qcm si-c2-ch4-l4-e1
ref: 70 | Chap. 4 · III. A. 3. #REF! | Cela vient en général de la suppression de cellules
niveau: 1
== question
Une formule affiche **#REF!** après qu’on a supprimé une colonne. Pourquoi ?
== choix
- [x] La formule utilisait des cellules qui n’existent plus
- [ ] On a divisé par zéro
- [ ] Le nom de la fonction est mal écrit
- [ ] La recherche n’a rien trouvé
== explication
#REF! = adresse de cellule qui n’est plus cohérente, en général après une suppression.
:::

::: qcm si-c2-ch4-l4-e2
ref: 70 | Chap. 4 · III. A. 2. #NOM? | mauvaise écriture dans le nom d’une fonction
niveau: 1
== question
`=SOMM(A1:A5)` affiche…
== choix
- [ ] #VALEUR!
- [x] #NOM?
- [ ] #REF!
- [ ] #N/A
== explication
Fonction mal écrite → #NOM?.
:::

::: qcm si-c2-ch4-l4-e3
ref: 69 | Chap. 4 · III. A. 1. #DIV/0! | Cette erreur est liée à une division par 0
niveau: 1
== question
Le taux de marge = marge / CA. Tant que le CA n’est pas saisi, la cellule affiche…
== choix
- [x] #DIV/0!
- [ ] #N/A
- [ ] 0
- [ ] #NUL!
== explication
Une cellule vide vaut 0 dans un calcul : division par 0.
:::

::: formule si-c2-ch4-l4-e4
ref: 69 | Chap. 4 · III. A. 1. #DIV/0! | il est préférable de conditionner ce message à l’absence de cellule vide
niveau: 2
feuille: dates
cellule: F2
recopie: F2:F4
== question
En **F2** (recopiée jusqu’en F4) : la **moyenne par jour** = 100 / (nombre de jours entre A et B). Quand les deux dates sont égales, la division donnerait #DIV/0! : affiche alors « **même jour** ».
== solution
=SI(B2-A2=0;"même jour";100/(B2-A2))
== explication
Le cours conseille de conditionner le calcul pour éviter un #DIV/0! disgracieux.
:::

::: formule si-c2-ch4-l4-e5
ref: 70 | Chap. 4 · III. A. 2. #NOM? | n’est pas compris par Excel
niveau: 1
feuille: primes
cellule: E3
recopie: E3:E7
== question
Cette formule affiche #NOM? : `=SI(C3=Bon;OUI;NON)`. Écris la version **corrigée** en **E3** (recopiée jusqu’en E7) : « OUI » si l’appréciation est « Bon », sinon « NON ».
== solution
=SI(C3="Bon";"OUI";"NON")
== explication
Les textes doivent être entre guillemets, sinon Excel les prend pour des noms.
:::

::: cours Références circulaires et erreurs présumées
ref: 72 | Chap. 4 · III. B. Les autres messages | désigne une formule qui utilise une cellule à la fois comme donnée entrante et comme résultat

- une **référence circulaire** : une formule qui utilise **sa propre cellule** (directement ou indirectement) comme donnée : il y a bouclage et message d’erreur ;
- une **erreur présumée** : formule juste mais **différente de ses voisines** dans une liste homogène (une MOYENNE au milieu de SOMME) → Excel la signale par un **losange jaune**.
:::

::: qcm si-c2-ch4-l4-e6
ref: 72 | Chap. 4 · III. B. Les autres messages | Il y a alors bouclage et envoi d’un message d’erreur
niveau: 2
== question
On écrit en C12 : `=SOMME(C8:C12)`. Que se passe-t-il ?
== choix
- [x] Une référence circulaire : C12 s’utilise elle-même
- [ ] #REF!
- [ ] Rien, c’est juste
- [ ] #NUL!
== explication
La cellule est à la fois donnée et résultat : bouclage.
:::

::: cours Les outils d’audit (menu Formules)
ref: 73 | Chap. 4 · III. C. La correction des erreurs | L’outil est proposé dans le menu Formules

- **Repérer les antécédents** : les cellules utilisées par la formule ;
- **Repérer les dépendants** : les cellules qui utilisent cette cellule ;
- **Afficher les formules** : toutes les formules au lieu des valeurs (c’est le travail demandé à l’examen : écrire la syntaxe des cellules) ;
- **Vérifier les erreurs** et **Repérer une erreur** ;
- **Évaluer la formule** : calcul pas à pas pour voir où l’erreur se produit ;
- **Fenêtre Espion** : surveiller en permanence les cellules importantes.
:::

::: qcm si-c2-ch4-l4-e7
ref: 73 | Chap. 4 · III. C. 2. Repérer les antécédents | Cette fonctionnalité permet pour chaque formule sélectionnée de faire apparaître les cel
niveau: 1
== question
Quel outil montre **les cellules qu’utilise** une formule ?
== choix
- [x] Repérer les antécédents
- [ ] Repérer les dépendants
- [ ] Fenêtre Espion
- [ ] Afficher les formules
== explication
Antécédents = ce dont la formule dépend ; dépendants = ce qui dépend d’elle.
:::

::: qcm si-c2-ch4-l4-e8
ref: 75 | Chap. 4 · III. C. 6. Évaluer la formule | Cette fonctionnalité permet de réaliser une formule détaillée pas à pas
niveau: 2
== question
Quel outil calcule une formule **pas à pas** pour voir à quel moment l’erreur se produit ?
== choix
- [ ] Repérer les dépendants
- [x] Évaluer la formule
- [ ] Fenêtre Espion
- [ ] Vérifier les erreurs
== explication
Évaluer la formule détaille le calcul étape par étape.
:::

::: trous si-c2-ch4-l4-e9
ref: 69 | Chap. 4 · III. A. Les messages d’erreurs | Excel propose des messages d’erreurs types
niveau: 2
== question
Associe chaque situation à son message.
== texte
Recherche qui ne trouve pas : {0} · Division par zéro : {1} · Fonction mal orthographiée : {2} · Cellule supprimée : {3}
== reponses
#N/A
#DIV/0!
#NOM?
#REF!
== intrus
#NUL!
#NOMBRE!
== explication
Les quatre erreurs les plus fréquentes.
:::
