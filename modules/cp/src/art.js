/* ===== ILLUSTRATIONS ORIGINALES : compagnons, accessoires, camp de base ===== */
const SPECIES={giraffe:{n:'Girafon',d:'Une girafe curieuse'},elephant:{n:'Éléphanteau',d:'Un éléphant doux et fort'},lion:{n:'Lionceau',d:'Un lion courageux'}};
const PAL={giraffe:{b:'#F5B93A',s:'#B5702A',m:'#FBE3A8'},elephant:{b:'#9FB4C7',s:'#7E97AD',m:'#F2B8C6'},lion:{b:'#E8B04A',s:'#B8691F',m:'#FBE3A8'}};
function animalSVG(sp,stage,worn,opt){
 opt=opt||{};stage=Math.max(1,Math.min(5,stage||1));const P=PAL[sp]||PAL.giraffe;const s=stage;const g=262;
 const legL=20+4*s,bRy=30+3*s,bRx=40+4*s;const bY=g-legL-bRy+8,bX=96;let body='',head='',A={};
 const eyeBlink='<g class="eye">';
 if(sp==='giraffe'){
  const neckL=8+17*s;const nx=bX+bRx*.6,ny=bY-bRy+6;const hx=nx+10,hy=ny-neckL-8;const R=18+s;
  const spots=(arr)=>arr.map(a=>'<ellipse cx="'+a[0]+'" cy="'+a[1]+'" rx="'+a[2]+'" ry="'+(a[2]*.8)+'" fill="'+P.s+'" opacity=".85"/>').join('');
  body+='<path d="M'+(bX-bRx)+' '+(bY-4)+' Q'+(bX-bRx-26)+' '+(bY+4)+' '+(bX-bRx-20)+' '+(bY+28)+'" stroke="'+P.b+'" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="'+(bX-bRx-20)+'" cy="'+(bY+30)+'" r="6" fill="'+P.s+'"/>';
  [bX-bRx*.55,bX-bRx*.2,bX+bRx*.25,bX+bRx*.6].forEach((lx,i)=>{body+='<rect x="'+(lx-6)+'" y="'+(bY+bRy-12)+'" width="12" height="'+(g-(bY+bRy-12))+'" rx="5" fill="'+(i%2?P.b:P.b)+'"/><rect x="'+(lx-6)+'" y="'+(g-9)+'" width="12" height="9" rx="4" fill="#6B4A2B"/>';});
  body+='<ellipse cx="'+bX+'" cy="'+bY+'" rx="'+bRx+'" ry="'+bRy+'" fill="'+P.b+'"/>';
  body+='<path d="M'+(nx-12)+' '+(ny+10)+' L'+(hx-9)+' '+(hy+6)+' L'+(hx+11)+' '+(hy+6)+' L'+(nx+13)+' '+(ny+10)+'Z" fill="'+P.b+'"/>';
  body+=spots([[bX-bRx*.4,bY-6,8+s],[bX+bRx*.1,bY+10,7+s],[bX-bRx*.1,bY-16,6+s],[bX+bRx*.45,bY+4,6],[nx,ny-neckL*.3,6],[nx+2,ny-neckL*.65,5]]);
  head+='<path d="M'+(hx-6)+' '+(hy-R*.8)+' L'+(hx-9)+' '+(hy-R*1.8)+'" stroke="'+P.s+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+(hx-9)+'" cy="'+(hy-R*1.85)+'" r="4.5" fill="'+P.s+'"/><path d="M'+(hx+6)+' '+(hy-R*.8)+' L'+(hx+9)+' '+(hy-R*1.75)+'" stroke="'+P.s+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+(hx+9)+'" cy="'+(hy-R*1.8)+'" r="4.5" fill="'+P.s+'"/>';
  head+='<ellipse cx="'+(hx-R*.75)+'" cy="'+(hy-R*.2)+'" rx="9" ry="5" fill="'+P.b+'" transform="rotate(-25 '+(hx-R*.75)+' '+(hy-R*.2)+')"/><ellipse cx="'+(hx+4)+'" cy="'+hy+'" rx="'+(R+2)+'" ry="'+R+'" fill="'+P.b+'"/><ellipse cx="'+(hx+R)+'" cy="'+(hy+R*.3)+'" rx="'+(R*.62)+'" ry="'+(R*.5)+'" fill="'+P.m+'"/><circle cx="'+(hx+R+7)+'" cy="'+(hy+R*.2)+'" r="1.7" fill="#6B4A2B"/>';
  head+=eyeBlink+'<circle cx="'+(hx+7)+'" cy="'+(hy-R*.25)+'" r="4.2" fill="#2A1A0C"/><circle cx="'+(hx+8.3)+'" cy="'+(hy-R*.25-1.4)+'" r="1.4" fill="#fff"/></g><path d="M'+(hx+R-2)+' '+(hy+R*.58)+' q6 4 12 0" stroke="#6B4A2B" stroke-width="2" fill="none" stroke-linecap="round"/>';
  A={tx:hx+3,ty:hy-R,ex:hx+7,ey:hy-R*.25,nx:nx+2,ny:ny-neckL*.15+14,bx:bX,by:bY-bRy+2,k:.8+.07*s,mx:hx+R+6,my:hy+R*.3,gx:bX+bRx+14,gy:g-6};
 }else if(sp==='elephant'){
  const hR=26+3*s;const hx=bX+bRx*.8,hy=bY-bRy*.55;
  [bX-bRx*.55,bX-bRx*.15,bX+bRx*.3,bX+bRx*.6].forEach((lx,i)=>{body+='<rect x="'+(lx-9)+'" y="'+(bY+bRy-14)+'" width="18" height="'+(g-(bY+bRy-14))+'" rx="8" fill="'+P.b+'"/><rect x="'+(lx-9)+'" y="'+(g-8)+'" width="18" height="8" rx="4" fill="'+P.s+'"/>';});
  body+='<path d="M'+(bX-bRx)+' '+(bY)+' Q'+(bX-bRx-18)+' '+(bY+10)+' '+(bX-bRx-14)+' '+(bY+30)+'" stroke="'+P.b+'" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="'+bX+'" cy="'+bY+'" rx="'+bRx+'" ry="'+bRy+'" fill="'+P.b+'"/>';
  head+='<circle cx="'+(hx-hR*.6)+'" cy="'+(hy+4)+'" r="'+(hR*.9)+'" fill="'+P.s+'"/><circle cx="'+(hx-hR*.6)+'" cy="'+(hy+4)+'" r="'+(hR*.62)+'" fill="'+P.m+'" opacity=".7"/>';
  head+='<path d="M'+(hx+hR*.5)+' '+(hy+hR*.2)+' q'+(hR*.9)+' '+(hR*.3)+' '+(hR*.3)+' '+(hR*1.5)+' q-4 '+(hR*.5)+' '+(-hR*.2)+' '+(hR*.6)+'" stroke="'+P.b+'" stroke-width="'+(10+s)+'" fill="none" stroke-linecap="round"/>';
  head+='<circle cx="'+hx+'" cy="'+hy+'" r="'+hR+'" fill="'+P.b+'"/>';
  if(s>=3)head+='<path d="M'+(hx+hR*.55)+' '+(hy+hR*.5)+' q'+(hR*.5)+' '+(hR*.15)+' '+(hR*.45)+' '+(-hR*.15)+'" stroke="#FFF9E8" stroke-width="5" fill="none" stroke-linecap="round"/>';
  head+=eyeBlink+'<circle cx="'+(hx+hR*.3)+'" cy="'+(hy-hR*.15)+'" r="4" fill="#23303D"/><circle cx="'+(hx+hR*.3+1.3)+'" cy="'+(hy-hR*.15-1.4)+'" r="1.3" fill="#fff"/></g>';
  A={tx:hx,ty:hy-hR,ex:hx+hR*.3,ey:hy-hR*.15,nx:hx-hR*.1,ny:hy+hR-2,bx:bX,by:bY-bRy+2,k:.85+.06*s,mx:hx+hR,my:hy+hR*.4,gx:bX+bRx+20,gy:g-6};
 }else{
  const hR=24+3*s;const hx=bX+bRx*.7,hy=bY-bRy-hR*.5+8;
  [bX-bRx*.5,bX-bRx*.15,bX+bRx*.3,bX+bRx*.6].forEach((lx,i)=>{body+='<rect x="'+(lx-8)+'" y="'+(bY+bRy-14)+'" width="16" height="'+(g-(bY+bRy-14))+'" rx="7" fill="'+P.b+'"/><ellipse cx="'+lx+'" cy="'+(g-4)+'" rx="10" ry="6" fill="'+P.b+'"/>';});
  body+='<path d="M'+(bX-bRx)+' '+(bY-2)+' Q'+(bX-bRx-32)+' '+(bY-6)+' '+(bX-bRx-28)+' '+(bY+26)+'" stroke="'+P.b+'" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="'+(bX-bRx-28)+'" cy="'+(bY+28)+'" r="'+(5+s)+'" fill="'+P.s+'"/><ellipse cx="'+bX+'" cy="'+bY+'" rx="'+bRx+'" ry="'+bRy+'" fill="'+P.b+'"/>';
  head+='<circle cx="'+(hx-2)+'" cy="'+hy+'" r="'+(hR+4+s*3)+'" fill="'+P.s+'"/>'+(s>=3?'<circle cx="'+(hx-2)+'" cy="'+hy+'" r="'+(hR+9+s*3)+'" fill="'+P.s+'" opacity=".55"/>':'');
  head+='<circle cx="'+(hx-hR*.75)+'" cy="'+(hy-hR*.85)+'" r="8" fill="'+P.b+'"/><circle cx="'+(hx+hR*.65)+'" cy="'+(hy-hR*.85)+'" r="8" fill="'+P.b+'"/><circle cx="'+hx+'" cy="'+hy+'" r="'+hR+'" fill="'+P.b+'"/><ellipse cx="'+(hx+hR*.35)+'" cy="'+(hy+hR*.35)+'" rx="'+(hR*.55)+'" ry="'+(hR*.42)+'" fill="'+P.m+'"/><path d="M'+(hx+hR*.2)+' '+(hy+hR*.1)+' l'+(hR*.3)+' 0 l'+(-hR*.15)+' '+(hR*.18)+'Z" fill="#6B3F1E"/><path d="M'+(hx+hR*.35)+' '+(hy+hR*.28)+' q'+(-hR*.15)+' '+(hR*.15)+' '+(-hR*.3)+' 0 M'+(hx+hR*.35)+' '+(hy+hR*.28)+' q'+(hR*.15)+' '+(hR*.15)+' '+(hR*.3)+' 0" stroke="#6B3F1E" stroke-width="2" fill="none" stroke-linecap="round"/>';
  head+=eyeBlink+'<circle cx="'+(hx+hR*.45)+'" cy="'+(hy-hR*.2)+'" r="4" fill="#2A1A0C"/><circle cx="'+(hx+hR*.45+1.3)+'" cy="'+(hy-hR*.2-1.4)+'" r="1.3" fill="#fff"/></g>';
  A={tx:hx,ty:hy-hR-2,ex:hx+hR*.45,ey:hy-hR*.2,nx:hx-hR*.2,ny:hy+hR-2,bx:bX,by:bY-bRy+2,k:.8+.06*s,mx:hx+hR*.5,my:hy+hR*.3,gx:bX+bRx+14,gy:g-6};
 }
 let out='<svg class="animal" viewBox="0 0 240 280" role="img" aria-label="'+(opt.label||'Ton compagnon')+'">';
 out+='<ellipse cx="'+(bX+8)+'" cy="'+(g+3)+'" rx="'+(bRx+26)+'" ry="8" fill="#000" opacity=".12"/>';
 const wr=worn||{};const W=slot=>wr[slot]&&COSBY[wr[slot]];
 if(W('back')&&W('back').behind)out+=W('back').draw(A);
 out+=body;if(W('back')&&!W('back').behind)out+=W('back').draw(A);
 if(W('side'))out+=W('side').draw(A);
 out+=head;
 if(W('neck'))out+=W('neck').draw(A);if(W('face'))out+=W('face').draw(A);if(W('hat'))out+=W('hat').draw(A);
 return out+'</svg>';}

