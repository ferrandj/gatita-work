---
id: compta-c2-ch1-l5
title: Frais de transport et emballages consignés
summary: Frais accessoires sur achats (624 ou dans le coût), port facturé (7085) ; emballages consignés (4196 / 4096).
---

::: cours Les frais accessoires sur achats
ref: 44 | Chap. 1 · Section 3. III. A. Les frais accessoires sur achats | Les frais accessoires doivent être enregistrés
Transport, assurance du transport, commissions… En principe, chacun dans son compte de **charge par nature** : 6241
transports sur achats, 616 assurances, 622 commissions.

**Variante** (préférentielle quand on peut affecter le frais à un achat précis) : on les ajoute au **coût d’achat**
(dans le 607 / 601), ou dans un compte **608** (6087 pour des marchandises).

Exemple (application no 5) : marchandises 1 000 € HT + transport 50 € HT, TVA 20 % (210) → 607 1 000, 6241 50, 44566
210, 401 1 260 ; ou 607 1 050, 44566 210, 401 1 260.
:::

::: ecriture compta-c2-ch1-l5-e1
ref: 45 | Chap. 1 · Section 3. Application no 5 | frais de transport 50
niveau: 2
== question
**Application no 5.** Facture du 15/09 : marchandises 1 000 € HT, frais de transport 50 €, TVA 20 %. Enregistre-la chez
l’acheteur, avec les frais dans leur compte de charge par nature.
== solution
# 15/09 · Achat de marchandises, facture
607 | Achats de marchandises | 1 000 |
6241/624 | Transports sur achats | 50 |
44566 | TVA sur autres biens et services | 210 |
401 | Fournisseurs | | 1 260
== explication
Principe général (p. 45). La TVA porte sur marchandises + transport : 1 050 × 20 % = 210.
:::

::: cours Le port sur les ventes
ref: 46 | Chap. 1 · Section 3. III. B. Les frais de transport sur ventes | franco de port
- **Franco de port** : le transport est gratuit pour le client (à la charge du vendeur).
- **Port payé par le client** : le vendeur le facture et l’enregistre en **7085 Ports et frais accessoires facturés**
  (produit annexe), soumis à la TVA.
  - **Conditions « arrivée »** : le transport fait partie de la vente → **même taux de TVA** que les marchandises.
  - **Conditions « départ »** : le transport est une opération distincte → **TVA à 20 %** quel que soit le produit.
- Si un **transporteur** livre et que le vendeur refacture le montant au client (« port déboursé »), le vendeur
  enregistre la facture du transporteur (6242 transports sur ventes) puis refacture (7085).
:::

::: ecriture compta-c2-ch1-l5-e2
ref: 47 | Chap. 1 · Section 3. Application no 6 | Elle effectue elle-même le transport
niveau: 3
== question
**Application no 6.** MIRO vend à PICABIA des marchandises 10 000 € HT, remise 10 %, port facturé (forfait) 500 €, TVA
5,5 % (sur marchandises et port, conditions « arrivée »). Enregistre la facture n° 35 chez le vendeur MIRO.
== solution
# 09/09 · Vente, facture n° 35, PICABIA
411 | Clients | 10 022,50 |
707 | Ventes de marchandises | | 9 000
7085/708 | Ports et frais accessoires facturés | | 500
44571/4457 | TVA collectée | | 522,50
== explication
TVA 5,5 % × (9 000 + 500) = 522,50 ; TTC 10 022,50 (p. 47). Chez PICABIA : 607 9 000, 6241 500, 44566 522,50, 401
10 022,50.
:::

::: cours Les emballages
ref: 49 | Chap. 1 · Section 3. IV. A. La typologie des emballages | Emballages perdus
voir: devoir:2 | Devoir 2 · Dossier 1, opérations 1.2 et 1.8 (non corrigé ici) | consignés chacun à 100
- **Emballages perdus** (vendus avec le produit : briques de lait, sachets…) : leur achat va en **6026** Emballages.
- **Emballages récupérables** : prêtés, loués ou **consignés**. Identifiables (palettes numérotées) → immobilisation
  **2186** ; non identifiables → 6026.

**La consignation** : un « prêt à usage » avec un **dépôt de garantie** (la consigne), **sans TVA** (ni vente ni
location).

