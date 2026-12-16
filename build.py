#!/usr/bin/env python3
"""Kalan Nafa: build the hub and every level module into dist/.

Usage:  python3 build.py            (all)
        python3 build.py cm2 5e     (selected modules, plus hub)
Output: dist/index.html (hub), dist/<level>/index.html, dist/cp/voice/*.mp3
"""
import base64, json, pathlib, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent
MOD, PLAT, DIST = ROOT / 'modules', ROOT / 'platform', ROOT / 'dist'
BRIDGE = (PLAT / 'shared' / 'kn-bridge.js').read_text(encoding='utf-8')
BRIDGE_TAG = '<script>\n' + BRIDGE + '\n</script>\n'

def rd(p): return pathlib.Path(p).read_text(encoding='utf-8')
def wr(p, s):
    p = pathlib.Path(p); p.parent.mkdir(parents=True, exist_ok=True); p.write_text(s, encoding='utf-8')
def inject(html):
    """Insert the bridge before </body>; append if there is none."""
    i = html.rfind('</body>')
    return html[:i] + BRIDGE_TAG + html[i:] if i >= 0 else html + BRIDGE_TAG
def doc(head, body, lang='fr'):
    return ('<!doctype html><html lang="%s"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
            '%s</head><body>%s</body></html>') % (lang, head, body)

def build_cp():
    m = MOD / 'cp'
    pre = [rd(PLAT / 'engine' / f) for f in ('srs.js', 'marking.js', 'learner.js')]
    pre += [rd(PLAT / 'services' / f) for f in ('storage.js', 'sync.js', 'accounts.js', 'record.js')]
    pre += [rd(ROOT / 'content/cp/bundle.js')] + [rd(m / 'src' / f) for f in ('legacy-from-content.js', 'legacy-globals.js', 'kn-glue.js')]
    js = ('content.js content2.js gen.js genfr.js genma.js glyphs.js nodes.js engine.js art.js act.js '
          'voicekey.js ui_core.js voice.js courses_fr.js courses_ma.js courses_hist.js courses_books.js courses_docs.js '
          'ui_views.js profiles_ui.js courses_ui.js ui_parent.js').split()
    head = ('<title>Safari CP</title><meta name="theme-color" content="#e8883a">'
            '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
            '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Andika:wght@400;700&family=Baloo+2:wght@500;600;700&family=Caveat:wght@600&display=swap">'
            '<style>:root{color-scheme:light}body{margin:0}img{max-width:100%}[hidden]{display:none!important}\n'
            + rd(m / 'src/style.css') + '\n' + rd(m / 'src/app.css') + '</style>')
    vd = rd(m / 'assets/voicedata.js') + '\n' if (m / 'assets/voicedata.js').exists() else ''
    body = ('<div id="app"></div><script>' + '\n'.join(pre) + '\n' + vd + '\n'.join(rd(m / 'src' / f) for f in js)
            + '\nKNcp.init();voiceInit();startApp();</script>')
    wr(DIST / 'cp/index.html', inject(doc(head, body)))
    vdir = m / 'assets/voice'
    if vdir.exists():
        shutil.copytree(vdir, DIST / 'cp/voice', dirs_exist_ok=True)

CM2_CURRICULUM = ('_core', 'fr1', 'fr2', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'emc', 'lv-art', 'eps', 'exams')

