const Q=(q,o,a,e)=>({q,o,a,e});
const N=(q,n,e)=>({q,n,e});
const X=(t,en,corr,ind)=>({t,en,corr,ind});
const MATHS={};
MATHS[1]={titre:"Les grands nombres jusqu'au milliard",
cours:`<h3>Le tableau de numération</h3>
<p>Un grand nombre se lit par <b>classes</b> de trois chiffres, en partant de la droite. On laisse un petit espace entre les classes.</p>
<div class="scroll"><table class="tbl num"><thead><tr><th colspan="3">milliards</th><th colspan="3">millions</th><th colspan="3">milliers</th><th colspan="3">unités</th></tr><tr><th>c</th><th>d</th><th>u</th><th>c</th><th>d</th><th>u</th><th>c</th><th>d</th><th>u</th><th>c</th><th>d</th><th>u</th></tr></thead><tbody><tr><td></td><td></td><td>3</td><td>2</td><td>4</td><td>5</td><td>3</td><td>0</td><td>8</td><td>9</td><td>7</td><td>0</td></tr></tbody></table></div>
<p>Ce nombre s'écrit <b>3 245 308 970</b> et se lit « trois milliards deux cent quarante-cinq millions trois cent huit mille neuf cent soixante-dix ».</p>
<h3>Chiffre ou nombre ?</h3>
<ul><li>Dans 3 245 308 970, le <b>chiffre</b> des millions est 5 et le <b>nombre</b> de millions est 3 245.</li>
<li>La <b>valeur</b> du chiffre 8 (unités de milliers) est 8 000.</li></ul>
<h3>Décomposer</h3>
<div class="def">245 308 = 2 × 100 000 + 4 × 10 000 + 5 × 1 000 + 3 × 100 + 8 = 245 × 1 000 + 308</div>
<div class="tip">1 milliard = 1 000 millions = 1 000 000 000 : <b>neuf zéros</b>. « Vingt » et « cent » prennent un s s'ils sont multipliés et non suivis d'un autre nombre : quatre-vingts, deux cents, mais deux cent trois. « Mille » ne prend jamais de s. « Million » et « milliard » en prennent un au pluriel.</div>`,
exos:[
X("Écrire en chiffres","Écris en chiffres : a) trois cent quarante-deux millions cinq cent six mille quatre-vingt-un ; b) deux milliards quarante mille ; c) sept cent mille trois.","a) 342 506 081. b) 2 000 040 000. c) 700 003.","Place chaque classe : milliards, millions, milliers, unités. Mets des zéros là où il n'y a rien."),
X("Écrire en lettres","Écris en lettres : a) 5 070 200 ; b) 80 000 000 ; c) 1 000 000 000.","a) cinq millions soixante-dix mille deux cents. b) quatre-vingts millions. c) un milliard."),
X("Chiffres et valeurs","Dans 74 861 235, donne : a) le chiffre des centaines de mille ; b) le nombre de milliers ; c) la valeur du chiffre 6.","a) 8. b) 74 861 milliers. c) 6 est le chiffre des dizaines de mille : sa valeur est 60 000.")],
quiz:[
Q("Combien y a-t-il de zéros dans un milliard ?",["6","7","8","9"],3,"1 milliard = 1 000 000 000 : neuf zéros."),
N("Dans 3 482 915 706, quel est le chiffre des millions ?",["2"],"Les millions sont 482 : le chiffre des millions est le dernier de la classe, 2."),
N("Écris en chiffres : 6 × 1 000 000 + 3 × 10 000 + 5 × 100.",["6030500"],"6 000 000 + 30 000 + 500 = 6 030 500.")]};

