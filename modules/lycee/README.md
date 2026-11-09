# Cap Lycée

A single-page web app for French lycée students (Seconde, Première, Terminale). It turns the Word report on the general lycée curriculum into a study tool: understand the programme, research in depth and revise. The interface is in French.

## What is inside

The app holds 34 courses across 15 subjects, taken from the report. Each course has five steps.

1. **Programme.** The framework, the skills to tick off and a map of every notion with a self-rated mastery level.
2. **Comprendre.** The worked illustration, a box for your own explanation, research tracks, cross-subject links and a view of what comes before and after.
3. **S'exercer.** The exercises with corrections and honest self-marking, plus a generated multiple-choice quiz.
4. **Réviser.** Flashcards on Leitner boxes (1, 3, 7, 14 and 30 days), a printable summary sheet and your own cards.
5. **Évaluer.** A timed mock exam from the report and its criteria grid for self-assessment.

Across courses the app offers full-text search over all content, a research notebook with source reliability checks and a bibliography tool, a revision plan that counts back from your exam date, mock exam tables, a progress page, a Grand oral workshop, and a toolbox with a calculator and a 25/5 timer.

Three roles are supported: student, teacher (classes, assignments, class progress) and parent (read-only summary through a code).

## Run it locally

Open `public/index.html` in a browser. Without Firebase, everything is saved in the browser. Sign-in does not work from a `file://` address; serve the folder instead, for example with `python3 -m http.server --directory public`.

## Connect Firebase

1. Create a Firebase project and add a Web app. Copy the `firebaseConfig` object.
2. Enable Authentication with Email/Password, and Google if wanted. Add your domain under Authentication > Settings > Authorised domains.
3. Create a Firestore database and publish `firestore.rules`.
4. Give the app the config in one of three ways: paste it in the Compte page, set `window.LYCEE_FIREBASE_CONFIG` near the top of `index.html`, or deploy to Firebase Hosting on a `*.web.app` address, where it is picked up automatically.
5. Deploy with `firebase use --add` and then `firebase deploy`.

## Data model

| Path | Content | Access |
|---|---|---|
| `users/{uid}` | name, role | owner |
| `states/{uid}` | full learner state as one JSON string | owner |
| `summaries/{uid}` | compact progress summary and `teacherUids` | owner and listed teachers |
| `shared/{code}` | summary for parents; the code is the document id | any signed-in user who knows the code |
| `classes/{id}` and `members/{uid}` | private class record and its students | teacher; student for own record |
| `classPublic/{code}` | class name, teacher, assignments | any signed-in user who knows the code |

Two devices never overwrite each other: on sign-in the app merges local and cloud data (union of progress, highest scores, newest notes).

## Printing

`src/12-print.js` builds printable A4 documents for each course (one chapter or the whole course, the exercise sheet, the mock exam with its criteria grid, flashcards, a full booklet), in a student version or with answer keys, and adds 🖨️ buttons above every course tab. `L.print.open(kind, blockId, chapterId, "eleve" | "prof")` shows the preview; the print stylesheet (end of `style.css`) then prints only the document.

## Mock exams

`src/13-sujets-a.js` and `13-sujets-b.js` give, for every course, the full statement and the answer key of each part of its mock exam (`L.SUJETS`); `13-sujets-c.js` makes `L.examParts()` return them and adds the detailed subject and its answer key to the « Évaluer » tab. Listening tasks give the transcript to read aloud; literary and philosophical extracts are public domain, other texts are written for the exercise.

## Limits to know

- A user chooses the teacher role at sign-up. For production use, grant the role through custom claims or an admin step and check it in the rules.
- Class and parent codes act as shared secrets. They suit a school setting but are not strong security.
- Quiz questions and flashcards are generated from the report text. They test recall of the programme, not deeper understanding, so teachers should add their own material.
- The mock exams are outlines. The report itself says teachers must complete them with documents and a detailed mark scheme.
- Verify programmes, hours and coefficients against the official Bulletin officiel before relying on them.

## Version 2: detailed courses

Each of the 34 programme blocks now has a **Cours** tab: 6 to 8 chapters with definitions, explanations, formulas, worked examples with full solutions, common mistakes, SVG diagrams, a chapter quiz and a glossary. The glossary entries become flashcards, chapter questions join the quiz pool, and all text is searchable. Reading and quiz results count towards mastery and sync through Firebase.

The courses live in `tools/content/*.json` (format in `tools/CONTENT_SPEC.md`). Diagrams are described as data and drawn by `tools/src/10-figures-*.js`. To edit:

```
cd tools
python3 validate.py          # checks the course files
python3 build.py ../public/index.html
```

Content was written from the official programmes and the author's subject knowledge. Most programme pages could not be opened in full during writing, so check facts, dates and lists of set works (for example the French literature list) against the current Bulletin officiel before relying on them.

## Vector lessons (Seconde, Première, Terminale)

Mathematics has eleven chapters on vectors, built from `docs/Dossier_Vecteurs_Lycee.pdf`: five in Seconde (notion and translation; sum, Chasles and product by a real; coordinates; collinearity and determinant; alignment, parallelism and equations of lines), three in Première (scalar product: definitions; angles, orthogonality and Al-Kashi; normal vector, lines and circles) and three in Terminale (vectors of space; lines and planes; scalar product, orthogonality and planes). For self-study they add three kinds of interactive block: manipulations with draggable points or a rotating 3D figure (`lab`), exercises checked in the page with hints (`try`) and unlimited generated exercises with step-by-step corrections (`drill`). See `legacy/CONTENT_SPEC.md`.

## Update the content

The curriculum lives in `tools/blocks.json` and `tools/general.json`, generated from the Word file. To regenerate after editing the report:

```
cd tools
python3 parse.py path/to/report.docx
python3 build.py ../public/index.html
```

`parse.py` needs `python-docx`. The code in `tools/src` is plain JavaScript with no build step beyond `build.py`, which inlines everything into one HTML file.
