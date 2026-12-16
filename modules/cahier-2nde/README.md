# Cahier de vacances · Mathématiques 2nde

Module autonome de Kalan Nafa : **2 semestres × 4 semaines × 5 jours = 40 jours, 10 exercices par jour (400 exercices)**, pour le programme de mathématiques de Seconde générale. Page unique `dist/cahier-2nde/index.html`, interface en français, accessible depuis la carte « Seconde · Première · Terminale » du hub.

## Organisation

| | Semestre 1 : calculer, résoudre, fonctions et droites | Semestre 2 : vecteurs, fonctions de référence, statistiques, probabilités |
|---|---|---|
| Semaine 1 | Nombres et calculs (fractions, puissances, racines, intervalles, valeur absolue) | Repérage et vecteurs (distances, coordonnées, Chasles, colinéarité) |
| Semaine 2 | Calcul algébrique et équations | Fonctions de référence (carré, inverse, racine, cube) et variations |
| Semaine 3 | Inéquations, signes, pourcentages, fonctions | Statistiques et échantillonnage |
| Semaine 4 | Lecture graphique, fonctions affines, systèmes, Python | Probabilités, logique, algorithmique, synthèse |

- Jours 1 à 4 d'une semaine : un thème (8 à 9 exercices), un **défi** (problème) et un **rappel** d'un thème déjà vu.
- Jour 5 : **bilan** de la semaine (10 exercices tirés des quatre jours). Le dernier bilan d'un semestre couvre tout le semestre, celui du semestre 2 toute l'année.
- Environ 40 minutes par jour. Trois niveaux de difficulté (★) à l'intérieur des thèmes.

## Fonctionnement

- Correction automatique selon le type de réponse : nombre (fraction, décimal, racine), fraction irréductible, couple ou liste, ensemble de solutions, intervalle (crochets vérifiés), expression (équivalence testée numériquement, forme développée ou factorisée exigée si besoin), texte, QCM, vrai/faux, auto-évaluation.
- Barème : réussi du premier coup = 1 point, au second essai = ½, correction vue avant réussite = 0. Note du jour sur 10 et sur 20. La progression est gardée dans `localStorage` (`cap-2nde-vacances-v1`), sur l'appareil seulement.
- Impression : fiche du jour (avec ou sans corrigé), semaine, semestre entier, corrigé seul. Choisir « Enregistrer en PDF » dans la fenêtre d'impression pour obtenir un fichier.

## Structure

- `src/core.js` : aléa déterministe, formats français, fractions, analyseur d'expressions, correcteur (`C2.check`), fabrique d'exercices (`C2.X`).
- `src/gen-*.js` : **125 générateurs** par chapitre. Chacun renvoie énoncé, réponse, correction rédigée ; **toutes les réponses sont calculées par le code**, jamais saisies à la main.
- `src/plan.js` : calendrier (`T('titre', 'id:niveau …')`), défis, rappels et bilans.
- `src/app.js`, `style.css`, `template.html` : interface. `src/manifest.json` donne l'ordre de chargement (utilisé par `build.py` et par les tests).

Chaque exercice a une graine fixe (`jour#numéro`) : l'écran, l'impression et le corrigé montrent toujours les mêmes exercices.

## Modifier

- Changer un thème ou un jour : éditer `src/plan.js`.
- Ajouter un type d'exercice : `C2.def('id', 'Chapitre', function (R, d) { … return C2.X.num(énoncé, valeur, correction); })` dans le fichier `gen-*.js` voulu, puis l'ajouter à un jour.
- `python3 build.py cahier-2nde` puis `node tests/cahier-2nde.test.js`.

## Tests

`tests/cahier-2nde.test.js` (inclus dans `tests/run-all.js`), pour chaque générateur et chaque niveau sur 120 graines : la réponse de référence est acceptée, une mauvaise réponse est refusée, aucun `NaN`/`undefined`, balises fermées, résultat reproductible, variété des énoncés. Puis le calendrier (40 jours, 10 exercices, 400 énoncés distincts, aucun générateur inutilisé) et l'interface dans un faux DOM. `tests/e2e-cahier-2nde.js` rejoue un jour complet dans Chromium (nécessite Playwright).

## Limites

- Progression stockée par appareil, pas encore reliée au dossier élève de la plateforme.
- Les énoncés suivent le programme de Seconde générale (BO spécial n° 1 du 22 janvier 2019) ; à faire relire par un enseignant avant diffusion.
- Quelques générateurs reposent sur des banques finies (négations, contre-exemples, échelles) et se répètent donc d'un jour à l'autre.