/* ---------- accessoires ---------- */
const CC=['#E8453C','#2C6BD8','#2E9E5B','#F5B93A','#8E44AD','#E8710A','#D6336C','#1ABC9C'];
const CCN=['rouge','bleu','vert','jaune','violet','orange','rose','turquoise'];
const gOf=(a,x,y,k,inner)=>'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+k.toFixed(2)+')">'+inner+'</g>';
const HAT={
 party:(a,c)=>gOf(a,a.tx,a.ty+4,a.k,'<path d="M-15 0 L0 -38 L15 0Z" fill="'+c+'"/><path d="M-9 -12 l18 0 M-5 -24 l10 0" stroke="#fff" stroke-width="3"/><circle cy="-40" r="5" fill="#fff"/>'),
 beanie:(a,c)=>gOf(a,a.tx,a.ty+6,a.k,'<path d="M-19 2 Q-19 -26 0 -26 Q19 -26 19 2Z" fill="'+c+'"/><rect x="-21" y="-6" width="42" height="10" rx="5" fill="#fff" opacity=".85"/><circle cy="-28" r="5" fill="#fff"/>'),
 crown:(a,c)=>gOf(a,a.tx,a.ty+6,a.k,'<path d="M-17 2 L-19 -18 L-9 -9 L0 -22 L9 -9 L19 -18 L17 2Z" fill="'+c+'" stroke="#7A5B00" stroke-width="1.5"/><circle cx="0" cy="-8" r="3" fill="#E8453C"/><circle cx="-10" cy="-4" r="2.2" fill="#2C6BD8"/><circle cx="10" cy="-4" r="2.2" fill="#2E9E5B"/>'),
 tophat:(a,c)=>gOf(a,a.tx,a.ty+4,a.k,'<ellipse cy="2" rx="24" ry="5" fill="'+c+'"/><rect x="-14" y="-28" width="28" height="30" rx="3" fill="'+c+'"/><rect x="-14" y="-10" width="28" height="6" fill="#fff" opacity=".8"/>'),
 cowboy:(a,c)=>gOf(a,a.tx,a.ty+4,a.k,'<path d="M-30 4 Q-18 -2 -12 -4 Q-12 -22 0 -20 Q12 -22 12 -4 Q18 -2 30 4 Q0 12 -30 4Z" fill="'+c+'"/><path d="M-12 -5 Q0 -1 12 -5" stroke="#fff" stroke-width="2.5" fill="none"/>'),
 wizard:(a,c)=>gOf(a,a.tx,a.ty+5,a.k,'<path d="M-18 2 L2 -46 L18 2Z" fill="'+c+'"/><ellipse cy="2" rx="24" ry="5" fill="'+c+'"/><path d="M-1 -22 l2.5 5 5.5 .8 -4 4 1 5.5 -5 -2.7 -5 2.7 1 -5.5 -4 -4 5.5 -.8Z" fill="#FFE066"/>')
};
const NECK={
 scarf:(a,c)=>gOf(a,a.nx,a.ny,a.k,'<ellipse rx="22" ry="9" fill="'+c+'"/><path d="M6 4 l6 26 l10 -4 l-4 -24Z" fill="'+c+'"/><path d="M-14 0 h28" stroke="#fff" stroke-width="2.5" opacity=".7"/>'),
 bowtie:(a,c)=>gOf(a,a.nx+4,a.ny,a.k,'<path d="M0 0 L-16 -9 L-16 9Z M0 0 L16 -9 L16 9Z" fill="'+c+'"/><circle r="4" fill="'+c+'" stroke="#fff" stroke-width="1.5"/>'),
 bandana:(a,c)=>gOf(a,a.nx,a.ny-2,a.k,'<path d="M-22 -5 L22 -5 L0 28Z" fill="'+c+'"/><circle cx="-5" cy="2" r="2" fill="#fff"/><circle cx="6" cy="2" r="2" fill="#fff"/><circle cx="0" cy="12" r="2" fill="#fff"/>'),
 medal:(a,c)=>gOf(a,a.nx+2,a.ny-4,a.k,'<path d="M-12 -4 L0 22 L12 -4" stroke="'+c+'" stroke-width="5" fill="none"/><circle cy="26" r="11" fill="#F5C518" stroke="#7A5B00" stroke-width="2"/><path d="M0 19 l2.4 5 5.4 .7 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.7Z" fill="'+c+'"/>'),
 garland:(a,c)=>gOf(a,a.nx,a.ny,a.k,[-18,-9,0,9,18].map((x,i)=>'<circle cx="'+x+'" cy="'+(i%2?6:3)+'" r="6" fill="'+(i%2?c:'#FFD43B')+'"/><circle cx="'+x+'" cy="'+(i%2?6:3)+'" r="2" fill="#fff"/>').join(''))
};
const FACE={
 round:(a,c)=>gOf(a,a.ex,a.ey,a.k,'<circle r="10" fill="#fff" fill-opacity=".35" stroke="'+c+'" stroke-width="3"/><path d="M10 -2 L26 -4" stroke="'+c+'" stroke-width="3"/><path d="M-10 -3 L-22 -6" stroke="'+c+'" stroke-width="3"/>'),
 sun:(a,c)=>gOf(a,a.ex,a.ey,a.k,'<rect x="-12" y="-8" width="24" height="16" rx="7" fill="'+c+'"/><path d="M12 -2 L28 -4" stroke="'+c+'" stroke-width="3"/><path d="M-12 -3 L-24 -6" stroke="'+c+'" stroke-width="3"/>'),
 star:(a,c)=>gOf(a,a.ex,a.ey,a.k,'<path d="M0 -13 l3.6 8 8.8 .9 -6.6 5.8 2 8.6 -7.8 -4.5 -7.8 4.5 2 -8.6 -6.6 -5.8 8.8 -.9Z" fill="'+c+'" stroke="#fff" stroke-width="1.5"/><path d="M12 0 L28 -3" stroke="'+c+'" stroke-width="3"/>'),
 heart:(a,c)=>gOf(a,a.ex,a.ey,a.k,'<path d="M0 10 C-18 -2 -10 -16 0 -6 C10 -16 18 -2 0 10Z" fill="'+c+'" fill-opacity=".85" stroke="#fff" stroke-width="1.5"/><path d="M13 -2 L28 -4" stroke="'+c+'" stroke-width="3"/>'),
 goggles:(a,c)=>gOf(a,a.ex,a.ey,a.k,'<circle r="12" fill="#BFE9FF" fill-opacity=".5" stroke="'+c+'" stroke-width="4"/><path d="M12 0 L30 -2" stroke="'+c+'" stroke-width="5"/><path d="M-12 -2 L-24 -6" stroke="'+c+'" stroke-width="5"/>')
};
const BACK={
 cape:{behind:0,draw:(a,c)=>gOf(a,a.bx,a.by+4,a.k,'<path d="M-30 -2 Q-60 24 -48 66 L-4 36 Z" fill="'+c+'"/><path d="M-30 -2 Q-60 24 -48 66" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6"/>')},
 pack:{behind:0,draw:(a,c)=>gOf(a,a.bx-8,a.by+10,a.k,'<rect x="-22" y="0" width="30" height="36" rx="9" fill="'+c+'"/><rect x="-18" y="14" width="22" height="14" rx="4" fill="#000" opacity=".15"/><path d="M-4 0 L8 -8" stroke="'+c+'" stroke-width="4"/>')},
 wings:{behind:1,draw:(a,c)=>gOf(a,a.bx-4,a.by+4,a.k,'<path d="M0 0 Q-34 -34 -52 -10 Q-34 4 0 10Z" fill="'+c+'" fill-opacity=".75" stroke="#fff" stroke-width="2"/><path d="M0 8 Q-30 14 -42 34 Q-18 34 2 18Z" fill="'+c+'" fill-opacity=".6" stroke="#fff" stroke-width="2"/>')},
 balloons:{behind:1,draw:(a,c)=>gOf(a,a.bx-10,a.by+2,a.k,'<path d="M0 0 L-16 -50 M0 0 L6 -58 M0 0 L22 -48" stroke="#555" stroke-width="1.5" fill="none"/><ellipse cx="-16" cy="-62" rx="11" ry="14" fill="'+c+'"/><ellipse cx="6" cy="-72" rx="11" ry="14" fill="#FFD43B"/><ellipse cx="22" cy="-60" rx="11" ry="14" fill="#4DABF7"/>')},
 parasol:{behind:0,draw:(a,c)=>gOf(a,a.bx-6,a.by,a.k,'<path d="M0 0 L-8 -50" stroke="#6B4A2B" stroke-width="3"/><path d="M-44 -48 Q-8 -92 28 -48 Q10 -56 -8 -48 Q-26 -56 -44 -48Z" fill="'+c+'"/>')}
};
const SIDE={
 ball:{draw:(a,c)=>'<g><circle cx="'+a.gx+'" cy="'+(a.gy-12)+'" r="12" fill="'+c+'"/><path d="M'+(a.gx-12)+' '+(a.gy-12)+' h24 M'+a.gx+' '+(a.gy-24)+' v24" stroke="#fff" stroke-width="2.5" opacity=".7"/></g>'},
 drum:{draw:(a,c)=>'<g><rect x="'+(a.gx-14)+'" y="'+(a.gy-26)+'" width="28" height="26" rx="5" fill="'+c+'"/><ellipse cx="'+a.gx+'" cy="'+(a.gy-26)+'" rx="14" ry="5" fill="#FFE8B0"/><path d="M'+(a.gx-14)+' '+(a.gy-20)+' l8 20 l8 -20 l8 20" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></g>'},
 flower:{draw:(a,c)=>'<g><rect x="'+(a.gx-9)+'" y="'+(a.gy-12)+'" width="18" height="12" rx="3" fill="#B5702A"/><path d="M'+a.gx+' '+(a.gy-12)+' v-16" stroke="#2E9E5B" stroke-width="3"/><circle cx="'+a.gx+'" cy="'+(a.gy-32)+'" r="8" fill="'+c+'"/><circle cx="'+a.gx+'" cy="'+(a.gy-32)+'" r="3.5" fill="#FFD43B"/></g>'}
};
/* catalogue : id, emplacement, nom, prix, monnaie */
const COS=[];const COSBY={};
function addCos(slot,key,name,i,fn,price,cur,behind){const id=slot+'-'+key+'-'+i;const ci=(i+slot.length)%CC.length;const c=CC[ci];const o={id,slot,name:name.slice(-1)==='!'?name.slice(0,-1):name+(slot==='side'?'':' '+CCN[ci]),price,cur:cur||'star',behind:behind,draw:a=>fn(a,c),color:c};COS.push(o);COSBY[id]=o;}
(function(){
 const hats=[['party','Chapeau de fête',12],['beanie','Bonnet',14],['crown','Couronne',30],['tophat','Haut-de-forme',22],['cowboy','Chapeau de cow-boy',20],['wizard','Chapeau de magicien',26]];
 hats.forEach((h,j)=>[0,1].forEach(i=>{const gold=h[0]==='crown';addCos('hat',h[0],gold?(i?'Couronne argentée!':'Couronne dorée!'):h[1],j*2+i+(i?1:0),gold&&i?(a,c)=>HAT.crown(a,'#E6E6EE'):(a,c)=>HAT[h[0]](a,gold?'#F5C518':c),h[2]+(i?4:0),gold&&i?'gem':'star');}));
 const necks=[['scarf','Écharpe',12],['bowtie','Nœud papillon',10],['bandana','Bandana',12],['medal','Médaille',16],['garland','Collier de fleurs',14]];
 necks.forEach((h,j)=>[0,1].forEach(i=>addCos('neck',h[0],h[1],j*2+i+3,(a,c)=>NECK[h[0]](a,c),h[2]+(i?3:0))));
 const faces=[['round','Lunettes rondes',12],['sun','Lunettes de soleil',14],['star','Lunettes étoile',18],['heart','Lunettes cœur',18],['goggles','Lunettes de plongée',16]];
 faces.forEach((h,j)=>[0,1].forEach(i=>addCos('face',h[0],h[1],j*2+i+1,(a,c)=>FACE[h[0]](a,c),h[2]+(i?3:0))));
 const backs=[['cape','Cape',24],['pack','Sac à dos',18],['wings','Ailes de fée',10],['balloons','Ballons',16],['parasol','Ombrelle',20]];
 backs.forEach((h,j)=>[0,1].forEach(i=>{const o=BACK[h[0]];addCos('back',h[0],h[1],j*2+i,(a,c)=>o.draw(a,c),h[0]==='wings'?(i?12:8):h[2]+(i?4:0),h[0]==='wings'?'gem':'star',!!o.behind);}));
 [['ball','Ballon de foot',12],['drum','Tambour',16],['flower','Pot de fleurs',10]].forEach((h,j)=>addCos('side',h[0],h[1],j+2,(a,c)=>SIDE[h[0]].draw(a,c),h[2]));
})();
const SLOTS=[['hat','Chapeaux','🎩'],['face','Lunettes','🕶️'],['neck','Cou','🧣'],['back','Dos','🎒'],['side','À côté','⚽']];

