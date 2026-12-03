---
type: exercices
---

::: ecriture compta-c2-ch2-x1
ref: ap:44 | Application 7 · II. Versement d’avances ou d’acomptes | TOTAL DU SUD passe une commande
niveau: 2
== question
**Application 7, II — chez MONDIAL PNEUS (le grossiste).** Le 08/05, la station TOTAL DU SUD commande 50 pneus à 70 € HT
et verse par chèque un acompte de 1 200 € (TTC, facture d’acompte émise aussitôt). Enregistre l’encaissement de
l’acompte chez MONDIAL PNEUS (pratique simplifiée, TVA 20 %).
== solution
# 08/05 · Acompte reçu de TOTAL DU SUD
512 | Banques | 1 200 |
44587 | TVA collectée à régulariser | 200 |
44571/4457 | TVA collectée | | 200
4191 | Clients – Avances et acomptes reçus sur commandes | | 1 200
== explication
1 200 TTC = 1 000 HT + 200 TVA, exigible dès l’encaissement (cours, p. 66).
:::

::: ecriture compta-c2-ch2-x2
ref: ap:45 | Application 7 · II. Versement d’avances ou d’acomptes | La commande est livrée et facturée
niveau: 3
== question
**Suite, 11/05 — chez MONDIAL PNEUS.** La commande est livrée et facturée : 50 × 70 = 3 500 € HT, TVA 20 %, moins
l’acompte ; un escompte de 2 % est **proposé** pour paiement sous huitaine. Enregistre la facture.
== solution
# 11/05 · Facture TOTAL DU SUD
411 | Clients | 3 000 |
4191 | Clients – Avances et acomptes reçus sur commandes | 1 200 |
707 | Ventes de marchandises | | 3 500
44587 | TVA collectée à régulariser | | 200
44571/4457 | TVA collectée | | 500
== explication
Base restante 3 500 − 1 000 = 2 500 → TVA 500 ; reste dû 2 500 + 500 = 3 000 TTC. L’escompte n’est que proposé : rien à
enregistrer. Le 15/06 (plus de 8 jours après), le client paie 3 000 sans escompte : 512 / 411.
:::

::: corrige compta-c2-ch2-x3
ref: ap:45 | Application 7 · II. Versement d’avances ou d’acomptes | Effectuer les enregistrements au journal
niveau: 3
== question
**Même opération chez TOTAL DU SUD (l’acheteur).** Écris les trois écritures : acompte du 08/05, facture du 11/05,
paiement du 15/06.
== solution
```
08/05  4091  Fournisseurs – avances et acomptes versés   1 200
       44566 TVA sur ABS                                    200
            44586 TVA déductible à régulariser                    200
            512   Banques                                        1 200
11/05  607   Achats de marchandises                       3 500
       44566 TVA sur ABS                                    500
       44586 TVA déductible à régulariser                   200
            4091  Fournisseurs – avances et acomptes versés      1 200
            401   Fournisseurs                                   3 000
15/06  401   Fournisseurs                                 3 000
            512   Banques                                        3 000
```
== explication
Symétrique du vendeur (cours, p. 66-67). Le paiement du 15/06 arrive bien après la huitaine : pas d’escompte.
:::
