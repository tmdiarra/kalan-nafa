#!/usr/bin/env node
/* Generates docs/CURRICULUM_<LEVEL>.md from a level's curriculum files (the source of truth), in the load order given in
   build.py. Usage: node tools/curriculum-doc.js 5e   (or cm1, 4e, 3e, ce1, ce2, 6e)
   Section 2 holds the progression table that tests/<level>-curriculum.test.js checks against the data. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const level = process.argv[2];
const ROOT = path.join(__dirname, '..');
const LISTS = { '6e': 'C6_CURRICULUM', '5e': 'C5_CURRICULUM', cm1: 'CM1_CURRICULUM', ce2: 'CE2_CURRICULUM', ce1: 'CE1_CURRICULUM', '4e': 'C4_CURRICULUM', '3e': 'C3_CURRICULUM', ce1: 'CE1_CURRICULUM', ce2: 'CE2_CURRICULUM', '6e': 'C6_CURRICULUM' };   // docs/CURRICULUM_CM2.md is written by hand: never generate it
if (!LISTS[level]) { console.error('usage: node tools/curriculum-doc.js ' + Object.keys(LISTS).join('|')); process.exit(1); }
const order = fs.readFileSync(path.join(ROOT, 'build.py'), 'utf8').match(new RegExp(LISTS[level] + ' = \\(([^)]*)\\)'))[1].match(/'([^']+)'/g).map(x => x.slice(1, -1));
const dir = path.join(ROOT, 'modules', level, 'src/curriculum');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, 'platform/curriculum/core.js'), 'utf8'), ctx);
order.forEach(f => vm.runInContext(fs.readFileSync(path.join(dir, f + '.js'), 'utf8'), ctx, { filename: f + '.js' }));
const C = ctx.KN_CURRICULUM;
const md = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const nCh = C.sequences.reduce((a, s) => a + s.chapters.length, 0);
let o = [];
o.push('# Curriculum ' + C.label + ' · ' + C.version, '');
o.push('> Généré par `node tools/curriculum-doc.js ' + level + '` à partir de `modules/' + level + '/src/curriculum/`. Ne pas modifier à la main : modifier les fichiers de données puis régénérer.', '');
o.push(C.disciplines.length + ' disciplines, ' + C.sequences.length + ' séquences, ' + nCh + ' séances. Chaque séance a une leçon élève et une fiche de séance enseignant (objectifs, prérequis, matériel, déroulement minuté, différenciation, évaluation, trace écrite, vocabulaire).', '');
o.push('## 1. Cadre', '');
o.push('| Discipline | Horaire | Séquences |', '| --- | --- | --- |');
C.disciplines.forEach(d => o.push('| ' + d.icon + ' ' + md(d.name) + ' | ' + md(d.weekly) + ' | ' + md(d.codes) + ' |'));
o.push('', '**Textes de référence** (à vérifier auprès du Bulletin officiel en vigueur) :', '');
C.sources.forEach(s => o.push('- ' + s[0] + ' : ' + s[1]));
o.push('', 'Échelle de maîtrise : ' + C.scale.join(', ') + '.', '');
o.push('## 2. Progression annuelle', '');
o.push('| Code | Séquence | Trimestre | Durée | Séances |', '| --- | --- | --- | --- | --- |');
C.sequences.forEach(s => o.push('| ' + s.id + ' | ' + md(s.short) + ' | T' + s.tri.join('-T') + ' | ' + md(s.weeks) + ' | ' + s.chapters.length + ' |'));
o.push('');
C.disciplines.forEach((d, i) => {
  o.push('## ' + (i + 3) + '. ' + d.name, '');
  C.sequences.filter(s => s.disc === d.id).forEach(s => {
    o.push('### ' + md(s.title), '');
    o.push('- **Période :** ' + md(s.period));
    o.push('- **Enjeu :** ' + md(s.enjeu));
    o.push('- **Compétences :** ' + md(s.exigences));
    o.push('- **Évaluation :** ' + md(s.evaluation));
    if (s.notions.length) o.push('- **Notions :** ' + md(s.notions.join(' ; ')));
    o.push('', '| Séance | Titre | Durée | Objectifs | Interactif |', '| --- | --- | --- | --- | --- |');
    s.chapters.forEach(c => o.push('| ' + c.code + ' | ' + md(c.title) + ' | ' + c.min + ' min | ' + md(c.fiche.obj.join(' ')) + ' | ' + (c.fiche.viz ? md(c.fiche.viz.split('. ')[0]) : '') + ' |'));
    if (s.examen) o.push('', '**' + md(s.examen.title) + '** (' + s.examen.mins + ' min, sur 20) : ' + s.examen.parts.map(p => md(p.part) + ' (' + p.points + ' pts)').join(', ') + '.');
    o.push('');
  });
});
const out = path.join(ROOT, 'docs', 'CURRICULUM_' + level.toUpperCase() + '.md');
fs.writeFileSync(out, o.join('\n'));
console.log('wrote ' + path.relative(ROOT, out) + ' (' + C.sequences.length + ' séquences, ' + nCh + ' séances)');