/* ---------- camp de base : 12 emplacements, 3 niveaux ---------- */
const CAMP=[
 {id:'tent',n:'La tente',x:62,y:186,draw:l=>'<path d="M-34 24 L0 -28 L34 24Z" fill="'+(['#E8A33C','#D6336C','#2C6BD8'][l-1])+'"/><path d="M0 -28 L0 24" stroke="#00000033" stroke-width="3"/><path d="M-8 24 L0 6 L8 24Z" fill="#3B2A18"/>'+(l>=2?'<circle cy="-32" r="4" fill="#FFD43B"/>':'')+(l>=3?'<path d="M-34 24 L34 24" stroke="#fff" stroke-width="3" stroke-dasharray="4 5"/>':'')},
 {id:'fire',n:'Le feu de camp',x:132,y:218,draw:l=>'<path d="M-16 20 L16 8 M-16 8 L16 20" stroke="#6B4A2B" stroke-width="6" stroke-linecap="round"/><path d="M0 8 Q-14 -6 -4 -22 Q0 -10 8 -16 Q16 -4 0 8Z" fill="#FF7A1A"/><path d="M0 6 Q-6 -2 0 -10 Q6 -2 0 6Z" fill="#FFD43B"/>'+(l>=2?'<circle cx="-22" cy="22" r="4" fill="#999"/><circle cx="22" cy="22" r="4" fill="#999"/>':'')+(l>=3?'<path d="M-30 -20 l4 8 l-8 0Z M30 -26 l4 8 l-8 0Z" fill="#FFD43B"/>':'')},
 {id:'flag',n:'Le drapeau',x:300,y:150,draw:l=>'<path d="M0 30 L0 -44" stroke="#6B4A2B" stroke-width="4"/><path d="M0 -44 L30 -34 L0 -22Z" fill="'+(['#E8453C','#2E9E5B','#8E44AD'][l-1])+'"/>'+(l>=2?'<circle cx="12" cy="-34" r="3" fill="#fff"/>':'')+(l>=3?'<path d="M-10 30 h20" stroke="#6B4A2B" stroke-width="5"/><circle cy="-48" r="4" fill="#FFD43B"/>':'')},
 {id:'well',n:'Le puits',x:232,y:206,draw:l=>'<rect x="-22" y="-2" width="44" height="26" rx="4" fill="#B0A090"/><path d="M-22 -2 h44" stroke="#8A7A6A" stroke-width="4"/><path d="M-18 -2 V-28 M18 -2 V-28 M-22 -28 h44" stroke="#6B4A2B" stroke-width="4" fill="none"/>'+(l>=2?'<path d="M-24 -28 L0 -42 L24 -28Z" fill="#B5702A"/>':'')+(l>=3?'<circle cx="0" cy="-16" r="4" fill="#4DABF7"/>':'')},
 {id:'garden',n:'Le potager',x:36,y:236,draw:l=>'<rect x="-30" y="0" width="60" height="16" rx="4" fill="#8A5A2B"/>'+[-18,0,18].slice(0,l).map(x=>'<path d="M'+x+' 0 v-14" stroke="#2E9E5B" stroke-width="3"/><circle cx="'+x+'" cy="-18" r="7" fill="'+(['#E8453C','#FFD43B','#F28C28'][Math.abs(x)%3])+'"/>').join('')},
 {id:'swing',n:'La balançoire',x:196,y:150,draw:l=>'<path d="M-26 28 L-14 -30 L14 -30 L26 28" stroke="#6B4A2B" stroke-width="4" fill="none"/><path d="M-6 -30 v36 M6 -30 v36" stroke="#444" stroke-width="2"/><rect x="-10" y="4" width="20" height="5" rx="2" fill="'+(['#2C6BD8','#E8453C','#8E44AD'][l-1])+'"/>'+(l>=3?'<circle cy="-34" r="4" fill="#FFD43B"/>':'')},
 {id:'drum',n:'Le tambour',x:104,y:136,draw:l=>'<rect x="-18" y="-10" width="36" height="30" rx="6" fill="'+(['#B5702A','#E8453C','#2C6BD8'][l-1])+'"/><ellipse cy="-10" rx="18" ry="6" fill="#FFE8B0"/><path d="M-18 -4 l9 24 l9 -24 l9 24 l9 -24" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>'+(l>=2?'<path d="M-26 -22 l10 8 M26 -22 l-10 8" stroke="#6B4A2B" stroke-width="3"/>':'')},
 {id:'bridge',n:'Le petit pont',x:268,y:236,draw:l=>'<path d="M-40 12 Q0 -14 40 12" stroke="#6B4A2B" stroke-width="9" fill="none"/>'+(l>=2?'<path d="M-30 6 v-14 M0 -2 v-14 M30 6 v-14" stroke="#8A5A2B" stroke-width="3"/>':'')+(l>=3?'<path d="M-34 -8 Q0 -30 34 -8" stroke="#8A5A2B" stroke-width="3" fill="none"/>':'')},
 {id:'mill',n:'Le moulin à vent',x:332,y:216,draw:l=>'<path d="M-12 26 L-7 -16 L7 -16 L12 26Z" fill="#E8D5B0"/><g class="spin"><path d="M0 -22 L-4 -50 L4 -50Z M0 -22 L28 -26 L28 -18Z M0 -22 L4 6 L-4 6Z M0 -22 L-28 -26 L-28 -18Z" fill="'+(['#B5702A','#E8453C','#2C6BD8'][l-1])+'"/></g><circle cy="-22" r="4" fill="#3B2A18"/>'},
 {id:'light',n:'La tour de guet',x:162,y:176,draw:l=>'<path d="M-14 28 L-8 -22 L8 -22 L14 28Z" fill="#B0A090"/><rect x="-14" y="-34" width="28" height="12" rx="3" fill="#8A7A6A"/><path d="M-16 -34 L0 -50 L16 -34Z" fill="'+(['#B5702A','#E8453C','#2C6BD8'][l-1])+'"/>'+(l>=3?'<circle cy="-28" r="4" fill="#FFD43B"/>':'')},
 {id:'hammock',n:'Le hamac',x:18,y:166,draw:l=>'<path d="M-22 -24 V26 M22 -24 V26" stroke="#6B4A2B" stroke-width="5"/><path d="M-22 -14 Q0 14 22 -14" stroke="'+(['#2E9E5B','#D6336C','#F5B93A'][l-1])+'" stroke-width="8" fill="none"/>'},
 {id:'tele',n:'Le télescope',x:350,y:152,draw:l=>'<path d="M0 28 L-14 4 M0 28 L14 4 M0 28 L0 8" stroke="#6B4A2B" stroke-width="3"/><rect x="-6" y="-24" width="40" height="12" rx="5" fill="'+(['#8E44AD','#2C6BD8','#E8453C'][l-1])+'" transform="rotate(-24)"/>'+(l>=3?'<path d="M-10 -34 l2 4 l4 .6 -3 3 .8 4 -3.8 -2 -3.8 2 .8 -4 -3 -3 4 -.6Z" fill="#FFD43B"/>':'')}
];
const CAMP_COST=[30,60,90];
function campSVG(camp,t){t=t||0;
 let s='<svg class="camp" viewBox="0 0 400 270" role="img" aria-label="Ton camp de base"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>';
 s+='<rect width="400" height="270" fill="url(#sky)"/><circle cx="330" cy="46" r="24" fill="#FFD43B" opacity=".95"/><path d="M0 150 Q70 112 140 142 T290 140 T400 128 V270 H0Z" fill="var(--hill)"/><path d="M0 190 Q120 158 220 188 T400 180 V270 H0Z" fill="var(--grass)"/>';
 s+='<g fill="var(--acacia)"><path d="M300 118 h4 v22 h-4Z"/><ellipse cx="302" cy="112" rx="30" ry="10"/></g>';
 const ord=CAMP.slice().sort((a,b)=>a.y-b.y);
 ord.forEach(b=>{const l=camp[b.id]||0;const g='<g transform="translate('+b.x+' '+b.y+')" data-slot="'+b.id+'" class="cslot'+(l?'':' empty')+'" tabindex="0" role="button" aria-label="'+b.n+(l?', niveau '+l:', à construire')+'">';
  s+=g+(l?b.draw(l):'<circle r="16" fill="#ffffff44" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/><path d="M-7 0 h14 M0 -7 v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>')+'<circle r="30" fill="transparent"/></g>';});
 return s+'</svg>';}
