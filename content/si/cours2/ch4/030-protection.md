---
id: si-c2-ch4-l3
title: Protéger le fichier, le classeur et les cellules
summary: Mot de passe, structure du classeur, et la méthode pour ne laisser modifiables que les cellules de saisie.
---

::: cours Protéger le fichier
ref: 66 | Chap. 4 · II. A. Protéger le fichier | Il est possible de protéger le fichier par l’adjonction d’un mot de passe

Un **mot de passe** peut protéger la **lecture** ou la **modification** du fichier ; il s’ajoute lors de l’enregistrement (bouton « Outils »).

- en **lecture seule**, on peut modifier mais pas remplacer le fichier : il faut enregistrer une copie ;
- un mot de passe perdu **n’est pas récupérable** (seuls des logiciels de « craquage », qui essaient toutes les combinaisons, peuvent débloquer un mot de passe court… ils sont aussi à la disposition des pirates).
:::

::: cours Protéger le classeur
ref: 67 | Chap. 4 · II. B. Protéger le classeur | Cette protection est accessible à partir du menu Révision

Menu **Révision** :
- **protéger la structure** : interdit d’ajouter ou de supprimer des feuilles ;
- **protéger les fenêtres** : empêche de changer leur taille ou leur position.
:::

::: cours Protéger les cellules : la méthode
ref: 68 | Chap. 4 · II. C. Protéger des cellules et une application | La procédure de protection permet de restreindre les cellules modifiables

But : l’utilisateur ne peut modifier **que les cellules de saisie** ; les formules sont à l’abri d’une mauvaise manœuvre.

1. sélectionner les cellules **à saisir** ;
2. Format de cellule → onglet Protection → **décocher « Verrouillée »** (par défaut, toutes les cellules sont verrouillées) ;
3. **protéger la feuille** : la protection s’applique aux cellules verrouillées, c’est-à-dire toutes sauf celles qu’on vient de déverrouiller.
:::

::: ordre si-c2-ch4-l3-e1
ref: 68 | Chap. 4 · II. C. Protéger des cellules et une application | Dans un premier temps, il est nécessaire de sélectionner les différentes cellules
niveau: 2
== question
Remets dans l’ordre la méthode pour ne laisser modifiables que les cellules de saisie.
== ordre
Sélectionner les cellules de saisie
Décocher « Verrouillée » dans Format de cellule
Protéger la feuille
== explication
Par défaut toutes les cellules sont verrouillées : on déverrouille les saisies, puis on protège la feuille.
:::

::: qcm si-c2-ch4-l3-e2
ref: 68 | Chap. 4 · II. C. Protéger des cellules et une application | on demande à enlever l’option par défaut : verrouillée
niveau: 2
== question
Par défaut, les cellules d’une feuille sont-elles verrouillées ?
== choix
- [x] Oui, mais le verrouillage n’agit qu’une fois la feuille protégée
- [ ] Non, il faut toutes les verrouiller une par une
- [ ] Seulement celles qui contiennent des formules
== explication
« Verrouillée » est l’option par défaut ; c’est la protection de la feuille qui l’active.
:::

::: qcm si-c2-ch4-l3-e3
ref: 67 | Chap. 4 · II. B. Protéger le classeur | Protéger la structure interdit tout ajout ou toute suppression de feuilles
niveau: 1
== question
« Protéger la structure » d’un classeur empêche…
== choix
- [ ] de saisir dans les cellules
- [x] d’ajouter ou de supprimer des feuilles
- [ ] d’ouvrir le fichier
- [ ] d’imprimer
== explication
La structure, ce sont les feuilles du classeur.
:::

::: qcm si-c2-ch4-l3-e4
ref: 67 | Chap. 4 · II. A. Protéger le fichier | En cas de perte, le mot de passe n’est pas récupérable
niveau: 1
== question
On a perdu le mot de passe d’un classeur protégé. Que dit le cours ?
== choix
- [ ] Microsoft peut le récupérer
- [x] Il n’est pas récupérable (sauf « craquage » d’un mot de passe court)
- [ ] Il suffit de renommer le fichier
== explication
D’où l’intérêt de bien le conserver.
:::
