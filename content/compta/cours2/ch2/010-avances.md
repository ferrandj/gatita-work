---
id: compta-c2-ch2-l1
title: Avances, acomptes et arrhes
summary: Avance (avant exécution), acompte (exécution partielle), arrhes (on peut se dédire) ; facture d’acompte et TVA.
---

::: cours Trois sortes de versements d’avance
ref: 63 | Chap. 2 · Section 1. Les principes généraux | Avance : somme versée avant tout commencement
- **Avance** : versée **avant tout commencement** d’exécution de la commande ou des travaux. Pour le vendeur, c’est
  une **dette conditionnelle** (à rendre s’il n’exécute pas) ; pour l’acheteur, une **créance conditionnelle**.
- **Acompte** : versé sur justification d’une **exécution partielle** : c’est une partie du prix déjà due, pas
  remboursable de plein droit.
- **Arrhes** : chacun peut **se dédire** — l’acheteur en perdant les arrhes, le vendeur en rendant le **double**. Si rien
  n’est précisé à la commande, les sommes versées d’avance par un consommateur sont des **arrhes**.

Un acompte encaissé exige une **facture d’acompte**, avec la **TVA** (exigible dès l’encaissement).
:::

::: classe compta-c2-ch2-l1-e1
ref: 64 | Chap. 2 · Section 1. Les principes généraux | Le versement d’arrhes permet donc de se dédire
niveau: 1
== question
Avance, acompte ou arrhes ?
== categories
Avance
Acompte
Arrhes
== elements
Somme versée avant tout début des travaux = Avance
Somme versée parce qu’une partie de la commande a déjà été exécutée = Acompte
Somme qui permet à chacun de renoncer à la vente = Arrhes
Somme versée par un consommateur, sans précision à la commande = Arrhes
== explication
Définitions p. 63-64 et article 1590 du Code civil : avec des arrhes, « celui qui les a données en les perdant et celui
qui les a reçues en restituant le double ».
:::

::: cours Les comptes
ref: 65 | Chap. 2 · Section 2. La comptabilisation | Clients – Avances et acomptes reçus
| | Vendeur | Acheteur |
|---|---|---|
| facture d’acompte | débit **4112** Clients – demandes d’acomptes / crédit **4191** Clients – avances et acomptes reçus | débit **4091** Fournisseurs – avances et acomptes versés / crédit **4012** Fournisseurs – demandes d’acomptes |
| paiement de l’acompte | 512 / 4112 ; et la TVA : 44587 → **44571** | 4012 / 512 ; et la TVA : 44566 / **44586** |
| facture définitive | 411 (le reste TTC) + 4191 (l’acompte TTC) / 707, 44587, 44571 | 607, 44566 + 44586 / 4091 (l’acompte TTC), 401 (le reste TTC) |

Beaucoup d’entreprises n’enregistrent que le **paiement** de l’acompte (sans passer par 4112 / 4012).
:::

::: ecriture compta-c2-ch2-l1-e2
ref: 66 | Chap. 2 · Section 2. La comptabilisation (remarque) | Elles enregistrent uniquement le règlement
niveau: 2
== question
**Application no 9 (pratique simplifiée).** Le vendeur GUIBERT reçoit et encaisse le 22/11 un chèque de 1 200 € de son
client MONNIER : acompte de 1 000 € HT + TVA 200 € sur une commande de marchandises (facture d’acompte émise).
Enregistre-le chez GUIBERT en une seule écriture.
== solution
# 22/11 · Acompte reçu, chèque n° 0000787
512 | Banques | 1 200 |
44587 | TVA collectée à régulariser | 200 |
44571/4457 | TVA collectée | | 200
4191 | Clients – Avances et acomptes reçus sur commandes | | 1 200
== explication
L’acompte (TTC) est une dette envers le client (crédit 4191) ; la TVA est exigible dès l’encaissement (crédit 44571),
et le compte d’attente 44587 est débité de la même somme (p. 66). Il sera « recrédité » à la facture définitive.
:::

::: ecriture compta-c2-ch2-l1-e3
ref: 66 | Chap. 2 · Section 2. La comptabilisation (remarque) | Facture n° 12-542
niveau: 3
== question
**Application no 9 (suite).** Le 04/12, GUIBERT facture à MONNIER : marchandises 3 000 €, remise 10 % (net 2 700), moins
l’acompte HT 1 000 → base 1 700, TVA 340, reste à payer 2 040 € TTC. Enregistre la facture chez GUIBERT.
== solution
# 04/12 · Facture n° 12-542
411 | Clients | 2 040 |
4191 | Clients – Avances et acomptes reçus sur commandes | 1 200 |
707 | Ventes de marchandises | | 2 700
44587 | TVA collectée à régulariser | | 200
44571/4457 | TVA collectée | | 340
== explication
La vente entière (2 700) est enregistrée ; l’acompte (1 200 TTC) est imputé en débitant le 4191 ; la TVA déjà collectée
sur l’acompte solde le 44587 ; seule la TVA sur le reste (340) est collectée maintenant (p. 66).
:::

::: ecriture compta-c2-ch2-l1-e4
ref: 66 | Chap. 2 · Section 2. La comptabilisation | La comptabilité de MONNIER (client) (acheteur)
niveau: 3
== question
**Application no 9, chez l’acheteur MONNIER.** Le 20/11, il paie par chèque l’acompte de 1 200 € (1 000 HT + TVA 200).
Enregistre ce paiement en une seule écriture (pratique simplifiée).
== solution
# 20/11 · Acompte versé, chèque n° 0000787
4091 | Fournisseurs – Avances et acomptes versés sur commandes | 1 200 |
44566 | TVA sur autres biens et services | 200 |
44586 | TVA déductible à régulariser | | 200
512 | Banques | | 1 200
== explication
Remarque p. 67 : l’acompte est une créance (débit 4091, TTC) ; la TVA est déductible dès le paiement (débit 44566),
avec le compte d’attente 44586 en contrepartie.
:::

::: cours L’acompte gardé en dédommagement
ref: 67 | Chap. 2 · Section 3. Les acomptes conservés à titre de dédommagement | lorsque le client qui a versé l’acompte est défaillant
Si le client renonce, le fournisseur peut **garder l’acompte** en dédommagement :

- vendeur : débit 4191 (1 200) / crédit 707 (1 000) et 44587 (200) ;
- acheteur : débit **6581** pénalités et dédits (1 000) et 44586 (200) / crédit 4091 (1 200).
:::

::: ecriture compta-c2-ch2-l1-e5
ref: 68 | Chap. 2 · Section 3. Les acomptes conservés | Pénalités sur marché et dédits payés sur achats
niveau: 3
== question
**Application no 9 (suite).** MONNIER renonce à la livraison ; GUIBERT garde l’acompte de 1 200 € (1 000 HT + 200 TVA).
Enregistre chez l’**acheteur** MONNIER.
== solution
# Abandon de la commande, acompte perdu
6581/658 | Pénalités sur marchés et dédits payés | 1 000 |
44586 | TVA déductible à régulariser | 200 |
4091 | Fournisseurs – Avances et acomptes versés sur commandes | | 1 200
== explication
La créance sur le fournisseur disparaît ; la somme perdue devient une charge (dédit) (p. 68).
:::
