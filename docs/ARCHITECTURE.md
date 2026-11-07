# Kalan Nafa — Architectural Blueprint & Technical Specification

> **Version:** 1.0.0  
> **Target Audience:** Core maintainers, platform engineers, curriculum architects, and technical contributors.

---

## 1. Executive Summary & System Vision

**Kalan Nafa** ("The Benefit of Learning") is a unified, offline-first digital learning platform covering the complete French educational curriculum from early primary school through high school graduation (CP to Terminale). 

Historically originating as four independent, disconnected applications (*Safari CP*, *Cahier de vacances CM2*, *Cap 5e Révisions*, and *Cap Lycée*), Kalan Nafa consolidates all educational levels into a **single repository, single build pipeline, single deployment target, and unified navigation hub**.

```
+----------------------------------------------------------------------------------------------------+
|                                    KALAN NAFA UNIFIED HUB                                          |
|                                        (dist/index.html)                                           |
+----------------------------------------------------------------------------------------------------+
       |                                      |                                       |
       v                                      v                                       v
+------------------+                  +------------------+                   +------------------+
|     CYCLE 2      |                  |     CYCLE 3      |                   |  CYCLE 4 & LYCÉE |
|  Apprentissages  |                  |  Consolidation   |                   | Approfondissement|
|  • CP (Safari)   |                  |  • CM1 (Parcours)|                   |  • 5e (Cap 5e)   |
|  • CE1 (Parcours)|                  |  • CM2 (Cahier)  |                   |  • 4e (Parcours) |
|  • CE2 (Parcours)|                  |  • 6e (Parcours) |                   |  • 3e (Brevet)   |
|                  |                  |                  |                   |  • Lycée (Seconde|
|                  |                  |                  |                   |    1ère, Term)   |
+------------------+                  +------------------+                   +------------------+
       |                                      |                                       |
       +--------------------------------------+---------------------------------------+
                                              |
                                              v
                              +-------------------------------+
                              |    ESPACE FAMILLE / PARENT    |
                              |     (dist/famille/index.html) |
                              |   Multi-child learner records |
                              |   PIN protection & GDPR export|
                              +-------------------------------+
```

### Core Design Tenets

1. **Zero Runtime Framework Dependencies:** Pure Vanilla JavaScript (ES5/ES6+ without bundling overhead), CSS3, and HTML5. No React, Vue, Angular, or external UI runtimes.
2. **Offline-First & Resilient:** Fully functional without an active internet connection. All core application assets, fonts, icons, interactive generators, and content bundles run locally in the browser.
3. **Modular Monolith via Single-Origin Isolation:** Rather than merging conflicting global namespaces into a brittle Single Page Application (SPA), each educational level operates as an independent, isolated HTML document sharing the same origin domain. This ensures strict sandboxing of legacy scripts while permitting cross-application progress reads and unified account storage.
4. **Data-Centric Curriculum (`content/`):** Pedagogical content is formalized as JSON schemas (`kn.schema.json`), separating curriculum content from runtime rendering logic.
5. **Privacy by Design & Child Protection (RGPD / CNIL):** Zero tracking, zero third-party telemetry, zero advertisements. Student progress is stored on the client device by default; optional cloud synchronization requires explicit, revocable parental consent.

---

## 2. High-Level System Architecture & Repository Layout

The repository is structured to cleanly decouple platform engines, level modules, shared content, and build tools:

