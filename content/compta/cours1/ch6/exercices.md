---
type: exercices
---

::: ecriture compta-c1-ch6-x1
ref: ap:15 | Application 3 · Titre 1, exercice 1 | Vente de boucles d’oreilles à M. DUPONT
niveau: 2
== question
**Application 3, exercice 1 — SA BIJOUX (1).** Vente de boucles d’oreilles à M. DUPONT : 1 200 € réglés en espèces.
(Applique la règle du cours : la vente passe par le compte client.)
== solution
# Vente de boucles d’oreilles, facture
411 | Clients | 1 200 |
707 | Ventes de marchandises | | 1 200
# Encaissement en espèces
531/53 | Caisse | 1 200 |
411 | Clients | | 1 200
== explication
Une bijouterie revend les bijoux sans les transformer : ventes de **marchandises** (707). Deux temps : la facture,
puis l’encaissement (cours, p. 108).
:::

::: ecriture compta-c1-ch6-x2
ref: ap:15 | Application 3 · Titre 1, exercice 1 | Achat de 1 500 euros de bracelets à crédit
niveau: 2
== question
**SA BIJOUX (2).** Achat de 1 500 € de bracelets **à crédit**. Le transport, à la charge de BIJOUX, coûte 45 €, réglés
en espèces au transporteur.
== solution
# Achat de bracelets, facture
607 | Achats de marchandises | 1 500 |
401 | Fournisseurs | | 1 500
# Transport sur achat, facture du transporteur
624/6241 | Transports de biens (sur achats) | 45 |
401 | Fournisseurs | | 45
# Paiement du transporteur en espèces
401 | Fournisseurs | 45 |
531/53 | Caisse | | 45
== explication
Les bracelets sont des marchandises (607). Le transport est un service extérieur (624, transports de biens ; 6241 en
détail) : ce frais accessoire fait partie du coût d’achat (cours, p. 78). Le fournisseur de bracelets n’est pas encore
payé (à crédit) ; le transporteur l’est, en deux temps.
:::

::: ecriture compta-c1-ch6-x3
ref: ap:15 | Application 3 · Titre 1, exercice 1 | Dépôt d’espèce sur le compte en banque 1500 euros
niveau: 1
== question
**SA BIJOUX (3).** Dépôt d’espèces sur le compte en banque : 1 500 €.
== solution
# Dépôt d’espèces en banque
512 | Banques | 1 500 |
531/53 | Caisse | | 1 500
== explication
L’argent passe de la caisse (ressource → crédit) à la banque (emploi → débit). Ce n’est ni une charge ni un produit.
:::

::: ecriture compta-c1-ch6-x4
ref: ap:15 | Application 3 · Titre 1, exercice 1 | Achat d’un ordinateur réglé par chèque
niveau: 2
== question
**SA BIJOUX (4).** Achat d’un ordinateur réglé par chèque : 4 500 €.
== solution
# Achat ordinateur, facture
218/2183 | Autres immobilisations corporelles (matériel informatique) | 4 500 |
404 | Fournisseurs d’immobilisations | | 4 500
# Paiement par chèque
404 | Fournisseurs d’immobilisations | 4 500 |
512 | Banques | | 4 500
== explication
Un ordinateur gardé plusieurs années est une **immobilisation** corporelle : 218 (2183 « matériel de bureau et
informatique » en détail). Achat d’immobilisation → 404, puis paiement.
:::

::: ecriture compta-c1-ch6-x5
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Achat de fourniture de bureau
niveau: 2
== question
**Application 3, exercice 2 — SA GRIBOUILLE, 1/12.** Achat de fournitures de bureau : 3 200 €, payées par chèque.
== solution
# 01/12 · Fournitures de bureau, facture
606/6064 | Achats non stockés de matières et fournitures | 3 200 |
401 | Fournisseurs | | 3 200
# 01/12 · Paiement par chèque
401 | Fournisseurs | 3 200 |
512 | Banques | | 3 200
== explication
Fournitures non stockées → 606 (6064 « fournitures administratives » en détail).
:::

::: ecriture compta-c1-ch6-x6
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Vente au comptant en espèce de marchandises
niveau: 1
== question
**GRIBOUILLE, 2/12.** Vente au comptant, en espèces, de marchandises : 2 000 €.
== solution
# 02/12 · Vente de marchandises
411 | Clients | 2 000 |
707 | Ventes de marchandises | | 2 000
# 02/12 · Encaissement en espèces
531/53 | Caisse | 2 000 |
411 | Clients | | 2 000
== explication
Toujours deux temps, même au comptant.
:::