def build_cm2():
    m = MOD / 'cm2'
    t = rd(m / 'src/template.html')
    parts = [rd(PLAT / 'engine' / f) for f in ('srs.js', 'marking.js', 'learner.js')]
    parts += [rd(PLAT / 'services' / f) for f in ('storage.js', 'sync.js', 'accounts.js', 'record.js')]
    bundle = rd(ROOT / 'content/cm2/bundle.js')
    # Curriculum: one file per discipline, loaded in the order of the official progression (docs/CURRICULUM_CM2.md).
    cur = [rd(PLAT / 'curriculum/core.js')] + [rd(m / 'src/curriculum' / (f + '.js')) for f in CM2_CURRICULUM]
    parts += [bundle] + [rd(m / 'src' / f) for f in ('legacy-from-content.js', 'legacy-globals.js', 'kn-glue.js')] + cur + [rd(m / 'src/cap-tools.js'), rd(m / 'src/problems_data.js'), rd(m / 'src/viz.js'), rd(m / 'src/viz-sc.js'), rd(m / 'src/app.js')]
    js = '\n'.join(parts)
    if '</script' in js.lower(): sys.exit('cm2: a script contains "</script"; escape it in the source')
    frag = t.replace('/*STYLE*/', rd(m / 'src/style.css')).replace('/*SCRIPT*/', js)
    # The fragment starts with <title>/<meta>/<link>/<style> then body markup; split at the first <div.
    i = frag.index('<div class="wrap">')
    wr(DIST / 'cm2/index.html', inject(doc(frag[:i], frag[i:])))

C5_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'lv-art', 'exams')

def build_5e():
    """5e: the full programme (modules/5e/src/curriculum) in the CM2 application shell, and the earlier 14-day revision
    workbook (modules/5e/index.html + js/ + css/) kept at dist/5e/revisions/."""
    m, out = MOD / '5e', DIST / '5e'
    shutil.rmtree(out, ignore_errors=True)   # never ship files from an earlier build
    # Revision workbook. copyfile (not copytree) so the files get default permissions: a source file with mode 600 would
    # otherwise be copied as 600 and nginx would answer 403.
    for d in ('css', 'js'):
        for f in (m / d).glob('*'):
            (out / 'revisions' / d).mkdir(parents=True, exist_ok=True); shutil.copyfile(f, out / 'revisions' / d / f.name)
    for sub in ('engine', 'services'):
        for f in (PLAT / sub).glob('*.js'):
            if not f.name.startswith('index'):
                (DIST / 'kn' / sub).mkdir(parents=True, exist_ok=True); shutil.copyfile(f, DIST / 'kn' / sub / f.name)
    (DIST / 'content/5e').mkdir(parents=True, exist_ok=True)
    shutil.copyfile(ROOT / 'content/5e/bundle.js', DIST / 'content/5e/bundle.js')
    html = rd(m / 'index.html').replace('../../platform/', '../../kn/').replace('../../content/', '../../content/')
    html = html.replace('<b>Cap 5e Révisions</b>', '<b>Cap 5e Révisions</b> <a href="../" style="font-size:.8rem">← Programme complet</a>')
    wr(out / 'revisions/index.html', inject(html))
    # Full programme, same shell as CM2 (modules/cm2/src/app.js) configured by window.KN_APP.
    build_shell('5e', 'Cap 5e', C5_CURRICULUM, ["{ level: '5e', label: '5e', cahier: false, problems: false, cycle: 4, ls: 'cap-5e-v1', lsRole: 'cap-5e-role',"
        " doc: 'docs/CURRICULUM_5E.md', tagline: 'Cycle 4 · le programme complet de cinquième' }"], [MOD / '5e/src/viz-5e.js'])

C6_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'lv-art', 'exams')

def build_6e():
    """6e: the full programme (modules/6e/src/curriculum) in the CM2 application shell, and the revision player kept at dist/6e/revisions/."""
    shutil.rmtree(DIST / '6e', ignore_errors=True)
    build_player('6e', '#2563a8', 'revisions')
    build_shell('6e', 'Cap 6e', C6_CURRICULUM, ["{ level: '6e', label: '6e', cahier: false, problems: false, cycle: 3, ls: 'cap-6e-v1', lsRole: 'cap-6e-role',"
        " doc: 'docs/CURRICULUM_6E.md', tagline: 'Cycle 3 · le programme complet de sixième' }"], [MOD / '5e/src/viz-5e.js', MOD / '6e/src/viz-6e.js'])

CM1_CURRICULUM = ('_core', 'fr1', 'fr2', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'lv-art', 'exams')