```
kalan-nafa/
├── build.py                  # Master build script: produces dist/ artifacts
├── package.json              # Developer scripts, test runners, and integrity tools
├── firestore.rules           # Production Firebase security & access rules
├── firebase.json             # Firebase Hosting & distribution configuration
│
├── platform/                 # Core shared platform infrastructure
│   ├── levels.json           # Single source of truth for all 10 grades and cycles
│   ├── hub/                  # Portal homepage (hub.html, hub.css, hub.js)
│   ├── family/               # Multi-child parent dashboard (family.js, template, css)
│   ├── player/               # Universal competency player for schema-based levels
│   ├── schema/               # Formal schema (kn.schema.json) & standalone validator
│   ├── engine/               # Pure algorithmic engines (marking, srs, learner, dashboard)
│   ├── services/             # Client subsystems (storage, accounts, record, sync, audio)
│   └── shared/               # Universal runtime bridges (kn-bridge.js, kn-progress.js)
│
├── content/                  # Curriculum content authored against kn.schema.json
│   ├── cp/                   # 122 skills, worlds, regions, offline sheets
│   ├── ce1/, ce2/, cm1/      # Primary cycle 2 & 3 competencies, lessons, activities
│   ├── cm2/                  # 14-day holiday plan, 29 skills, evaluations, dictations + CURRICULUM.md
│   ├── 6e/, 5e/, 4e/, 3e/    # Middle school (collège) curricula, 240+ exercises
│   └── lycee/                # 34 courses, 262 chapter skills, 2 572 activities
│
├── docs/                     # Technical specifications and official curricula
│   ├── ARCHITECTURE.md       # Platform blueprint and runtime model
│   ├── CURRICULUM_CM2.md     # Full 2026-2027 CM2 curriculum (9 disciplines, 55+ detailed sessions)
│   ├── USER_MANUAL.md        # Comprehensive multi-role user manual
│   └── SCHEMA.md, ...        # Domain contracts and migration roadmap
│
├── modules/                  # Specialized level engines & legacy fixtures
│   ├── cp/                   # Safari CP: audio engine, canvas art, quest generators
│   ├── cm2/                  # CM2: workbook UI, mental maths, dictation diff
│   ├── 5e/                   # 5e: 14-day planner, 20/20 grading system, report generator
│   └── lycee/                # Cap Lycée: course reader, Leitner boxes, Grand Oral
│
├── tools/                    # Content generation, conversion, and packaging scripts
│   ├── convert-5e.js         # Converts legacy 5e data.js to content/5e
│   ├── convert-cm2.js        # Converts legacy CM2 c_*.js to content/cm2
│   ├── convert-lycee.js      # Converts legacy Lycée JSON to content/lycee
│   └── convert-map.js        # Compiles draft curriculum maps into content bundles
│
├── tests/                    # Comprehensive verification and test suites
│   ├── check.js              # Repository sanity, link resolution, and storage checks
│   ├── run-all.js            # Engine, schema, service, and content unit tests
│   └── e2e-*.js              # Headless browser parity & interaction suites
│
└── dist/                     # Target production build output (deployed artifact)
```

---

## 3. Runtime Topology & Origin Isolation

### 3.1 Single-Origin Multi-Document Model

Each grade level lives under `dist/<level>/index.html`. Because all levels are hosted on the same HTTP origin (e.g., `https://kalan-nafa.web.app` or `http://localhost:8080`), they share:
- The same `window.localStorage` partition.
- The same IndexedDB and Web Storage quotas.
- A seamless, fast navigation experience without CORS barriers or cookie isolation.

```
                    https://kalan-nafa.example.com
                                   │
      ┌────────────────────────────┼───────────────────────────┐
      ▼                            ▼                           ▼
/index.html                  /famille/index.html          /<level>/index.html
(Hub Portal)                 (Espace Famille)             (Interactive Player)
- Reads kn_levels.json       - Child accounts             - Inlines kn-bridge.js
- Reads localStorage keys    - PIN code auth (SHA-256)    - Renders curriculum
- Displays progress badges   - Unified progress tables    - Records attempts
- Routes to levels           - Consent & JSON export      - Updates KN.record
```

### 3.2 The Runtime Navigation Bridge (`kn-bridge.js`)

