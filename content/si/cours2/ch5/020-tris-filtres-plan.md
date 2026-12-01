---
id: si-c2-ch5-l2
title: Trier, filtrer, synthétiser
summary: Tris à un ou plusieurs critères, filtres, plan, sous-totaux, styles et consolidation.
---

::: cours Les tris
ref: 80 | Chap. 5 · II. A. Les différentes modalités de tri | Le tri peut porter sur n’importe quelle colonne

Menu **Données** :

- **un critère** : une cellule de la colonne sélectionnée suffit pour trier par ordre croissant ou décroissant ; le bouton **Trier** ouvre une fenêtre plus complète, qui permet aussi de trier par **couleur de cellule**, **couleur de police** ou **icône** ;
- **plusieurs critères** : **Ajouter un niveau** ; par exemple l’âge, puis la ville, puis le nom.
:::

::: cours Les filtres
ref: 81 | Chap. 5 · II. B. Les filtres | Un filtre est un système permettant de sélectionner l’affichage des données

Un **filtre** n’affiche que les lignes qui répondent aux critères choisis. Après le bouton **Filtrer**, chaque colonne propose ses valeurs sous forme de **cases à cocher** ; l’affichage s’actualise en temps réel. Selon le type de données, les options diffèrent : **numériques**, **textuelles**, **chronologiques**.
:::

::: qcm si-c2-ch5-l2-e1
ref: 81 | Chap. 5 · II. A. 2. Tri selon plusieurs critères | Il suffit, pour cela, d’utiliser la commande Ajouter un niveau
niveau: 1
== question
Comment trier une liste d’abord par âge, puis par ville, puis par nom ?
== choix
- [x] Un tri personnalisé avec « Ajouter un niveau »
- [ ] Trois tris successifs sur la même colonne
- [ ] Un filtre
- [ ] Un TCD
== explication
Le tri personnalisé combine plusieurs critères avec Ajouter un niveau.
:::

::: qcm si-c2-ch5-l2-e2
ref: 81 | Chap. 5 · II. B. Les filtres | Un filtre est un système permettant de sélectionner l’affichage des données
niveau: 1
== question
Que fait un **filtre** ?
== choix
- [ ] Il supprime les lignes qui ne conviennent pas
- [x] Il n’affiche que les lignes qui répondent aux critères (les autres restent dans le tableau)
- [ ] Il trie les données
- [ ] Il calcule des totaux
== explication
Le filtre agit sur l’affichage, il ne supprime rien.
:::

::: cours Le plan et les sous-totaux
ref: 83 | Chap. 5 · II. C. Le plan | Un plan vous permet de visualiser

Un **plan** permet d’afficher (et d’imprimer) **seulement les résultats principaux** d’un tableau, sans le détail : utile pour décider.

- **plan automatique** : si le tableau est construit avec des formules, Données → Plan → **Grouper** crée les niveaux et les boutons ; **Dissocier / Effacer le plan** le supprime ;
- **plan manuel** : sélectionner des lignes ou colonnes voisines et les **Grouper** soi-même ;
- la commande **Sous-total** crée des sous-totaux.
:::

::: cours Les styles et la consolidation
ref: 87 | Chap. 5 · II. E. La consolidation des données | Cette fonctionnalité permet de combiner les valeurs de plusieurs plages de données

- **Styles** (Accueil) : « Mettre sous forme de tableau » et « Styles de cellules » appliquent des présentations prédéfinies ; on peut créer ses styles et les **fusionner** d’un classeur à l’autre ;
- **Consolidation** : combine les valeurs de plusieurs plages placées sur **différentes feuilles** (par exemple les ventes de chaque trimestre). Les tableaux doivent avoir **la même structure** (mêmes lignes et colonnes, même type de données) et être **aux mêmes cellules** sur chaque feuille ; une feuille sert à la consolidation elle-même.
:::

::: qcm si-c2-ch5-l2-e3
ref: 87 | Chap. 5 · II. E. La consolidation des données | Les tableaux à consolider doivent avoir la même structure
niveau: 2
== question
Quelle condition faut-il pour **consolider** les ventes de quatre feuilles trimestrielles ?
== choix
- [x] Des tableaux de même structure, placés dans les mêmes cellules sur chaque feuille
- [ ] Des tableaux triés
- [ ] Des feuilles protégées
- [ ] Un TCD sur chaque feuille
== explication
Même nombre de lignes et de colonnes, même type de données, mêmes cellules.
:::

::: qcm si-c2-ch5-l2-e4
ref: 83 | Chap. 5 · II. C. Le plan | sans le détail des lignes ou colonnes
niveau: 1
== question
À quoi sert un **plan** ?
== choix
- [x] À n’afficher que les résultats principaux, sans le détail
- [ ] À protéger une feuille
- [ ] À importer des données
- [ ] À créer une liste déroulante
== explication
C’est un outil de synthèse, utile pour la prise de décision.
:::

::: ordre si-c2-ch5-l2-e5
ref: 84 | Chap. 5 · II. C. 1. Plan automatique | il est nécessaire d’activer le bouton Grouper
niveau: 1
== question
Remets dans l’ordre la création d’un plan automatique.
== ordre
Sélectionner le tableau
Données → Plan → Grouper
Utiliser les boutons du plan pour masquer le détail
== explication
Excel crée les niveaux à partir des formules du tableau.
:::