::: ecriture compta-c1-ch6-x7
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Réglé la réparation de la caisse enregistreuse en liquide
niveau: 2
== question
**GRIBOUILLE, 3/12.** Réparation de la caisse enregistreuse, réglée en liquide : 48 €.
== solution
# 03/12 · Réparation caisse enregistreuse, facture
615 | Entretien et réparations | 48 |
401 | Fournisseurs | | 48
# 03/12 · Paiement en espèces
401 | Fournisseurs | 48 |
531/53 | Caisse | | 48
== explication
Une réparation est un service extérieur : 615 Entretien et réparations.
:::

::: ecriture compta-c1-ch6-x8
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Achat de timbre-poste en espèce
niveau: 1
== question
**GRIBOUILLE, 5/12.** Achat de timbres-poste en espèces : 52 €.
== solution
# 05/12 · Timbres-poste
626 | Frais postaux et de télécommunications | 52 |
401 | Fournisseurs | | 52
# 05/12 · Paiement en espèces
401 | Fournisseurs | 52 |
531/53 | Caisse | | 52
== explication
Timbres → 626 (comme les « frais postaux » de la SA TOUESSE, p. 121, et de M. Boncru, p. 132).
:::

::: ecriture compta-c1-ch6-x9
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Règlement en espèce de gasoil
niveau: 2
== question
**GRIBOUILLE, 6/12.** Règlement en espèces de gasoil : 96 €.
== solution
# 06/12 · Gasoil
606/6061 | Achats non stockés (fournitures non stockables : énergie) | 96 |
401 | Fournisseurs | | 96
# 06/12 · Paiement en espèces
401 | Fournisseurs | 96 |
531/53 | Caisse | | 96
== explication
Le carburant n’est pas stocké : 606 (6061 « fournitures non stockables : eau, énergie… »).
:::

::: ecriture compta-c1-ch6-x10
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Encaissement de chèques relatifs aux ventes du 30/11
niveau: 1
== question
**GRIBOUILLE, 9/12.** Encaissement de chèques relatifs aux ventes du 30/11 : 18 500 €.
== solution
# 09/12 · Encaissement des ventes du 30/11
512 | Banques | 18 500 |
411 | Clients | | 18 500
== explication
Les ventes ont déjà été enregistrées le 30/11 (411 au débit) : il ne reste que l’encaissement. Enregistrer encore une
vente compterait le produit deux fois !
:::

::: ecriture compta-c1-ch6-x11
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Règlement de la note d’honoraire de l’Expert-Comptable reçue le 25 novembre
niveau: 2
== question
**GRIBOUILLE, 10/12.** Règlement par chèque de la note d’honoraires de l’expert-comptable **reçue (et enregistrée) le 25
novembre** : 7 500 €.
== solution
# 10/12 · Règlement honoraires, chèque
401 | Fournisseurs | 7 500 |
512 | Banques | | 7 500
== explication
La charge (622 Honoraires) a été enregistrée en novembre, à réception de la facture. En décembre, seul le **paiement**
est enregistré. Pareil pour le loyer (facture du 30/11) et EDF (facture du 22/11).
:::

::: ecriture compta-c1-ch6-x12
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Dépôt à la banque d’espèce de la caisse
niveau: 1
== question
**GRIBOUILLE, 13/12 et 15/12.** Dépôt à la banque de 1 500 € d’espèces de la caisse ; puis, le 15/12, retrait de 150 € à
la banque pour la caisse. (Deux écritures.)
== solution
# 13/12 · Dépôt d’espèces en banque
512 | Banques | 1 500 |
531/53 | Caisse | | 1 500
# 15/12 · Retrait d’espèces
531/53 | Caisse | 150 |
512 | Banques | | 150
== explication
Mouvements internes de trésorerie : un compte de classe 5 au débit, l’autre au crédit.
:::

::: ecriture compta-c1-ch6-x13
ref: ap:16 | Application 3 · Titre 2, exercice 2 | Acompte versés lors de la commande de marchandises
niveau: 3
== question
**GRIBOUILLE, 14/12.** Acompte de 500 € versé par chèque lors d’une commande de marchandises (les marchandises ne sont pas
encore livrées).
== solution
# 14/12 · Acompte sur commande, chèque
4091 | Fournisseurs – Avances et acomptes versés sur commandes | 500 |
512 | Banques | | 500
== explication
Rien n’est encore acheté : pas de 607. L’acompte est une **créance** sur le fournisseur, au compte 4091 : un compte de
sens contraire au 401 (9 en 3e position, cours p. 104 : « les avances versées aux fournisseurs diminuent le montant qui
leur est dû »).
:::