At build time, `build.py` automatically injects `platform/shared/kn-bridge.js` into every level's HTML document immediately before the closing `</body>` tag. The bridge provides two critical capabilities:
1. **Persistent Back Navigation:** Injects a discreet, responsive floating button (`‹ Kalan Nafa`) pinned to the top-left corner, ensuring learners and parents can always return to the Hub without browser UI friction.
2. **Session Memory:** Intercepts page loads and updates `localStorage['kn:v1:last']` with the active level identifier and current timestamp, allowing the Hub to offer a 1-click **"Reprendre" (Resume)** shortcut.

---

## 4. Architectural Subsystems

### 4.1 Schema & Data Contract (`platform/schema/`)

All pedagogical assets conform to `kn.schema.json`, validated by a zero-dependency JSON Schema validator (`validate.js`).

```mermaid
classDiagram
    class Level {
        +String id
        +String cycle
        +String label
        +String mode
        +List~Subject~ subjects
        +Object scoring
    }
    class Skill {
        +String id
        +String subject
        +String title
        +List~String~ prereq
        +Object official
    }
    class Lesson {
        +String id
        +String skill
        +String title
        +List~Block~ blocks
    }
    class Activity {
        +String id
        +String skill
        +String type
        +Object prompt
        +Any answer
    }
    class LearnerRecord {
        +String version
        +String childId
        +Map~String, SkillProgress~ skills
        +Map~String, DayActivity~ days
    }
    Level "1" *-- "many" Skill
    Skill "1" *-- "many" Lesson
    Skill "1" *-- "many" Activity
    LearnerRecord "1" o-- "many" Skill
```

Supported Activity Types:
- `choice`: Single or multi-choice quizzes with randomized option order and pedagogical explanations.
- `typed`: Text or numerical free-input fields with tolerance for accents, whitespace, commas, fractions, and units.
- `fill`: Inline cloze tests (fill-in-the-blanks) with token delimiters.
- `order`: Sequence reordering (chronological events, mathematical steps, sentence syntax).
- `match`: Pairwise association matching (concepts to definitions, translations, formulas).
- `open`: Self-assessed exercises with worked solution disclosures.
- `extension`: Specialized interactive generators (CP clock, number lines, currency checkout, handwriting tracing).

### 4.2 Cognitive & Evaluation Engine (`platform/engine/`)

The engine consists of four decoupled, deterministic pure-JavaScript modules:

1. **`marking.js` (Universal Marking & Normalization):**
   - **Text Normalization:** Strips superfluous whitespace, standardizes punctuation, handles case insensitivity, and normalizes French accents (`é`, `è`, `ê`, `à`).
   - **Mathematical Parser:** Parses decimal commas (`3,5` == `3.5`), Unicode minus signs (`−`), algebraic variable prefixes (`x = 4`), scientific spacing (`1 000`), and rational fractions (`3/4`).
   - **Dictation Scoring:** Implements word-token Levenshtein distance comparing expected words vs pupil transcription, calculating accuracy based on missing, misplaced, or erroneous words rather than mere substring presence.
2. **`srs.js` (Spaced Repetition System):**
   - Implements an optimized Leitner 5-box memory model with geometric review intervals:
     - Box 1: 1 day
     - Box 2: 3 days
     - Box 3: 7 days
     - Box 4: 14 days
     - Box 5: 30 days
   - On correct answer: item advances to next box; due date is calculated using UTC calendar arithmetic.
   - On error: item lapses back to Box 1 for immediate consolidation.
3. **`learner.js` (Learner State Transitions):**
   - Calculates real-time skill state: `locked` (missing prerequisite), `new` (unexplored), `learning` (in progress), `due` (review date reached), or `mastered` (achieved target box and score threshold).
   - Manages day streaks, daily time logged, and total experience points.
   - Handles three-way non-destructive state merges during device synchronization.
4. **`dashboard.js` (Analytical Aggregation):**
   - Summarizes learner progress across subjects, computes average mastery percentages, calculates 7-day rolling study velocity (minutes logged), and highlights "skills to consolidate".

### 4.3 Platform Services Subsystem (`platform/services/`)

