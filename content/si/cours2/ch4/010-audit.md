---
id: si-c2-ch4-l1
title: Auditer une application : que vérifier ?
summary: Les points de contrôle d’un classeur : calculs, constantes, sources, saisies, protection, documentation.
---

::: cours Pourquoi auditer ?
ref: 59 | Chap. 4 · Introduction | L’audit d’une application Excel est une démarche critique

Un tableur est **flexible**, donc sujet aux erreurs de logique, de données ou de sécurité. **Auditer**, c’est vérifier les éléments d’une feuille pour corriger ce qui pose problème.

Ce qu’on vérifie :

- **les calculs et formules** (le cœur de l’audit) : sont-ils exacts et cohérents ? une formule qui « rompt » la continuité de sa plage ?
- **les constantes dans les formules** : `=A1*1.20` au lieu de pointer vers la cellule du taux → problème quand la valeur change ;
- **les sources de données** : liaisons avec les sources externes (SQL, ERP, autres classeurs) et étapes de transformation ;
- **la qualité des entrées** : menus déroulants, règles de validation ;
- **la protection** : cellules de calcul et feuilles de paramètres verrouillées ;
- **la documentation et le suivi** : mode d’emploi (objectif, auteur, mise à jour), documentation technique, suivi des versions.
:::

::: qcm si-c2-ch4-l1-e1
ref: 59 | Chap. 4 · Introduction | L’audit va également chercher à repérer les constantes saisies directement dans les formules
niveau: 1
== question
Pourquoi l’audit repère-t-il une formule comme `=A1*1.20` ?
== choix
- [x] Le taux est écrit en dur : si la TVA change, il faudra modifier toutes les formules
- [ ] Parce qu’il faut une virgule et non un point
- [ ] Parce qu’une multiplication est interdite
- [ ] Parce que A1 doit être absolue
== explication
Une constante dans une formule pose problème quand la valeur change au fil du temps : il faut pointer vers une cellule de paramètre.
:::

::: qcm si-c2-ch4-l1-e2
ref: 59 | Chap. 4 · Introduction | la présence des feuilles de mode d’emploi
niveau: 1
== question
Qu’est-ce que l’auditeur cherche pour assurer la maintenance dans le temps ? (plusieurs réponses)
== choix
- [x] Une feuille de mode d’emploi (objectif, auteur, procédure de mise à jour)
- [x] Une documentation technique
- [x] Un suivi des versions
- [ ] Un fond de couleur sur chaque cellule
== explication
Mode d’emploi, documentation technique et versionnage évitent de travailler sur une version obsolète.
:::

::: qcm si-c2-ch4-l1-e3
ref: 59 | Chap. 4 · Introduction | Le contrôle des calculs et des formules est le cœur de l’audit technique
niveau: 1
== question
Quel est le **cœur** de l’audit technique ?
== choix
- [ ] La mise en forme
- [x] Le contrôle des calculs et des formules
- [ ] L’impression
- [ ] Le choix des polices
== explication
L’objectif est de s’assurer que les calculs sont exacts et cohérents.
:::
