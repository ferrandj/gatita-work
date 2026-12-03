---
id: compta-c1-ch6-l1
title: Pièces justificatives, journal et grand livre
summary: Toute écriture s’appuie sur une pièce ; le livre-journal (chronologique) et le grand livre (par compte).
---

::: cours Pas d’écriture sans pièce justificative
ref: 98 | Chap. 6 · Section 1. Les documents obligatoires | Les pièces justificatives sont des documents
Les **pièces justificatives** prouvent la réalité des opérations : **factures**, **reçus**, **bordereaux de banque**,
quittances… Elles viennent de tiers ou de l’entreprise elle-même.

- **Toute écriture** doit se référer à une pièce **clairement identifiée** (ex. : pour une vente, le numéro de la
  facture).
- Les pièces sont **classées, numérotées et conservées** aussi longtemps que les documents comptables auxquels elles se
  rapportent.
- Les opérations de même nature, faites au même endroit le même jour, peuvent être récapitulées sur **une seule pièce**
  (PCG, art. 1032-2).

C’est ce qui assure la **traçabilité** des flux.
:::

::: qcm compta-c1-ch6-l1-e1
ref: 98 | Chap. 6 · Section 1. Les documents obligatoires | doit obligatoirement se référer à une pièce
niveau: 1
== question
Quelle pièce justifie l’enregistrement d’une vente ?
== choix
- [x] La facture de vente (on note son numéro)
- [ ] Le bilan
- [ ] Rien, l’écriture suffit
- [ ] Le grand livre
== explication
« Tout enregistrement comptable (ou écriture) doit obligatoirement se référer à une pièce justificative clairement
identifiée. Par exemple, pour enregistrer une vente, on précisera le numéro de la facture correspondante. »
:::

::: cours Les deux livres obligatoires
ref: 99 | Chap. 6 · Section 1. II. Les livres comptables obligatoires | Toute entité tient un livre-journal et un grand livre
> « Toute entité tient un **livre-journal** et un **grand livre**. » (PCG, art. 1021-1) Ils peuvent être tenus sur
> papier ou sous forme informatique (identifiés, numérotés, datés).

**Le livre-journal** : toutes les opérations, **par ordre chronologique** — jour par jour, opération par opération, ou
par récapitulation au moins **mensuelle** (si l’on garde le détail). Chaque écriture forme un **article** du journal :

| Date | Compte débité | Compte crédité | Libellé (avec la pièce) | Débit | Crédit |
|---|---|---|---|---|---|

On vérifie toujours **total débit = total crédit**, pour chaque article et pour l’ensemble.

**Le grand livre** (les « comptes en T ») regroupe **l’ensemble des comptes**. On y **reporte** chaque montant du
journal.
:::

::: cours Exemple : un véhicule acheté à crédit, puis payé
ref: 100 | Chap. 6 · Section 1. II. A. Le livre-journal (exemple) | règlement du montant dû par chèque
- Le 03/01/N : achat d’un véhicule de fonction 40 000 €, facture n° 01/01/N, à crédit.
- Le 03/02/N : règlement par chèque n° 023568.

```
03/01/N
  218  Matériel de transport              40 000
  404     Fournisseurs d’immobilisations           40 000
          Achat véhicule, facture 01/01/N
03/02/N
  404  Fournisseurs d’immobilisations     40 000
  512     Banques                                  40 000
          Règlement, chèque n° 023568
```

Au grand livre : 218 débité de 40 000 (03/01) ; 404 crédité (03/01) puis débité (03/02) de 40 000 : il est **soldé** ;
512 crédité de 40 000 (03/02).
:::

::: ecriture compta-c1-ch6-l1-e2
ref: 100 | Chap. 6 · Section 1. II. A. Le livre-journal (exemple) | achat d’un véhicule de fonction pour 40 000
niveau: 1
== question
Le 03/01, achat d’un véhicule de fonction 40 000 € à crédit (facture n° 01/01/N). Passe l’écriture au journal.
== solution
# 03/01 · Achat véhicule, facture 01/01/N
218/2182 | Matériel de transport | 40 000 |
404 | Fournisseurs d’immobilisations | | 40 000
== indice
Le véhicule (immobilisation, classe 2) est un emploi → débit. La dette envers le vendeur d’une immobilisation va au
compte 404.
== explication
Exemple p. 100 : 218 au débit, 404 au crédit. Un achat d’**immobilisation** à crédit ne va pas au 401 (fournisseurs de
biens et services) mais au **404 Fournisseurs d’immobilisations**.
:::

::: ecriture compta-c1-ch6-l1-e3
ref: 100 | Chap. 6 · Section 1. II. A. Le livre-journal (exemple) | Le 03/02/N, règlement du montant dû par chèque
niveau: 1
== question
Le 03/02, le véhicule (40 000 €) est payé par chèque n° 023568. Passe l’écriture.
== solution
# 03/02 · Règlement, chèque n° 023568
404 | Fournisseurs d’immobilisations | 40 000 |
512 | Banques | | 40 000
== explication
La dette disparaît (diminution de ressource → **débit** du 404) et l’argent sort de la banque (**crédit** du 512).
Après cette écriture, le compte 404 est soldé.
:::

::: qcm compta-c1-ch6-l1-e4
ref: 99 | Chap. 6 · Section 1. II. A. Le livre-journal | par récapitulation au moins mensuelle
niveau: 2
== question
Comment peut-on enregistrer les mouvements au livre-journal ?
== choix
- [x] Jour par jour, opération par opération
- [x] Par récapitulation au moins mensuelle des totaux, si l’on garde les documents qui permettent de vérifier jour par jour
- [ ] Une fois par an, à la clôture
- [ ] Dans l’ordre alphabétique des clients
== explication
PCG, art. 1031-2 : « soit jour par jour, opération par opération, soit par récapitulation au moins mensuelle des totaux
des opérations, à la condition de conserver tous les documents permettant de vérifier ces opérations jour par jour,
opération par opération ».
:::

::: classe compta-c1-ch6-l1-e5
ref: 100 | Chap. 6 · Section 1. II. B. Le grand livre | Le grand livre regroupe l’ensemble des comptes
niveau: 1
== question
Livre-journal ou grand livre ?
== categories
Livre-journal
Grand livre
== elements
Enregistre les opérations dans l’ordre chronologique = Livre-journal
Regroupe l’ensemble des comptes = Grand livre
On y écrit en premier, d’après les pièces justificatives = Livre-journal
On y reporte ensuite les montants, compte par compte = Grand livre
Présenté sous forme de « comptes en T » = Grand livre
Chaque écriture y forme un article = Livre-journal
== explication
p. 99-100 : le journal saisit toutes les transactions « par ordre chronologique » ; « l’étape suivante […] consiste à
reporter les écritures du journal sur le grand livre », qui « regroupe l’ensemble des comptes ».
:::
