---
id: compta-c2-ch7-l1
title: Espèces, chèques, virements, cartes
summary: Écarts de caisse (658 / 758), chèques reçus en deux temps (5112), virements, cartes reçues (5115) et cartes à débit différé.
---

::: cours La caisse et les chèques
ref: 128 | Chap. 7 · Section 1. Les règlements en espèces | il faut régulariser par l’intermédiaire
**Caisse** : on compare souvent le solde réel au solde comptable ; un **excédent** → **758** Indemnités et autres
produits ; un **manquant** (faux billet, erreur de rendu) → **658** Pénalités et autres charges.

**Chèques émis** : on crédite **512** dès l’**émission** (la somme n’est plus disponible).

**Chèques reçus** : de préférence **en deux temps** : à la réception → débit **5112** Chèques à encaisser ; à la remise
en banque → 512 / 5112. (Débiter 512 tout de suite surestimerait le solde.)
:::

::: ecriture compta-c2-ch7-l1-e1
ref: 128 | Chap. 7 · Section 1. Application no 29 | un faux billet de 10
niveau: 1
== question
**Application no 29.** Le 31/03, le contrôle de la caisse révèle un **excédent** de 12 € ; le 30/04, on découvre un
**faux billet** de 10 €. Passe les deux écritures.
== solution
# 31/03 · Excédent de caisse
531/53 | Caisse | 12 |
758 | Indemnités et autres produits | | 12
# 30/04 · Faux billet
658 | Pénalités et autres charges | 10 |
531/53 | Caisse | | 10
== explication
p. 128. Le cours écrit le compte « 530 », c’est-à-dire la caisse (531 dans la liste des comptes).
:::

::: ecriture compta-c2-ch7-l1-e2
ref: 130 | Chap. 7 · Section 2. Application no 30 | Chèques à encaisser
niveau: 2
== question
**Application no 30.** Le 20/07, BRUNEL reçoit le chèque n° 000963 du client LANGLADE (1 200 €) ; le 22/07, il le remet à
la banque (bordereau n° 00024878). Passe les deux écritures (méthode en deux temps).
== solution
# 20/07 · Chèque reçu n° 000963
5112 | Chèques à encaisser | 1 200 |
411 | Clients | | 1 200
# 22/07 · Remise en banque
512 | Banques | 1 200 |
5112 | Chèques à encaisser | | 1 200
== explication
p. 130. Le 411 peut être un compte individuel (411024 pour LANGLADE).
:::

::: cours Les cartes bancaires
ref: 132 | Chap. 7 · Section 4. I. Règlements reçus des clients | Cette commission ne supporte pas la TVA
**Paiements reçus par carte** : la banque prend une **commission** (0,4 à 1 %), **sans TVA** selon le cours. On peut
passer par **5115** Cartes bancaires à encaisser : ventes → 5115 / 707, 44571 ; puis l’avis de crédit → 512 + 627 /
5115.

**Paiements faits par carte** : à débit **immédiat**, comme un chèque (512 au crédit tout de suite) ; à débit **différé**,
un compte d’attente (**402** ou **5122**) jusqu’au débit réel.
:::

::: ecriture compta-c2-ch7-l1-e3
ref: 133 | Chap. 7 · Section 4. Application no 31 suite | Avis de crédit n° 00005124786
niveau: 2
== question
**Application no 31.** Le 16/04, la banque crédite GENVIER des paiements par carte de la semaine : 1 320 € moins une
commission de 0,50 % (6,60 €) = 1 313,40 €. (Les ventes ont été enregistrées au débit du 5115.)
== solution
# 16/04 · Avis de crédit cartes
512 | Banques | 1 313,40 |
627 | Services bancaires et assimilés | 6,60 |
5115 | Cartes bancaires à encaisser | | 1 320
== explication
p. 133 : la commission est une charge bancaire, ici sans TVA.
:::

::: ecriture compta-c2-ch7-l1-e4
ref: 135 | Chap. 7 · Section 4. Application no 32 | Paiement par carte de crédit d’un billet d’avion
niveau: 3
== question
**Application no 32.** Le 05/05, paiement par **carte à débit différé** d’un billet d’avion de 1 000 € TTC ; la banque
débitera le compte le 10/06. Passe les deux écritures (compte d’attente 402).
== solution
# 05/05 · Billet d’avion payé par carte
6251/625 | Voyages et déplacements | 1 000 |
402/5122 | Fournisseurs – En-cours cartes de crédit | | 1 000
# 10/06 · Débit de la carte
402/5122 | Fournisseurs – En-cours cartes de crédit | 1 000 |
512 | Banques | | 1 000
== explication
p. 135 : on attend le débit réel pour créditer la banque. Le compte 5122 est l’autre solution proposée.
:::
