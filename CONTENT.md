# Écrire des leçons et des exercices

Rien n’est codé en dur dans l’application : tout le contenu est lu au démarrage depuis des **fichiers texte**.

- les fichiers du dossier [`content/`](content/) de ce dépôt sont fournis avec l’image Docker ;
- les fichiers que tu poses dans le dossier **`data/content/`** du NAS s’y **ajoutent** (même chemin = remplace le fichier fourni). Pas besoin de reconstruire quoi que ce soit : *Réglages → Recharger le contenu*.

Les erreurs de format sont listées dans *Réglages → Contenu des cours* (fichier, ligne, problème). Dans le dépôt, `npm test` (dossier `web/`) vérifie aussi que **chaque solution SQL s’exécute** sur sa base et que chaque identifiant est unique. Avec le PDF du cours, `GATITA_PDF=chemin/du/cours.pdf npx vitest run src/content/anchors.test.ts` vérifie que chaque passage cité existe bien à la page indiquée.

## Arborescence

```
content/
  si/                              une matière
    subject.md                     id, title, short, color, icon, order
    cours1/                        un cours
      course.md                    id, num, title, pdf  (pdf = nom du fichier data/pdf/<pdf>.pdf)
                                   doc-ap: <pdf> | Livret d’applications   (facultatif : un autre PDF du cours)
    sql/                           un cours d’entraînement sans PDF (course.md : pdf: aucun, label: Entraînement SQL)
      bases/ladore.sql             une base d’exemple pour les requêtes à taper
      feuilles/colonies.tab        une feuille de tableur pour les formules à taper
      ch4/                         un chapitre
        chapter.md                 id, num, title, page (1re page du chapitre), soon: oui (chapitre pas encore rédigé)
        010-requete.md             une leçon par fichier (ordre = ordre alphabétique des noms)
        x01-select.md              une banque d’exercices (en-tête « type: exercices »)
```

Les en-têtes sont entre deux lignes `---` :

```
---
id: si-c1-ch4-l2
title: SELECT : choisir les colonnes
summary: Projection, *, DISTINCT pour enlever les doublons, AS pour renommer.
---
```

## Les blocs

Une leçon (ou une banque) est une suite de blocs `::: type identifiant` … `:::`.
Juste sous la première ligne viennent les champs (`ref`, `niveau`, `base`, `ordonne`), puis des sections `== nom`.

### La référence au cours (obligatoire partout)

```
ref: 79 | Chap. 4 · I. A. Le SELECT | L’instruction SELECT permet la projection
```

1. le **numéro de page** imprimé dans le livre (c’est aussi la page du PDF) ;
2. le nom de la partie, affiché dans le lien 📖 ;
3. (conseillé) quelques **mots recopiés exactement** de la page : le lecteur PDF les surligne.

Pour viser un autre PDF du cours (déclaré par `doc-ap:` dans `course.md`), on préfixe la page par sa clé :
`ref: ap:21 | Application 4 · 1. Notion de période | Quel est le principe comptable` (page 21 du fichier PDF du livret).

D’autres liens peuvent s’ajouter sous la `ref`, un par ligne `voir:` (même format) : ils s’affichent avec l’explication
ou avec la correction. Ex. `voir: corrige:4 | Corrigé du devoir 1 · Question 11 | 0,5 point par date`.

**Exception : un cours d’entraînement sans PDF.** Si `course.md` contient `pdf: aucun`, ses leçons, exercices et bases
n’ont pas besoin de `ref` (pas de lien 📖, pas de bouton PDF). `label:` remplace alors « Cours N » dans les menus
(ex. `label: Entraînement SQL`). Le contenu reste original : on ne recopie pas d’exercices d’un site ou d’un livre.

### Explication de cours

