/* ===== Découpage des phrases et clés des clips de voix (partagé : navigateur et outil de génération) ===== */
function vNorm(t){return String(t==null?'':t).replace(/\s+/g,' ').trim();}
function vSplit(t){t=vNorm(t);if(!t)return [];return t.split(/(?<=[.?!:;…])\s+(?![»”])/).map(s=>s.trim()).filter(Boolean);}
function vKey(lang,seg){const s=(/^en/i.test(lang||'')?'e|':'f|')+vNorm(seg);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);}
