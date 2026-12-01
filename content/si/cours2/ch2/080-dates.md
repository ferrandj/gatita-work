---
id: si-c2-ch2-l8
title: Les dates et les heures
summary: Une date est un nombre : calculer avec, en extraire le jour, le mois, l’année, l’heure.
---

::: cours Une date est un nombre
ref: 37 | Chap. 2 · I. D. 1. DATE | la date est le nombre de jours qui se sont écoulés depuis le début du

Pour un tableur, une date est un **nombre de jours** : le 01/01/1900 vaut **1**, le 10/01/1900 vaut 10… Le format date l’affiche comme une date.

On peut donc **additionner** et **soustraire** des dates. Inconvénient : une date antérieure au 01/01/1900 doit être saisie comme du texte.

- `=AUJOURDHUI()` : la date du jour ;
- `=MAINTENANT()` : la date **et l’heure**, mises à jour à chaque recalcul ;
- `=AUJOURDHUI()+5` : la date dans 5 jours.
:::

::: cours Extraire jour, mois, année
ref: 37 | Chap. 2 · I. D. 1. c. Extraction de date | Cette fonction retourne le numéro du mois pour une date donnée

Si A1 contient 23/03/2020 :

- `=JOUR(A1)` → 23 ;
- `=MOIS(A1)` → 3 ;
- `=ANNEE(A1)` → 2020.

`=MOIS(MAINTENANT())` donne le numéro du mois en cours.
:::

::: formule si-c2-ch2-l8-e1
ref: 37 | Chap. 2 · I. D. 1. c. Extraction de date | alors la formule =MOIS(A1) retournera 3
niveau: 1
feuille: dates
cellule: C2
recopie: C2:C4
== question
En **C2** (recopiée jusqu’en C4), le **numéro du mois** de la date en colonne A.
== solution
=MOIS(A2)
== explication
MOIS extrait le numéro du mois (1 à 12).
:::

::: formule si-c2-ch2-l8-e2
ref: 37 | Chap. 2 · I. D. 1. c. Extraction de date | ANNEE fonctionne de manière identique
niveau: 1
feuille: dates
cellule: D2
recopie: D2:D4
== question
En **D2** (recopiée jusqu’en D4), l’**année** de la date en colonne A.
== solution
=ANNEE(A2)
== explication
ANNEE fonctionne comme MOIS et JOUR.
:::

::: cours Nombre de jours entre deux dates
ref: 38 | Chap. 2 · I. D. 1. d. Nombre de jours entre deux dates | La fonction JOURS (Date fin, Date début) retourne le nombre de jours

`=JOURS(date de fin;date de début)` : du 15/03/2024 (A1) au 24/04/2024 (A2), `=JOURS(A2;A1)` → **40**.

Une simple soustraction `=A2-A1` donne le même résultat.

> Ne pas confondre **JOURS** (un écart) et **JOUR** (le numéro du jour dans le mois).
:::

::: formule si-c2-ch2-l8-e3
ref: 38 | Chap. 2 · I. D. 1. d. Nombre de jours entre deux dates | JOURS(A2;A1) retournera la valeur 40
niveau: 1
feuille: dates
cellule: E2
recopie: E2:E4
== question
En **E2** (recopiée jusqu’en E4), le **nombre de jours** entre la date de début (A) et la date de fin (B), avec **JOURS**.
== solution
=JOURS(B2;A2)
== explication
La date de fin d’abord, puis la date de début. `=B2-A2` donne la même chose.
:::

::: qcm si-c2-ch2-l8-e4
ref: 38 | Chap. 2 · I. D. 1. d. Nombre de jours entre deux dates — attention | Ne pas confondre avec la fonction JOUR() sans « S »
niveau: 1
== question
A1 contient 23/03/2020. Que donne `=JOUR(A1)` ?
== choix
- [x] 23
- [ ] 3
- [ ] 2020
- [ ] le nombre de jours depuis 1900
== explication
JOUR renvoie le numéro du jour dans le mois.
:::

::: cours HEURE, MINUTE, SECONDE et JOURSEM
ref: 44 | Chap. 2 · II. A. Les fonctions HEURE(), MINUTE() et SECONDE() | Ces fonctions permettent d’extraire les composantes de l’heure

Avec A12 = 01/04/2024 13:37:11 : `=HEURE(A12)` → 13, `=MINUTE(A12)` → 37, `=SECONDE(A12)` → 11.

**JOURSEM(date;type)** donne le jour de la semaine :
- type **1** ou omis : 1 = dimanche … 7 = samedi ;
- type **2** : 1 = lundi … 7 = dimanche ;
- type **3** : 0 = lundi … 6 = dimanche.

Le 01/04/2024 est un lundi : `=JOURSEM(A12)` → 2, `=JOURSEM(A12;2)` → 1.
:::

::: formule si-c2-ch2-l8-e5
ref: 44 | Chap. 2 · II. A. Les fonctions HEURE(), MINUTE() et SECONDE() | =HEURE(A12) → 13
niveau: 1
feuille: dates
cellule: B12
== question
En **B12**, l’**heure** contenue dans A12.
== solution
=HEURE(A12)
== explication
HEURE extrait l’heure d’une valeur date-heure.
:::

::: formule si-c2-ch2-l8-e6
ref: 45 | Chap. 2 · II. B. La fonction JOURSEM | 2 : les jours sont numérotés de 1 (lundi) à 7 (dimanche)
niveau: 2
feuille: planning
cellule: B2
recopie: B2:B15
== question
Planning : en **B2** (recopiée jusqu’en B15), affiche **VRAI** si la date de la colonne A tombe un **samedi ou un dimanche**. Utilise JOURSEM avec le type 2 (lundi = 1).
== solution
=JOURSEM(A2;2)>5
== explication
Avec le type 2, samedi = 6 et dimanche = 7 : le week-end, c’est > 5. C’est le genre de formule qu’on met dans une **mise en forme conditionnelle** pour colorer les week-ends (application no 8).
:::

::: qcm si-c2-ch2-l8-e7
ref: 37 | Chap. 2 · I. D. 1. b. AUJOURDHUI | pour calculer une date butoir dans
niveau: 1
== question
Comment afficher la date qu’il sera **dans 5 jours** ?
== choix
- [x] =AUJOURDHUI()+5
- [ ] =AUJOURDHUI(5)
- [ ] =JOURS(5)
- [ ] =DATE()+5j
== explication
Une date étant un nombre de jours, on ajoute simplement 5.
:::