| | Vendeur | Acheteur |
|---|---|---|
| facture avec consigne | crédit **4196** Clients – dettes sur emballages consignés | débit **4096** Fournisseurs – créances pour emballages à rendre |
| retour au prix de consignation | débit 4196 / crédit 411 | débit 401 / crédit 4096 |
| retour **abîmé** (repris moins cher) | la différence = **7086 bonis** sur reprises (+ TVA) | **6136 malis** sur emballages (+ TVA) |
| **non rendu** | vente : 4196 → **7088** (+ TVA, consigne considérée comme TTC) | achat : **6026** (+ TVA) / 4096 |
:::

::: ecriture compta-c2-ch1-l5-e3
ref: 50 | Chap. 1 · Section 3. IV. B. 1. La consignation des emballages | Clients – Dettes sur emballages consignés
niveau: 2
== question
**Application no 6.** MIRO facture à PICABIA : marchandises 10 000 € HT, remise 10 %, TVA 20 %, plus une palette consignée
20 €. Enregistre la facture n° 15 chez MIRO.
== solution
# 09/09 · Vente, facture n° 15, PICABIA
411 | Clients | 10 820 |
707 | Ventes de marchandises | | 9 000
44571/4457 | TVA collectée | | 1 800
4196 | Clients – Dettes sur emballages consignés | | 20
== explication
La consigne n’a **pas de TVA** ; c’est une **dette conditionnelle** envers le client (4196 : un compte client « à
l’envers », 9 en 3e position) (p. 50).
:::

::: ecriture compta-c2-ch1-l5-e4
ref: 53 | Chap. 1 · Section 3. IV. B. 2. b. Emballages repris à un prix inférieur | Malis sur emballages (location)
niveau: 3
== question
**Application no 6.** MIRO reprend la palette consignée 20 € pour 15 € seulement (abattement 5 € HT + TVA 1 €). Enregistre
l’avoir chez l’**acheteur** PICABIA.
== solution
# 20/09 · Retour d’emballages consignés, avoir
401 | Fournisseurs | 14 |
6136 | Malis sur emballages | 5 |
44566 | TVA sur autres biens et services | 1 |
4096 | Fournisseurs – Créances pour emballages à rendre | | 20
== explication
La créance de 20 € disparaît (crédit 4096) ; on récupère 14 € (débit 401, la dette diminue) ; la différence est une
« location » de l’emballage, avec TVA (p. 53). Chez MIRO : 4196 20 / 7086 5, 44571 1, 411 14.
:::

::: ecriture compta-c2-ch1-l5-e5
ref: 53 | Chap. 1 · Section 3. IV. B. 3. La non-restitution d’emballages consignés | Cessions d’approvisionnements
niveau: 3
== question
**Application no 6.** PICABIA garde la palette consignée 20 € (prix de consignation considéré comme TTC : 16,67 HT +
3,33 TVA). Enregistre chez le **vendeur** MIRO.
== solution
# 30/09 · Cession d’emballages non rendus, facture n° 20
4196 | Clients – Dettes sur emballages consignés | 20 |
7088/708 | Autres produits d’activités annexes | | 16,67
44571/4457 | TVA collectée | | 3,33
== explication
Le prêt devient une **vente** d’emballage ; le client a déjà payé la consigne, donc rien de plus à encaisser : la dette
4196 est soldée (p. 53).
:::

::: classe compta-c2-ch1-l5-e6
ref: 49 | Chap. 1 · Section 3. IV. A. La typologie des emballages | De faible valeur unitaire
niveau: 2
== question
Quel compte chez l’entreprise qui achète ou consigne ces emballages ?
== categories
6026 Emballages
2186 Emballages récupérables identifiables
4096 Fournisseurs – emballages à rendre
== elements
Sachets jetables pour les pâtes = 6026 Emballages
Achat de palettes numérotées gardées des années = 2186 Emballages récupérables identifiables
Achat de bouteilles en verre non identifiables = 6026 Emballages
Consigne payée au fournisseur pour des caisses à rendre = 4096 Fournisseurs – emballages à rendre
== explication
Tableau p. 49. Une consigne n’est pas un achat : c’est une créance conditionnelle (4096).
:::
