---
id: sql-60
title: 60. Projet final : le top 5 des produits
summary: Assembler jointures, agrégats, filtres, tri et fonctions fenêtre pour un vrai classement.
---

::: cours Cours
Pour ce projet, combine tout ce que tu as vu :

1. **joindre** lignes, commandes et produits ;
2. **filtrer** (commandes livrées) ;
3. **agréger** par produit (CA = quantité × prix unitaire) ;
4. **trier** et **limiter** au top 5 ;
5. bonus : **classer** avec RANK et calculer la **part** de chaque produit dans le CA total.
:::

::: sql sql-60-e1
base: boutique
ordonne: oui
niveau: 3
== question
Affiche le **top 5 des produits** par **chiffre d’affaires** (commandes **livrées** seulement) : nom, CA arrondi à 2, du plus grand au plus petit.
== solution
SELECT p.nom, ROUND(SUM(l.quantite * l.prix_unitaire), 2) AS ca FROM lignes l JOIN commandes c ON c.id = l.commande_id JOIN produits p ON p.id = l.produit_id WHERE c.statut = 'livrée' GROUP BY p.nom ORDER BY ca DESC LIMIT 5;
== indice
… WHERE c.statut = 'livrée' GROUP BY p.nom ORDER BY ca DESC LIMIT 5
== explication
Jointures, WHERE, GROUP BY, ORDER BY, LIMIT : tout y est.
:::

::: sql sql-60-e2
base: boutique
ordonne: oui
niveau: 3
== question
Pour tous les produits vendus (commandes livrées), affiche le nom, le CA (arrondi à 2), son **rang** (RANK) et sa **part du CA total** en % (arrondie à 1), par CA décroissant.
== solution
WITH v AS (SELECT p.nom, SUM(l.quantite * l.prix_unitaire) AS ca FROM lignes l JOIN commandes c ON c.id = l.commande_id JOIN produits p ON p.id = l.produit_id WHERE c.statut = 'livrée' GROUP BY p.nom) SELECT nom, ROUND(ca, 2), RANK() OVER (ORDER BY ca DESC), ROUND(100.0 * ca / SUM(ca) OVER (), 1) FROM v ORDER BY ca DESC;
== explication
SUM(ca) OVER () = total général sur chaque ligne.
:::

::: sql sql-60-e3
base: boutique
niveau: 3
== question
Affiche le **meilleur produit de chaque catégorie** (catégorie, nom, quantité vendue), toutes commandes confondues.
== solution
WITH q AS (SELECT p.categorie, p.nom, SUM(l.quantite) AS qte, RANK() OVER (PARTITION BY p.categorie ORDER BY SUM(l.quantite) DESC) AS r FROM lignes l JOIN produits p ON p.id = l.produit_id GROUP BY p.categorie, p.nom) SELECT categorie, nom, qte FROM q WHERE r = 1;
== explication
RANK par catégorie sur un agrégat, puis filtre r = 1.
:::
