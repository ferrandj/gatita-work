---
id: sql-41
title: 41. Tout ou rien : les transactions
summary: BEGIN, COMMIT, ROLLBACK : grouper des modifications pour qu’elles réussissent ou échouent ensemble.
---

::: cours Cours
Une **transaction** regroupe plusieurs modifications qui doivent réussir **toutes ensemble** (ou pas du tout) :

```
BEGIN;
UPDATE produits SET stock = stock - 1 WHERE id = 3;
INSERT INTO lignes VALUES (18, 3, 1, 249.0);
COMMIT;
```

- `COMMIT` valide définitivement ; `ROLLBACK` annule tout depuis `BEGIN` ;
- propriétés **ACID** : Atomicité (tout ou rien), Cohérence, Isolation, Durabilité.
:::

::: sql sql-41-e1
base: boutique
niveau: 2
== question
Dans une transaction (BEGIN … COMMIT), enregistre la vente d’**un Casque audio** (produit 8) dans la commande **17** au prix de 129 : ajoute la ligne et **diminue le stock** de 1.
== solution
BEGIN; INSERT INTO lignes VALUES (17, 8, 1, 129.0); UPDATE produits SET stock = stock - 1 WHERE id = 8; COMMIT;
== verification
SELECT (SELECT stock FROM produits WHERE id = 8), (SELECT COUNT(*) FROM lignes WHERE commande_id = 17);
== indice
BEGIN; INSERT …; UPDATE …; COMMIT;
== explication
Les deux modifications sont validées ensemble par COMMIT.
:::

::: sql sql-41-e2
base: boutique
niveau: 2
== question
Commence une transaction, **supprime toutes les commandes**, puis **annule** (ROLLBACK) : la table doit être intacte.
== solution
BEGIN; DELETE FROM commandes; ROLLBACK;
== verification
SELECT COUNT(*) FROM commandes;
== explication
ROLLBACK annule tout ce qui a été fait depuis BEGIN.
:::

::: qcm sql-41-e3
niveau: 2
== question
Une transaction transfère 100 € d’un compte à l’autre ; la panne survient entre le débit et le crédit. Que garantit l’atomicité ?
== choix
- [ ] Le débit est gardé, le crédit perdu
- [x] Aucune des deux opérations n’est gardée
- [ ] Les deux sont gardées
== explication
Atomicité : tout ou rien. Sans COMMIT, la base revient à l’état d’avant BEGIN.
:::