MATHS[2]={titre:"Comparer, ranger, encadrer, arrondir",
cours:`<h3>Comparer deux nombres</h3>
<ul><li>Le nombre qui a le plus de chiffres est le plus grand (si le premier chiffre n'est pas zéro).</li>
<li>S'ils ont autant de chiffres, on compare de la <b>gauche vers la droite</b>, chiffre par chiffre.</li>
<li>Signes : &lt; (plus petit que), &gt; (plus grand que), = (égal à). Le signe « ouvre sa bouche » vers le plus grand.</li></ul>
<h3>Ranger</h3>
<p><b>Ordre croissant</b> : du plus petit au plus grand. <b>Ordre décroissant</b> : du plus grand au plus petit.</p>
<h3>Encadrer et arrondir</h3>
<div class="def">Encadrer 4 763 à la dizaine : 4 760 &lt; 4 763 &lt; 4 770.<br>Arrondir 4 763 à la dizaine : 4 760 (chiffre suivant 3, on garde).<br>Arrondir 4 763 au millier : 5 000 (chiffre suivant 7 ≥ 5, on augmente).</div>
<div class="tip">Règle de l'arrondi : si le chiffre suivant est 5, 6, 7, 8 ou 9, on prend la valeur supérieure. S'il est 0, 1, 2, 3 ou 4, on prend la valeur inférieure.</div>`,
exos:[
X("Comparer","Compare avec &lt;, &gt; ou = : a) 45 908 ○ 45 980 ; b) 1 000 000 ○ 999 999 ; c) 3 millions ○ 3 000 000.","a) 45 908 &lt; 45 980. b) 1 000 000 &gt; 999 999. c) 3 millions = 3 000 000."),
X("Ranger","Range dans l'ordre décroissant : 120 450 ; 102 540 ; 124 050 ; 120 054.","124 050 &gt; 120 450 &gt; 120 054 &gt; 102 540."),
X("Encadrer et arrondir","Pour 38 746 : encadre-le à la centaine, puis au millier ; arrondis-le à la dizaine de mille.","38 700 &lt; 38 746 &lt; 38 800. 38 000 &lt; 38 746 &lt; 39 000. À la dizaine de mille : 40 000 (chiffre suivant 8).")],
quiz:[
Q("Quel est le plus grand nombre ?",["99 999","100 000","98 765","99 099"],1,"100 000 a 6 chiffres, les autres en ont 5."),
N("Arrondis 6 849 au millier le plus proche.",["7000"],"Chiffre suivant : 8, donc 7 000."),
Q("Arrondi de 45 250 à la centaine :",["45 200","45 300","45 250","46 000"],1,"Le chiffre suivant est 5 : on prend la valeur supérieure.")]};

MATHS[3]={titre:"Addition et soustraction posées",
cours:`<h3>Poser une addition</h3>
<p>On aligne les chiffres <b>de même rang</b> (unités sous unités, dizaines sous dizaines…). On calcule de droite à gauche et on n'oublie pas les retenues.</p>
<div class="def">48 765 + 9 358 = 58 123</div>
<h3>Poser une soustraction</h3>
<p>On écrit le plus grand nombre en haut. Si un chiffre du haut est plus petit que celui du bas, on utilise la <b>retenue</b> : on ajoute 10 en haut et 1 en bas à gauche (technique de la même différence).</p>
<div class="def">70 004 − 38 659 = 31 345</div>
<h3>Vérifier</h3>
<ul><li>Par l'<b>opération inverse</b> : si a − b = c, alors c + b = a.</li>
<li>Par un <b>ordre de grandeur</b> : 48 765 + 9 358 est proche de 49 000 + 9 000 = 58 000.</li></ul>
<div class="tip">Avant de poser, demande-toi : « Quel résultat environ ? ». Si ton résultat est très loin, cherche l'erreur.</div>`,
exos:[
X("Poser et calculer","Pose et calcule : a) 245 678 + 98 765 ; b) 508 090 − 245 678 ; c) 1 000 000 − 354 287.","a) 344 443. b) 262 412. c) 645 713."),
X("Estimer puis calculer","Estime le résultat de 4 987 + 3 012 avec des nombres ronds, puis calcule-le.","4 987 ≈ 5 000 et 3 012 ≈ 3 000, donc environ 8 000. Résultat exact : 7 999."),
X("Problème du stade","Un stade a 62 450 places. Samedi, 48 785 personnes assistent au match. Combien de places restent libres ? Écris une phrase de réponse.","62 450 − 48 785 = 13 665. Il reste 13 665 places libres.")],
quiz:[
N("Calcule 3 456 + 2 789.",["6245"],"3 456 + 2 789 = 6 245."),
N("Calcule 10 000 − 4 321.",["5679"],"10 000 − 4 321 = 5 679."),
Q("Pour vérifier a − b = c, on peut calculer…",["c + b et retrouver a","a + b","c − a","b − c"],0,"L'addition est l'opération inverse de la soustraction.")]};

