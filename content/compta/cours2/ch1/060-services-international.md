---
id: compta-c2-ch1-l6
title: Services, Union européenne et hors UE
summary: TVA sur les encaissements (44587 / 44586) ; livraisons et acquisitions intracommunautaires ; exportations, importations.
---

::: cours Prestations de services : la TVA attend l’encaissement
ref: 54 | Chap. 1 · Section 3. V. Les prestations de services | Si la TVA due ou déductible est sur les encaissements
Pour un service (sans option pour les débits), la TVA n’est due qu’**à l’encaissement**. À la facture, on la met dans un
compte **d’attente** :

- vendeur : **44587** TVA collectée à régulariser ;
- acheteur : **44586** TVA déductible à régulariser.

Au paiement, on la vire dans le compte définitif (44571 ou 44566).
:::

::: ecriture compta-c2-ch1-l6-e1
ref: 54 | Chap. 1 · Section 3. Application no 7 | La société DUROC reçoit la facture suivante
niveau: 3
== question
**Application no 7.** L’architecte BATIRA facture à DUROC 2 000 € HT d’honoraires + TVA 400 (TVA sur les encaissements).
Enregistre chez le **vendeur** BATIRA la facture (10/09), puis l’encaissement par chèque du 30/09 avec la régularisation
de TVA.
== solution
# 10/09 · Facture d’honoraires n° 433
411 | Clients | 2 400 |
706 | Prestations de services | | 2 000
44587 | TVA collectée à régulariser | | 400
# 30/09 · Encaissement facture n° 433
512 | Banques | 2 400 |
411 | Clients | | 2 400
# 30/09 · TVA devenue exigible
44587 | TVA collectée à régulariser | 400 |
44571/4457 | TVA collectée | | 400
== explication
p. 54-55 : la TVA devient exigible à l’encaissement ; le compte d’attente 44587 est soldé.
:::

::: cours Dans l’Union européenne
ref: 56 | Chap. 1 · Section 3. VI. A. Principes | les transactions sont taxées dans le pays
Entre entreprises de l’UE, les opérations sont taxées dans le **pays d’arrivée** :

- **livraison intracommunautaire** (vente à un client de l’UE) : **exonérée** → 411 / 707 HT ;
- **acquisition intracommunautaire** (achat à un fournisseur de l’UE) : facture HT, mais l’acheteur français **doit**
  la TVA (crédit **4452** TVA due intracommunautaire) et la **déduit** aussitôt (débit **445662**).

Hors UE : **exportation** exonérée ; **importation** taxée en France, même mécanisme (comptes 4452x et 44566x).
:::

::: ecriture compta-c2-ch1-l6-e2
ref: 58 | Chap. 1 · Section 3. Application no 8 suite | TVA due intracommunautaire
niveau: 3
== question
**Application no 8.** HOUAT achète des marchandises 10 000 € HT à son fournisseur belge HADDOCK (facture HT). TVA 20 %.
Enregistre l’acquisition intracommunautaire.
== solution
# 20/09 · Achat HADDOCK, acquisition intracommunautaire
607 | Achats de marchandises | 10 000 |
445662/44566 | TVA sur ABS intracommunautaire | 2 000 |
401 | Fournisseurs | | 10 000
4452 | TVA due intracommunautaire | | 2 000
== explication
La dette fournisseur reste **HT** (10 000) : la TVA n’est pas payée au fournisseur. Elle est à la fois due (4452) et
déductible (445662), et les deux s’annulent à la déclaration (p. 58).
:::

::: classe compta-c2-ch1-l6-e3
ref: 58 | Chap. 1 · Section 3. VII. A. Principes | Les exportations sont exonérées de TVA
niveau: 2
== question
Pour une entreprise française : livraison intracommunautaire, acquisition intracommunautaire, exportation ou
importation ?
== categories
Livraison intracommunautaire
Acquisition intracommunautaire
Exportation
Importation
== elements
Vente à un client espagnol = Livraison intracommunautaire
Achat à un fournisseur belge = Acquisition intracommunautaire
Vente à un client colombien = Exportation
Achat à un fournisseur canadien = Importation
Vente à un client allemand = Livraison intracommunautaire
Achat à un fournisseur japonais = Importation
== explication
UE : livraison (vente) / acquisition (achat). Hors UE : exportation (vente) / importation (achat). Livraisons et
exportations sont exonérées ; acquisitions et importations taxées en France par l’acheteur (p. 56 à 60).
:::

::: ecriture compta-c2-ch1-l6-e4
ref: 57 | Chap. 1 · Section 3. Application no 8 | Exonération de TVA
niveau: 1
== question
**Application no 8.** HOUAT vend des marchandises 10 000 € HT à son client espagnol OVIEDO (facture n° 33, exonération de
TVA).
== solution
# 10/09 · Vente OVIEDO, facture n° 33
411 | Clients | 10 000 |
707 | Ventes de marchandises | | 10 000
== explication
Livraison intracommunautaire **exonérée** : pas de TVA collectée en France (p. 57).
:::
