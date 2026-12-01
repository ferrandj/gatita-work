---
id: si-c2-ch3-l2
title: Construire une mégaformule en 4 étapes
summary: La méthode du cours pour ne pas se perdre dans les longues formules d’examen.
---

::: cours Pourquoi une méthode ?
ref: 51 | Chap. 3 · I. B. L’élaboration de mégaformules | qualifier de mégaformules

À l’examen, on demande des formules très longues, des **mégaformules**. Elles deviennent incompréhensibles si on les écrit d’un coup. La méthode : **4 étapes cumulatives**, chacune ajoute une couche à la précédente.

Exemple : on saisit un numéro de salarié en A4 ; son nom doit apparaître en B4. Les données sont dans la feuille **Salaries**.
:::

::: cours Étapes 1 et 2 : la fonction, puis les $
ref: 52 | Chap. 3 · I. B. L’élaboration de mégaformules | La deuxième étape consiste à rendre copiable cette instruction

1. **La syntaxe de la fonction** qui fait le traitement :
```
=RECHERCHEV(A4;Salaries!A2:C15;2;FAUX)
```
2. **La rendre recopiable** : références absolues ou relatives selon ce qui doit bouger :
```
=RECHERCHEV(A4;Salaries!$A$2:$C$15;2;FAUX)
```
`Salaries!` désigne l’autre feuille.
:::

::: cours Étapes 3 et 4 : les cellules vides, puis le message
ref: 52 | Chap. 3 · I. B. L’élaboration de mégaformules | La troisième étape consiste à éliminer les messages d’erreurs automatiques

3. **Éliminer les #N/A parasites** des lignes pas encore remplies : test de la cellule vide :
```
=SI(A4="";"";RECHERCHEV(A4;Salaries!$A$2:$C$15;2;FAUX))
```
4. **Personnaliser le message d’erreur** si le code est faux :
```
=SI(A4="";"";SI(ESTNA(RECHERCHEV(A4;Salaries!$A$2:$C$15;2;FAUX));"Attention ! Erreur de saisie";RECHERCHEV(A4;Salaries!$A$2:$C$15;2;FAUX)))
```

La version optimale du cours, plus légère et plus lisible (ESTVIDE, SIERREUR et zone nommée) :
```
=SI(ESTVIDE(A4);"";SIERREUR(RECHERCHEV(A4;Salaries;2;FAUX);"Attention ! Erreur de saisie"))
```
:::

::: ordre si-c2-ch3-l2-e1
ref: 51 | Chap. 3 · I. B. L’élaboration de mégaformules | une série d’étapes cumulatives
niveau: 1
== question
Remets les 4 étapes de construction d’une mégaformule dans l’ordre.
== ordre
Écrire la fonction qui fait le traitement
Rendre la formule recopiable (références absolues / relatives)
Éliminer les erreurs des cellules vides
Personnaliser le message d’erreur
== explication
Chaque étape enrichit la précédente.
:::

::: formule si-c2-ch3-l2-e2
ref: 51 | Chap. 3 · I. B. L’élaboration de mégaformules | La première étape consiste à identifier la syntaxe
niveau: 1
feuille: salaries
onglet: Saisie
cellule: B4
== question
Étape 1. Feuille **Saisie**, en **B4** : le **nom** du salarié dont le numéro est en A4, cherché dans la feuille **Salaries** (zone **Salaries!A2:D15**, nom en 2e colonne).
== solution
=RECHERCHEV(A4;Salaries!A2:D15;2;FAUX)
== explication
Une autre feuille se désigne par son nom suivi d’un point d’exclamation : Salaries!A2:D15.
:::

::: formule si-c2-ch3-l2-e3
ref: 52 | Chap. 3 · I. B. L’élaboration de mégaformules | Contenu de B4
niveau: 2
feuille: salaries
onglet: Saisie
cellule: B4
recopie: B4:B8
== question
Étapes 1 à 3. En **B4** (recopiée jusqu’en B8) : le nom du salarié, **recopiable**, et **vide** si aucun numéro n’est saisi en colonne A.
== solution
=SI(A4="";"";RECHERCHEV(A4;Salaries!$A$2:$D$15;2;FAUX))
== explication
La zone est absolue ; les lignes 5 à 8 sont vides : sans le test, elles afficheraient #N/A.
:::

::: formule si-c2-ch3-l2-e4
ref: 52 | Chap. 3 · I. B. L’élaboration de mégaformules | La formule optimale serait
niveau: 3
feuille: salaries
onglet: Saisie
cellule: B4
recopie: B4:B8
== question
La formule optimale. En **B4** (recopiée jusqu’en B8) : vide si A4 est vide ; le nom sinon (zone nommée **Salaries**) ; « **Attention ! Erreur de saisie** » si le numéro n’existe pas.
== solution
=SI(ESTVIDE(A4);"";SIERREUR(RECHERCHEV(A4;Salaries;2;FAUX);"Attention ! Erreur de saisie"))
== essais
A5=S999
A6=S110
== explication
ESTVIDE pour la ligne vide, SIERREUR pour le message, une zone nommée pour la lisibilité.
:::

::: formule si-c2-ch3-l2-e5
ref: 51 | Chap. 3 · I. B. L’élaboration de mégaformules | son chiffre d’affaires réalisé en C4 ainsi que son profil confidentiel en D4
niveau: 3
feuille: salaries
onglet: Saisie
cellule: C4
recopie: C4:C8
== question
En **C4** (recopiée jusqu’en C8), le **chiffre d’affaires** du salarié (3e colonne de la zone nommée **Salaries**) : vide si aucun numéro en colonne A, « **Attention ! Erreur de saisie** » si le numéro est faux.
== solution
=SI(ESTVIDE(A4);"";SIERREUR(RECHERCHEV(A4;Salaries;3;FAUX);"Attention ! Erreur de saisie"))
== essais
A5=S101
A6=S000
== explication
Même mégaformule que pour le nom, seul le numéro de colonne change (3). Pour le profil en D4, ce serait 4.
:::
