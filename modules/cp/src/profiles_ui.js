/* ===== « Qui joue ? » : choix de l'enfant ===== */
VIEWS.who=root=>{
 root.className='';document.body.removeAttribute('data-role');
 root.innerHTML='<div class="wrap whow"><div class="hero"><div class="trio" aria-hidden="true">🦒🐘🦁</div><h1>Qui joue aujourd’hui ?</h1><p class="lead">Touche ton prénom.</p></div>'
  +'<div class="kidgrid">'+KIDS.list.map(k=>'<button class="kidc" data-k="'+k.id+'" aria-label="'+$esc(k.name||'Nouvel enfant')+'"><div class="kimg">'+(k.species?animalSVG(k.species,Math.max(1,Math.min(5,k.stage||2)),{},{}):'<span class="kq">❓</span>')+'</div><b>'+$esc(k.name||'Nouvel enfant')+'</b><small>'+(k.stars!=null?k.stars+' ⭐':'Premier jeu')+'</small></button>').join('')+'</div>'
  +'<div class="card addkid"><div class="row"><button class="btn ghost" data-addtoggle>➕ Ajouter un enfant</button></div><div class="row addf" hidden><input type="text" id="k_new" maxlength="20" placeholder="Prénom" class="grow" autocomplete="off"><button class="btn" data-kadd>OK</button></div><p class="small muted" id="kres"></p></div>'
  +'<div class="row center"><button class="btn ghost small" data-par>🔒 Espace parents</button></div></div>';
 $q('[data-addtoggle]',root).onclick=function(){sfx('tap');$q('.addf',root).hidden=false;this.parentNode.hidden=true;$q('#k_new').focus();};
 const doAdd=()=>{const nm=$q('#k_new').value.trim();if(!nm){$q('#kres').textContent='Écris d’abord un prénom.';return;}if(KIDS.list.length>=8){$q('#kres').textContent='Huit enfants au maximum.';return;}if(KIDS.list.some(k=>(k.name||'').toLowerCase()===nm.toLowerCase())){$q('#kres').textContent='Ce prénom existe déjà : ajoute une lettre pour les distinguer.';return;}ac();sfx('ok');addKid(nm);};
 $q('[data-kadd]',root).onclick=doAdd;$q('#k_new',root).onkeydown=e=>{if(e.key==='Enter')doAdd();};
 $qa('[data-k]',root).forEach(b=>b.onclick=()=>{ac();sfx('ok');const k=kidEntry(b.dataset.k);if(k&&k.name)speak('Bonjour '+k.name+' !',.85);switchKid(b.dataset.k);});
 $q('[data-par]',root).onclick=async()=>{sfx('tap');if(!KID){await loadKid(KIDS.list[0].id);if(!S.cfg.species)S.cfg.species='giraffe';}go('pin');};
 setTimeout(()=>{if(APP.view==='who')speak('Qui joue aujourd’hui ?',.85);},400);
};