```
::: cours Le titre de l’explication
ref: 79 | Chap. 4 · I. A. Le SELECT | L’instruction SELECT permet la projection

Texte en **Markdown simple** : paragraphes, listes « - » et « 1. », `code`,
blocs ``` pour le SQL, tableaux | a | b |, et « > » pour une remarque.
:::
```

### QCM (une ou plusieurs bonnes réponses)

```
::: qcm si-c1-ch4-e1
ref: 78 | Chap. 4 · I. | le mot FROM permettant d’indiquer
niveau: 1
== question
Quel mot-clé indique la table ?
== choix
- [ ] SELECT
- [x] FROM
== explication
FROM indique la ou les tables.
:::
```

### Requête à taper (corrigée automatiquement)

```
::: sql si-c1-ch4-e9
ref: 96 | Application 14 — III. D. | WHERE Article.PV_TTC>1000
niveau: 1
base: ladore
ordonne: oui                (seulement si l’ordre des lignes compte : ORDER BY demandé)
== question
Articles de plus de 1 000 €.
== solution
SELECT NumArticle, Libelle, PV_TTC FROM Article WHERE PV_TTC > 1000;
== verification              (seulement pour INSERT / UPDATE / DELETE / CREATE : ce qu’on compare après)
SELECT * FROM Article ORDER BY NumArticle;
== indice                    (facultatif)
Un nombre s’écrit sans guillemets.
== explication
…
:::
```

La requête de l’élève et la solution sont exécutées sur deux copies neuves de la base ; les **résultats** sont comparés (mêmes colonnes dans le même ordre, mêmes lignes). L’écriture du cours est acceptée : dates `#01/09/2019#`, textes entre `"…"`, `LIKE "Etui*"`, `[Ligne facture]`, `Facture.#NumClient`, `YEAR()`, `MONTH()`, `NOW()`.

Le moteur est SQLite : fonctions fenêtre, `WITH RECURSIVE`, JSON (`json_extract`, `->>`, `json_each`), `COUNT(*) FILTER (WHERE …)`,
`median()`, `EXPLAIN QUERY PLAN` marchent. L’appli ajoute `x REGEXP 'motif'` (et `REGEXP_LIKE(x, 'motif')`), avec les
expressions régulières de JavaScript. Dans une vérification, écrire les noms de colonnes gênants entre `[ ]`, pas entre `"…"`
(qui deviennent des textes).

### Formule de tableur à taper (corrigée par le calcul)

```
::: formule si-c2-ch1-l2-e3
ref: 13 | Chap. 1 · II. A. Application no 1 | Il est nécessaire de verrouiller
niveau: 1
feuille: tva-cadres          (fichier feuilles/tva-cadres.tab)
cellule: D5                  (la cellule où l’élève écrit sa formule)
recopie: D5:D8               (facultatif : la formule est recopiée sur cette plage, ce qui vérifie les $)
onglet: Saisie               (facultatif : l’onglet, si la feuille en a plusieurs)
== question
Écris en D5 la TVA…
== solution
=C5*$D$4
== essais                    (facultatif : d’autres jeux d’essai, une ligne par essai)
B5=REF099
B4= ; C4=12
== indice
…
== explication
…
:::
```

La formule de l’élève et la solution sont calculées par le mini-tableur de l’appli (fonctions du cours en français, `;` entre les arguments, références relatives / absolues / mixtes, noms, autres onglets) dans chaque cellule de la recopie et dans chaque essai ; les **valeurs** doivent être les mêmes.

### Écriture au journal (comptabilité, corrigée automatiquement)

```
::: ecriture compta-c1-ch6-x1
ref: …
niveau: 2
== question
Vente de marchandises 1 200 € payée en espèces.
== solution
# Vente, facture                 (« # » commence une écriture ; le texte est affiché dans le corrigé)
411 | Clients | 1 200 |          (compte | libellé | débit | crédit)
707 | Ventes de marchandises | | 1 200
# Encaissement
531/53 | Caisse | 1 200 |        (plusieurs numéros acceptés : le premier est affiché)
411 | Clients | | 1 200
== indice                        (facultatif)
…
== explication
…
:::
```

