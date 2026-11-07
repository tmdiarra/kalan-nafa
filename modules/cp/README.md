# Safari CP – gamified Grade 1 (CP) curriculum app

A single-page, audio-first learning app in French for children aged 6–7. It covers French reading and writing, maths, discovery, emotional education and English. Each child follows a daily 15–20 minute plan of three quests, and can explore courses, books and nursery rhymes at any time.

The app is one HTML file with no framework and no server code. It runs as a Claude Artifact (private page) or from any static web host.

## What is in this package

| Path | Content |
|---|---|
| `src/` | All source: curriculum, content, generators, engine, UI, parent area, courses, voice runtime, CSS |
| `dist/page.html` | Built app for the Artifact tool (no doctype, one inline script) |
| `dist/test.html` | Same app as a full HTML document (open it for tests) |
| `dist/voicedata.js` | Embedded core voice pack and the clip index |
| `dist/voice/p1.mp3` … `p8.mp3` | Voice packs loaded in the background (about 20 MB) |
| `voicedata/` | The 7 inventories of every spoken sentence (`voice_items*.json`) |
| `tools/` | Voice inventory, render and packing scripts |
| `tests/` | Playwright test scripts used during development |
| `build.sh` | Assembles `dist/page.html` and `dist/test.html` |

## Source map (`src/`)

- `curriculum.js`, `curriculum.min.json`: curriculum map (122 steps, 13 worlds, 5 periods).
- `content.js`, `content2.js`, `gen.js`, `genfr.js`, `genma.js`, `glyphs.js`, `nodes.js`: content banks and the item generators (one per step).
- `engine.js`: spaced repetition boxes, mastery model, daily session generator, quest rewards.
- `art.js`: companion animals, camp scene, cosmetics (SVG).
- `act.js`: ten activity types (choice, build, drag, fill, numline, trace, say, clock, pay, arrows).
- `voicekey.js`, `voice.js`: sentence splitting, clip lookup, WebAudio playback, device-voice fallback.
- `ui_core.js`: state, persistence, several-children layer, quest runner.
- `ui_views.js`, `profiles_ui.js`, `courses_ui.js`: child screens (home, map, camp, courses, library, "who is playing?").
- `ui_parent.js`: PIN, dashboard, settings, children, free-book links, demo data.
- `courses_fr.js`, `courses_ma.js`, `courses_docs.js`, `courses_books.js`, `courses_hist.js`: 41 lessons, 14 documentaries, 23 books and 6 rhymes.

## Build

```
bash build.sh
```

Output goes to `dist/`. The build keeps `dist/voicedata.js` and `dist/voice/` as they are.

## Run locally

Serve `dist/` over HTTP so the voice packs can be fetched (`fetch()` does not work from `file://`):

```
cd dist && python3 -m http.server 8000
```

Then open `http://localhost:8000/test.html`. Without a server the app still works; only the background voice packs fail to load and the device voice is used instead.

## Publish as a Claude Artifact

Publish `dist/page.html` with the Artifact tool and pass the eight pack files in the `files` map (`voice/p1.mp3` … `voice/p8.mp3`). The page declares three capabilities: `db`, `user` and `downloads`. Progress then syncs through the artifact database and also stays in the browser (`localStorage`).

## Data model

- `config/shared`: list of children, parent PIN (salted hash), sound and voice settings.
- First child (`k1`): `config/main`, `state/nodes`, `state/game`, `days/<date>`.
- Other children: the same documents under `kids/<id>/`.
- The PIN is a client-side deterrent, not a security boundary.

## Regenerate the voice

The voice uses the Piper neural voices `fr_FR-upmc-medium` (speaker `jessica`) and `en_GB-alba-medium`. Requirements: Python 3, `pip install piper-tts`, `ffmpeg` with libmp3lame, and the two voice models in `voices/`.

1. Inventory the sentences: `node tools/voice_inventory.js` then `node tools/voice_courses2.js` (they write inventories to `voicedata/`; the shipped files are already complete).
2. Render clips: `ITEMS=voicedata/voice_items.json python3 tools/voice_render.py 0 99999` (repeat for each inventory file). Clips go to `voice_clips/`.
3. Pack: `python3 tools/voice_pack.py`, which writes `dist/voicedata.js` and `dist/voice/pN.mp3`, then run `bash build.sh`.

A sentence has a key made by `vKey()` in `voicekey.js`. If you change the splitting rule or any spoken text, regenerate the matching clips. Sentences without a clip fall back to the device voice.

## Tests

The scripts in `tests/` use Playwright (`npm i playwright`). Run them from the repository root, for example `node tests/m3.js` (several children) or `node tests/c1.js` (all courses). Create a `shots/` folder first for screenshots. Several scripts expect the voice packs to be served on port 8777.

## Notes

- Spoken French was synthesised, not recorded by a person. Have a French speaker check the nasal vowels and the letter sounds.
- The books are original texts or traditional tales retold in new words. The free-book links point to third-party sites whose offer can change.
