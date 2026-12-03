---
type: exercices
---

::: ecriture compta-c3-ch8-x1
ref: ap:24 | Livret, séance 20 · 1. Cession d’un terrain | L’entreprise TAGE cède pour 100 000
niveau: 2
== question
**Livret, séance 20 — TAGE.** Le 22/02/n, cession pour 100 000 € d’un terrain acheté 120 000 € et déprécié de 30 000 € ; la moitié
est payée par virement le jour même, le solde le 30/07/n. Passe la cession, l’encaissement du solde, la sortie d’actif et la
reprise (cession sans TVA).
== solution
# 22/02/n · Cession
512 | Banques | 50 000 |
462 | Créances sur cessions d’immobilisations | 50 000 |
757 | Produits des cessions d’éléments d’actif | | 100 000
# 30/07/n · Solde
512 | Banques | 50 000 |
462 | Créances sur cessions d’immobilisations | | 50 000
# 31/12/n · Sortie d’actif
657 | Valeurs comptables des éléments d’actif cédés | 120 000 |
211 | Terrains | | 120 000
# 31/12/n · Dépréciation sans objet
2911/291 | Dépréciations des terrains | 30 000 |
7816 | Reprises sur dépréciations des immobilisations incorporelles et corporelles | | 30 000
== explication
Solution proposée, sur le modèle de l’application no 35. Moins-value 20 000, mais la reprise de 30 000 rend l’effet net
positif (+10 000).
:::

::: ecriture compta-c3-ch8-x2
ref: ap:24 | Livret, séance 20 · 2. Cession d’un fonds commercial | Le salon de coiffure HAIRCUT est cédé pour 50 000
niveau: 1
== question
**Livret, séance 20 — fonds commercial.** Un salon de coiffure acheté 42 000 € (déprécié de 8 000 €) est cédé 50 000 € payés comptant
le 05/08/n. Passe toutes les écritures.
== solution
# 05/08/n · Cession
512 | Banques | 50 000 |
757 | Produits des cessions d’éléments d’actif | | 50 000
# 05/08/n · Sortie d’actif
657 | Valeurs comptables des éléments d’actif cédés | 42 000 |
207 | Fonds commercial | | 42 000
# 05/08/n · Dépréciation sans objet
2907/290 | Dépréciation du fonds commercial | 8 000 |
7816 | Reprises sur dépréciations des immobilisations incorporelles et corporelles | | 8 000
== explication
Solution proposée : la cession d’un fonds commercial n’est pas soumise à la TVA (cours p. 123). Plus-value 8 000.
:::

::: calcul compta-c3-ch8-x3
ref: ap:26 | Livret, séance 20 · 4. Cession d’une immobilisation amortissable dépréciée | L’entreprise industrielle PERTUS
niveau: 3
== question
**Livret, séance 20 — PERTUS.** Équipement de 60 000 € mis en service le 02/01/N, linéaire 6 ans. Fin N+2, valeur actuelle
24 000 €. Il est cédé le 30/09/N+4 pour 5 000 € HT. Calcule :
== reponses
Dépréciation fin N+2 = 6 000 €
Dotation N+3 = 8 000 €
Dotation complémentaire N+4 (9 mois) = 6 000 €
Amortissements cumulés à la cession = 44 000 €
Montant porté en 657 = 16 000 €
== explication
Solution proposée, sur le modèle de l’application no 44. VNC fin N+2 : 60 000 − 30 000 = 30 000 > 24 000 → dépréciation 6 000.
Nouvelle base 24 000 sur 3 ans : 8 000 par an. 657 = 60 000 − 44 000 ; la dépréciation de 6 000 est reprise (7816).
Effet net : 5 000 − 16 000 + 6 000 = −5 000.
:::

::: calcul compta-c3-ch8-x4
ref: ap:25 | Livret, séance 20 · Exercice d’application, cession de titres (SOFIGEST) | Le 24 cession de la totalité des titres DELTA
niveau: 2
== question
**Livret, séance 20 — SOFIGEST.** ALPHA (TIAP achetés 115 000 €) vendus 200 000 € ; DELTA (VMP achetées 28 000 €, dépréciées de
4 000 €) vendues 20 000 € ; 500 LAMBDA (VMP achetées 28 €) vendues 50 €. Calcule :
== reponses
Plus-value sur ALPHA = 85 000 €
Moins-value sur DELTA (667) = 8 000 €
Reprise sur DELTA = 4 000 €
Plus-value sur LAMBDA (767) = 11 000 €
== explication
Solution proposée : 200 000 − 115 000 ; 28 000 − 20 000 ; reprise de la dépréciation devenue sans objet (78665) ;
500 × (50 − 28). Les frais bancaires (1 %) vont en 627.
:::

::: ecriture compta-c3-ch8-x5
ref: ap:25 | Livret, séance 20 · Exercice d’application, cession de titres (SOFIGEST) | Une provision de 4 000
niveau: 3
== question
**SOFIGEST, titres DELTA (VMP, compte 503).** Vendus 20 000 € par virement ; frais 200 € HT + TVA 20 %, prélevés par la banque.
Achetés 28 000 €, dépréciés de 4 000 €. Passe la cession puis la reprise.
== solution
# 24/11/n · Cession
512 | Banques | 19 760 |
627 | Services bancaires | 200 |
44566 | TVA sur autres biens et services | 40 |
667 | Charges nettes sur cessions de VMP | 8 000 |
503 | Actions | | 28 000
# 31/12/n · Dépréciation sans objet
5903/590 | Dépréciations des VMP (actions) | 4 000 |
78665 | Reprises sur dépréciations des VMP | | 4 000
== explication
Solution proposée, sur le modèle de l’application no 52 (EXOTEX).
:::
