---
id: sql-55
title: 55. Métriques d’abonnement : MRR et churn
summary: Revenu mensuel récurrent (MRR), nouveaux abonnés, désabonnements (churn).
---

::: cours Cours
Pour un service par abonnement :

- **MRR** (Monthly Recurring Revenue) : le **revenu récurrent du mois** = somme des abonnements du mois ;
- **churn** : les abonnés **perdus** (présents le mois M, absents le mois M+1) ; taux de churn = perdus / abonnés du mois M ;
- **nouveaux** : présents en M, absents en M−1.

Dans la table abonnements, une ligne = un client abonné un mois donné.
:::

::: sql sql-55-e1
base: boutique
ordonne: oui
niveau: 1
== question
Affiche le **MRR de chaque mois** et le **nombre d’abonnés** (mois, MRR, abonnés), dans l’ordre.
== solution
SELECT mois, SUM(montant), COUNT(*) FROM abonnements GROUP BY mois ORDER BY mois;
== indice
SUM(montant), COUNT(*) … GROUP BY mois
== explication
MRR = somme du mois.
:::

::: sql sql-55-e2
base: boutique
ordonne: oui
niveau: 3
== question
Pour chaque mois **sauf le dernier**, compte les abonnés **perdus** le mois suivant (mois, perdus). Les mois sans perte affichent 0.
== solution
SELECT a.mois, SUM(CASE WHEN b.client_id IS NULL THEN 1 ELSE 0 END) FROM abonnements a LEFT JOIN abonnements b ON b.client_id = a.client_id AND b.mois = strftime('%Y-%m', date(a.mois || '-01', '+1 month')) WHERE a.mois < '2025-06' GROUP BY a.mois ORDER BY a.mois;
== explication
On cherche la ligne du même client le mois suivant ; absente = perdu.
:::

::: sql sql-55-e3
base: boutique
ordonne: oui
niveau: 2
== question
Compte les **nouveaux abonnés** de chaque mois (première apparition du client) : mois, nouveaux.
== solution
SELECT premier, COUNT(*) FROM (SELECT client_id, MIN(mois) AS premier FROM abonnements GROUP BY client_id) GROUP BY premier ORDER BY premier;
== explication
Le premier mois de chaque client, puis on compte par mois.
:::
