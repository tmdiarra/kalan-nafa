import json, base64, re, pathlib, sys
S = pathlib.Path('src')
blocks = json.load(open('blocks.json'))
gen = json.load(open('general.json'))
intro = [v for m, v in gen['extra'] if m.startswith('intro:Avertissement')][0]
data = {'blocks': blocks['blocks'], 'parts': blocks['parts'], 'general': gen['general'], 'intro': intro}
course = {}
files = sys.argv[2:] or sorted(pathlib.Path('content').glob('*.json'))
for f in files:
    course.update(json.load(open(f)))
cj = json.dumps(course, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
dj = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#1e1b4b"/><path d="M64 30 14 54l50 24 50-24z" fill="#f59e0b"/><path d="M34 66v22c0 8 60 8 60 0V66L64 80z" fill="#fff"/><rect x="104" y="56" width="6" height="34" rx="3" fill="#fff"/></svg>'
fav = 'data:image/svg+xml;base64,' + base64.b64encode(svg.encode()).decode()
css = (S / 'style.css').read_text()
js = ''.join('<script>\n' + (S / f).read_text() + '\n</script>\n' for f in sorted(p.name for p in S.glob('[01]*.js')))
html = f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#1e1b4b">
<meta name="description" content="Cap Lycée : comprendre le programme, mener des recherches approfondies et réviser en Seconde, Première et Terminale (lycée général français).">
<title>Cap Lycée · Seconde, Première, Terminale</title>
<link rel="icon" href="{fav}">
<style>
{css}
</style>
</head>
<body>
<a class="skip-link" href="#app">Aller au contenu</a>
<header id="appHeader" class="app-header"></header>
<main id="app" tabindex="-1" aria-live="polite"></main>
<noscript><p style="padding:2rem">Cette application a besoin de JavaScript pour fonctionner.</p></noscript>
<button id="toolsFab" class="btn warn fab" type="button" aria-controls="drawer">🧰 Outils</button>
<aside id="drawer" class="drawer" aria-label="Boîte à outils" aria-hidden="true"></aside>
<div id="toasts" class="toast-zone" aria-live="polite"></div>
<footer class="app-footer no-print">Cap Lycée v2 · cours détaillés rédigés d’après les programmes officiels ; plan d’après le rapport « Lycée général français — volume enrichi par discipline » (21 octobre 2026) · vérifiez toujours les textes officiels (BOEN).</footer>

<!-- ===== Firebase configuration. Paste your web-app config here, or use the Compte page in the app. ===== -->
<script>
window.LYCEE_FIREBASE_CONFIG = {{
  apiKey: "REPLACE_WITH_YOUR_API_KEY",
  authDomain: "REPLACE.firebaseapp.com",
  projectId: "REPLACE",
  storageBucket: "REPLACE.appspot.com",
  messagingSenderId: "REPLACE",
  appId: "REPLACE"
}};
</script>
<!-- ===== Curriculum data (generated from the Word report) ===== -->
<script type="application/json" id="lycee-data">{dj}</script>
<script type="application/json" id="lycee-course">{cj}</script>
{js}<script>
(function () {{ var L = window.LYCEE; L.boot(); }})();
</script>
</body>
</html>
'''
out = sys.argv[1] if len(sys.argv) > 1 else 'index.html'
pathlib.Path(out).write_text(html)
print(len(html)//1024, 'KB')
