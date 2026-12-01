---
type: exercices
---

<!-- Banque de formules : chaque formule est calculée dans la feuille et comparée au corrigé -->

::: formule si-c2-ch2-b-01
ref: 18 | Chap. 2 · I. A. 1. SOMME | La fonction SOMME permet d’additionner
niveau: 1
feuille: colonies
cellule: K22
== question
En **K22**, le total des montants à payer (K13 à K21).
== solution
=SOMME(K13:K21)
== explication
Une plage, un « : ».
:::

::: formule si-c2-ch2-b-02
ref: 19 | Chap. 2 · I. A. 2. MOYENNE | La fonction MOYENNE permet de calculer la moyenne arithmétique
niveau: 1
feuille: colonies
cellule: N28
== question
En **N28**, l’**âge moyen** des enfants (C13:C21).
== solution
=MOYENNE(C13:C21)
== explication
MOYENNE ignore les lignes vides.
:::

::: formule si-c2-ch2-b-03
ref: 20 | Chap. 2 · I. A. 4. MIN | La fonction MIN retourne le plus petit élément
niveau: 1
feuille: colonies
cellule: N28
== question
En **N28**, l’âge du **plus jeune** enfant (C13:C21).
== solution
=MIN(C13:C21)
== explication
MIN renvoie la plus petite valeur.
:::

::: formule si-c2-ch2-b-04
ref: 20 | Chap. 2 · I. A. 5. MAX | La fonction MAX retourne le plus grand élément
niveau: 1
feuille: colonies
cellule: N28
== question
En **N28**, le **tarif de colonie le plus cher** du tableau des centres (J4:J7).
== solution
=MAX(J4:J7)
== explication
MAX renvoie la plus grande valeur.
:::

::: formule si-c2-ch2-b-05
ref: 19 | Chap. 2 · I. A. 3. ARRONDI | 1 pour arrondir au dixième
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, la moyenne des montants payés (K13:K21) **arrondie au dixième**.
== solution
=ARRONDI(MOYENNE(K13:K21);1)
== explication
1 = un chiffre après la virgule.
:::

::: formule si-c2-ch2-b-06
ref: 19 | Chap. 2 · I. A. 3. ARRONDI | –1 pour arrondir à la dizaine
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le total K22 **arrondi à la dizaine**.
== solution
=ARRONDI(K22;-1)
== explication
-1 arrondit à la dizaine.
:::

::: formule si-c2-ch2-b-07
ref: 20 | Chap. 2 · I. A. 3. ARRONDI — Remarque | Il est possible de forcer le résultat à la valeur inférieure
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le prix moyen (N24) arrondi **à l’euro inférieur**.
== solution
=ARRONDI.INF(N24;0)
== explication
ARRONDI.INF force vers le bas.
:::

::: formule si-c2-ch2-b-08
ref: 21 | Chap. 2 · I. A. 6. NB | NBVAL permet de compter les cellules non vides
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le nombre de **centres** du tableau D4:D7 (cellules non vides).
== solution
=NBVAL(D4:D7)
== explication
Les centres sont du texte : NBVAL.
:::

::: formule si-c2-ch2-b-09
ref: 21 | Chap. 2 · I. B. 1. SI | =SI (test logique ; valeur de la cellule si le test est vrai
niveau: 1
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), affiche « **ado** » si l’âge (C13) est d’au moins 12 ans, sinon « **enfant** ».
== solution
=SI(C13>=12;"ado";"enfant")
== explication
Un test, deux textes entre guillemets.
:::

::: formule si-c2-ch2-b-10
ref: 21 | Chap. 2 · I. B. 1. SI | =SI (test logique ; valeur de la cellule si le test est vrai
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), le **montant de la réduction** en euros : tarif de base (H13) × taux (J13).
== solution
=H13*J13
== explication
Un simple calcul recopié : tout est relatif.
:::