def build_cm1():
    """CM1: the full programme (modules/cm1/src/curriculum) in the CM2 application shell, with the CM1 problem workshop."""
    shutil.rmtree(DIST / 'cm1', ignore_errors=True)
    build_shell('cm1', 'Cap CM1', CM1_CURRICULUM, ["{ level: 'cm1', label: 'CM1', cahier: false, problems: true, cycle: 3, ls: 'cap-cm1-v1', lsRole: 'cap-cm1-role',"
        " doc: 'docs/CURRICULUM_CM1.md', tagline: 'Cycle 3 · le programme complet de CM1' }"], [MOD / 'cm2/src/problems_data.js'])

C4_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'lv-art', 'exams', 'exams-b')

def build_full(level, files, accent, cycle, tagline, extra):
    """A level with its full programme (modules/<level>/src/curriculum) in the CM2 application shell, and the generic
    revision player (content/<level>) kept at dist/<level>/revisions/."""
    shutil.rmtree(DIST / level, ignore_errors=True)
    build_player(level, accent, 'revisions')
    label = level.upper() if level.startswith('c') else level
    build_shell(level, 'Cap ' + label, files, ["{ level: '" + level + "', label: '" + label + "', cahier: false, problems: false, cycle: " + str(cycle) + ", ls: 'cap-" + level + "-v1', lsRole: 'cap-" + level + "-role',"
        " doc: 'docs/CURRICULUM_" + level.upper() + ".md', tagline: '" + tagline + "' }"], extra)

def build_cycle4(level, files, accent):
    """4e / 3e: full programme with the 5e and cycle 4 widget packs, revision player at dist/<level>/revisions/."""
    names = {'4e': 'quatrième', '3e': 'troisième'}
    build_full(level, files, accent, 4, 'Cycle 4 · le programme complet de ' + names[level], [MOD / '5e/src/viz-5e.js', MOD / '4e/src/viz-c4.js'])

CE1_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'qm', 'autres', 'viz')

def build_ce1(): build_full('ce1', CE1_CURRICULUM, '#d9822b', 2, 'Cycle 2 · le programme complet de CE1', [])

CE2_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'qm', 'autres', 'viz')

def build_ce2(): build_full('ce2', CE2_CURRICULUM, '#e07a5f', 2, 'Cycle 2 · le programme complet de CE2', [])

def build_4e(): build_cycle4('4e', C4_CURRICULUM, '#7c4fc0')

C3_CURRICULUM = ('_core', 'fr', 'ma1', 'ma2', 'ma-viz', 'sc', 'sc-viz', 'hg', 'lv-art')

def build_3e(): build_cycle4('3e', C3_CURRICULUM, '#8a4fb8')

def build_shell(level, title, files, app_cfg, extra):
    """A level page built on the CM2 shell: shared engine and services, the level's curriculum files (in order), the CM2
    toolbox and widgets, any extra scripts, then modules/cm2/src/app.js. Writes dist/<level>/index.html."""
    c2 = MOD / 'cm2' / 'src'
    cfg = ('window.KN_APP = ' + ''.join(app_cfg) + ';\n'
           'var MATHS = {}, FR = {}, EVAL = {}, DICTEE = {}, KN_SKILL_LESSON = {};   /* no 14-day workbook on this page */')
    parts = [rd(PLAT / 'engine' / f) for f in ('srs.js', 'marking.js', 'learner.js')]
    parts += [rd(PLAT / 'services' / f) for f in ('storage.js', 'sync.js', 'accounts.js', 'record.js')]
    parts += [cfg, rd(PLAT / 'curriculum/core.js')] + [rd(MOD / level / 'src/curriculum' / (f + '.js')) for f in files]
    parts += [rd(c2 / 'cap-tools.js')] + [rd(x) for x in extra if x.name == 'problems_data.js']
    parts += [rd(c2 / 'viz.js'), rd(c2 / 'viz-sc.js')] + [rd(x) for x in extra if x.name != 'problems_data.js'] + [rd(c2 / 'app.js')]
    js = '\n'.join(parts)
    if '</script' in js.lower(): sys.exit(level + ': a script contains "</script"; escape it in the source')
    t = rd(c2 / 'template.html').replace('<title>Cahier de vacances CM2</title>', '<title>' + title + '</title>')
    frag = t.replace('/*STYLE*/', rd(c2 / 'style.css')).replace('/*SCRIPT*/', js)
    i = frag.index('<div class="wrap">')
    wr(DIST / level / 'index.html', inject(doc(frag[:i], frag[i:])))

