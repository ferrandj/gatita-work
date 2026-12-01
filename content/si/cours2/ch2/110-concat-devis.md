---
id: si-c2-ch2-l11
title: Concaténer, et le devis complet (application no 5)
summary: Assembler du texte avec &, puis toutes les formules d’un devis type examen.
---

::: cours Concaténer : CONCATENER ou &
ref: 41 | Chap. 2 · I. D. 6. La concaténation | La concaténation permet d’afficher dans une même cellule deux informations différentes

Pour assembler plusieurs éléments dans une cellule :

- `=CONCATENER("Hello";" ";"World")`
- ou l’opérateur **&** : `="Hello"&" "&"World"`

Les deux donnent « Hello World ». On peut mêler texte et calculs : `"Il manque "&100-H11&" €"`.
:::

::: formule si-c2-ch2-l11-e1
ref: 41 | Chap. 2 · I. D. 6. La concaténation | ou bien grâce à l’opérateur &
niveau: 1
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), affiche le **prénom**, un espace, puis le **nom** de l’enfant (prénom en B, nom en A) avec **&**.
== solution
=B13&" "&A13
== explication
Le texte fixe (l’espace) est entre guillemets ; & colle les morceaux.
:::

::: cours Le devis : la formule de la désignation
ref: 42 | Chap. 2 · I. D. 6. Application no 5 | C’est la formule la plus complexe, celle qui pourrait vous être demandée à l’examen

Les lignes 4 à 10 du devis peuvent rester vides. En C4 (recopiée jusqu’en C10), le libellé de la référence B4 :

```
=SI(ESTVIDE(B4);"";SIERREUR(RECHERCHEV(B4;$B$15:$D$24;2;FAUX);"Erreur référence"))
```

1. `SI(ESTVIDE(B4);"";…)` : ligne vide → cellule vide (on ne peut pas créer une vraie cellule vide, on met une chaîne vide) ;
2. `RECHERCHEV(B4;$B$15:$D$24;2;FAUX)` : le libellé, recherche exacte, catalogue **absolu** ;
3. `SIERREUR(…;"Erreur référence")` : remplace #N/A par un message clair.

> À l’examen, le #N/A d’une recherche infructueuse doit être remplacé par un message clair en français (au moins pour la première formule qui rencontre l’erreur).
:::

::: formule si-c2-ch2-l11-e2
ref: 42 | Chap. 2 · I. D. 6. Application no 5 | Il faut déterminer les formules des cellules C4, D4, F4, G4, H4, E11 et F13
niveau: 3
feuille: devis-fournitures
cellule: C4
recopie: C4:C10
== question
En **C4** (recopiée jusqu’en C10), le **libellé** de la référence B4, cherché dans le catalogue **B15:D24** (2e colonne) ; vide si B4 est vide ; « **Erreur référence** » si la référence n’existe pas.
== solution
=SI(ESTVIDE(B4);"";SIERREUR(RECHERCHEV(B4;$B$15:$D$24;2;FAUX);"Erreur référence"))
== essais
B5=REF099
B8=REF003
== explication
Les trois étages : ligne vide, recherche exacte avec catalogue absolu, message d’erreur.
:::

::: formule si-c2-ch2-l11-e3
ref: 43 | Chap. 2 · I. D. 6. Application no 5 | Le RECHERCHEV() cette fois porte sur la 2e colonne
niveau: 2
feuille: devis-fournitures
cellule: D4
recopie: D4:D10
== question
En **D4** (recopiée jusqu’en D10), le **prix unitaire** (3e colonne du catalogue B15:D24), vide si B4 est vide.
== solution
=SI(ESTVIDE(B4);"";RECHERCHEV(B4;$B$15:$D$24;3;FAUX))
== explication
Même structure ; le message d’erreur n’est obligatoire que pour la première formule qui rencontre la référence invalide (ici C4).
:::

::: formule si-c2-ch2-l11-e4
ref: 43 | Chap. 2 · I. D. 6. Application no 5 | Pas de remarque particulière sur cette formule, c’est une simple multiplication
niveau: 1
feuille: devis-fournitures
cellule: F4
recopie: F4:F10
== question
En **F4** (recopiée jusqu’en F10), le **montant HT** (PU × quantité), vide si la ligne n’a pas de référence.
== solution
=SI(ESTVIDE(B4);"";D4*E4)
== explication
On garde le test de la ligne vide sur toutes les formules de la ligne.
:::

::: formule si-c2-ch2-l11-e5
ref: 43 | Chap. 2 · I. D. 6. Application no 5 | doit être absolue
niveau: 2
feuille: devis-fournitures
cellule: G4
recopie: G4:G10
== question
En **G4** (recopiée jusqu’en G10), la **TVA** : montant HT × taux (en **G2**), **arrondie à 2 décimales** ; vide si pas de référence.
== solution
=SI(ESTVIDE(B4);"";ARRONDI(F4*$G$2;2))
== explication
Le taux est absolu ($G$2) ; l’arrondi à 2 décimales évite les millimes qui déséquilibreraient les totaux.
:::

::: formule si-c2-ch2-l11-e6
ref: 44 | Chap. 2 · I. D. 6. Application no 5 | H4 =SI(ESTVIDE(B4);"";F4+G4)
niveau: 1
feuille: devis-fournitures
cellule: H4
recopie: H4:H10
== question
En **H4** (recopiée jusqu’en H10), le **montant TTC** (HT + TVA), vide si pas de référence.
== solution
=SI(ESTVIDE(B4);"";F4+G4)
== explication
Une addition, protégée par le test de la ligne vide.
:::

::: formule si-c2-ch2-l11-e7
ref: 44 | Chap. 2 · I. D. 6. Application no 5 | E11 peut être recopiée sur la
niveau: 1
feuille: devis-fournitures
cellule: E11
recopie: E11:H11
== question
En **E11** (recopiée jusqu’en H11), le **total** de la colonne (lignes 4 à 10).
== solution
=SOMME(E4:E10)
== explication
Ici les références relatives sont exactement ce qu’il faut : la somme suit la colonne.
:::

::: formule si-c2-ch2-l11-e8
ref: 44 | Chap. 2 · I. D. 6. Application no 5 | Il y a là la combinaison de trois éléments
niveau: 3
feuille: devis-fournitures
cellule: F13
== question
En **F13** : « **Montant atteint** » si le total TTC (H11) est d’au moins 100 €, sinon « **Il manque** » suivi du montant manquant et de « **€** » (par exemple « Il manque 17,68 € »).
== solution
=SI(H11>=100;"Montant atteint";"Il manque "&100-H11&" €")
== essais
E4=400
== explication
Un SI, un texte fixe, un calcul et un autre texte fixe assemblés avec &. Attention aux espaces dans les textes.
:::
