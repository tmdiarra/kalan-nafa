// Cahier de vacances · Maths 2nde : chaque générateur, chaque jour du calendrier, le correcteur et le HTML construit.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..'), src = path.join(root, 'modules/cahier-2nde/src');
let fail = 0, count = 0;
const ok = (c, m) => { count++; if (!c) { fail++; console.log('FAIL ' + m); } };
const section = t => console.log('· ' + t);

const manifest = JSON.parse(fs.readFileSync(path.join(src, 'manifest.json'), 'utf8'));
const code = manifest.map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n;\n');
const C2 = vm.runInNewContext(code + '\n;C2', { console, Math, Object, Array, JSON, String, Number, parseFloat, parseInt, isFinite, isNaN, Error, RegExp });

const KINDS = ['num', 'frac', 'nums', 'set', 'interval', 'expr', 'choice', 'text', 'open'];
const strip = h => String(h).replace(/<[^>]+>/g, '');
const tagsBalanced = h => ['span', 'sup', 'b', 'i', 'table', 'tr', 'pre', 'svg', 'code', 'em'].every(t => (String(h).match(new RegExp('<' + t + '[\\s>]', 'g')) || []).length === (String(h).match(new RegExp('</' + t + '>', 'g')) || []).length);
const BAD = /NaN|undefined|Infinity|\[object|\bnull\b/;

function reference(ex) {
  switch (ex.kind) {
    case 'num': return String(ex.ans).replace('.', ',');
    case 'frac': return ex.ans.n + '/' + ex.ans.d;
    case 'nums': return '(' + ex.ans.join(' ; ') + ')';
    case 'set': return ex.ans.length ? 'S = {' + ex.ans.join(' ; ') + '}' : '∅';
    case 'interval': return C2.ivStr(ex.ans);
    case 'expr': return ex.ans;
    case 'choice': return String(ex.ans);
    case 'text': return ex.ans[0];
  }
}
function wrong(ex) {
  switch (ex.kind) {
    case 'num': return String(ex.ans + 1.5);
    case 'frac': return ex.ans.n + 1 + '/' + ex.ans.d;
    case 'nums': return '(' + ex.ans.map(v => v + 1).join(';') + ')';
    case 'set': return ex.ans.length ? '{' + ex.ans.map(v => v + 7).join(';') + '}' : '{1}';
    case 'interval': return ex.ans.length ? ']' + (ex.ans[0].lo + 100) + ';' + (ex.ans[0].hi + 101) + '[' : ']1;2[';
    case 'expr': return '(' + ex.ans + ')+1';
    case 'choice': return String((ex.ans + 1) % ex.opts.length);
    case 'text': return 'zzz';
  }
}

section('générateurs : ' + C2.ORDER.length);
const SEEDS = 120;
for (const id of C2.ORDER) {
  for (const lvl of [1, 2, 3]) {
    const seen = new Set(); let bad = 0, firstErr = '';
    for (let s = 0; s < SEEDS; s++) {
      let ex;
      try { ex = C2.build(id, lvl, 'test' + s); } catch (e) { bad++; firstErr = firstErr || 'exception ' + (e.stack || e).toString().split('\n').slice(0, 2).join(' '); continue; }
      const probs = [];
      if (!KINDS.includes(ex.kind)) probs.push('kind ' + ex.kind);
      if (typeof ex.q !== 'string' || ex.q.length < 10) probs.push('q vide');
      if (typeof ex.sol !== 'string' || ex.sol.length < 8) probs.push('correction vide');
      if (typeof ex.show !== 'string') probs.push('show manquant');
      for (const f of ['q', 'sol', 'show']) if (BAD.test(strip(ex[f] || ''))) probs.push(f + ' contient ' + (strip(ex[f]).match(BAD) || [''])[0] + ' : ' + strip(ex[f]).slice(0, 90));
      if (ex.opts && ex.opts.some(o => BAD.test(strip(o)))) probs.push('option invalide');
      if (!tagsBalanced(ex.q) || !tagsBalanced(ex.sol) || !tagsBalanced(ex.show)) probs.push('balises non fermées');
      if (ex.kind === 'choice') { if (new Set(ex.opts).size !== ex.opts.length) probs.push('options en double'); if (!(ex.ans >= 0 && ex.ans < ex.opts.length)) probs.push('index'); }
      if (ex.kind !== 'open' && !probs.length) {
        const r = C2.check(ex, reference(ex));
        if (!r.ok) probs.push('la réponse de référence « ' + reference(ex) + ' » est refusée (' + (r.msg || '') + ')');
        const w = C2.check(ex, wrong(ex));
        if (w.ok) probs.push('une mauvaise réponse « ' + wrong(ex) + ' » est acceptée');
      }
      if (JSON.stringify(ex) !== JSON.stringify(C2.build(id, lvl, 'test' + s))) probs.push('non déterministe');
      if (probs.length) { bad++; firstErr = firstErr || probs.join(' | ') + ' [seed test' + s + ']'; }
      seen.add(ex.q);
    }
    ok(!bad, id + ':' + lvl + ' → ' + bad + '/' + SEEDS + ' exercices défectueux. ' + firstErr);
    const FINITE = { proba_contraire: 3, proba_two_dice: 5, logic_negation: 7, logic_counter: 5, prob_echelle: 5 };   // banques finies par nature
    ok(seen.size >= (FINITE[id] && (id !== 'proba_contraire' || lvl === 3) ? FINITE[id] : 8), id + ':' + lvl + ' → seulement ' + seen.size + ' énoncés différents sur ' + SEEDS + ' graines');
  }
}


/* ---- rendu : on exécute app.js dans un faux DOM et on clique comme un élève ---- */
{
  section('interface (faux DOM)');
  const store = {}, listeners = {}, mk = () => ({ innerHTML: '', dataset: {}, classList: { toggle() {}, add() {} }, focus() {}, replaceWith() {}, style: {} });
  const app = mk(), zone = mk(), els = { app, printzone: zone };
  const doc = { getElementById: id => els[id] || null, querySelectorAll: () => [], querySelector: () => null, createElement: () => mk(), addEventListener: (t, f) => (listeners[t] = listeners[t] || []).push(f) };
  const win = { addEventListener() {}, scrollTo() {}, print() { win.printed = (win.printed || 0) + 1; } };
  const loc = { hash: '#/' };
  const ctx = { document: doc, window: win, location: loc, localStorage: { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; } }, setTimeout: f => f(), Math, JSON, Object, Array, String, Number, parseFloat, parseInt, isFinite, isNaN, Error, RegExp, console };
  vm.createContext(ctx);
  let thrown = null;
  try { vm.runInContext(code + '\n;\n' + fs.readFileSync(path.join(src, 'app.js'), 'utf8'), ctx); } catch (e) { thrown = e; }
  ok(!thrown, 'app.js s’exécute sans erreur : ' + (thrown && thrown.stack));
  ok(/Mon cahier de vacances/.test(app.innerHTML) && (app.innerHTML.match(/class="day[ "]/g) || []).length === 20, 'accueil : 20 jours du semestre 1');
  const click = (act, o) => { const b = { dataset: Object.assign({ act }, o), closest: () => b, textContent: '' }; listeners.click.forEach(f => f({ target: b })); return b; };
  const route = h => { loc.hash = h; };
  // le routage écoute window.hashchange : on relance l'application sur la page voulue
  const run = h => { loc.hash = h; vm.runInContext(fs.readFileSync(path.join(src, 'app.js'), 'utf8'), ctx); };
  for (const id of ['S1-01', 'S1-05', 'S2-12', 'S2-20']) {
    run('#/jour/' + id);
    ok((app.innerHTML.match(/<article class="ex/g) || []).length === 10, id + ' : 10 fiches affichées');
    ok(!/undefined|NaN/.test(app.innerHTML.replace(/<[^>]+>/g, '')), id + ' : aucun « undefined » à l’écran');
  }
  run('#/imprimer'); ok(/Imprimer/.test(app.innerHTML) && /data-act="printsem"/.test(app.innerHTML), 'page Imprimer');
  click('printsem', { v: 'S2', c: '1' });
  ok((zone.innerHTML.match(/class="pd"/g) || []).length === 20 && /Corrigé/.test(zone.innerHTML) && win.printed >= 1, 'impression du semestre 2 : 20 fiches + corrigé');
  click('printsem', { v: 'S1', c: '0' }); ok((zone.innerHTML.match(/class="pd"/g) || []).length === 20 && !/Corrigé/.test(zone.innerHTML), 'impression sans corrigé');
}

if (C2.PLAN) require('./cahier-2nde.plan.js')(C2, ok, section, strip, tagsBalanced, BAD);
console.log(fail ? `\n${fail} échec(s) sur ${count} contrôles` : `\ncahier-2nde : ${count} contrôles réussis`);
process.exit(fail ? 1 : 0);