def build_lycee():
    m = MOD / 'lycee'
    t = rd(m / 'src/template.html')
    parts = [rd(PLAT / 'engine' / f) for f in ('srs.js', 'marking.js', 'learner.js')]
    parts += [rd(PLAT / 'services' / f) for f in ('storage.js', 'sync.js', 'accounts.js', 'record.js')]
    parts += [rd(ROOT / 'content/lycee/bundle.js')] + [rd(m / 'src' / f) for f in ('legacy-from-content.js', 'legacy-globals.js')]
    parts += [rd(p) for p in sorted((m / 'src').glob('[01]*.js'))] + [rd(m / 'src/kn-glue.js')]
    js = '\n'.join(parts)
    if '</script' in js.lower(): sys.exit('lycee: a script contains "</script"; escape it in the content')
    fav = 'data:image/svg+xml;base64,' + base64.b64encode(rd(m / 'src/favicon.svg').encode()).decode()
    html = t.replace('/*FAVICON*/', fav).replace('/*STYLE*/', rd(m / 'src/style.css')).replace('/*SCRIPT*/', js)
    wr(DIST / 'lycee/index.html', inject(html))

def build_cahier2nde():
    """Cahier de vacances de mathématiques en 2nde : 2 semestres × 20 jours × 10 exercices, générés et corrigés par code
    (modules/cahier-2nde/src, ordre des fichiers dans manifest.json). Page autonome : dist/cahier-2nde/index.html."""
    m = MOD / 'cahier-2nde' / 'src'
    files = json.loads(rd(m / 'manifest.json')) + ['app.js']
    js = '\n;\n'.join(rd(m / f) for f in files)
    if '</script' in js.lower(): sys.exit('cahier-2nde: a script contains "</script"')
    wr(DIST / 'cahier-2nde/index.html', inject(rd(m / 'template.html').replace('/*STYLE*/', rd(m / 'style.css')).replace('/*SCRIPT*/', js)))

def build_player(lid, accent, sub=''):
    """Generic level page: any level that has content/<id>/ and no module of its own. With sub='revisions' it is written to
    dist/<id>/revisions/ (the revision player kept next to a full-programme page)."""
    f = PLAT / 'player'; c = ROOT / 'content' / lid
    cfg = json.loads(rd(c / 'level.json'))
    libs = [rd(PLAT / 'engine' / x) for x in ('srs.js', 'marking.js', 'learner.js')]
    libs += [rd(PLAT / 'services' / x) for x in ('storage.js', 'sync.js', 'accounts.js', 'record.js')]
    js = '\n'.join(libs + [rd(c / 'bundle.js'), rd(f / 'player.js')])
    if '</script' in js.lower(): sys.exit('player %s: a script contains "</script"' % lid)
    html = (rd(f / 'template.html').replace('/*STYLE*/', rd(f / 'player.css')).replace('/*TITLE*/', 'Kalan Nafa · ' + cfg['label'])
            .replace('/*ACCENT*/', accent).replace('/*SCRIPT*/', js))
    if sub: html = html.replace('<header class="top"><div class="wrap">', '<header class="top"><div class="wrap"><a href="../" style="font-size:.85rem;margin-right:.6rem">← Programme complet</a>', 1)
    wr(DIST / lid / sub / 'index.html', inject(html))

