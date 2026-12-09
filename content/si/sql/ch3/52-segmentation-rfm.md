---
id: sql-52
title: 52. La segmentation RFM
summary: Classer les clients selon Récence, Fréquence et Montant de leurs achats.
---

::: cours Cours
La méthode **RFM** décrit chaque client par :

- **R**écence : depuis combien de temps il n’a pas acheté ;
- **F**réquence : combien de commandes ;
- **M**ontant : combien il a dépensé.

On calcule les trois par client, puis on attribue des notes (par exemple avec `NTILE`) ou des segments avec `CASE`. Ici, on ne compte que les commandes **livrées**, et la date de référence est le **30/06/2025**.
:::

::: sql sql-52-e1
base: boutique
niveau: 3
== question
Pour chaque client (commandes livrées), affiche client_id, la **récence** en jours (30/06/2025 − dernière commande), la **fréquence** et le **montant** (arrondi à 2).
== solution
SELECT c.client_id, julianday('2025-06-30') - julianday(MAX(c.date_commande)), COUNT(DISTINCT c.id), ROUND(SUM(l.quantite * l.prix_unitaire), 2) FROM commandes c JOIN lignes l ON l.commande_id = c.id WHERE c.statut = 'livrée' GROUP BY c.client_id;
== indice
COUNT(DISTINCT c.id) pour la fréquence
== explication
Attention : la jointure avec lignes multiplie les commandes, d’où COUNT(DISTINCT c.id).
:::

::: sql sql-52-e2
base: boutique
niveau: 2
== question
Classe les clients (commandes livrées) en segments : « Champion » si **au moins 3 commandes**, « Fidèle » si **2**, sinon « Nouveau » (client_id, segment).
== solution
SELECT client_id, CASE WHEN COUNT(*) >= 3 THEN 'Champion' WHEN COUNT(*) = 2 THEN 'Fidèle' ELSE 'Nouveau' END FROM commandes WHERE statut = 'livrée' GROUP BY client_id;
== explication
CASE sur un agrégat.
:::

::: sql sql-52-e3
base: boutique
niveau: 3
== question
Donne à chaque client (commandes livrées) une **note de montant de 1 à 3** avec NTILE(3) (3 = ceux qui dépensent le plus) : client_id, montant arrondi, note.
== solution
WITH m AS (SELECT c.client_id, SUM(l.quantite * l.prix_unitaire) AS montant FROM commandes c JOIN lignes l ON l.commande_id = c.id WHERE c.statut = 'livrée' GROUP BY c.client_id) SELECT client_id, ROUND(montant, 2), NTILE(3) OVER (ORDER BY montant) FROM m;
== explication
NTILE(3) sur le montant croissant : le dernier tiers reçoit 3.
:::