MATHS[4]={titre:"La multiplication posée",
cours:`<h3>Multiplier par 10, 100, 1 000</h3>
<p>Chaque chiffre est décalé vers la gauche : on ajoute 1, 2 ou 3 zéros. 72 × 1 000 = 72 000 ; 340 × 20 = 34 × 10 × 2 × 10 = 6 800.</p>
<h3>Multiplication posée</h3>
<p>On multiplie par le chiffre des unités, puis on met un 0 (ou deux) avant de multiplier par les dizaines (ou les centaines), puis on additionne.</p>
<div class="def">428 × 36 : 428 × 6 = 2 568 ; 428 × 30 = 12 840 ; 2 568 + 12 840 = <b>15 408</b></div>
<h3>Astuces de calcul mental</h3>
<ul><li>× 5 : multiplie par 10 puis divise par 2. × 25 : 25 × 4 = 100.</li><li>× 9 : multiplie par 10 puis enlève le nombre.</li><li>Les <b>tables de multiplication</b> doivent être sues par cœur.</li></ul>
<div class="tip">Ordre de grandeur : 428 × 36 est proche de 400 × 40 = 16 000. Ton résultat doit être de cet ordre.</div>`,
exos:[
X("Calcul en ligne","Calcule : a) 45 × 100 ; b) 72 × 1 000 ; c) 340 × 20 ; d) 25 × 36.","a) 4 500. b) 72 000. c) 6 800. d) 25 × 36 = 25 × 4 × 9 = 100 × 9 = 900."),
X("Multiplications posées","Pose et calcule : a) 347 × 8 ; b) 523 × 47 ; c) 1 204 × 305.","a) 2 776. b) 523 × 7 = 3 661 ; 523 × 40 = 20 920 ; total 24 581. c) 1 204 × 5 = 6 020 ; 1 204 × 300 = 361 200 ; total 367 220."),
X("Le cinéma","Un cinéma a 28 rangées de 36 fauteuils. Combien de fauteuils y a-t-il ? Écris une phrase de réponse.","28 × 36 = 1 008. Le cinéma a 1 008 fauteuils.")],
quiz:[
N("Calcule 23 × 40.",["920"],"23 × 4 = 92, puis × 10 : 920."),
N("Calcule 6 × 7 × 5.",["210"],"6 × 7 = 42 ; 42 × 5 = 210."),
Q("Un ordre de grandeur de 497 × 52 est…",["250","2 500","25 000","250 000"],2,"497 ≈ 500 et 52 ≈ 50 : 500 × 50 = 25 000.")]};

