# Guide de l’Utilisateur · Kalan Nafa User Manual

> **Bienvenue sur Kalan Nafa !**  
> *« Apprendre, réviser et progresser, du CP à la Terminale. »*  
> 
> Ce manuel complet accompagne les **élèves**, les **parents**, les **familles** et les **enseignants** dans l’utilisation quotidienne de la plateforme Kalan Nafa, sur ordinateur, tablette et smartphone.

---

## Sommaire

1. [Présentation générale](#1-présentation-générale)
2. [Démarrage rapide & Accès hors-ligne](#2-démarrage-rapide--accès-hors-ligne)
3. [Le Portail d'accueil (Le Hub)](#3-le-portail-daccueil-le-hub)
4. [L'Espace Famille & Tableau de bord Parent](#4-lespace-famille--tableau-de-bord-parent)
   - [Comptes : élèves, parents, enseignants, administrateurs](#comptes--élèves-parents-enseignants-administrateurs)
5. [Guide par Niveau & Cycle scolaire](#5-guide-par-niveau--cycle-scolaire)
   - [Cycle 2 : CP (Safari CP)](#cycle-2--cp-safari-cp)
   - [Cycle 2 : CE1 & CE2 (Parcours par compétences)](#cycle-2--ce1--ce2-parcours-par-compétences)
   - [Cycle 3 : CM1 & CM2 (Cahier de vacances CM2)](#cycle-3--cm1--cm2-cahier-de-vacances-cm2)
   - [Cycle 3 : 6e (Entrée au Collège)](#cycle-3--6e-entrée-au-collège)
   - [Cycle 4 : 5e (Cap 5e)](#cycle-4--5e-cap-5e)
   - [Cycle 4 : 4e (Cap 4e)](#cycle-4--4e-cap-4e)
   - [Cycle 4 : 3e (Cap 3e, préparation au brevet)](#cycle-4--3e-cap-3e-préparation-au-brevet)
   - [Lycée : Seconde, Première, Terminale (Cap Lycée)](#lycée--seconde-première-terminale-cap-lycée)
   - [Le Lecteur Universel de Compétences](#le-lecteur-universel-de-compétences)
6. [Système Audio & Dictée vocale](#6-système-audio--dictée-vocale)
7. [Répétition espacée & Méthode de travail](#7-répétition-espacée--méthode-de-travail)
8. [Confidentialité, RGPD & Sauvegardes](#8-confidentialité-rgpd--sauvegardes)
9. [Foire Aux Questions (FAQ) & Dépannage](#9-foire-aux-questions-faq--dépannage)

---

## 1. Présentation générale

**Kalan Nafa** regroupe dans une seule interface l’ensemble des programmes scolaires français, de la première année de primaire (CP) jusqu'au baccalauréat (Terminale).

### Les points forts de Kalan Nafa
- **Conforme aux programmes officiels :** Mathématiques, Français, Histoire-Géo, Sciences, SVT, Physique-Chimie, Anglais, etc.
- **100 % Autonome et Hors-ligne :** Aucune connexion permanente n'est requise. Les exercices, leçons, synthèses vocales et calculs de progression fonctionnent directement dans votre navigateur.
- **Respect absolu de la vie privée (RGPD) :** Zéro publicité, zéro traqueur, zéro profilage commercial. Les données de vos enfants restent sur votre appareil.
- **Un seul suivi pour toute la fratrie :** L’Espace Famille permet de suivre plusieurs enfants sur des niveaux scolaires différents sur une même tablette ou un même ordinateur.

---

## 2. Démarrage rapide & Accès hors-ligne

Kalan Nafa s’exécute dans n’importe quel navigateur moderne (Chrome, Firefox, Safari, Edge) sur ordinateur, iPad, tablette Android ou smartphone.

### Lancer Kalan Nafa avec Docker (recommandé)

Si vous avez Docker installé sur votre machine, une seule commande suffit pour compiler et démarrer l'application :
```bash
docker compose up --build
```
Ouvrez ensuite votre navigateur à l’adresse : [http://localhost:8088](http://localhost:8088). *(Le port par défaut a été configuré sur 8088 pour éviter tout conflit avec les processus locaux sur le port 8080).*

### Lancer Kalan Nafa en local (Node.js & Python)

Si vous préférez exécuter l'application sans Docker :
```bash
# 1. Compiler les applications
python3 build.py

# 2. Lancer le serveur local
npm start
# ou bien avec Python :
# python3 -m http.server 8080 --directory dist
```
Ouvrez ensuite votre navigateur à l’adresse : [http://localhost:8080](http://localhost:8080).

> **Conseil :** Servez toujours l'application via un serveur HTTP (`http://...`) plutôt qu'en double-cliquant sur les fichiers HTML (`file://...`). Cela garantit le chargement optimal des packs vocaux du CP et le bon fonctionnement des synthèses de dictée.

---

## 3. Le Portail d'accueil (Le Hub)

Le Hub central ([dist/index.html](file:///Users/mount/Documents/Cap Ecole  - Kalan Nafa/kalan-nafa/dist/index.html)) est le point de départ de toutes les séances.

```
+--------------------------------------------------------------------------+
|  KALAN NAFA                                [ Espace famille ]            |
|  Apprendre, réviser et progresser, du CP à la Terminale                  |
|                                                                          |
|  [ Reprendre : Cahier de vacances CM2 ]  ---> [ Continuer ]              |
|                                                                          |
|  CYCLE 2 · Apprentissages fondamentaux                                   |
|  [ CP · Safari CP ]     [ CE1 · Parcours ]     [ CE2 · Parcours ]        |
|                                                                          |
|  CYCLE 3 · Consolidation                                                 |
|  [ CM1 · Parcours ]     [ CM2 · Cahier ]       [ 6e · Parcours ]         |
|                                                                          |
|  CYCLE 4 · Approfondissements                                            |
|  [ 5e · Cap 5e ]        [ 4e · Parcours ]      [ 3e · Brevet ]           |
|                                                                          |
|  LYCÉE · Seconde, Première, Terminale                                    |
|  [ Lycée · 34 cours, 15 disciplines, Révision espacée ]                  |
+--------------------------------------------------------------------------+
```

### Fonctionnalités du Hub
- **Bouton « Reprendre » :** Si l'élève a déjà commencé une leçon ou un niveau lors d'une session précédente, un bandeau d'accès direct lui permet de reprendre exactement là où il s'était arrêté.
- **Profil Actif :** Indique le prénom de l'enfant qui étudie actuellement.
- **Grille des Cycles :** Les niveaux scolaires sont organisés par cycles officiels de l'Éducation Nationale.
- **Navigation retour facilitée :** Dans chaque niveau, un bouton flottant **« ‹ Kalan Nafa »** en haut à gauche permet de revenir au portail en un clic.

---

## 4. L'Espace Famille & Tableau de bord Parent

Accessible depuis le Hub en cliquant sur **« Espace famille »** ([famille/index.html](file:///Users/mount/Documents/Cap Ecole  - Kalan Nafa/kalan-nafa/dist/famille/index.html)).

### 4.1 Création et gestion des profils enfants
1. **Création de l'espace :** Entrez votre prénom de parent pour initialiser votre espace sécurisé.
2. **Ajouter un enfant :**
   - Renseignez son prénom ou surnom (ex. *Léa*, *Mamadou*).
   - Choisissez son niveau scolaire de départ (ex. *CM2*, *5e*, etc.).
3. **Changer de profil actif :** Cliquez sur **« Choisir »** à côté du prénom de l'enfant qui va étudier. Tous les exercices qu'il fera seront immédiatement enregistrés dans son propre dossier pédagogique.
4. **Accès direct au niveau :** Le bouton **« Ouvrir [Niveau] »** lance directement le module adapté à l'enfant.

### 4.2 Protection par Code Parent (Code PIN à 4 chiffres)
Pour éviter que les jeunes enfants ne modifient les réglages ou n'effacent accidentellement des profils :
- Définissez un code confidentiel à 4 chiffres.
- L'Espace Parent se verrouille automatiquement. Pour consulter les notes, les réglages ou les synthèses détaillées, il suffit de saisir le code PIN.
- *Protection contre les essais répétés :* En cas de saisies incorrectes multiples, un délai d'attente exponentiel est appliqué.

### 4.3 Suivi des progrès et compétences
Pour chaque enfant, le tableau de bord affiche :
- **Compétences abordées et acquises :** Ratio détaillé par matière (ex. *Français : 12 / 14 acquises*).
- **Moyenne de réussite :** Pourcentage global de réussite sur les exercices.
- **Temps de travail sur 7 jours :** Total des minutes passées à apprendre durant la dernière semaine.
- **Série de jours consécutifs (Streak) :** Encourage la régularité du travail quotidien.
- **À réviser :** Nombre de notions qui arrivent à échéance de répétition espacée.
- **Notions à consolider :** Liste précise des compétences ayant présenté des difficultés, pour vous permettre d'aider votre enfant de manière ciblée.

### 4.4 Sauvegarde, Export et Droit à l'oubli
- **Télécharger les données (JSON) :** Exportez l'intégralité du compte famille et des historiques d'exercices dans un fichier JSON sur votre disque dur pour créer une sauvegarde personnelle.
- **Supprimer un profil :** Supprime définitivement un profil et toutes ses données associées (respect de la vie privée).
- **Synchronisation en ligne :** Optionnelle et soumise à consentement parental explicite.

---

### Comptes : élèves, parents, enseignants, administrateurs
Quand Kalan Nafa est installé avec son serveur (Docker), chacun peut avoir un compte avec un **identifiant et un mot de passe**. On y accède par le bouton **« 👤 Mon compte »** de l'accueil ou par la pastille 👤 en bas de chaque page (adresse `compte/`).

**Créer un compte.** Choisir *Élève*, *Parent* ou *Enseignant*, puis :
- choisir un identifiant (sans adresse e-mail) ;
- choisir un mot de passe d'au moins 8 caractères. Une petite phrase est le plus simple et le plus sûr.

À la création, le site affiche **8 codes de secours**. Ils servent à changer le mot de passe en cas d'oubli : il faut les imprimer ou les télécharger. Les comptes enseignants doivent être **validés par un administrateur** avant de pouvoir créer des classes.

**Parents.** Dans « Mes enfants », le parent :
- **crée le compte d'un enfant**. Un identifiant et un mot de passe facile à taper (trois mots) sont proposés, sur une carte de connexion à imprimer ;
- ou **suit un enfant qui a déjà un compte** : l'enfant crée un code dans son espace (« Créer un code pour un parent », valable 2 jours) et le lui donne.

Pour chaque enfant, le parent voit les notions travaillées et maîtrisées, le temps de la semaine, la dernière activité et les notions à retravailler. Il peut aussi donner un nouveau mot de passe, ne plus suivre l'enfant, ou supprimer un compte qu'il a créé.

**Enseignants.** L'enseignant :
- crée ses classes ; chacune a un **code** que les élèves saisissent pour la rejoindre ;
- peut créer d'un coup les comptes de toute la classe, en collant la liste des prénoms et noms. Le site produit des **cartes de connexion** à imprimer ;
- suit la progression de chaque élève dans un tableau.

Par sécurité, il ne peut changer que le mot de passe des comptes qu'il a lui-même créés.

**Élèves.** L'élève se connecte, puis va apprendre. Sa progression est enregistrée sur son compte : il la retrouve sur un autre ordinateur ou une tablette. Il peut :
- rejoindre une classe avec le code de l'enseignant ;
- créer un code pour qu'un parent le suive.

**Administrateurs.** L'administrateur :
- valide les comptes enseignants ;
- recherche les utilisateurs, change un rôle, désactive ou réactive un compte ;
- donne un mot de passe temporaire (à changer à la connexion suivante) ;
- consulte le **journal de sécurité**.

Le premier administrateur est créé sur le serveur (voir `docs/ACCOUNTS.md`).

**Sécurité et données (menu « Sécurité »).** Chacun peut :
- changer son mot de passe ;
- voir les appareils connectés et les déconnecter ;
- générer de nouveaux codes de secours ;
- **exporter toutes ses données** (fichier JSON) ;
- **supprimer son compte**.

Les mots de passe sont protégés par Argon2id ; après plusieurs erreurs, le compte est bloqué quelques minutes. Sans serveur (par exemple sur GitHub Pages), le site fonctionne comme avant en **mode local** : les progrès restent sur l'appareil.

---

## 5. Guide par Niveau & Cycle scolaire

### Cycle 2 : CP (Safari CP)
*Âge indicatif : 6–7 ans · Matières : Français (Lecture/Écriture), Mathématiques, Découverte du monde, Anglais.*

- **Accès direct aux 41 leçons du programme :** Dès l'écran d'accueil, la barre **« 🎓 Leçons du Programme CP »** donne un accès direct en 1 clic aux cours illustrés et sonorisés par matière (*📖 Français*, *🔢 Maths*, *🌍 Découverte du monde*, *📚 Bibliothèque*).
- **L'aventure quotidienne :** L'enfant réalise chaque jour **3 quêtes courtes** (15 à 20 minutes au total), rythmées par son animal compagnon.
- **Audio-first :** Conçu pour les enfants qui ne savent pas encore lire. Toutes les consignes, les histoires et les mots sont prononcés à voix haute grâce aux packs vocaux intégrés.
- **10 types d'activités interactives :**
  - Tracé de lettres et chiffres.
  - Reconnaissance audio de sons et phonèmes.
  - Glisser-déposer de syllabes pour former des mots.
  - Droite graduée et comptage.
  - Lecture de l'heure sur horloge à aiguilles.
  - Mini-boutique pour apprendre à payer avec des pièces d'euros.
- **Le Campement :** L'enfant gagne des étoiles et décore son campement au fur et à mesure de ses réussites.
- **La Bibliothèque :** Accès libre à 41 leçons, 14 documentaires illustrés, 23 livres de lecture graduée et 6 comptines.

---

### Cycle 2 : CE1 & CE2 (Parcours par compétences)
*Âge indicatif : 7–9 ans · Matières : Français, Mathématiques, Questionner le monde, Anglais.*

- Parcours structuré par compétences clés du cycle 2 : maîtrise de la lecture fluide, orthographe, additions posées, multiplication, découverte de l'espace et du temps.
- Cours illustrés avec encadrés récapitulatifs (« À retenir », « Exemple », « Attention »).
- Exercices interactifs de validation avec retour pédagogique immédiat.

---

### Course aux nombres (tous les niveaux, du CP à la Terminale)
Épreuves de calcul mental au format de la course aux nombres : **30 questions en 10 minutes**, sans calculatrice ni calcul posé. On y accède depuis la pastille **« 🏁 Course aux nombres »** en bas de chaque module, ou depuis le lien de chaque carte de l'accueil ; la page s'ouvre sur le bon niveau (adresse `can/#cm2`, `can/#5e`, `can/#2nde`…).

- **Entraînement** : 30 questions nouvelles à chaque essai, générées pour le niveau (tables, compléments, décimaux, fractions, conversions, durées, pourcentages, relatifs, puissances, équations, dérivées…). Chrono de 10 ou 15 minutes, ou sans chrono ; correction automatique (virgule, fractions et durées comme « 2h15 » acceptées) et score sur 30.
- **Sujets officiels** : les sujets du dossier `course aux nombres` (éditions 2022 à 2026, épreuves 1 et 2, finales, champions, versions anglaises), classés par niveau. « Épreuve 10 min » ouvre le sujet avec un compte à rebours ; « Ouvrir / imprimer » l'affiche pour l'imprimer.
- **Fiche papier** : une épreuve à imprimer en A4 paysage, présentée comme le jour de la course (colonnes Réponse et Jury), avec le corrigé sur une deuxième page. Chaque fiche a un numéro qui permet de la réimprimer à l'identique.
- **Mes résultats** : historique et meilleur score par niveau, gardés sur l'appareil ; chaque essai peut être réimprimé.

Pour ajouter des sujets officiels : déposer les PDF dans le dossier `course aux nombres` (le nom du fichier doit contenir le niveau — CP, CM1, CM2, 6EME, 5EME, 4EME, 3EME, 2nde — et l'année), puis reconstruire.

---

### Imprimer pour faire la classe sans écran (CM1, CM2, 5e, 4e, 3e)
Chaque séquence peut s'imprimer. Dans chaque onglet d'une séquence, des boutons 🖨️ ouvrent un **aperçu A4** ; on choisit la **version élève** (sans réponses) ou la **version enseignant** (avec corrigé), puis on imprime ou on enregistre en PDF depuis la fenêtre d'impression. Échap ou ✕ ferme l'aperçu.

| Onglet | Documents |
| --- | --- |
| Programme | Programme de la séquence (avec grille « je sais faire »), livret complet de la séquence |
| Leçons | La leçon affichée ou toutes les leçons : en-tête nom / date, questions à cocher, défis avec lignes d'écriture ; corrigé en version enseignant |
| Fiches de séance | La fiche affichée ou toutes les fiches |
| S'exercer | Feuille d'exercices ; corrigé sur une page séparée |
| Réviser | Cartes mémoire à découper et plier |
| Évaluer | Sujet élève (barème, lignes de réponse) ; corrigé et grille critériée sur une page séparée. Sans épreuve notée (EPS, arts, EVAR…) : fiche d'auto-positionnement et grille d'observation de classe |

Le bouton **« Tous les documents »** regroupe ces choix ; l'écran **Progression** imprime la progression annuelle. Le **livret complet** rassemble programme, leçons, exercices, évaluation et cartes ; sa version enseignant ajoute les fiches et tous les corrigés. Les illustrations interactives ne s'impriment pas : elles sont remplacées par une note (« à faire sur l'écran ou avec du matériel »). Certaines évaluations demandent un support fourni par l'enseignant (œuvre lue en classe, photo de monument, carte).

---

### Cycle 3 : CM1 (Cap CM1)
*Âge indicatif : 9–10 ans · 9 disciplines : français, mathématiques, sciences et technologie, histoire-géographie, EMC, anglais, arts, EPS, EVAR.*

Le module CM1 reprend l'application du CM2 (mêmes écrans, mêmes onglets) avec le programme complet de CM1 (`docs/CURRICULUM_CM1.md`) : **39 séquences et 174 séances**.

- **Chaque séance** a une **leçon élève** et une **fiche de séance enseignant** (objectifs, prérequis, matériel, déroulement minuté, différenciation, évaluation, trace écrite).
- **Chaque séquence** s'ouvre en six onglets : Programme, Leçons, Fiches de séance, S'exercer, Réviser, Évaluer (épreuve sur 20 avec grille critériée).
- **Illustrations interactives** dans les 46 séances de mathématiques et les 24 séances de sciences (tableau de numération, droite graduée, opérations posées pas à pas, partages, fractions, monnaie en rands, conversions, horloge, symétrie, aires, changements d'état, circuits, digestion, jour et nuit…), chacune avec deux défis ludiques et le bouton ⛶ plein écran, avec les mêmes repères d'accessibilité que le CM2.
- **Atelier des problèmes** du CM1 (méthode en 4 phases), **progression annuelle**, **recherche**, et suivi des compétences dans l'espace famille.

---

### Cycle 3 : CM2 (Curriculum officiel 2026-2027 & Cahier interactif)
*Âge indicatif : 10–11 ans · 9 disciplines officielles : Français, Mathématiques, Sciences et technologie, Histoire, Géographie, EMC, Langue vivante, Arts, EPS, EVAR.*

Le CM2 bénéficie d’un **curriculum complet et détaillé** conforme aux programmes du cycle 3 (BO n° 16 du 17 avril 2025, BO n° 25 du 22 juin 2023, BO n° 24 du 13 juin 2024 et BO n° 6 du 6 février 2025). Il est consultable dans son intégralité dans le document de référence [`docs/CURRICULUM_CM2.md`](docs/CURRICULUM_CM2.md).

#### 1. Les 9 disciplines et leurs séquences annuelles
- **Français (8 h/semaine) :**
  - *F1 :* Récits d’aventure et contes (lecture d’œuvres complètes, carnet de lecteur).
  - *F2 :* Les temps du récit et de la conjugaison (imparfait, passé simple, passé composé, plus-que-parfait, conditionnel).
  - *F3 :* Écrire un récit (schéma narratif, enrichissement, dictée négociée, publication).
  - *F4 :* Poésie et théâtre (dire, mémoriser, haïkus, calligrammes, jeu de scènes).
  - *F5 :* Textes documentaires et explicatifs (lecture, prise de notes, débat réglé).
  - *F6 :* Grammaire et orthographe (propositions, fonctions COD/COI/CC/attribut, accords, homophones).
  - *F7 :* Roman patrimonial et argumentation (lecture de classiques, exposé, avis critique).
  - *F8 :* Lexique et liaison CM2-6e (champs lexicaux, formation des mots, niveaux de langue).
- **Mathématiques (5 h/semaine) :**
  - *M1 :* Grands nombres entiers jusqu’au milliard (numération de position, encadrement, arrondi).
  - *M2 :* Opérations posées (multiplication à plusieurs chiffres, division euclidienne avec potence, critères de divisibilité, calcul mental).
  - *M3 :* Les fractions (partage, mesure, demi-droite graduée, fractions égales, fractions décimales, opérations).
  - *M4 :* Périmètres et aires (carré, rectangle, triangle, initiation au disque avec $\pi$, conversions en $\text{m}^2$).
  - *M5 :* Nombres décimaux (écriture à virgule, comparaison, calcul posé et mental, problèmes de monnaie).
  - *M6 :* Proportionnalité, pourcentages simples (10 %, 25 %, 50 %) et échelles sur plans/cartes.
  - *M7 :* Géométrie (symétrie axiale aux instruments, solides, 11 patrons de cube, perspective cavalière).
  - *M8 :* Organisation de données et probabilités (tableaux, diagrammes en bâtons, moyenne, issues $a$ chances sur $b$).
  - *M9 :* Grandeurs composées et pensée informatique (vitesse $v=d/t$, volume du pavé et litres, angles au rapporteur, programmation Scratch, synthèse CM2-6e).
- **Sciences et technologie (2 h/semaine) :**
  - *S1 :* La matière (états de l'eau, conservation de la masse, mélanges et solutions, filtration/évaporation).
  - *S2 :* Mouvement, énergies renouvelables/fossiles, circuits électriques en série et dérivation.
  - *S3 :* Le vivant (écosystèmes, biodiversité d'Afrique australe, clés de détermination, évolution et fossiles).
  - *S4 :* La planète Terre (météorologie vs climat, changement climatique mondial, plaques tectoniques et séismes).
  - *S5 :* Corps humain et santé (besoins nutritionnels, anatomie digestive, circulation sanguine, hygiène de vie).
  - *S6 :* Objets techniques (cahier des charges, robotique avec capteurs, boucles et conditions).
- **Histoire-Géographie & EMC (2 h 30/semaine) :**
  - *H1-H3 :* Le temps de la République (symboles, école de Jules Ferry), l'âge industriel (mines, usines, exode rural), guerres mondiales et construction européenne.
  - *G1-G3 :* Se déplacer (comparaison Johannesburg/Paris, réseaux de transport), Internet mondial (câbles sous-marins, fracture numérique), mieux habiter (nature en ville, écoquartiers, chaîne du recyclage).
  - *C1-C2 (EMC) :* Valeurs républicaines, égalité filles-garçons, institutions démocratiques, esprit critique face aux infox et prévention du cyberharcèlement.
- **Langue vivante, Arts, EPS et EVAR :**
  - *L1-L2 :* Anglais pratique (routines quotidiennes, légendes, chansons).
  - *A1-A2 :* Arts plastiques (volume, matières) et éducation musicale (canon à deux voix, histoire des arts).
  - *E1-E3 :* Athlétisme (vitesse, haies, relais), jeux collectifs (tactique et arbitrage) et expression corporelle.
  - *V1 (EVAR) :* Éducation à la vie affective et relationnelle (puberté, consentement, respect de soi et d'autrui).

#### 2. Cap CM2 : tout le programme, séance par séance
Le module CM2 couvre l'intégralité du curriculum (`docs/CURRICULUM_CM2.md`) : **9 disciplines, 39 séquences et 219 séances**. Chaque séance a une **leçon élève** et une **fiche de séance enseignant** ; chaque séquence a ses exercices, ses cartes mémoire et son évaluation (sauf A1, A2 et V1, évaluées par observation et auto-positionnement).

- **Barre de navigation supérieure :**
  - 🏠 **Accueil :** Tableau de bord avec streak, étoiles/XP, 3 cartes d'actions rapides (reprise du cours, cahier 14j, révisions du jour) et grille des 9 matières avec jauges circulaires de maîtrise (`ui.ring`).
  - 📚 **Matières :** Navigation thématique dans les 9 disciplines avec leurs séquences annuelles.
  - 🗓️ **Progression :** Progression annuelle par trimestre (T1, T2, T3) pour les 39 séquences, avec la maîtrise de chacune et les textes de référence.
  - 📖 **Séquence :** Chaque séquence s'ouvre en 6 onglets :
    1. *1 · Programme :* Cadre officiel (avec synthèse vocale 🔊), enjeu et modalités d'évaluation, tableau des séances (code, titre, durée, liens vers la leçon et la fiche), liste des compétences visées (à cocher, +2 XP), et grille des notions du programme avec boutons interactifs de maîtrise (○ Pas encore vu → 🔴 À revoir → 🟠 En cours → 🟢 Maîtrisée).
    2. *2 · Leçons :* Une leçon par séance (F1.1, F1.2…) avec sommaire et progression (`X / Y lues`), encadrés (`Définition`, `Règle`, `À retenir`, `Piège à éviter`, `Méthode`, `Exemple résolu`, tableaux), vocabulaire clé et **quiz de la leçon** avec explications.
    *En mathématiques*, chaque leçon contient une **illustration interactive adaptée à la dyscalculie** (tableau de numération coloré, droite graduée, matériel en base dix, calcul posé pas à pas avec la table du diviseur, bandes de fractions, grille de 100, monnaie en rands, horloge, robot, balance…) et **deux défis ludiques** avec leur réponse. Le même code couleur est utilisé partout (unités en bleu, dizaines en rouge, centaines en vert) ; chaque nombre est montré en chiffres, en lettres et peut être écouté 🔊 ; il n’y a ni chronomètre ni pénalité.
    *En sciences*, chaque leçon contient aussi une **illustration interactive** (chauffer l’eau et voir les paliers, circuit électrique, chaîne alimentaire, clé de détermination, diagramme climatique de Johannesburg, repas équilibré, robot à capteur…) et **deux défis ludiques** (expériences à faire chez soi, devinettes, vrai ou faux).
    Toutes les illustrations s’ouvrent **en plein écran** (bouton ⛶) pour mieux se concentrer ; la touche Échap ou le bouton ✕ referme.
    3. *3 · Fiches de séance :* La fiche enseignant de chaque séance selon la trame officielle : objectifs, prérequis, matériel, **déroulement minuté** (phases et horaires), différenciation (aide, défi, élèves allophones), évaluation, trace écrite, vocabulaire. Bouton 🖨️ pour imprimer la fiche seule.
    4. *4 · S'exercer :* Exercices d'application avec indices ; les QCM sont corrigés automatiquement, les exercices ouverts affichent le corrigé puis demandent une auto-évaluation honnête (✅ Réussi +5 XP, 🟡 En partie +3 XP, ❌ À revoir +1 XP). Les exercices signalés *À revoir* sont automatiquement injectés dans les révisions du jour.
    5. *5 · Réviser :* Système de flashcards basé sur les **boîtes de Leitner** (1, 3, 7, 14, 30 jours), session interactive avec cartes recto/verso (flip 3D), fiche mémo imprimable et outil de création de cartes personnalisées par l'élève.
    6. *6 · Évaluer :* Épreuve de la séquence (parties, compétences, points, éléments de corrigé), mode examen minuté et grille critériée propre à la séquence, sur 20, avec le niveau de maîtrise de l'échelle à quatre degrés.
  - ✍️ **S'exercer :** Banque transversale d'exercices interactifs du CM2 avec filtre par matière.
  - 🧠 **Réviser :** Paquet global de révision espacée (SRS) regroupant toutes les cartes mémoires du CM2.
  - 📅 **Mon Cahier 14j :** Le programme structuré sur 14 jours (calcul mental quotidien, dictées vocales avec écoute mot à mot, fiches de révision et bilans parents).
  - 🔎 **Recherche :** Recherche instantanée dans les séquences, les notions, les titres et objectifs des séances et leur vocabulaire ; chaque résultat ouvre la leçon ou la fiche.
  - 👨‍👩‍👧 **Parent :** Espace de supervision parentale, validation des journées et suivi des scores.

---

### Page d’accueil
Toutes les cartes de niveau suivent le même modèle : niveau et âge, titre « Cap <niveau> », une phrase de présentation, un badge de statut (*Programme complet*, *Révisions* ou *Brouillon · à relire par un enseignant*), les matières (5 au plus, puis « +N ») et la progression. Les raccourcis du lycée (Seconde, Première, Terminale) sont sous la carte.

---

### Cycle 3 : 6e (Entrée au Collège)
*Âge indicatif : 11–12 ans · Matières : Maths, Français, Histoire-Géo, SVT, Physique-Chimie, Anglais.*

- Accompagne la transition vers les méthodes de travail du collège.
- Organisation par chapitres disciplinaires avec fiches méthodes.

---

### Cycle 4 : 5e (Cap 5e)
*Âge indicatif : 12–13 ans · 11 disciplines : français, mathématiques, physique-chimie, SVT, technologie, histoire-géographie, EMC, anglais (LV1), espagnol (LV2), arts plastiques et éducation musicale, EPS, EVARS.*

Le module 5e reprend l'application du CM2 (mêmes écrans, mêmes onglets) avec le programme complet de cinquième (`docs/CURRICULUM_5E.md`) : **44 séquences et 190 séances de 55 minutes**.

- **Chaque séance** a une **leçon élève** (encadrés, exemples résolus, vocabulaire, quiz) et une **fiche de séance enseignant** (objectifs, prérequis, matériel, déroulement minuté, différenciation, évaluation, trace écrite).
- **Chaque séquence** s'ouvre en six onglets : Programme, Leçons, Fiches de séance, S'exercer, Réviser (cartes mémoire), Évaluer (épreuve sur 20 avec grille critériée du cycle 4).
- **Illustrations interactives** dans les 49 séances de mathématiques et les 42 séances de physique-chimie, SVT et technologie (nombres relatifs sur la droite, calcul pas à pas avec les priorités, symétrie centrale sur quadrillage, inégalité triangulaire, parallélogrammes, angles et parallèles, aires, cercle, volumes de prismes, changements d'état, circuits, respiration…), chacune avec deux défis ludiques et un bouton ⛶ plein écran. Mêmes repères d'accessibilité que le CM2 (une étape à la fois, gros boutons, lecture à voix haute, pas de chronomètre).
- **Progression annuelle**, **recherche** dans tout le programme, et suivi des compétences dans l'espace famille.
- **Cahier de révision 14 jours** (l'ancien module : 240 exercices, notes sur 20, dictée, espace parent) : toujours disponible à l'adresse `5e/revisions/`, accessible depuis la carte 5e de l'accueil (lien « Révisions 14 jours »).

---

### Cycle 4 : 4e (Cap 4e)
*Âge indicatif : 13–14 ans · 11 disciplines : français, mathématiques, physique-chimie, SVT, technologie, histoire-géographie, EMC, anglais (LV1), espagnol (LV2), arts plastiques et éducation musicale, EPS, EVARS.*

Le module 4e reprend l'application du CM2 et du 5e (mêmes écrans, mêmes onglets) avec le programme complet de quatrième (`docs/CURRICULUM_4E.md`) : **49 séquences et 165 séances de 55 minutes**.

- **Chaque séance** a une leçon élève et une fiche de séance enseignant ; chaque séquence a ses six onglets (Programme, Leçons, Fiches, S'exercer, Réviser, Évaluer).
- **Illustrations interactives** dans les 45 séances de mathématiques et les 32 séances de sciences, avec deux défis ludiques chacune : nouveaux outils du cycle 4 (carrés de Pythagore et réciproque, échelle des puissances, cosinus dans un triangle qui grandit, double distributivité en rectangles, translation sur quadrillage, trois pyramides pour un prisme, loi d'Ohm avec ampèremètre et graphique, médiane), en plus des outils du CM2 et du 5e.
- **Vrais sujets d'évaluation** pour chaque séquence notée (43 épreuves, 172 parties), avec leur **corrigé** : textes et documents d'entraînement, exercices chiffrés, questions de cours et consignes d'écriture.
- **Impression** de tous les documents (leçons, fiches, exercices, sujets et corrigés, cartes, livret), comme au CM1, au CM2 et en 5e.
- **Révisions** : l'ancien parcours de compétences de 4e reste disponible à l'adresse `4e/revisions/` (lien « Révisions » de la carte 4e).

---

### Cycle 4 : 3e (Cap 3e, préparation au brevet)
*Âge indicatif : 14–15 ans · mêmes 11 disciplines qu'en 4e.*

Le module 3e suit le même modèle avec le programme complet de troisième (`docs/CURRICULUM_3E.md`) : **53 séquences et 168 séances**, dont une séquence de **méthodes du brevet** en français (répondre en citant, analyser une image, rédiger), un **brevet blanc** de français, l'**oral du brevet** en éducation musicale et histoire des arts, et des sujets de type brevet en mathématiques, sciences et histoire-géographie.

- **Illustrations interactives** dans les 43 séances de mathématiques et les 36 séances de sciences : configuration de Thalès (triangles emboîtés et papillon), fonctions affines et carrés avec tableau de valeurs, trigonométrie (SOH CAH TOA), rotations et homothéties sur quadrillage, arbres de probabilités avec ou sans remise, identités remarquables en rectangles, puissance électrique…
- **Sujets et corrigés** pour les 47 séquences évaluées (188 parties) (chaque partie a son énoncé complet et son corrigé).
- **Révisions** : l'ancien parcours de compétences de 3e reste à l'adresse `3e/revisions/`.

Le contenu a été rédigé à partir des programmes du cycle 4 : un enseignant doit le relire au regard du Bulletin officiel en vigueur (dates, chiffres, numéros d'aide).

---

### Lycée : Seconde, Première, Terminale (Cap Lycée)
*Âge indicatif : 15–18 ans · 15 matières générales et de spécialité.*

- **Accès direct au programme de Seconde (2nde) :** Depuis le Hub central, le raccourci **« Seconde (2nde) ➔ »** ouvre directement le programme de Seconde. Un bandeau dédié sur l'accueil donne accès en 1 clic aux chapitres complets de chaque matière (*Français*, *Mathématiques*, *Histoire-Géo*, *Physique-Chimie*, *SVT*, *SES*, *SNT*, *Anglais*).
- **34 cours magistraux complets :** 6 à 8 chapitres approfondis par matière, formules mathématiques et scientifiques, définitions rigoureuses, schémas vectoriels SVG interactifs.
- **La méthode en 5 étapes pour chaque cours :**
  1. *Programme :* Carte mentale des notions et auto-évaluation du niveau de maîtrise.
  2. *Comprendre :* Explications approfondies, liens interdisciplinaires et pistes de recherche.
  3. *S'exercer :* Exercices d'application avec solutions détaillées et quiz de chapitre.
  4. *Réviser :* Flashcards mémorisées selon le système de boîtes de Leitner (1, 3, 7, 14 et 30 jours) et fiches de synthèse imprimables.
  5. *Évaluer :* Épreuves blanches minutées conformes aux critères du Baccalauréat.
- **Outils transversaux avancés :**
  - Moteur de recherche plein texte sur l'ensemble des cours du lycée.
  - Carnet de recherche & vérificateur de fiabilité des sources documentaires.
  - Planificateur de révisions personnalisé avec compte à rebours jusqu'aux épreuves du Bac.
  - Atelier de préparation au **Grand Oral**.
  - Boîte à outils : calculatrice scientifique et minuteur de travail Pomodoro (25 min / 5 min).
- **Mode Enseignant & Codes Partagés :**
  - Les enseignants peuvent créer des classes et suivre les résultats de leurs élèves grâce à un code de partage.
- **Impression papier :** chaque cours s'imprime au format A4 pour travailler sans écran. Les boutons 🖨️ des onglets ouvrent un aperçu, en **version élève** ou **avec corrigé** : un chapitre ou tout le cours (exemples résolus, vocabulaire, quiz à cocher et son corrigé), la feuille d'exercices (lignes de réponse, corrigé sur une page séparée), l'examen blanc (sujet avec barème ; grille critériée sur une page séparée), les cartes de révision à découper, et un livret complet du cours. On imprime ou on enregistre en PDF depuis la fenêtre d'impression ; Échap ferme l'aperçu.
- **Examens blancs complets :** chaque cours a un vrai sujet d'examen blanc (énoncés détaillés, textes et transcriptions d'écoute pour les langues) et son corrigé. L'onglet Évaluer affiche le sujet détaillé et le corrigé à ouvrir après l'épreuve ; la version imprimée « Sujet + grille » ajoute le corrigé partie par partie.

---

### Le Lecteur Universel de Compétences

Pour les niveaux en parcours de compétences (CE1, CE2, 6e, et les révisions de 4e et 3e), la navigation suit une structure simple et claire :

```
[ ← Toutes les compétences ]
Mathématiques · Géométrie
Théorème de Pythagore (Acquise)
Avant : Triangle rectangle · Puissances

[ Contenu de la leçon : Définition, Exemple, Attention ]

[ S'exercer (6 questions) ]
```

1. **La Carte des Compétences :** Les compétences sont catégorisées par matière. Chaque compétence affiche son statut :
   - *À découvrir :* La notion n'a pas encore été abordée.
   - *Prérequis à revoir :* Des notions préliminaires doivent être maîtrisées d'abord.
   - *En cours :* En phase d'apprentissage.
   - *À réviser :* La date de rappel mémoriel est atteinte.
   - *Acquise :* La compétence est validée et solidement mémorisée.
2. **Leçon & Fiches pratiques :** Présentation claire avec définitions, astuces et exemples types.
3. **Session d'entraînement :** Questions à choix multiples, réponses libres numériques ou rédactions courtes.
4. **Bouton « Réviser » :** Rassemble en un clic toutes les notions qui ont besoin d'être consolidées aujourd'hui.

---

## 6. Système Audio & Dictée vocale

L'écoute vocale joue un rôle central dans l'apprentissage de la lecture (CP) et l'orthographe (dictées de CM2 et 5e).

### Safari CP (Voix neuronale ultra-réaliste)
- Le module CP inclut des packs audio haute fidélité pré-enregistrés avec une voix de synthèse neuronale en français.
- Pour entendre ces voix : utilisez l'application servie sur un serveur local (`http://localhost:8080`) ou en ligne. Si l'application est ouverte directement en double-cliquant sur le fichier HTML, le navigateur basculera automatiquement sur la voix de synthèse intégrée à votre appareil.

### Dictées de CM2 et 5e (Web Speech API)
- Les dictées utilisent le moteur vocal natif de votre système d'exploitation.
- **Contrôles de lecture :** Vous pouvez régler le débit de parole (Normal ou Lent) et mettre la lecture en pause pour laisser à l'élève le temps d'écrire.
- **Correction intelligente :** Le système compare chaque mot écrit avec le modèle attendu. Les erreurs d'accord, de ponctuation ou d'omission sont surlignées en couleur sans pénaliser arbitrairement l'élève.

---

## 7. Répétition espacée & Méthode de travail

Kalan Nafa s'appuie sur les sciences cognitives et le modèle de la **courbe de l'oubli d'Ebbinghaus** à travers un système de répétition espacée (SRS) automatisé :

```
[ Nouvelle notion ] 
        │ (Validation)
        ▼
   [ Boîte 1 ] ──> Révision à J+1 (le lendemain)
        │ (Validation)
        ▼
   [ Boîte 2 ] ──> Révision à J+3 (3 jours plus tard)
        │ (Validation)
        ▼
   [ Boîte 3 ] ──> Révision à J+7 (1 semaine)
        │ (Validation)
        ▼
   [ Boîte 4 ] ──> Révision à J+14 (2 semaines)
        │ (Validation)
        ▼
   [ Boîte 5 ] ──> Révision à J+30 (1 mois) ──> [ Compétence Acquise ]
```

- **Si l'élève réussit :** La notion avance dans la boîte suivante et s'espace dans le temps.
- **En cas d'erreur :** La notion revient en Boîte 1 pour être immédiatement retravaillée le lendemain.
- **Recommandation quotidienne :** 15 à 30 minutes de travail régulier par jour sont bien plus efficaces que plusieurs heures consécutives une seule fois par semaine !

---

## 8. Confidentialité, RGPD & Sauvegardes

### Où sont stockées les données ?
Toutes les données de progression sont stockées exclusivement dans la mémoire locale de votre navigateur Web (`localStorage`). 

### Comment changer d'ordinateur ou de tablette sans perdre les progrès ?
1. Rendez-vous dans l'**Espace Famille**.
2. Déverrouillez l'Espace Parent avec votre code PIN.
3. Cliquez sur **« Télécharger les données (JSON) »**. Un fichier nommé `kalan-nafa-donnees.json` est enregistré sur votre ordinateur.
4. Ce fichier contient l'historique complet de tous vos enfants et peut être conservé comme sauvegarde sécurisée.

### Suppression définitive
À tout moment, vous pouvez cliquer sur **« Supprimer [Prénom] »** dans l'Espace Famille. L'intégralité des données de l'enfant est immédiatement et définitivement effacée de l'appareil.

---

## 9. Foire Aux Questions (FAQ) & Dépannage

### Le son ou la dictée ne fonctionne pas, que faire ?
1. Vérifiez que le volume de votre appareil n'est pas en sourdine.
2. Les navigateurs modernes bloquent souvent le son automatique tant que l'utilisateur n'a pas interagi avec la page : cliquez au préalable sur un bouton pour autoriser l'audio.
3. Assurez-vous d'avoir une voix de synthèse française installée dans les paramètres de votre système d'exploitation (Windows, macOS, iOS ou Android).

### J'ai oublié mon code PIN Parent, comment le réinitialiser ?
Le code PIN est un code de protection local. Si vous l'avez oublié, vous pouvez réinitialiser la clé `kn:v1:acct` dans la console des outils pour développeurs de votre navigateur (`localStorage.removeItem('kn:v1:acct')`), ou bien effacer les données du site dans les paramètres de votre navigateur.

### Mes progrès disparaissent quand je ferme le navigateur ?
Si vos progrès ne sont pas conservés, vérifiez que vous n'êtes pas en **mode de navigation privée** (qui efface la mémoire à la fermeture) et que les paramètres de votre navigateur n'effacent pas automatiquement les cookies et données de site en quittant.

---

*Kalan Nafa est un projet éducatif indépendant dédié à la réussite de tous les élèves. Les programmes scolaires et contenus sont régulièrement mis à jour pour correspondre aux directives du Ministère de l'Éducation Nationale (Bulletin Officiel).*