L’élève saisit ses écritures (compte, débit, crédit) ; elles sont comparées compte par compte et montant par montant
(écritures dans n’importe quel ordre, zéros finaux ignorés : 512000 = 512). L’appli dit ce qui cloche (déséquilibre,
compte en trop ou manquant, mauvais côté, montant, découpage en écritures).

### Calcul

```
::: calcul compta-c1-ch4-x2
ref: …
== question
…
== reponses                      (une réponse par ligne : libellé = valeur ; €, K€ ou % à la fin ; « ±0,01 » = tolérance)
Total de l’actif = 154 608 €
Taux de marque = 33,33 % ±0,01
== explication
…
:::
```

### Classement

```
::: classe compta-c1-ch4-x1
ref: …
== question
Actif ou passif ?
== categories
Actif
Passif
== elements                      (élément = catégorie ; l’appli mélange les éléments)
Capital = Passif
Banque = Actif
== explication
…
:::
```

### Liste des comptes (`plan-comptes.md`)

Un fichier avec l’en-tête `type: comptes` (par ex. `content/compta/plan-comptes.md`), puis une ligne par compte :
`101 | Capital`. L’appli affiche ainsi le nom du compte que l’élève tape.

### Remettre dans l’ordre

```
::: ordre si-c1-ch4-e2
ref: …
== question
Remets la requête dans l’ordre.
== ordre                      (un morceau par ligne, dans le BON ordre : l’appli les mélange)
SELECT
Nom
FROM
Client
;
== intrus                     (facultatif : morceaux en trop)
WHERE
== explication
…
:::
```

### Texte à trous

```
::: trous si-c1-ch4-e8
ref: …
== question
Complète.
== texte
SELECT {0} Ville {1} Villes FROM Client;
== reponses
DISTINCT
AS
== intrus
WHERE
== explication
…
:::
```

### Exercice corrigé (auto-évaluation)

```
::: corrige si-c1-ch4-x9
ref: …
== question
Écris la requête…
== solution
SELECT …
== explication
…
:::
```

## Bases d’exemple (`bases/*.sql`)

Un script SQL (SQLite) précédé d’un en-tête en commentaires :

```
-- title: Cas LADORÉ (application no 14)
-- ref: 94 | Application no 14 — Cas LADORÉ
-- note: (facultatif) remarque affichée sous le schéma
-- schema:
--   CLIENT(NumClient, Nom, …)
--   FACTURE(NumFacture, Date_Facture, #NumClient)
CREATE TABLE …;
INSERT INTO …;
```

La **structure** doit être celle du cours ; les lignes peuvent être inventées pour s’entraîner (l’appli le dit à l’élève).

## Feuilles de tableur (`feuilles/*.tab`)

```
-- title: Colonies de vacances (application no 4)
-- ref: 18 | Chap. 2 · I. A. Application no 4
-- note: (facultatif) affiché sous la feuille
-- nom: Tranche = A4:B8                (nom de plage ; « Salaries = Salaries!A2:C15 » pour un autre onglet)
== Feuil1                              (facultatif : un onglet ; plusieurs « == » = plusieurs onglets)
@A3                                    (une grille qui commence en A3 : une ligne par ligne, cellules séparées par |)
Tranche | Tx de réduction
1 | 50,0%
2 | 40,0%
B23: 0,3                               (une cellule seule)
H22: =SOMME(H13:H21)                   (les formules sont permises)
```

Valeurs reconnues : nombres à la française (`1 149,50`), `20%`, `499,00 €`, dates `01/07/2012`, `01/04/2024 13:37:11`, `VRAI`/`FAUX`, texte (une apostrophe au début force le texte : `'0601`).

## Règles de rédaction

- Tout doit venir du cours : chaque explication et chaque exercice a sa `ref`, la correction cite le passage.
- Quand le corrigé du cours contient une coquille, on donne la version correcte **et** on signale la coquille dans l’explication.
- Les identifiants sont uniques et ne changent plus une fois publiés (la progression y est attachée).
- Niveaux : 1 = découverte, 2 = application, 3 = type examen.
