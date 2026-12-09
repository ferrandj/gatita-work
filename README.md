# Gatita 🐱📖

Application auto-hébergée pour **réviser ses cours pas à pas** : leçons courtes tirées du cours, exercices corrigés
(QCM, requêtes SQL à taper et corrigées automatiquement, morceaux à remettre dans l’ordre, textes à trous, exercices
corrigés), le **PDF du cours consultable dans l’app** (ouvert à la bonne page, passage surligné), et des **succès** avec
une petite musique (médailles générales, par type d’exercice, et pour chaque matière, cours et devoir).

- Matière → cours → chapitre → leçons ou exercices, ou **exercices au hasard** (chapitre, cours, matière ou tout).
- Chaque explication, exercice et correction a un lien 📖 vers l’endroit exact du cours.
- Contenu actuel : *Système d’information de gestion*, **cours 1** (les données, SQL pour débutant : 36 leçons, 447 exercices
  dont 219 requêtes SQL), **Entraînement SQL** (60 leçons du premier SELECT à l’analyse de données — jointures,
  fonctions fenêtre, CTE, JSON, regex, cohortes, RFM, MRR… — 203 exercices originaux dont 189 requêtes, sur deux bases
  d’entraînement, sans PDF) et **cours 2** (le tableur : 24 leçons, 213 exercices dont 123 formules calculées par un mini-tableur
  intégré, qui vérifie aussi la recopie et les $) ; *Comptabilité*, **cours 1** (la modélisation comptable : 22 leçons,
  383 exercices dont 99 écritures au journal corrigées automatiquement, avec le devoir 1 et son corrigé), **cours 2**
  (les opérations courantes : TVA, achats et ventes, paie, investissements, trésorerie, devises : 15 leçons,
  182 exercices dont 116 écritures) et **cours 3** (les opérations d’inventaire : stocks, amortissements, dépréciations,
  provisions, régularisations, devises, cessions : 11 leçons, 182 exercices dont 91 écritures), avec les exercices des
  livrets d’applications et des séries d’entraînement ; *Fondamentaux du droit*, **cours 1** (le droit et ses sources,
  la résolution des litiges, la preuve : 20 leçons, 156 exercices, avec les cas du livret d’applications, les exercices
  autocorrigés et le devoir 1 et son corrigé) et **cours 2** (les personnes et leur capacité, les biens, la propriété et
  ses démembrements, la propriété intellectuelle : 16 leçons, 129 exercices, avec les cas des séances 6 à 11 du livret
  et les exercices autocorrigés) et **cours 3** (le droit des contrats : formation, exécution, sanctions, contrats de
  fourniture et de consommation : 21 leçons, 157 exercices, avec les séances 12 à 17 du livret et les exercices
  autocorrigés) ; *Économie contemporaine*, **cours 1** (fondements et finalités de l’activité économique : méthode de
  l’épreuve, science économique, histoire des faits et de la pensée, opérations et indicateurs économiques : 17 leçons,
  151 exercices, avec les séances 1 à 4 du livret, les exercices autocorrigés, un sujet d’entraînement corrigé et le
  devoir 1 et son corrigé).
- Outre le PDF du cours, chaque cours peut avoir ses autres PDF (livret d’applications, devoir, corrigé) : les liens 📒
  y mènent directement, et on les envoie dans *Réglages → PDF des cours*, qui dit aussi lesquels manquent.
- Installable sur Android comme une application (PWA), fonctionne hors ligne, progression enregistrée sur le NAS.

Serveur en **Rust** (axum, aucune base externe), interface React, requêtes SQL exécutées dans le navigateur (SQLite
WebAssembly), PDF affiché par pdf.js. Une seule petite image Docker, un seul dossier de données.

## Installation sur le NAS

1. Créer le dossier de données, par ex. `/volume1/docker/gatita/data`.
2. Utiliser [`docker-compose.yml`](docker-compose.yml) (aucun secret dedans) : Synology *Container Manager → Projet →
   Créer* et coller le fichier, ou en SSH `docker compose up -d`. Adapter le port (`10458`) et le chemin si besoin.
3. Ouvrir `http://<adresse-du-nas>:10458`, puis *Réglages → PDF des cours → Envoyer le PDF du cours* (une seule fois).

Mise à jour : `docker compose pull && docker compose up -d`.

> **Premier téléchargement depuis GHCR** : les paquets publiés par GitHub Actions sont privés au départ. Soit rendre
> le paquet public (GitHub → profil → *Packages* → `gatita-work` → *Package settings* → *Change visibility*), soit
> `docker login ghcr.io` sur le NAS avec un jeton `read:packages`.

### Sur Android

L’installation comme application demande **HTTPS** (reverse proxy du NAS, Tailscale…) : ouvrir l’adresse dans Chrome,
menu ⋮ → *Ajouter à l’écran d’accueil* / *Installer l’application*.

## Le dossier `data/`

```
data/
  state.json        la progression (exercices, leçons, succès, réglages)
  backups/          copies automatiques (au plus une par minute pendant les révisions, 60 dernières + une par jour)
  pdf/si-c1.pdf     le PDF de chaque cours (jamais publié, reste sur le NAS), et du livret d’applications
  content/          (facultatif) leçons et exercices en plus, même format que content/
```

La progression ne fait que grandir ; le serveur **fusionne** ce que chaque appareil envoie (téléphone et ordinateur
peuvent être utilisés tour à tour, même hors ligne) sans jamais rien perdre. Un `state.json` illisible est mis de
côté et la dernière sauvegarde valide est rechargée.

## Ajouter des cours et des exercices

Tout le contenu est en fichiers texte : voir **[CONTENT.md](CONTENT.md)**.

## Développement

```bash
cd web && npm ci && npm test        # format du contenu, solutions SQL, bibliothèques
cd server && cargo test             # stockage, fusion, API
cd web && npm run build && cd ../server && DATA_DIR=../data PUBLIC_DIR=../web/dist CONTENT_DIR=../content cargo run
```

Chaque push sur la branche par défaut qui passe les tests publie une release et une image multi-architecture
(`linux/amd64`, `linux/arm64`) sur `ghcr.io/ferrandj/gatita-work` (même chaîne que *planner*).

## Droits

Le PDF et le contenu du cours appartiennent à leurs auteurs : le PDF n’est **jamais** dans ce dépôt ni
dans l’image, il reste dans le dossier `data/` du NAS. Les leçons de `content/` sont des reformulations courtes qui
renvoient au cours.