::: ecriture compta-c1-ch6-x14
ref: ap:16 | Application 3 · Titre 2, exercice 3 | une remise de 10%
niveau: 2
== question
**Application 3, exercice 3, 04/01.** Facture d’achat de marchandises de BERTHELIER : 5 000 € brut ; une remise de 10 % a
été négociée avec le fournisseur.
== solution
# 04/01 · Achat de marchandises, facture BERTHELIER
607 | Achats de marchandises | 4 500 |
401 | Fournisseurs | | 4 500
== explication
Le coût d’achat comprend le prix d’achat « net de toutes réductions » (cours, p. 78) : 5 000 − 10 % = **4 500 €**. Les
réductions sur facture seront détaillées dans un cours suivant.
:::

::: ecriture compta-c1-ch6-x15
ref: ap:16 | Application 3 · Titre 2, exercice 3 | calcul en cascade
niveau: 3
== question
**Application 3, exercice 3, 09/01.** Facture de matières premières : 10 000 € ; remise de 10 % puis rabais de 5 % (calcul
en cascade). Achat à crédit.
== solution
# 09/01 · Achat de matières premières
601 | Achats stockés – Matières premières | 8 550 |
401 | Fournisseurs | | 8 550
== explication
En cascade : 10 000 × 0,90 = 9 000 ; 9 000 × 0,95 = **8 550 €** (et non 10 000 × 0,85 = 8 500).
:::

::: ecriture compta-c1-ch6-x16
ref: ap:16 | Application 3 · Titre 2, exercice 3 | Réception et règlement par chèque de la prime d’assurance
niveau: 2
== question
**Application 3, exercice 3, 05/01.** Réception et règlement par chèque de la prime d’assurance : 3 500 €.
== solution
# 05/01 · Prime d’assurance
616 | Primes d’assurance | 3 500 |
401 | Fournisseurs | | 3 500
# 05/01 · Règlement par chèque
401 | Fournisseurs | 3 500 |
512 | Banques | | 3 500
== explication
616 Primes d’assurance ; la compagnie d’assurance est un fournisseur de service.
:::

::: ecriture compta-c1-ch6-x17
ref: ap:16 | Application 3 · Titre 2, exercice 3 | la banque nous débite des agios pour 299 euros
niveau: 2
== question
**Application 3, exercice 3, 07/01.** La banque débite notre compte de 299 € d’agios (intérêts du découvert).
== solution
# 07/01 · Agios, avis de débit
661 | Charges d’intérêts | 299 |
512 | Banques | | 299
== explication
Les agios sont des intérêts : charge **financière** 661. La banque prélève directement : pas de facture fournisseur, une
seule écriture (pièce : l’avis de débit). Pareil pour les frais de garde (627 Services bancaires).
:::

::: ecriture compta-c1-ch6-x18
ref: ap:14 | Application 2 · Titre 3, exercice 1 | correspondant au remboursement de l’emprunt
niveau: 3
== question
**Application 2, AU BON PAIN, 31/12.** La banque prélève 15 200 € de remboursement de l’emprunt + 1 520 € d’intérêts.
== solution
# 31/12 · Remboursement de l’emprunt et intérêts
164 | Emprunts auprès des établissements de crédit | 15 200 |
661 | Charges d’intérêts | 1 520 |
512 | Banques | | 16 720
== explication
Le remboursement diminue la dette (débit 164) ; seuls les intérêts sont une charge (661). Une écriture à trois lignes :
total débit 16 720 = total crédit 16 720.
:::

::: ecriture compta-c1-ch6-x19
ref: ap:14 | Application 2 · Titre 3, exercice 1 | Achat de 270 euros de confiserie à la société KREMA
niveau: 2
== question
**AU BON PAIN, 10 et 11/09.** Achat de 270 € de confiserie (revendue telle quelle) à la société KREMA, puis règlement par
chèque le lendemain.
== solution
# 10/09 · Achat de confiserie, KREMA
607 | Achats de marchandises | 270 |
401 | Fournisseurs | | 270
# 11/09 · Règlement KREMA, chèque
401 | Fournisseurs | 270 |
512 | Banques | | 270
== explication
Revendue sans transformation → marchandise (607), même dans une boulangerie.
:::