MATHS[5]={titre:"La division euclidienne",
cours:`<h3>Le principe</h3>
<p>Diviser 487 par 6, c'est chercher combien de fois 6 « rentre » dans 487.</p>
<div class="def">487 = 6 × 81 + 1 &nbsp;|&nbsp; dividende = diviseur × quotient + reste &nbsp;|&nbsp; reste &lt; diviseur</div>
<p>Le <b>quotient</b> est 81 et le <b>reste</b> est 1. Si le reste est 0, on dit que 487 est un multiple de 6 (ce n'est pas le cas ici).</p>
<h3>Poser la division</h3>
<ol><li>Je prends les premiers chiffres du dividende pour obtenir un nombre au moins égal au diviseur.</li><li>Je cherche le chiffre du quotient, je multiplie, je soustrais.</li><li>J'abaisse le chiffre suivant et je recommence.</li></ol>
<div class="def">1 253 ÷ 24 : 24 × 52 = 1 248 ; reste 5. Donc 1 253 = 24 × 52 + 5.</div>
<h3>Dans les problèmes</h3>
<p>Partage : « Combien dans chaque part ? » Groupement : « Combien de groupes ? » Quand il y a un reste, on se demande s'il faut <b>un groupe de plus</b> (par exemple pour les bus).</p>`,
exos:[
X("Divisions euclidiennes","Effectue et écris l'égalité : a) 487 ÷ 6 ; b) 2 345 ÷ 7 ; c) 1 253 ÷ 24.","a) 487 = 6 × 81 + 1. b) 2 345 = 7 × 335 + 0. c) 1 253 = 24 × 52 + 5."),
X("Trouve le nombre","Complète : a) 9 × … + 4 = 85 ; b) 15 × … + 7 = 262.","a) 85 − 4 = 81 ; 81 ÷ 9 = 9. b) 262 − 7 = 255 ; 255 ÷ 15 = 17."),
X("Les bus","Une école organise une sortie pour 350 élèves. Chaque bus a 48 places. Combien de bus faut-il ?","350 = 48 × 7 + 14. Sept bus ne suffisent pas : il reste 14 élèves. Il faut 8 bus.")],
quiz:[
N("Quel est le quotient de 365 ÷ 7 ?",["52"],"7 × 52 = 364."),
N("Quel est le reste de 365 ÷ 7 ?",["1"],"365 − 364 = 1."),
Q("Quelle égalité correspond à la division euclidienne de 100 par 8 ?",["100 = 8 × 12 + 4","100 = 8 × 13 + 1","100 = 8 × 10 + 20","100 = 8 × 11 + 12"],0,"8 × 12 = 96 et 100 − 96 = 4, reste inférieur à 8.")]};

MATHS[6]={titre:"Multiples, diviseurs et critères de divisibilité",
cours:`<h3>Multiples et diviseurs</h3>
<p>Les <b>multiples</b> de 8 sont les résultats de la table de 8 : 0, 8, 16, 24, 32… Si 24 est un multiple de 8, alors 8 est un <b>diviseur</b> de 24 (la division tombe juste, sans reste).</p>
<p>Diviseurs de 24 : 1 ; 2 ; 3 ; 4 ; 6 ; 8 ; 12 ; 24. On les trouve par paires : 1 × 24, 2 × 12, 3 × 8, 4 × 6.</p>
<h3>Critères de divisibilité</h3>
<div class="def">par 2 : le chiffre des unités est pair (0, 2, 4, 6, 8)<br>par 5 : il se termine par 0 ou 5<br>par 10 : il se termine par 0<br>par 3 : la somme des chiffres est dans la table de 3<br>par 9 : la somme des chiffres est dans la table de 9<br>par 4 : les deux derniers chiffres forment un multiple de 4</div>
<div class="tip">Exemple : 4 572 → 4 + 5 + 7 + 2 = 18. 18 est dans les tables de 3 et de 9, donc 4 572 est divisible par 3 et par 9. Il est aussi pair, et 72 est un multiple de 4.</div>`,
exos:[
X("Divisibilité","Pour chaque nombre, dis s'il est divisible par 2, 3, 5, 9, 10 : 1 230 ; 4 572 ; 7 905.","1 230 : par 2, 3, 5, 10 (somme 6, pas par 9). 4 572 : par 2, 3, 9 (somme 18) ; pas par 5 ni 10. 7 905 : par 3 (somme 21) et par 5 ; pas par 2, 9, 10."),
X("Diviseurs","Trouve tous les diviseurs de 36.","1 ; 2 ; 3 ; 4 ; 6 ; 9 ; 12 ; 18 ; 36 (par paires : 1×36, 2×18, 3×12, 4×9, 6×6)."),
X("Les billes","Tom a 60 billes. Il veut faire des paquets égaux sans reste. Combien de façons différentes a-t-il ?","Il faut compter les diviseurs de 60 : 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60. Il y a 12 façons.")],
quiz:[
Q("Quel nombre est divisible par 9 ?",["1 234","2 187","4 502","7 003"],1,"2 + 1 + 8 + 7 = 18, qui est dans la table de 9."),
N("Quel est le plus petit multiple de 8 supérieur à 50 ?",["56"],"8 × 7 = 56."),
N("Combien de diviseurs a le nombre 12 ?",["6"],"1, 2, 3, 4, 6 et 12.")]};