```
+-------------------------------------------------------------------------------+
|                             SERVICES INTERFACE                                |
+-------------------------------------------------------------------------------+
      |                   |                     |                    |
      v                   v                     v                    v
+-----------+       +-----------+         +-----------+        +------------+
|  storage  |       | accounts  |         |  record   |        |   audio    |
| Local/Mem |       | Family/PIN|         | Multi-kid |        | Neural TTS |
| Fallback  |       | Consent   |         | Active Kid|        | Web Speech |
+-----------+       +-----------+         +-----------+        +------------+
                          |                     |
                          +----------+----------+
                                     |
                                     v
                           +-------------------+
                           |  sync & firebase  |
                           | Offline-first sync|
                           | Remote Firestore  |
                           +-------------------+
```

- **`storage.js` (`KN.storage`):** Safe abstraction over `window.localStorage` with automatic memory fallback in restricted sandboxes (e.g. Claude Artifacts, private browsing restrictions).
- **`accounts.js` (`KN.accounts`):** 
  - Manages family units (`kn:v1:acct`), parent metadata, and child profiles.
  - Secures parental controls with client-side SHA-256 hashed 4-digit PINs, equipped with exponential retry back-off (brute-force deterrence).
  - Handles GDPR compliance: full JSON data exports and child profile deletion (`erasure`).
- **`record.js` (`KN.record`):**
  - High-level facade invoked by each level player.
  - Automatically identifies the active child profile; writes competency updates to `rec:<childId>`.
  - Ensures sibling learners on a shared tablet maintain separate, distinct records.
- **`audio.js` (`KN.audio`):**
  - High-fidelity dual-pipeline audio playback.
  - First attempts to play pre-rendered neural voice clips (Piper TTS: `fr_FR-upmc-medium`) via Web Audio API.
  - Falls back automatically to the browser's native `speechSynthesis` engine if offline voice clips are absent.
- **`sync.js` & `firebase-remote.js`:**
  - Manages cloud persistence against Firebase Firestore.
  - **Strict Consent Gate:** If parental consent (`consent.sync`) is false, the service terminates immediately; no telemetry or learner data is ever transmitted across the network.
  - When enabled, performs three-way union merges (retains highest scores, union of mastered skills, newest notes).

---

## 5. Dual Level Delivery Models

To honor the proven stability of the original applications while enabling frictionless expansion to new grades, Kalan Nafa operates two level delivery models:

### Model A: Specialized Modules with Adapters (`modules/`)
Used for the four complex, deeply tailored applications:
- **CP (`modules/cp`):** Requires interactive canvas animations, SVG animal companions, gamified camp customizers, and 8 background voice packs (`p1.mp3`–`p8.mp3`).
- **CM2 (`modules/cm2`):** Requires 14-day holiday booklet layout, mental maths engines, and custom dictation diffing.
- **5e (`modules/5e`):** Requires 14-day quarterly revision schedule, 20/20 weighted grading schemes, and HTML report generators.
- **Lycée (`modules/lycee`):** Features 34 course readers, SVG diagrams, Grand Oral workshops, research notebooks, and multi-role teacher/class codes.

*Integration Mechanism:* Each module receives a `legacy-from-content.js` and `kn-glue.js` adapter. These adapt the canonical `content/<level>/bundle.js` into legacy JavaScript globals (`MATHS`, `FR`, `RAW_EXERCISES`, `LYCEE`) while routing student scores directly into the universal `KN.record`.

### Model B: The Universal Generic Player (`platform/player/`)
Used for all standardized competency levels (**CE1, CE2, CM1, 6e, 4e, 3e**):
- Built entirely from data: reads `content/<id>/bundle.js` directly.
- Renders an interactive competency tree organized by discipline.
- Displays structured lesson blocks (definitions, examples, warnings, formulas).
- Runs interactive practice sessions for all 6 standard activity types.
- Powers the daily spaced repetition review queue (`#/review`).
- Requires zero custom module code—adding a new school year is purely a content authoring process.