::: ecriture compta-c1-ch6-x20
ref: ap:13 | Application 2 · Titre 3, exercice 1 | Achat de levure 300 euros au fournisseur GONFLANT
niveau: 2
== question
**AU BON PAIN, 03/09.** Achat de levure, 300 €, au fournisseur GONFLANT ; règlement en espèces.
== solution
# 03/09 · Achat de levure, GONFLANT
601 | Achats stockés – Matières premières | 300 |
401 | Fournisseurs | | 300
# 03/09 · Paiement en espèces
401 | Fournisseurs | 300 |
531/53 | Caisse | | 300
== explication
La levure entre dans la fabrication du pain : matière première (601).
:::

::: calcul compta-c1-ch6-x21
ref: ap:28 | Application 5 · 3. Le virement comptable à des fins de synthèse | Calculer directement le résultat de la période
niveau: 2
== question
**Application 5, question 3 — la TPE.** Comptes de gestion à la clôture : soldes débiteurs 606 : 400 ; 607 : 14 000 ;
615 : 1 100 ; 616 : 700 ; 627 : 200 ; 635 : 900 ; 661 : 800. Soldes créditeurs 707 : 20 000 ; 758 : 650. Calcule
directement le résultat.
== reponses
Total des charges (soldes débiteurs) = 18 100 €
Total des produits (soldes créditeurs) = 20 650 €
Résultat (bénéfice) = 2 550 €
== explication
Comptes 6 = charges, comptes 7 = produits. 20 650 − 18 100 = **2 550 €**. Pour solder les comptes de gestion, on vire
leurs soldes au compte 12 « Résultat de l’exercice », qui présente alors un solde créditeur de 2 550 (bénéfice) : c’est
ainsi que les comptes de gestion « ne survivent pas » à l’exercice (cours, p. 95).
:::

::: classe compta-c1-ch6-x22
ref: ap:27 | Application 5 · 1. Correspondance entre types d’opérations, flux et comptes | Achat à crédit de marchandises pour 600
niveau: 2
== question
**Application 5, question 1 (extraits).** Pour chaque opération, quel compte est **débité** ?
== categories
607 Achats de marchandises
622 Honoraires
411 Clients
401 Fournisseurs
512 Banques
218 Autres immobilisations corporelles
== elements
a) Achat à crédit de marchandises 600 € = 607 Achats de marchandises
c) Note d’honoraires de l’expert-comptable 1 000 €, payable dans 15 jours = 622 Honoraires
e) Ventes de marchandises à crédit 5 000 € = 411 Clients
h) Règlement par chèques bancaires de fournisseurs = 401 Fournisseurs
k) Versement à la banque de 5 000 € prélevés dans la caisse = 512 Banques
q) Acquisition d’un micro-ordinateur 2 500 € = 218 Autres immobilisations corporelles
u) Fonds de l’emprunt de 72 000 € mis à disposition par la banque = 512 Banques
== explication
Emploi = débit. a) les marchandises achetées ; c) le service consommé ; e) la créance sur les clients ; h) la dette qui
diminue ; k) et u) l’argent qui entre en banque ; q) l’immobilisation. Les comptes crédités : 401, 401, 707, 512, 531,
404, 164.
:::

::: corrige compta-c1-ch6-x23
ref: ap:10 | Application 2 · Titre 1, exercice 3 | Quels sont les noms des comptes suivants
niveau: 2
== question
**Application 2, exercice 3, question 3-2.** Quels sont les noms des comptes 401 ; 4091 ; 404 ; 411 ; 4191 ; 425 ; 6234 ;
6247 ; 6251 ? Puis (3-4) : quelle différence entre 601 et 607 ? 701 et 707 ?
== solution
- 401 Fournisseurs
- 4091 Fournisseurs – Avances et acomptes versés sur commandes
- 404 Fournisseurs d’immobilisations
- 411 Clients
- 4191 Clients – Avances et acomptes reçus sur commandes
- 425 Personnel – Avances et acomptes
- 6234 Cadeaux à la clientèle
- 6247 Transports collectifs du personnel
- 6251 Voyages et déplacements

601 = achats de **matières premières** (à transformer) ; 607 = achats de **marchandises** (revendues en l’état).
701 = ventes de **produits finis** (fabriqués) ; 707 = ventes de **marchandises**.
== explication
Liste des comptes du cours (annexe 1, p. 137 à 145) et PCG pour les subdivisions à 4 chiffres. Remarque le 9 en
3e position de 4091 et 4191 : des comptes « de sens contraire » à 401 et 411 (cours, p. 104).
:::