MATHS[8]={titre:"Les fractions : le sens",
cours:`<h3>Qu'est-ce qu'une fraction ?</h3>
<p>Une fraction a/b représente <b>a parts égales</b> d'une unité partagée en <b>b parts égales</b>. Le nombre du bas est le <b>dénominateur</b> (en combien de parts on partage), celui du haut est le <b>numérateur</b> (combien de parts on prend).</p>
[[bar:3/4]]<p class="cap">3/4 : l'unité est partagée en 4 parts égales, on en prend 3.</p>
[[bar:5/8]]<p class="cap">5/8 : 5 parts sur 8.</p>
<h3>Fraction d'une quantité</h3>
<div class="def">3/4 de 20 : 20 ÷ 4 = 5 (une part), puis 5 × 3 = 15.</div>
<p>On divise par le dénominateur, puis on multiplie par le numérateur.</p>
<h3>Fractions plus grandes que 1</h3>
<p>5/4 signifie 5 parts d'un quart : c'est 1 entier et 1/4.</p>
[[bar:5/4]]`,
exos:[
X("La pizza","Une pizza est coupée en 8 parts égales. Marie mange 3 parts, Paul en mange 2. Quelle fraction ont-ils mangée ensemble ? Quelle fraction reste-t-il ?","Ensemble : 3/8 + 2/8 = 5/8. Il reste 3/8."),
X("Fraction d'une quantité","Calcule : a) 1/4 de 60 ; b) 3/5 de 40 ; c) 2/3 de 90.","a) 60 ÷ 4 = 15. b) 40 ÷ 5 = 8 ; 8 × 3 = 24. c) 90 ÷ 3 = 30 ; 30 × 2 = 60."),
X("La classe","Dans une classe de 24 élèves, 3/8 sont des garçons. Combien y a-t-il de garçons ? de filles ? Quelle fraction de la classe représentent les filles ?","24 ÷ 8 = 3 ; 3 × 3 = 9 garçons. Filles : 24 − 9 = 15. Fraction : 5/8.")],
quiz:[
N("Calcule 1/5 de 35.",["7"],"35 ÷ 5 = 7."),
N("Calcule 3/4 de 36.",["27"],"36 ÷ 4 = 9 ; 9 × 3 = 27."),
Q("Dans la fraction 7/9, le dénominateur 9 indique…",["le nombre de parts prises","le nombre de parts égales de l'unité","le nombre d'unités","le résultat"],1,"Le dénominateur dit en combien de parts égales on partage l'unité.")]};

