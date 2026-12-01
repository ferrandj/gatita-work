---
id: si-c2-ch3-l3
title: Échanger des données avec d’autres logiciels
summary: Importer un fichier texte ou CSV, exporter, lier ou incorporer un tableau dans Word.
---

::: cours Importer : les fichiers texte
ref: 53 | Chap. 3 · II. A. L’importation de données | Parmi les formats les plus répandus figurent les formats de texte

Chaque logiciel a son format « maison », mais propose aussi des formats **standard** pour échanger. Les plus courants sont les formats **texte** :

- **texte (séparateur : tabulation)** → .txt ;
- **CSV (séparateur : point-virgule)** → .csv.

Dans un fichier texte, il n’y a pas de cellules : les **lignes** sont séparées par un **retour chariot / saut de ligne**, les **colonnes** par une **tabulation** (.txt) ou un **point-virgule** (.csv).
:::

::: cours Deux façons de découper les données
ref: 53 | Chap. 3 · II. A. L’importation de données | La conversion d’une base de données en fichier texte peut se faire par le biais de deux tech

- **longueur fixe** : chaque rubrique occupe un nombre de caractères prévu à l’avance, complété par des espaces ;
- **délimité** : les rubriques de taille variable sont séparées par un **séparateur** (tabulation, point-virgule…).

À l’ouverture d’un fichier texte, Excel lance un **assistant d’importation** qui reconnaît le type délimité, les séparateurs, et le type de chaque colonne (« standard » par défaut).
:::

::: qcm si-c2-ch3-l3-e1
ref: 53 | Chap. 3 · II. A. L’importation de données | CSV (séparateur : point-virgule) (.csv)
niveau: 1
== question
Dans un fichier **.csv** (version française d’Excel), qu’est-ce qui sépare les colonnes ?
== choix
- [ ] la tabulation
- [x] le point-virgule
- [ ] le retour à la ligne
- [ ] l’espace
== explication
CSV (séparateur : point-virgule). Les lignes, elles, sont séparées par un retour chariot.
:::

::: qcm si-c2-ch3-l3-e2
ref: 53 | Chap. 3 · II. A. L’importation de données | pour figurer les sauts
niveau: 1
== question
Dans un fichier texte importé, comment est matérialisé le passage d’une **ligne** à la suivante ?
== choix
- [x] par un retour chariot / saut de ligne
- [ ] par un point-virgule
- [ ] par une tabulation
- [ ] par une virgule
== explication
Saut de ligne pour les lignes, tabulation ou point-virgule pour les colonnes.
:::

::: cours Exporter : lier ou incorporer
ref: 55 | Chap. 3 · II. B. 1. La copie avec liaison | Une liaison OLE permet une mise en jour immédiate

Pour utiliser un tableau Excel dans Word ou PowerPoint :

- **copie avec liaison** (liaison OLE) : copier-coller avec l’option « **Lier avec la source** ». Le tableau de Word se met à jour avec « Mettre à jour les liaisons » ;
- **incorporation d’objet** (Insérer un objet) : la mise à jour est **en temps réel**, et un **double-clic** ouvre une fenêtre Excel pour modifier le tableau en profondeur ;
- **transfert** : « Enregistrer sous » un format texte (tabulations, CSV) lisible par le logiciel de destination.
:::

::: qcm si-c2-ch3-l3-e3
ref: 58 | Chap. 3 · II. B. 2. Le procédé de transfert | en double-cliquant sur le tableau une fenêtre Excel s’ouvre
niveau: 2
== question
Quelle différence entre la **copie avec liaison** et l’**incorporation d’objet** ?
== choix
- [x] L’objet incorporé se met à jour en temps réel et s’ouvre dans Excel au double-clic
- [ ] La copie avec liaison ne se met jamais à jour
- [ ] L’incorporation transforme le tableau en image
- [ ] Il n’y en a aucune
== explication
Avec la liaison, il faut demander la mise à jour ; l’objet incorporé est à jour en temps réel et modifiable en profondeur.
:::

::: trous si-c2-ch3-l3-e4
ref: 53 | Chap. 3 · II. A. L’importation de données | le caractère « tabulation » (dans les fichiers .txt)
niveau: 1
== question
Complète.
== texte
Fichier .txt : colonnes séparées par une {0}. Fichier .csv : colonnes séparées par un {1}. Dans les deux cas, les lignes sont séparées par un {2}.
== reponses
tabulation
point-virgule
saut de ligne
== intrus
espace
dièse
== explication
Ce sont les « frontières » qui remplacent les cellules dans un fichier texte.
:::
