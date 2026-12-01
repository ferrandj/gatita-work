---
type: exercices
---

::: formule si-c2-ch1-x1
ref: 15 | Chap. 1 · II. B. Application no 3 | La formule en D4 est
niveau: 2
feuille: tva-2013-2014
cellule: E4
recopie: E4:E6
== question
Montant **TTC 2014** en **E4**, recopiable jusqu’en E6 (HT en colonne C, taux 2014 en **C2**).
== solution
=C4*(1+$C$2)
== explication
Le taux 2014 est fixe : `$C$2`. Le HT suit la ligne : `C4`.
:::

::: formule si-c2-ch1-x2
ref: 14 | Chap. 1 · II. B. Application no 2 | Les autres éléments de ces références doivent en revanche être translatés
niveau: 2
feuille: devises
cellule: D6
recopie: D6:D9
== question
Conversion en **livres (£)** uniquement : formule de **D6** recopiée jusqu’en D9 (taux en D4).
== solution
=C6*$D$4
== explication
Recopie verticale seulement : il suffit de bloquer la ligne du taux (`D$4` ou `$D$4` marchent tous les deux ici).
:::

::: formule si-c2-ch1-x3
ref: 14 | Chap. 1 · II. B. Application no 2 | Ces deux éléments doivent donc être verrouillés avec des $
niveau: 2
feuille: devises
cellule: D6
recopie: D6:F6
== question
Ligne **Bagages soute** : formule de **D6** recopiée **vers la droite** jusqu’en F6 (£, $, FS).
== solution
=$C6*D4
== explication
Recopie horizontale : le tarif doit rester en colonne C (`$C6`), le taux doit avancer avec la colonne.
:::

::: qcm si-c2-ch1-x4
ref: 12 | Chap. 1 · II. A. 1. Références relatives | Par défaut, la recopie d’une formule se réalise avec des références relatives
niveau: 1
== question
Par défaut, quand on recopie une formule, les références sont…
== choix
- [x] relatives : elles se décalent
- [ ] absolues : elles restent identiques
- [ ] supprimées
== explication
Par défaut, la recopie se fait avec des références relatives.
:::

::: qcm si-c2-ch1-x5
ref: 13 | Chap. 1 · II. A. 3. Références mixtes | Si l’on copie cette formule de la colonne B à la colonne C à n’importe quelle ligne
niveau: 2
== question
`=A$1` est en B2. On la recopie en **C9**. Que devient-elle ?
== choix
- [x] =B$1
- [ ] =B$8
- [ ] =A$1
- [ ] =A$8
== explication
Ligne bloquée (1), colonne libre : une colonne à droite, A → B.
:::

::: qcm si-c2-ch1-x6
ref: 14 | Chap. 1 · II. B. Application no 2 | On note que le tarif de base est toujours dans la colonne C
niveau: 3
== question
Les quantités sont en colonne B (lignes 5 à 9), les prix sur la ligne 3 (colonnes C à F). Quelle formule écrire en C5 pour recopier sur C5:F9 ?
== choix
- [ ] =B5*C3
- [ ] =$B$5*$C$3
- [x] =$B5*C$3
- [ ] =B$5*$C3
== explication
Les quantités restent en colonne B (`$B5`), les prix restent sur la ligne 3 (`C$3`).
:::

::: trous si-c2-ch1-x7
ref: 13 | Chap. 1 · II. A. 3. Références mixtes | Une référence mixte n’a que la lettre de la colonne ou le nombre de la ligne qui est verrouillé
niveau: 1
== question
Complète.
== texte
{0} est une référence absolue, {1} bloque seulement la ligne, {2} bloque seulement la colonne, {3} est relative.
== reponses
$B$2
B$2
$B2
B2
== explication
Le $ se met devant ce qui ne doit pas bouger.
:::

::: qcm si-c2-ch1-x8
ref: 15 | Chap. 1 · II. B. Application no 3 | le taux de TVA doit être considéré comme un paramètre
niveau: 2
== question
Pourquoi mettre le taux de TVA dans une cellule (B2) plutôt que d’écrire `=C4*1,2` ?
== choix
- [x] C’est un paramètre : s’il change, on modifie une seule cellule et toutes les formules suivent
- [ ] Parce que les formules ne peuvent pas contenir de nombre
- [ ] Pour que la feuille soit plus jolie
== explication
Le taux est un paramètre facilement modifiable, sans changer toutes les formules du classeur.
:::

::: corrige si-c2-ch1-x9
ref: 12 | Chap. 1 · II. A. Application no 1 | Les formules sont fausses
niveau: 2
== question
Un collègue a écrit `=C5*D4` en D5 puis l’a recopiée jusqu’en D8 : D6 affiche 10,00 au lieu de 2,00. Explique pourquoi et corrige.
== solution
D4 est une référence relative : en D6 la formule devient =C6*D5, qui multiplie par une TVA au lieu du taux.
Correction : =C5*$D$4 en D5, puis recopier.
== explication
C’est l’application no 1 du cours : il faut verrouiller le taux avec des $.
:::