def build_family():
    f = PLAT / 'family'
    levels = json.loads(rd(PLAT / 'levels.json'))
    idx = {}
    for lv in levels['levels']:
        c = ROOT / 'content' / lv['id']
        if lv.get('status') != 'ready' or not (c / 'skills.json').exists(): continue
        cfg = json.loads(rd(c / 'level.json')); subj = {x['id']: x['name'] for x in cfg['subjects']}
        idx[lv['id']] = {'label': lv['label'], 'subjects': subj,
                         'skills': [{'id': k['id'], 'subject': k['subject'], 'title': k['title'], 'prereq': k.get('prereq', [])} for k in json.loads(rd(c / 'skills.json'))]}
    libs = [rd(PLAT / 'engine' / x) for x in ('srs.js', 'learner.js', 'dashboard.js')] + [rd(PLAT / 'services' / x) for x in ('storage.js', 'sync.js', 'accounts.js')]
    js = '\n'.join(libs)
    if '</script' in js.lower(): sys.exit('family: a script contains "</script"')
    html = (rd(f / 'template.html').replace('/*STYLE*/', rd(f / 'family.css'))
            .replace('/*LEVELS*/', json.dumps(levels, ensure_ascii=False).replace('</', '<\\/'))
            .replace('/*SKILLS*/', json.dumps(idx, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
            .replace('/*LIBS*/', js).replace('/*SCRIPT*/', rd(f / 'family.js')))
    wr(DIST / 'famille/index.html', inject(html))

CAN_DIR = ROOT / 'course aux nombres'

def can_index():
    """Official « course aux nombres » papers found in CAN_DIR, classified from their file names:
    level (CP to 2nde), year, round (épreuve 1 / 2, finale, champions) and language (English versions)."""
    import re, unicodedata
    out = []
    if not CAN_DIR.exists(): return out
    LEVELS = [('cp', r'\bCP\b'), ('cm1', r'\bCM1\b'), ('cm2', r'\bCM2\b'), ('6e', r'\b6(EME|E|TH)\b'), ('5e', r'\b5(EME|E|TH)\b'),
              ('4e', r'\b4(EME|E|TH)\b'), ('3e', r'\b3(EME|E|RD)\b'), ('2nde', r'\b2NDE\b')]
    ROUNDS = [('E1', 'Épreuve 1', 1), ('E2', 'Épreuve 2', 2), ('FINALE', 'Finale', 3), ('CHAMPIONS', 'Champions', 4)]
    for f in sorted(CAN_DIR.glob('*.pdf')):
        name = f.stem.upper().replace('_', ' ')
        lv = next((k for k, rx in LEVELS if re.search(rx, name)), None)
        if not lv: continue
        y = re.search(r'20\d\d', name)
        rd_ = next((r for r in ROUNDS if re.search(r'\b' + r[0] + r'\b', name)), ('', 'Sujet', 9))
        en = bool(re.search(r'ENGLISH|ANGLAIS', name))
        slug = unicodedata.normalize('NFKD', f.stem).encode('ascii', 'ignore').decode().lower()
        slug = re.sub(r'[^a-z0-9]+', '-', slug).strip('-') + '.pdf'
        out.append({'file': slug, 'src': f.name, 'level': lv, 'year': int(y.group(0)) if y else 0, 'order': rd_[2], 'lang': 'en' if en else 'fr',
                    'title': 'CAN ' + (y.group(0) if y else '') + ' · ' + rd_[1] + (' (version anglaise)' if en else '')})
    return out

def build_can():
    """Course aux nombres: one page for every level (dist/can/#<level>), with the official papers and original training."""
    c = PLAT / 'can'; out = DIST / 'can'
    shutil.rmtree(out, ignore_errors=True)
    idx = can_index()
    (out / 'sujets').mkdir(parents=True, exist_ok=True)
    for s in idx:
        shutil.copyfile(CAN_DIR / s['src'], out / 'sujets' / s['file'])
    meta = [{k: v for k, v in s.items() if k != 'src'} for s in idx]
    js = rd(c / 'gen.js') + '\n' + rd(c / 'can.js')
    if '</script' in js.lower(): sys.exit('can: a script contains "</script"')
    html = (rd(c / 'template.html').replace('/*STYLE*/', rd(c / 'can.css'))
            .replace('/*SUJETS*/', json.dumps(meta, ensure_ascii=False).replace('</', '<\\/'))
            .replace('/*GEN*/', '').replace('/*SCRIPT*/', js))
    wr(out / 'index.html', inject(html))

def build_account():
    """Account page (dist/compte/): sign in, sign up and dashboards for pupils, parents, teachers and administrators.
    Talks to the account server (server/) through /api/v1; without it the page explains the local mode."""
    a = PLAT / 'account'
    js = '\n'.join([rd(PLAT / 'engine/srs.js'), rd(PLAT / 'engine/learner.js'), rd(PLAT / 'services/auth.js'), rd(a / 'account.js')])
    if '</script' in js.lower(): sys.exit('account: a script contains "</script"')
    wr(DIST / 'compte/index.html', rd(a / 'template.html').replace('/*STYLE*/', rd(a / 'account.css')).replace('/*SCRIPT*/', js))

def write_api_proxy():
    """Netlify (or any static host that reads _redirects): when KN_API_URL is set at build time, forward /api/* to the
    account server running elsewhere, so the browser stays on the site's own address (same-origin cookies)."""
    import os, re
    url = os.environ.get('KN_API_URL', '').strip().rstrip('/')
    if not url: return
    if not re.match(r'^https://[A-Za-z0-9.-]+(:\d+)?$', url): sys.exit('KN_API_URL must look like https://accounts.example.org (no path)')
    wr(DIST / '_redirects', '# Generated by build.py from KN_API_URL: the account server runs on another host.\n/api/*  ' + url + '/api/:splat  200\n')
    print('  _redirects: /api/* -> ' + url)

def build_hub():
    levels = json.loads(rd(PLAT / 'levels.json'))
    t = rd(PLAT / 'hub/template.html')
    html = (t.replace('/*STYLE*/', rd(PLAT / 'hub/hub.css'))
             .replace('/*LEVELS*/', json.dumps(levels, ensure_ascii=False).replace('</', '<\\/'))
             .replace('/*PROGRESS*/', rd(PLAT / 'shared/kn-progress.js'))
             .replace('/*SCRIPT*/', rd(PLAT / 'hub/hub.js')))
    wr(DIST / 'index.html', html)

BUILDERS = {'cp': build_cp, 'ce1': build_ce1, 'ce2': build_ce2, 'cm1': build_cm1, 'cm2': build_cm2, '6e': build_6e, '5e': build_5e, '4e': build_4e, '3e': build_3e, 'lycee': build_lycee, 'cahier-2nde': build_cahier2nde, 'can': build_can, 'compte': build_account}
# Any other level marked ready in levels.json with content/<id>/ is built by the generic player.
for _l in json.loads(rd(PLAT / 'levels.json'))['levels']:
    if _l['status'] == 'ready' and _l['id'] not in BUILDERS and (ROOT / 'content' / _l['id'] / 'bundle.js').exists():
        BUILDERS[_l['id']] = (lambda i=_l['id'], a=_l.get('accent', '#4f6bd8'): build_player(i, a))

if __name__ == '__main__':
    want = sys.argv[1:] or list(BUILDERS)
    for k in want:
        if k not in BUILDERS: sys.exit('unknown module: %s (choose from %s)' % (k, ', '.join(BUILDERS)))
    DIST.mkdir(exist_ok=True)
    for k in want:
        BUILDERS[k](); print('built', k)
    build_hub(); print('built hub')
    build_family(); print('built family')
    write_api_proxy()
    for p in sorted(DIST.glob('*/index.html')) + [DIST / 'index.html']:
        print('  %-22s %7.0f KB' % (p.relative_to(DIST), p.stat().st_size / 1024))