::: formule si-c2-ch2-b-11
ref: 23 | Chap. 2 · I. B. 1. SI | Il y aura donc autant de SI qu’il y a de possibilités moins un
niveau: 3
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17) : « **petit** » si l’âge est inférieur à 9, « **moyen** » s’il est inférieur à 13, sinon « **grand** ».
== solution
=SI(C13<9;"petit";SI(C13<13;"moyen";"grand"))
== explication
3 possibilités → 2 SI. Le 2e SI n’est évalué que si l’âge n’est pas < 9.
:::

::: formule si-c2-ch2-b-12
ref: 23 | Chap. 2 · I. B. 2. ET | Elle prend au moins deux arguments en paramètre
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), VRAI si l’enfant a **au moins 10 ans ET** a demandé l’acheminement (G13 = « oui »).
== solution
=ET(C13>=10;G13="oui")
== explication
Deux conditions simultanées : ET.
:::

::: formule si-c2-ch2-b-13
ref: 24 | Chap. 2 · I. B. 3. OU | Elle prend en paramètre deux ou plusieurs tests et retourne un booléen
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), VRAI si l’enfant est en **tranche 1 OU** a **moins de 8 ans**.
== solution
=OU(E13=1;C13<8)
== explication
Une condition suffit : OU.
:::

::: formule si-c2-ch2-b-14
ref: 25 | Chap. 2 · I. B. 4. Combinaison de plusieurs fonctions | Nous devons donc combiner un test SI avec la fonction OU
niveau: 3
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), affiche « **Aide CE** » si l’enfant est en tranche 1 ou 2, sinon « **—** ».
== solution
=SI(OU(E13=1;E13=2);"Aide CE";"—")
== explication
OU sert de test au SI.
:::

