# Cap Lycée — course-content authoring spec

Goal: write the detailed course for specific programme blocks, in French, as a JSON file `content/<name>.json`
shaped `{ "<blockId>": { "note": "...", "sources": [[label,url],...], "chapters": [chapter,...] } }`.
Block ids are in blocks.json (e.g. `maths-2nde`, `physique-1ere`). Read blocks.json for the block's `contenus`
(official programme topics — your chapters must cover ALL of them), `competences`, `exercices`. See content/maths.json for a working example.

## Chapter
`{ "id":"slug", "title":"...", "time":10, "sum":"1-2 sentence goal", "blocks":[...], "quiz":[...], "gloss":[["Term","definition"],...] }`
- 5 to 8 chapters per block (cover the whole programme of that level). Each chapter: 8–16 content blocks, 4–6 quiz questions, 4–8 glossary entries.
- Content must be ACCURATE and at the right level for the class (Seconde / Première / Terminale), explained accessibly: define, explain why, give worked examples with full solutions, flag common mistakes, end with key points. Use plain French, short sentences.
- Include figures wherever a picture helps (see below): aim for 1–3 per chapter where the discipline allows (humanities: timelines, charts, flows, maps-as-diagram; languages: tables/flows of grammar).
- No copyrighted long quotations (literature/philosophy: brief quotes ≤ 1 line of public-domain authors only; otherwise paraphrase).

## Content block kinds (field `t`)
- `{"t":"h","x":"subheading"}`
- `{"t":"p","x":"text with **bold**, *italic*, `code`"}`
- `{"t":"list","x":["item",...]}`  `{"t":"steps","x":["step 1",...]}` (numbered)
- `{"t":"def","title":"Term","x":"definition"}`
- `{"t":"key","x":["point",...]}` (or a string) — "À retenir"
- `{"t":"warn","x":"common mistake"}`
- `{"t":"tip","title":"Method name","x":["step",...]}` (numbered method) or string
- `{"t":"form","title":"Name","x":["formula line", ...],"n":"note"}` — plain-text/unicode math: x², √, ×, ÷, ≤, π, Δ, ∑, v⃗ , indices via unicode (x₁, H₂O, CO₂, ⁻¹)
- `{"t":"ex","title":"...","q":"statement","s":["solution line",...]}` — worked example; EVERY quantitative discipline needs several
- `{"t":"table","head":[...],"rows":[[...],...],"cap":"..."}` rows must have same width as head
- `{"t":"quote","x":"...","by":"..."}`
- `{"t":"fig", "type":..., ..., "cap":"caption"}` — see figure types
- Vector names: write `~AB~` or `~u~` in any text that is rendered inline (p, def, key, warn, tip, ex, table cells, quiz, try) and in `form` lines; it draws an arrow over the whole name. Do not use it in titles, figure captions or the glossary (they are plain text).

## Interactive blocks (maths; rendered by `src/11b-vector-lab.js`)
- `{"t":"lab","mode":"translation|chasles|scalar|coords|colin|line|dot|triangle|normal|circle","title":"…","x":"instruction","pts":{"A":[1,1],…},"range":{"x":[a,b],"y":[c,d]},"goals":[{"id":"det0"}]}` — a grid with points the pupil drags (mouse, finger or arrow keys) and live calculations. `pts` and `range` are optional (each mode has defaults); goal ids are listed in `GOALTXT`.
- `{"t":"lab","mode":"space","pts":{"A":[0,0,0],…},"segs":[["A","B"]],"faces":[["B","D","E"]],"vecs":[["A","G",1,"label"]],"line":{"a":[x,y,z],"u":[a,b,c],"t":[min,max],"step":0.25,"plane":{"n":[a,b,c],"d":d,"l":"name"}},"show":["AG"],"dots":[["AG","BD"]]}` — a 3D figure turned by dragging, with an optional point M(t) on a parametric line.
- `{"t":"try","title":"…","q":"statement","fields":[{"l":"x =","a":3,"tol":0.01}],"prop":false,"hints":["…"],"s":["solution line",…]}` or with `"choices":[…],"a":index` — an exercise checked in the page, with progressive hints and a hidden correction. `prop: true` accepts any answer proportional to `a` (equations).
- `{"t":"drill","title":"…","kinds":["coords","norm","det",…],"x":"instruction"}` — unlimited generated exercises from `src/11a-vector-drills.js`; answers are computed by code. `tests/lycee-vecteurs.test.js` checks every generator and every interactive block of the vector chapters.

## quiz: `{"q":"question","o":["a","b","c","d"],"a":indexOfCorrect,"e":"explanation (1–2 sentences)"}`
3–4 options, all distinct, correct answer position varied, distractors plausible. Questions test understanding, not just recall.