MATHS[9]={titre:"Fractions : droite graduée, comparaison, fractions égales",
cours:`<h3>Sur la droite graduée</h3>
<p>Entre 0 et 1, on partage l'unité en autant de parts que le dénominateur. Ici, on a partagé chaque unité en 4 : le point rouge est à 7 graduations de 0, c'est donc 7/4.</p>
[[fline:3,4,7]]
<h3>Comparer</h3>
<ul><li>Même dénominateur : la plus grande fraction a le plus grand numérateur (3/7 &lt; 5/7).</li>
<li>Même numérateur : la plus grande fraction a le plus petit dénominateur (4/5 &gt; 4/9, car des cinquièmes sont plus grands que des neuvièmes).</li>
<li>On compare aussi à 1 : une fraction est plus grande que 1 si le numérateur est plus grand que le dénominateur.</li></ul>
<h3>Fractions égales</h3>
<div class="def">1/2 = 2/4 = 3/6 = 4/8 : on multiplie (ou divise) le numérateur et le dénominateur par le même nombre.</div>
<h3>Entier + fraction</h3>
<p>7/4 = 4/4 + 3/4 = 1 + 3/4. Et 2 + 3/8 = 16/8 + 3/8 = 19/8.</p>`,
exos:[
X("Droite graduée","On a une droite graduée de 0 à 2, avec des quarts. À combien de graduations de 0 se trouvent 1/4, 5/4, 7/4 et 3/2 ?","1/4 : 1 graduation. 5/4 : 5 graduations. 7/4 : 7 graduations. 3/2 = 6/4 : 6 graduations."),
X("Comparer","Compare : a) 3/7 ○ 5/7 ; b) 4/5 ○ 4/9 ; c) 7/4 ○ 1 ; d) 5/10 ○ 1/2.","a) 3/7 &lt; 5/7. b) 4/5 &gt; 4/9. c) 7/4 &gt; 1. d) 5/10 = 1/2."),
X("Décomposer","a) Écris 9/4 sous la forme entier + fraction. b) Écris 17/5 de la même façon. c) Écris 2 + 3/8 avec une seule fraction.","a) 9/4 = 2 + 1/4. b) 17/5 = 3 + 2/5. c) 2 + 3/8 = 16/8 + 3/8 = 19/8.")],
quiz:[
Q("Quelle fraction est égale à 1/2 ?",["2/5","3/6","1/3","2/3"],1,"3/6 : on a multiplié par 3 en haut et en bas."),
N("7/3 = 2 + a/3. Donne a.",["1"],"7/3 = 6/3 + 1/3."),
Q("Quelle est la plus grande fraction ?",["3/5","3/8","3/4","3/10"],2,"Même numérateur : le plus petit dénominateur donne la plus grande fraction.")]};

MATHS[10]={titre:"Fractions décimales et nombres à virgule",
cours:`<h3>Fractions décimales</h3>
<p>Une fraction décimale a pour dénominateur 10, 100, 1 000…</p>
<div class="def">3/10 = 0,3 (3 dixièmes) &nbsp;|&nbsp; 25/100 = 0,25 (25 centièmes) &nbsp;|&nbsp; 3 + 6/10 = 3,6</div>
<p>Dans un nombre à virgule, on lit : <b>dixièmes</b> (1<sup>er</sup> chiffre après la virgule), <b>centièmes</b> (2<sup>e</sup>), <b>millièmes</b> (3<sup>e</sup>).</p>
<h3>Passer d'une fraction à un décimal</h3>
<p>On cherche une fraction égale qui a 10 ou 100 au dénominateur.</p>
<div class="def">1/2 = 5/10 = 0,5 &nbsp;|&nbsp; 1/4 = 25/100 = 0,25 &nbsp;|&nbsp; 3/4 = 75/100 = 0,75 &nbsp;|&nbsp; 1/5 = 2/10 = 0,2</div>
<h3>Comparer des nombres à virgule</h3>
<p>On compare d'abord la partie entière, puis les dixièmes, les centièmes… 0,5 = 0,50 est plus grand que 0,45.</p>`,
exos:[
X("Fraction décimale ou décimal","Écris en fraction décimale puis en nombre à virgule : a) sept dixièmes ; b) quarante-cinq centièmes ; c) 3 + 6/10.","a) 7/10 = 0,7. b) 45/100 = 0,45. c) 36/10 = 3,6."),
X("De la fraction au décimal","Écris en nombres à virgule : 1/2 ; 1/4 ; 3/4 ; 1/5 ; 3/5.","1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75 ; 1/5 = 0,2 ; 3/5 = 6/10 = 0,6."),
X("Ranger","Range par ordre croissant : 0,5 ; 0,45 ; 0,05 ; 0,55.","0,05 &lt; 0,45 &lt; 0,5 &lt; 0,55.")],
quiz:[
N("Écris 3/4 en nombre à virgule.",["0.75"],"3/4 = 75/100 = 0,75."),
N("Écris 8/10 + 5/100 en nombre à virgule.",["0.85"],"8 dixièmes et 5 centièmes : 0,85."),
Q("Quel est le plus grand nombre ?",["0,6","0,59","0,06","0,609"],3,"0,609 &gt; 0,6 car 0,609 = 0,609 et 0,6 = 0,600.")]};

