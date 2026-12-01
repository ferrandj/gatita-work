---
id: si-c2-ch3-l1
title: Bien organiser une application tableur
summary: Penser à l’utilisateur : séparer saisie, calcul et affichage, nommer, paramétrer, sécuriser, documenter.
---

::: cours Concepteur et utilisateur
ref: 49 | Chap. 3 · Introduction | dissocier le rôle de concepteur de l’application de celui d’utilisateur

Une application tableur est faite pour **d’autres utilisateurs**, parfois peu à l’aise avec l’informatique. On distingue le rôle du **concepteur** et celui de l’**utilisateur**, et on pense dès le départ à l’**utilisation**, à la **maintenance** et à l’**évolution** du classeur.
:::

::: cours Séparer trois tâches
ref: 49 | Chap. 3 · I. L’organisation des données — La séparation des tâches | il est nécessaire de décomposer autant que possible trois tâches fondamentales

Idéalement, trois sortes de feuilles :

1. **la saisie** des données : les données brutes, sans mise en forme particulière ;
2. **le traitement** : les calculs, éventuellement dans une feuille masquée ;
3. **l’affichage** du résultat : présenté clairement pour aider à décider.

Les tableaux de données servant aux calculs (barèmes, tarifs…) vont dans une feuille à part : dans les colonies, une feuille **DonneesDeCalcul**.
:::

::: ordre si-c2-ch3-l1-e1
ref: 49 | Chap. 3 · I. L’organisation des données — La séparation des tâches | pouvant ainsi donner lieu à trois sortes de feuilles
niveau: 1
== question
Remets dans l’ordre le parcours des données dans une application bien organisée.
== ordre
Saisie des données
Traitement des données
Affichage du résultat
== explication
On saisit, on calcule, puis on présente.
:::

::: cours Les bonnes pratiques
ref: 50 | Chap. 3 · I. L’organisation des données — L’utilisation de paramètres | Les paramètres amenés à être réutilisés

- **nommer** les zones de données : les formules se lisent mieux, les références sont plus faciles à suivre ;
- utiliser des **paramètres** : le taux de TVA, le taux d’IS… sont dans des cellules **nommées**, pas écrits en dur (20 %) dans les formules → mise à jour facile ;
- **sécuriser les saisies** : listes déroulantes, protection des cellules qui ne doivent pas changer ;
- **documenter** : expliquer la feuille et ses fonctionnalités → utilisation plus rapide, maintenance facilitée ;
- **automatiser** les tâches répétitives (macros en VBA, vues au cours 3).
:::

::: qcm si-c2-ch3-l1-e2
ref: 49 | Chap. 3 · I. L’organisation des données — Le nommage des zones de données | Tout tableau Excel contenant des données devra être nommé
niveau: 1
== question
Pourquoi nommer tous les tableaux de données d’une application ?
== choix
- [x] Pour suivre plus facilement la signification des formules et les références
- [ ] Pour qu’ils s’impriment en couleur
- [ ] Pour les protéger par mot de passe
- [ ] Parce qu’Excel l’impose
== explication
Le nommage rend les formules lisibles et évite les erreurs de références relatives/absolues.
:::

::: qcm si-c2-ch3-l1-e3
ref: 50 | Chap. 3 · I. L’organisation des données — L’utilisation de paramètres | et non sous leur valeur numérique ponctuelle
niveau: 1
== question
Quelle formule respecte la bonne pratique des paramètres ?
== choix
- [ ] =C4*1,2
- [ ] =C4*(1+20%)
- [x] =C4*(1+Taux_TVA)
== explication
Le taux est un paramètre nommé : s’il change, une seule cellule à modifier.
:::

::: qcm si-c2-ch3-l1-e4
ref: 50 | Chap. 3 · I. L’organisation des données — La sécurisation des saisies | de proposer des listes déroulantes et de protéger les cellules
niveau: 1
== question
Comment limiter les erreurs de saisie ? (plusieurs réponses)
== choix
- [x] Proposer des listes déroulantes
- [x] Protéger les cellules qui doivent rester stables
- [ ] Supprimer les formules
- [ ] Mettre toutes les données sur une seule feuille
== explication
Listes déroulantes et protection des cellules sont les deux moyens cités.
:::

::: corrige si-c2-ch3-l1-e5
ref: 49 | Chap. 3 · I. L’organisation des données | La séparation des tâches
niveau: 2
== question
Une collègue te demande des conseils pour réaliser une application tableur utilisée par tout un service. Donne au moins quatre conseils.
== solution
Séparer la saisie, les calculs et l’affichage (feuilles distinctes).
Nommer les zones de données.
Mettre les paramètres (taux…) dans des cellules nommées au lieu de les écrire dans les formules.
Sécuriser les saisies (listes déroulantes, protection des cellules).
Documenter la feuille (mode d’emploi).
Automatiser les tâches répétitives.
== explication
Ce sont les principes de l’organisation des données du chapitre 3.
:::
