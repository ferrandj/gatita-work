---
type: exercices
---

<!-- Cas de synthèse AKI (exercice autocorrigé du cours) -->

::: corrige si-c2-ch3-aki-01
ref: 96 | Exercice autocorrigé · Cas AKI — corrigé 1 | Un logiciel spécifique est un logiciel développé spécifiquement pour l’entreprise
niveau: 2
== question
AKI fait réaliser ses plans par AKILog, un logiciel **spécifique**. Qu’est-ce qu’un logiciel spécifique, et quel intérêt pour AKI ?
== solution
Un logiciel développé spécifiquement pour l’entreprise, selon son propre cahier des charges.
Il coûte plus cher qu’un progiciel (AKI paie seule le développement), mais il couvre au mieux ses besoins.
== explication
Corrigé du cas AKI, question 1.
:::

::: qcm si-c2-ch3-aki-02
ref: 96 | Exercice autocorrigé · Cas AKI — corrigé 2 | Les fichiers qui ont une extension .xlsm sont des classeurs Excel qui prennent en charge
niveau: 2
== question
À quoi correspond l’extension **.xltm** ?
== choix
- [ ] Un classeur sans macros
- [ ] Un classeur avec macros
- [x] Un modèle de classeur avec macros : à l’ouverture, il crée un nouveau classeur basé sur lui
- [ ] Un fichier texte
== explication
.xlsm = classeur avec macros ; .xltm = modèle avec macros, utile pour reproduire un classeur à l’identique (un devis par client).
:::

::: qcm si-c2-ch3-aki-03
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 3 | Une macrocommande est une suite d’instructions mémorisées
niveau: 1
== question
Qu’est-ce qu’une **macrocommande** ?
== choix
- [x] Une suite d’instructions mémorisées qui s’exécutent automatiquement à la demande
- [ ] Une très longue formule
- [ ] Une fonction de recherche
- [ ] Un format de fichier
== explication
Dans AKI, les macros inscrivent le devis dans l’historique et ajoutent les nouveaux clients.
:::

::: formule si-c2-ch3-aki-04
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | B11 à B34
niveau: 2
feuille: aki
onglet: Devis
cellule: B11
recopie: B11:B34
== question
Feuille **Devis**. En **B11** (recopiée jusqu’en B34), la **désignation** du meuble dont la référence est en A11 (zone nommée **Meubles**, 2e colonne) ; vide si la ligne n’a pas de référence.
== solution
=SI(ESTVIDE($A11);"";RECHERCHEV($A11;Meubles;2;FAUX))
== explication
Le corrigé écrit `$A11` (colonne bloquée) pour pouvoir recopier aussi vers la droite ; `A11` marche aussi pour une recopie verticale. Dans le cas, Meubles est dans un autre classeur : `'Données AKI.xlsm'!Meubles`.
:::

::: formule si-c2-ch3-aki-05
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | F11 à F34
niveau: 1
feuille: aki
onglet: Devis
cellule: F11
recopie: F11:F34
== question
En **F11** (recopiée jusqu’en F34), le **total** de la ligne (PV HT × Q), vide si pas de référence.
== solution
=SI(ESTVIDE(A11);"";D11*E11)
== explication
Toujours le même test de la ligne vide.
:::

::: formule si-c2-ch3-aki-06
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | =SOMME(F11:F34)
niveau: 1
feuille: aki
onglet: Devis
cellule: F35
== question
En **F35**, le **total HT** du devis.
== solution
=SOMME(F11:F34)
== explication
Les lignes vides contiennent "" : SOMME les ignore.
:::

::: formule si-c2-ch3-aki-07
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | F36  |  =F35*
niveau: 2
feuille: aki
onglet: Devis
cellule: F36
== question
En **F36**, la **TVA** : total HT × taux (cellule nommée **TVA_taux_normal**).
== solution
=F35*TVA_taux_normal
== explication
Le taux est un paramètre nommé (dans le cas, il vient de l’autre classeur : `'Données AKI.xlsm'!TVA_taux_normal`).
:::

::: formule si-c2-ch3-aki-08
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | =F35+F36
niveau: 1
feuille: aki
onglet: Devis
cellule: F37
== question
En **F37**, le **TTC**.
== solution
=F35+F36
== explication
HT + TVA.
:::

::: formule si-c2-ch3-aki-09
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | C40 à C43
niveau: 2
feuille: aki
onglet: Devis
cellule: C40
recopie: C40:C43
== question
En **C40** (recopiée jusqu’en C43), le **nombre de lignes du devis** dont le type (C11:C34) est celui de la colonne B.
== solution
=NB.SI($C$11:$C$34;B40)
== explication
NB.SI compte les lignes du type ; la zone est absolue.
:::

::: formule si-c2-ch3-aki-10
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | D40 à E43
niveau: 3
feuille: aki
onglet: Devis
cellule: D40
recopie: D40:E43
== question
En **D40**, une formule recopiée sur **D40:E43** : en colonne D le **nombre de meubles** (somme des Q, colonne E) et en colonne E le **total HT** (somme des totaux, colonne F), pour le type de la colonne B.
== solution
=SOMME.SI($C$11:$C$34;$B40;E$11:E$34)
== explication
La zone de test et le critère sont bloqués en colonne ($C, $B), la zone à additionner est bloquée en ligne seulement (E$11:E$34) : recopiée en colonne E, elle devient F$11:F$34.
:::

::: formule si-c2-ch3-aki-11
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | F40 à F43
niveau: 2
feuille: aki
onglet: Devis
cellule: F40
recopie: F40:F43
== question
En **F40** (recopiée jusqu’en F43), le **total TTC** du type (total HT en E × (1 + TVA_taux_normal)).
== solution
=E40*(1+TVA_taux_normal)
== explication
Le nom joue le rôle d’une référence absolue.
:::

::: formule si-c2-ch3-aki-12
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | C44 à F44
niveau: 1
feuille: aki
onglet: Devis
cellule: C44
recopie: C44:F44
== question
En **C44** (recopiée jusqu’en F44), le **total** de chaque colonne (lignes 40 à 43).
== solution
=SOMME(C40:C43)
== explication
Une somme recopiée vers la droite : références relatives.
:::

::: formule si-c2-ch3-aki-13
ref: 97 | Exercice autocorrigé · Cas AKI — corrigé 4 | F6  |  =RECHERCHEV($F$4
niveau: 2
feuille: aki
onglet: Devis
cellule: F6
== question
En **F6**, l’**adresse** du client dont le numéro est en F4 (zone nommée **Clients**, 4e colonne).
== solution
=RECHERCHEV($F$4;Clients;4;FAUX)
== explication
Recherche exacte du numéro client.
:::
