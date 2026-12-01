---
id: si-c2-ch4-l2
title: La mise en forme (ergonomie)
summary: Polices, formats de nombres, alignement, mise en forme conditionnelle, mise en page.
---

::: cours Polices et effets
ref: 60 | Chap. 4 · I. A. 1. Polices de caractères | La mise en forme des polices de caractères permet de changer l’apparence du texte

La mise en forme du texte améliore la lisibilité et met en évidence l’important : **taille** (en points), **exposant** et **indice**, **couleur**, **gras** (titres, en-têtes), **italique** (citations, termes spécifiques), **barré** (valeur invalide ou fausse).
:::

::: cours Les formats de nombres
ref: 60 | Chap. 4 · I. A. 2. Mise en forme des nombres | Standard : format par défaut

Le format change **l’affichage**, pas la valeur :

- **Standard** (par défaut), **Nombre** (décimales, séparateur de milliers, négatifs en couleur) ;
- **Monétaire** : *devise* (avec le symbole) ou *comptabilité* (le 0 devient un trait) ;
- **Date**, **Heure** ;
- **Pourcentage** : multiplie par 100 et ajoute % ;
- **Fraction**, **Scientifique** (8,5168E+14), **Texte**, **Spécial** (codes postaux, téléphones) ;
- **Personnalisé** : par exemple `0 "pièce(s)"` affiche 23 pièce(s) mais la cellule **reste numérique**.
:::

::: qcm si-c2-ch4-l2-e1
ref: 61 | Chap. 4 · I. A. 2. Mise en forme des nombres | Pourcentage : multiplie le nombre par 100
niveau: 1
== question
Une cellule contient 0,25. On lui applique le format **Pourcentage**. Qu’affiche-t-elle ?
== choix
- [ ] 0,25 %
- [x] 25 %
- [ ] 2 500 %
== explication
Le format pourcentage multiplie par 100 et ajoute le symbole %.
:::

::: qcm si-c2-ch4-l2-e2
ref: 61 | Chap. 4 · I. A. 2. Mise en forme des nombres | le type de la cellule restera numérique
niveau: 2
== question
Avec le format personnalisé `0 "pièce(s)"`, la cellule affiche « 23 pièce(s) ». Peut-on encore faire des calculs avec ?
== choix
- [x] Oui : le type de la cellule reste numérique
- [ ] Non : elle est devenue du texte
- [ ] Seulement des additions
== explication
Le format ne change que l’affichage.
:::

::: qcm si-c2-ch4-l2-e3
ref: 60 | Chap. 4 · I. A. 2. Mise en forme des nombres | comptabilité : identique à la devise, mais le 0 est remplacé par un trait
niveau: 2
== question
Quelle différence entre le format **devise** et le format **comptabilité** ?
== choix
- [ ] Aucune
- [x] En comptabilité, le 0 est remplacé par un trait
- [ ] La devise n’affiche pas de symbole
- [ ] La comptabilité arrondit à l’euro
== explication
Les deux affichent le symbole monétaire ; la comptabilité remplace 0 par un trait.
:::

::: cours Alignement, bordures, remplissage
ref: 62 | Chap. 4 · I. A. 3. Alignement du contenu des cellules | général : l’alignement par défaut

- alignement horizontal **général** (par défaut) : **texte à gauche, nombres à droite** ; aussi gauche, droite, centré, remplir, justifier ;
- alignement vertical : haut, bas, centré, justifier ; **retrait** pour décoller le texte des bordures ;
- **rotation du texte** : utile quand la largeur manque ;
- **remplissage** (couleur de fond) et **bordures** (indispensables pour les tableaux).
:::

::: qcm si-c2-ch4-l2-e4
ref: 62 | Chap. 4 · I. A. 3. Alignement du contenu des cellules | qui aligne le texte à gauche et les nombres à droite
niveau: 1
== question
Avec l’alignement **général** (par défaut), comment sont alignés textes et nombres ?
== choix
- [x] Texte à gauche, nombres à droite
- [ ] Tout à gauche
- [ ] Tout centré
- [ ] Texte à droite, nombres à gauche
== explication
C’est d’ailleurs un bon moyen de repérer un nombre saisi par erreur comme du texte.
:::

::: cours La mise en forme conditionnelle
ref: 63 | Chap. 4 · I. A. 4. La mise en forme conditionnelle | Cette fonctionnalité du tableur permet avec des règles de définir l’enrichissement

La **mise en forme conditionnelle** (Accueil, groupe Styles) change l’apparence des cellules **selon des règles** :

- application no 7 : ventes en **rouge** entre 50 000 et 65 000 €, en **orange** entre 65 000 et 70 000 €, en **vert** au-delà de l’objectif de 70 000 € ; il existe aussi des styles prêts à l’emploi (jeux d’icônes…) ;
- application no 8 : colorer les **week-ends** d’un planning avec « **Nouvelle règle** » → « **Utiliser une formule** », une formule comme celles du chapitre 2 (par exemple avec JOURSEM).
:::

::: qcm si-c2-ch4-l2-e5
ref: 65 | Chap. 4 · I. A. 4. Application no 8 | dans notre cas, on retiendra « Utiliser une formule »
niveau: 2
== question
Pour colorer automatiquement les samedis et dimanches d’un planning, quelle option de mise en forme conditionnelle choisir ?
== choix
- [ ] Jeu d’icônes
- [ ] Barres de données
- [x] Nouvelle règle → Utiliser une formule
- [ ] Format personnalisé
== explication
La règle repose sur une formule de calcul qui identifie les week-ends.
:::

::: cours Mise en page et impression
ref: 66 | Chap. 4 · I. B. Mise en pages et impression | Les paramètres de base sont

Orientation (portrait/paysage), taille du papier (A4 par défaut), marges, **en-têtes et pieds de page** (numéro de page), **zone d’impression**, **sauts de page** manuels. La sortie peut être une imprimante ou un **PDF**.
:::

::: qcm si-c2-ch4-l2-e6
ref: 60 | Chap. 4 · I. A. 1. Polices de caractères | barré : pour indiquer qu’une valeur est invalide ou fausse
niveau: 1
== question
Quel effet de police sert à indiquer qu’une valeur est **invalide ou fausse** ?
== choix
- [ ] gras
- [ ] italique
- [x] barré
- [ ] exposant
== explication
Le barré signale une valeur invalide (dans l’application no 6, les notes insuffisantes sont barrées).
:::