## sources
`"sources": [["Label","https://..."]]` — 3–6 entries. Only URLs you actually opened or that are stable official landing pages
(eduscol.education.fr, education.gouv.fr, bo.education.gouv.fr, cache.media.eduscol.education.fr, reseau-canope.fr, cnrs/cea/insee/data.gouv official sites, wikipedia.fr). Never invent deep links. `note`: one sentence stating the content was written from the official programme and cross-checked with the cited sources.
Use WebSearch/WebFetch to check the official programme (BOEN) for each level and verify facts; do NOT fetch via curl. Where a fetch fails, rely on your knowledge and say nothing false.

## Figure types (all coordinates numbers; colours: index 0–7 or CSS hex; omit `c` for defaults)
- `plot`: `{type:"plot", x:[xmin,xmax], y:[ymin,ymax], fns:[{e:"x^2-2x-1", l:"f", c:0, dash:true, dom:[a,b]}], pts:[{x,y,l,dx,dy,c}], hl:[y...], vl:[x...], segs:[{a:[x,y],b:[x,y],c,dash}], polys:[{p:[[x,y],...],c,dots}], tan:{e,x0,len}, shade:{e,a,b,c}, seq:{e:"0.5*n+1",x:[0,10]}, labels:[{x,y,t,c}], xl:"x", yl:"y", sx, sy, grid:false}` expressions: + - * / ^ ( ), implicit product (2x), sqrt abs exp ln log sin cos tan, pi, e.
- `vec`: `{type:"vec", x:[..], y:[..], vecs:[{a:[0,0],b:[3,2],l:"u⃗",c}], pts:[{x,y,l}], polys:[{p:[[..]],fill:true}], lines:[{a,b,l,dash}]}` (grid geometry/vectors/forces)
- `circle`: `{type:"circle", deg:50, tan:true}` unit circle. `numline`: `{type:"numline", x:[-6,6], ints:[{a:-2,b:3,la:"[",lb:"[",l:"[-2 ; 3[", c}], pts:[{x,l}]}` (`a`/`b` omitted = infinite).
- `chart`: `{type:"chart", kind:"bars"|"line"|"hist"|"pie"|"box", labels:[..], vals:[..] | series:[{n,v:[..],c}], xl, yl, y:[min,max]}`; box: `boxes:[{l,min,q1,med,q3,max}], annot:true`.
- `bell`: `{type:"bell", mu:0, sigma:1, shade:[[a,b,colour,"label"]]}`. `tree`: `{type:"tree", root:"", kids:[{l:"A",p:"0,3",kids:[{l:"B",p:"0,5"}]}]}`.
- `flow`: `{type:"flow", rows:[[{t:"Step",c:0,id:"a",b:true},...],...], edges:[["a","b","label"]] (optional; default left→right then down), bw, bh}`.
- `cycle`: `{type:"cycle", items:["A","B","C"], center:"Title"}`. `timeline`: `{type:"timeline", events:[{y:1789,t:"Prise de la Bastille"}], periods:[{a,b,t}], from, to}`.
- `wave`: `{type:"wave", periods:2, alab:"A", plab:"T"}`. `geo`: `{type:"geo", pts:{A:[10,10],B:[80,10],C:[10,70]}, polys:[["A","B","C"]], segs:[["A","B","8 cm",null,false]], rights:[["A","B","C"]], circles:[["A",30]], notes:[[x,y,"text"]]}` (coords in 0–100 box; point labels offset via 3rd/4th array value).
- `diagram` (free-form, 560×320 default; any scientific schema: cell, circuit, atom, DNA, optics, energy chains, maps…): `{type:"diagram", w, h, shapes:[{k:"box",x,y,w,h,t,c,b} | {k:"circle",x,y,r,t} | {k:"ell",x,y,rx,ry,rot,t} | {k:"text",x,y,t,size,anchor,wrap,b,c,rot} | {k:"arrow",x1,y1,x2,y2,t,c,dash} | {k:"line",x1,y1,x2,y2} | {k:"path",d:"M.. L.. Q..",c,fill} | {k:"dot",x,y,t}]}`.
All SVG text auto-fits via `wrap`; keep labels short, keep inside the canvas, avoid overlaps. Figures MUST be checked visually (below).

## Build, validate, test (do this for every block before finishing)
```
cd /home/claude/lycee
python3 validate.py content/<name>.json            # schema check, must pass
mkdir -p work/<name> && python3 build.py work/<name>/test.html content/<name>.json
PAGE=file:///home/claude/lycee/work/<name>/test.html SHOTS=work/<name> node t/test5.js <blockId> shot
```
test5 prints, per chapter, number of figures and `bad` (figures that failed); it must show `bad 0` and `errors: none`. It writes screenshots `work/<name>/c_<blockId>_<chapterId>.png` — Read at least the ones containing figures and fix overlapping/cut-off labels, empty plots or wrong geometry. Use your OWN work/<name> folder only; do not edit any other file in the repo (no src/, no other content files). Compute any numerical results in a quick script to be sure examples are right.