MATHS[11]={titre:"Périmètres et unités de longueur",
cours:`<h3>Le périmètre</h3>
<p>Le <b>périmètre</b> d'une figure est la <b>longueur de son contour</b>.</p>
<div class="def">Polygone : somme de tous les côtés.<br>Carré de côté c : P = 4 × c.<br>Rectangle de longueur L et de largeur l : P = 2 × (L + l).</div>
[[grid:5,3]]<p class="cap">Rectangle de 5 sur 3 : P = 2 × (5 + 3) = 16.</p>
<h3>Unités de longueur</h3>
<div class="scroll"><table class="tbl num"><thead><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr></thead><tbody><tr><td></td><td></td><td></td><td>1</td><td>0</td><td>0</td><td></td></tr></tbody></table></div>
<p>On passe d'une unité à la suivante en multipliant ou en divisant par 10. 1 m = 100 cm ; 1 km = 1 000 m ; 1 cm = 10 mm.</p>
<div class="tip">Pour calculer un périmètre, convertis d'abord toutes les longueurs dans la même unité.</div>`,
exos:[
X("Calcule les périmètres","a) un carré de côté 12 cm ; b) un rectangle de 25 m sur 14 m ; c) un triangle de côtés 7 cm, 9 cm et 11 cm.","a) 4 × 12 = 48 cm. b) 2 × (25 + 14) = 78 m. c) 7 + 9 + 11 = 27 cm."),
X("Conversions","Convertis : a) 3 km en m ; b) 450 cm en m ; c) 7 m 8 cm en cm ; d) 2 500 mm en cm.","a) 3 000 m. b) 4,5 m. c) 708 cm. d) 250 cm."),
X("La clôture","Un terrain rectangulaire mesure 45 m sur 30 m. On le clôture entièrement. a) Quelle longueur de clôture ? b) Un poteau tous les 5 m : combien de poteaux ? c) Le grillage coûte 12 rands le mètre : quel prix ?","a) 2 × (45 + 30) = 150 m. b) 150 ÷ 5 = 30 poteaux. c) 150 × 12 = 1 800 rands.")],
quiz:[
N("Quel est le périmètre d'un rectangle de 15 cm sur 8 cm ?",["46"],"2 × (15 + 8) = 46 cm."),
N("Un carré a un périmètre de 36 cm. Quelle est la longueur de son côté en cm ?",["9"],"36 ÷ 4 = 9."),
N("Convertis 6 km 40 m en mètres.",["6040"],"6 000 m + 40 m = 6 040 m.")]};

MATHS[12]={titre:"Aires",
cours:`<h3>L'aire</h3>
<p>L'<b>aire</b> mesure la <b>surface</b> d'une figure. On compte combien de carrés unités elle contient.</p>
[[grid:5,3]]<p class="cap">5 × 3 = 15 carrés : l'aire est 15 unités d'aire.</p>
<div class="def">Rectangle : A = L × l<br>Carré : A = c × c<br>Triangle : A = (base × hauteur) ÷ 2</div>
[[tri:6,4]]<p class="cap">Un triangle est la moitié d'un rectangle : (6 × 4) ÷ 2 = 12.</p>
<h3>Unités d'aire</h3>
<p>cm², m², km². 1 m² = 10 000 cm². Un hectare (ha) = 10 000 m².</p>
<div class="tip">Ne mélange pas : le périmètre se mesure en cm, m… ; l'aire se mesure en cm², m²…. Deux figures de même périmètre n'ont pas toujours la même aire.</div>`,
exos:[
X("Calcule les aires","a) rectangle 12 cm sur 7 cm ; b) carré de 9 m de côté ; c) triangle de base 10 cm et de hauteur 6 cm.","a) 12 × 7 = 84 cm². b) 9 × 9 = 81 m². c) (10 × 6) ÷ 2 = 30 cm²."),
X("Largeur inconnue","Un rectangle a une aire de 72 cm² et une longueur de 9 cm. Quelle est sa largeur ? Quel est son périmètre ?","Largeur : 72 ÷ 9 = 8 cm. Périmètre : 2 × (9 + 8) = 34 cm."),
X("Le carrelage","Une salle rectangulaire mesure 8 m sur 6 m. On la recouvre de carreaux carrés de 50 cm de côté. Combien de carreaux faut-il ?","8 m = 16 carreaux de 50 cm ; 6 m = 12 carreaux. 16 × 12 = 192 carreaux.")],
quiz:[
N("Quelle est l'aire d'un carré de 11 m de côté (en m²) ?",["121"],"11 × 11 = 121."),
N("Quelle est l'aire d'un triangle de base 8 cm et de hauteur 5 cm (en cm²) ?",["20"],"(8 × 5) ÷ 2 = 20."),
Q("Deux rectangles ont le même périmètre. Ont-ils forcément la même aire ?",["Oui, toujours","Non, pas forcément","Oui, si ce sont des carrés","On ne peut pas savoir"],1,"Périmètre 16 : 6 × 2 a une aire de 12, 4 × 4 a une aire de 16.")]};