---

## 6. Build & Assembly Pipeline (`build.py`)

The build system is a single, zero-dependency Python 3 script (`build.py`):

```mermaid
flowchart TD
    A[Content JSON Files & Bundles] --> D[build.py]
    B[Platform Engine & Services] --> D
    C[Module Sources & Templates] --> D
    
    D --> E[Inject kn-bridge.js]
    D --> F[Inline JS/CSS Bundles]
    D --> G[Resolve Asset Paths]
    
    E & F & G --> H[dist/index.html - Hub]
    E & F & G --> I[dist/famille/index.html - Family Space]
    E & F & G --> J[dist/cp/index.html + voice/]
    E & F & G --> K[dist/cm2/index.html]
    E & F & G --> L[dist/5e/index.html]
    E & F & G --> M[dist/lycee/index.html]
    E & F & G --> N[dist/ce1, ce2, cm1, 6e, 4e, 3e/]
```

### Build CLI Commands
```bash
# Build complete distribution (hub, family, all 10 levels, voice packs)
python3 build.py

# Selectively rebuild specific targets for fast iteration
python3 build.py cm2 5e
python3 build.py lycee
python3 build.py cp
```

---

## 7. Security, Privacy & Regulatory Compliance (RGPD)

Kalan Nafa is designed from the ground up for compliance with the European General Data Protection Regulation (GDPR / RGPD) and child protection standards (CNIL, Children's Code, POPIA):

| Requirement | Implementation in Kalan Nafa |
|---|---|
| **Data Minimization** | No real identities required; children are identified solely by a first name or nickname (`nick`). No email, phone number, address, or tracker is collected. |
| **Local-First Default** | Data never leaves the learner's device by default. All progress resides strictly in browser `localStorage`. |
| **Parental Consent Gate** | Cloud synchronization requires an explicit affirmative checkbox from a legal guardian in the Family Space (`consent.sync`). |
| **Parental Access Deterrent** | Family administration and progress dashboards are locked behind a 4-digit PIN with exponential brute-force delay throttling. |
| **Right to Erasure (Art. 17 RGPD)** | Clicking "Supprimer le profil" instantly wipes all local records and queues a deletion order to cloud storage. |
| **Right to Data Portability (Art. 20)** | Parents can export their complete family account and learning records as a human-readable JSON archive at any time. |
| **Firestore Security Rules** | `firestore.rules` enforces that child records (`accounts/{uid}/children/{id}`) can only be written if `consent.sync == true`, and only accessed by authenticated parent owners. |

---

## 8. Verification & Test Strategy

Kalan Nafa maintains a multi-tiered test suite ensuring zero regressions across all legacy and modern modules:

1. **Integrity Checks (`node tests/check.js`):**
   - Validates uniqueness of level IDs and cycle assignments in `platform/levels.json`.
   - Proves no storage key collisions exist across modules.
   - Verifies build output existence and valid injection of `kn-bridge.js`.
   - Confirms all 8 CP neural voice packs are correctly positioned.
2. **Schema & Engine Unit Tests (`node tests/run-all.js`):**
   - Validates all 10 content bundles against `kn.schema.json`.
   - Confirms acyclic prerequisites across competency graphs.
   - Validates marking accuracy against 1,500+ answer variants.
   - Proves mathematical parser tolerance on fractions, decimals, and negative signs.
   - Tests Levenshtein word-error dictation scoring.
   - Tests non-mutating state updates and Leitner SRS date calculations.
   - Proves 100% data parity between legacy files and converted JSON bundles.
3. **End-to-End Browser Tests (Playwright):**
   - Tests multi-child profile switching in `dist/famille/`.
   - Tests quest workflows and voice fallbacks in CP.
   - Validates 14-day holiday plan completions in CM2.
   - Checks 240 exercises and report downloads in 5e.
   - Verifies course navigation and mock exam generation in Lycée.
   - Exercises the generic player on draft levels (`tests/e2e-player.js`).