::: formule si-c2-ch2-b-15
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | =RECHERCHEV (valeur cherchée ; zone de recherche
niveau: 2
feuille: colonies
cellule: H13
recopie: H13:H17
== question
En **H13** (recopiée jusqu’en H17), le **tarif de base** de la colonie : cherche le centre (F13) dans le tableau des centres **$D$4:$J$7**, le tarif est dans sa **7e colonne**.
== solution
=RECHERCHEV(F13;$D$4:$J$7;7;FAUX)
== explication
De D à J, il y a 7 colonnes : le tarif est la 7e. La zone est absolue pour la recopie.
:::

::: formule si-c2-ch2-b-16
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | =RECHERCHEV (valeur cherchée ; zone de recherche
niveau: 3
feuille: colonies
cellule: I13
recopie: I13:I17
== question
En **I13** (recopiée jusqu’en I17), les **frais d’acheminement** : si G13 vaut « oui », cherche la ville (D13) dans **$M$4:$N$8** (2e colonne) ; sinon 0.
== solution
=SI(G13="oui";RECHERCHEV(D13;$M$4:$N$8;2;FAUX);0)
== explication
La recherche n’est faite que si l’acheminement est demandé (un enfant de Paris n’a pas de tarif dans le tableau).
:::

::: formule si-c2-ch2-b-17
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | La fonction RECHERCHEV permet de rechercher un élément dans la première colonne
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), le **thème** de la colonie de chaque enfant (centres en $D$4:$J$7, thème en 2e colonne).
== solution
=RECHERCHEV(F13;$D$4:$J$7;2;FAUX)
== explication
Même tableau, autre colonne.
:::

::: formule si-c2-ch2-b-18
ref: 30 | Chap. 2 · I. C. 3. INDEX et EQUIV | =INDEX (zone de recherche ; numéro de ligne ; numéro de colonne)
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, avec INDEX, le **thème** du **2e** centre du tableau D4:J7 (thème = 2e colonne).
== solution
=INDEX(D4:J7;2;2)
== explication
2e ligne, 2e colonne de la zone : Chevaliers.
:::

::: formule si-c2-ch2-b-19
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | La fonction EQUIV retourne la position d’une valeur dans une plage de cellules
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, la **position** du centre « Orléans » dans la liste D4:D7.
== solution
=EQUIV("Orléans";D4:D7;0)
== explication
EQUIV exact (0) renvoie 3.
:::

::: formule si-c2-ch2-b-20
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | C’est un INDEX qui utilise deux EQUIV
niveau: 3
feuille: notes-examen
cellule: C11
== question
En **C11**, la note d’**Albertine** en **Français**, avec INDEX et deux EQUIV (n’utilise pas C9 ni C10 : écris les textes dans la formule).
== solution
=INDEX(Notes;EQUIV("Albertine";B4:B7;0);EQUIV("Français";C3:E3;0))
== explication
Les valeurs cherchées peuvent être des textes écrits entre guillemets.
:::

::: formule si-c2-ch2-b-21
ref: 32 | Chap. 2 · I. C. 4. RECHERCHEX | =RECHERCHEX (donnée recherchée ; tableau de recherche ; tableau du résultat)
niveau: 1
feuille: produits
cellule: B8
== question
En **B8**, avec RECHERCHEX, le **prix** (C2:C4) du produit de code B7.
== solution
=RECHERCHEX(B7;A2:A4;C2:C4)
== explication
Où chercher, quoi renvoyer.
:::

::: formule si-c2-ch2-b-22
ref: 34 | Chap. 2 · I. C. 4. RECHERCHEX | Illustration 2 : la recherche du premier article dont le code commence par F
niveau: 3
feuille: produits
cellule: B8
== question
En **B8**, le **libellé** (B2:B4) du **premier produit dont le code commence par F** (mode générique).
== solution
=RECHERCHEX("F*";A2:A4;B2:B4;;2)
== explication
Mode 2 : correspondance générique, * remplace n’importe quels caractères. Le 4e argument (si_non_trouvé) est laissé vide.
:::

::: formule si-c2-ch2-b-23
ref: 37 | Chap. 2 · I. D. 1. c. Extraction de date | De même, JOUR prend pour paramètre une date
niveau: 1
feuille: dates
cellule: C2
recopie: C2:C4
== question
En **C2** (recopiée jusqu’en C4), le **numéro du jour** de la date en colonne A.
== solution
=JOUR(A2)
== explication
JOUR (sans S) renvoie le jour du mois.
:::

::: formule si-c2-ch2-b-24
ref: 38 | Chap. 2 · I. D. 1. d. Nombre de jours entre deux dates | Il est aussi possible d’obtenir le nombre de jours en faisant une simple soustraction
niveau: 1
feuille: dates
cellule: E2
recopie: E2:E4
== question
En **E2** (recopiée jusqu’en E4), le nombre de jours entre A et B, **par une soustraction**.
== solution
=B2-A2
== explication
Une date est un nombre de jours : on peut soustraire.
:::

::: formule si-c2-ch2-b-25
ref: 45 | Chap. 2 · II. B. La fonction JOURSEM | 1 ou omis : les jours sont numérotés de 1 (dimanche) à 7 (samedi)
niveau: 2
feuille: planning
cellule: B2
recopie: B2:B15
== question
En **B2** (recopiée jusqu’en B15), le numéro du jour de la semaine de la date en A, **dimanche = 1**.
== solution
=JOURSEM(A2)
== explication
Type omis = type 1 : dimanche 1, samedi 7.
:::

::: formule si-c2-ch2-b-26
ref: 44 | Chap. 2 · II. A. Les fonctions HEURE(), MINUTE() et SECONDE() | =MINUTE(A12) → 37
niveau: 1
feuille: dates
cellule: B12
== question
En **B12**, les **minutes** de la valeur date-heure de A12.
== solution
=MINUTE(A12)
== explication
MINUTE extrait les minutes.
:::

::: formule si-c2-ch2-b-27
ref: 38 | Chap. 2 · I. D. 2. SOMME.SI | =SOMME.SI (zone de test ; test ; cellules à additionner)
niveau: 2
feuille: colonies
cellule: O18
recopie: O18:O22
== question
En **O18** (recopiée jusqu’en O22), la **recette par tranche** : somme des montants payés (K13:K21) des enfants dont la tranche (E13:E21) est celle de la colonne M.
== solution
=SOMME.SI($E$13:$E$21;M18;$K$13:$K$21)
== explication
Zones absolues, critère relatif.
:::

::: formule si-c2-ch2-b-28
ref: 39 | Chap. 2 · I. D. 3. NB.SI | =NB.SI (zone de test ; test)
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le nombre d’enfants **qui ne viennent pas de Paris** (villes en D13:D21).
== solution
=NB.SI(D13:D21;"<>Paris")
== explication
Le critère « différent de » s’écrit "<>Paris".
:::

::: formule si-c2-ch2-b-29
ref: 45 | Chap. 2 · II. C. La fonction MOYENNE.SI | =MOYENNE.SI (plage ; critères ; [plage moyenne])
niveau: 2
feuille: colonies
cellule: N28
== question
En **N28**, le **montant moyen payé** (K13:K21) par les enfants **qui ont demandé l’acheminement** (« oui » en G13:G21).
== solution
=MOYENNE.SI(G13:G21;"oui";K13:K21)
== explication
La plage à moyenner est différente de la plage du critère : 3 arguments.
:::

::: formule si-c2-ch2-b-30
ref: 46 | Chap. 2 · II. D. NB.SI.ENS | =NB.SI.ENS (plage du critère 1 ; critère 1
niveau: 3
feuille: colonies
cellule: N28
== question
En **N28**, le nombre d’enfants de **moins de 12 ans** qui **viennent de Paris**.
== solution
=NB.SI.ENS(C13:C21;"<12";D13:D21;"Paris")
== explication
Deux couples plage/critère, de même taille.
:::

::: formule si-c2-ch2-b-31
ref: 46 | Chap. 2 · II. D. SOMME.SI.ENS | =SOMME.SI.ENS (plage à sommer
niveau: 3
feuille: colonies
cellule: N28
== question
En **N28**, la **recette** (K13:K21) des enfants de **tranche 1** partis à **Limoges**.
== solution
=SOMME.SI.ENS(K13:K21;E13:E21;1;F13:F21;"Limoges")
== explication
La plage à additionner d’abord, puis les couples plage/critère.
:::

::: formule si-c2-ch2-b-32
ref: 46 | Chap. 2 · II. D. MAX.SI.ES | =MAX.SI.ENS (plage max
niveau: 3
feuille: langues
cellule: E4
== question
En **E4**, la **meilleure note d’espagnol** parmi les salariés qui ont **au moins 80 %** d’assiduité.
== solution
=MAX.SI.ENS(Note_espagnol;Taux_assiduité;">=80%")
== explication
MAX.SI.ENS : la plage dont on veut le maximum, puis le couple plage/critère.
:::

::: formule si-c2-ch2-b-33
ref: 41 | Chap. 2 · I. D. 6. La concaténation | Cette concaténation peut être obtenue grâce à la fonction CONCATENER()
niveau: 1
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), avec **CONCATENER** : le nom (A13), un tiret « - », puis le centre (F13). Exemple : « Claude-Limoges ».
== solution
=CONCATENER(A13;"-";F13)
== explication
Chaque morceau est un argument.
:::

::: formule si-c2-ch2-b-34
ref: 44 | Chap. 2 · I. D. 6. Application no 5 | d’un texte construit à partir d’un premier texte fixe
niveau: 2
feuille: colonies
cellule: P13
recopie: P13:P17
== question
En **P13** (recopiée jusqu’en P17), avec & : « **Total : 249,5 €** » pour la 1re ligne, c’est-à-dire « Total : », le montant K13, puis « € ».
== solution
="Total : "&K13&" €"
== explication
Texte fixe & calcul & texte fixe. Attention aux espaces dans les guillemets.
:::

::: formule si-c2-ch2-b-35
ref: 41 | Chap. 2 · I. D. 5. e. SIERREUR | Elle est particulièrement utile avec les fonctions RECHERCHEV() et RECHERCHEH()
niveau: 2
feuille: produits-horizontal
cellule: B2
== question
En **B2**, le libellé du produit de code A1 (RECHERCHEH, 2e ligne de Produits) ; « **code inconnu** » si le code n’existe pas.
== solution
=SIERREUR(RECHERCHEH(A1;Produits;2;FAUX);"code inconnu")
== essais
A1=P009
== explication
SIERREUR marche avec toutes les fonctions de recherche.
:::

::: formule si-c2-ch2-b-36
ref: 22 | Chap. 2 · I. B. 1. SI | =SI(A4<Prix_moyen;"Inférieur";"Supérieur")
niveau: 2
feuille: commande
cellule: C4
recopie: C4:C6
== question
En **C4** (recopiée jusqu’en C6), affiche l’**écart** entre le prix unitaire (A4) et le prix moyen (nommé Prix_moyen), arrondi à 2 décimales.
== solution
=ARRONDI(A4-Prix_moyen;2)
== explication
Un nom fonctionne comme une référence absolue : pas besoin de $.
:::

::: qcm si-c2-ch2-b-37
ref: 26 | Chap. 2 · I. C. 1. RECHERCHEV | =RECHERCHEV (valeur cherchée ; zone de recherche
niveau: 2
== question
Dans `=RECHERCHEV(E13;Tranche;2;FAUX)`, que représente **2** ?
== choix
- [ ] La 2e ligne du tableau
- [x] La 2e colonne de la zone Tranche, à renvoyer
- [ ] La colonne B de la feuille
- [ ] Le nombre de résultats
== explication
Le numéro de colonne se compte à partir de la première colonne de la zone.
:::

::: qcm si-c2-ch2-b-38
ref: 29 | Chap. 2 · I. C. 1. c. Pour résumer | Ainsi, les 4 500 € n’existent pas dans la colonne 1 de la table Bareme_remise
niveau: 3
== question
Le barème a des tranches à 0, 1 000, 3 000, 5 000… Un client a 4 500 €. Avec VRAI, quelle ligne est retenue ?
== choix
- [ ] Aucune : #N/A
- [x] Celle de 3 000 €
- [ ] Celle de 5 000 €
- [ ] La dernière ligne
== explication
4 500 € n’existe pas : VRAI garde la valeur inférieure la plus proche, 3 000 €.
:::

::: qcm si-c2-ch2-b-39
ref: 23 | Chap. 2 · I. B. 2. ET | Elle retourne une valeur booléenne
niveau: 1
== question
Que retournent ET et OU ?
== choix
- [x] Une valeur booléenne : VRAI ou FAUX
- [ ] Un nombre
- [ ] Un texte choisi par l’utilisateur
== explication
Pour afficher autre chose, on les met dans un SI.
:::

::: trous si-c2-ch2-b-40
ref: 41 | Chap. 2 · I. D. 5. e. SIERREUR | Une manière simple et efficace de traiter les erreurs
niveau: 2
== question
Complète la formule « type examen » de la désignation.
== texte
={0}(ESTVIDE(B4);"";{1}({2}(B4;$B$15:$D$24;2;{3});"Erreur référence"))
== reponses
SI
SIERREUR
RECHERCHEV
FAUX
== intrus
VRAI
ESTNA
SOMME
== explication
SI(ESTVIDE…) pour les lignes vides, SIERREUR pour le message, RECHERCHEV exacte (FAUX).
:::

::: ordre si-c2-ch2-b-41
ref: 31 | Chap. 2 · I. C. 3. INDEX et EQUIV | C11 =INDEX(Notes;EQUIV(C9;B4:B7;0);EQUIV(C10;C3:E3;0))
niveau: 3
== question
Remets dans l’ordre la formule INDEX/EQUIV.
== ordre
=INDEX(
Notes;
EQUIV(C9;B4:B7;0);
EQUIV(C10;C3:E3;0)
)
== explication
La zone, puis le numéro de ligne (1er EQUIV), puis le numéro de colonne (2e EQUIV).
:::

::: qcm si-c2-ch2-b-42
ref: 36 | Chap. 2 · I. C. 4. DECALER | Syntaxe de la fonction DECALER
niveau: 2
== question
`=DECALER(B2;-1;2)` désigne…
== choix
- [x] la cellule une ligne plus haut et deux colonnes à droite de B2 : D1
- [ ] la cellule D3
- [ ] la plage B2:D1
- [ ] la cellule A4
== explication
Lignes négatives = vers le haut, colonnes positives = vers la droite.
:::