MATHS[13]={titre:"Résolution de problèmes",
cours:`<h3>La méthode en 6 étapes</h3>
<ol><li><b>Lire</b> deux fois et souligner les données utiles.</li>
<li><b>Dessiner</b> un schéma ou un tableau.</li>
<li><b>Prévoir</b> : combien de calculs ? lesquels ?</li>
<li><b>Estimer</b> le résultat avec des nombres ronds.</li>
<li><b>Calculer</b> proprement, étape par étape.</li>
<li><b>Vérifier</b> (le résultat est-il vraisemblable ?) puis écrire une <b>phrase réponse</b>.</li></ol>
<h3>Problèmes à plusieurs étapes</h3>
<p>Certaines questions cachent une question intermédiaire. Exemple : « Il paie avec 100 rands, combien lui rend-on ? » demande d'abord de calculer le prix total.</p>
<h3>Défis de type Kangourou</h3>
<p>Ce sont des problèmes de logique : on essaie, on organise dans un tableau, on élimine les réponses impossibles.</p>
<div class="tip">Une bonne réponse ressemble à : « Thabo se fait rendre 32 rands. » (avec l'unité et une phrase).</div>`,
exos:[
X("Chez le papetier","Thabo achète 3 cahiers à 18 rands et 2 stylos à 7 rands. Il paie avec un billet de 100 rands. Combien lui rend-on ?","Cahiers : 3 × 18 = 54. Stylos : 2 × 7 = 14. Total : 68 rands. Monnaie : 100 − 68 = 32 rands."),
X("Les élèves de l'école","Une école compte 540 élèves. Les 2/5 sont en maternelle, les autres en primaire. Combien d'élèves en primaire ?","540 ÷ 5 = 108 ; 108 × 2 = 216 en maternelle. Primaire : 540 − 216 = 324 élèves."),
X("Défi","Un rectangle a un périmètre de 36 m. Sa longueur est le double de sa largeur. Quelles sont ses dimensions ?","L + l = 36 ÷ 2 = 18. Comme L = 2 × l, on a 3 × l = 18, donc l = 6 m et L = 12 m. Vérification : 2 × (12 + 6) = 36.","Commence par trouver la somme L + l.")],
quiz:[
N("Combien de grammes en tout : 4 paquets de 125 g et 2 paquets de 250 g ?",["1000"],"500 + 500 = 1 000 g."),
N("Un train part à 8 h 45 et arrive à 11 h 20. Combien de minutes dure le voyage ?",["155"],"8 h 45 → 11 h 45 = 3 h, moins 25 min : 2 h 35 = 155 min."),
Q("La dernière étape de la résolution d'un problème est…",["recopier l'énoncé","écrire une phrase réponse","faire un dessin","effacer les calculs"],1,"On vérifie, puis on répond par une phrase.")]};
