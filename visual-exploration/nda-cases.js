const ndaCases = (()=>{
 const content=ndaContent;
 let observer=null,events=null;
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const unityTopics = ['Project context','Fieldwork','Design challenge','Information architecture','Navigation','Access and roles','Progress tracking','Model inspection','Precision records','Implementation','Design system','Reflection'];
 const imageURL=file=>'assets/nda-cases/'+file;
 function stopImages(){observer?.disconnect();observer=null;events?.abort();events=null;}
 const figure=p=>{
  const image=`<img data-private-asset="${esc(p.file)}" alt="${esc(p.caption)}" width="1920" height="1080" decoding="async">`;
  const frame=p.zoom===true?`<button class="private-image-frame private-image-open" data-private-open type="button" aria-label="Enlarge ${esc(p.caption)}">${image}</button>`:`<div class="private-image-frame">${image}</div>`;
  return `<figure class="private-figure">${frame}<figcaption>${esc(p.caption)}<span class="private-image-status" role="status"></span></figcaption></figure>`;
 };
 function markup(id){
  const project=content?.[id];if(!project)throw Error('LOCKED');
  return `<article class="private-case" data-private-case="${id}">${project.header || `<header id="${id}-overview" data-project-index="Overview"><p class="small">${esc(project.eyebrow)}</p><h1>${esc(project.title)}</h1><p>${esc(project.intro)}</p><p class="private-credits">${esc(project.credits)}</p></header>`}${project.body || project.sections.map((s,i)=>`<section id="${id}-section-${i}" data-project-index="${esc(s.title)}"><div class="private-copy"><p class="small">${esc(unityTopics[i] || '')}</p><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></div>${s.images.map(figure).join('')}</section>`).join('')}<section id="${id}-original" data-project-index="Complete presentation"><div class="private-copy"><h2>The complete presentation</h2><p>Swipe across the image or use the side arrows to browse all ${project.deck.length} pages.</p></div><div class="private-deck" data-deck-index="0"><div class="private-deck-stage" tabindex="0" aria-label="Presentation viewer. Use left and right arrow keys."><div class="private-deck-page">${figure(project.deck[0])}</div><button class="deck-arrow deck-prev" data-deck-step="-1" aria-label="Previous page" disabled><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 5-7 7 7 7"/></svg></button><button class="deck-arrow deck-next" data-deck-step="1" aria-label="Next page"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg></button></div><div class="private-deck-controls"><label>Page <select aria-label="Presentation page">${project.deck.map((p,i)=>`<option value="${i}">${i+1} / ${project.deck.length}</option>`).join('')}</select></label><span class="deck-announcement" aria-live="polite">1 / ${project.deck.length}</span></div></div></section><dialog class="private-image-dialog" aria-label="Full-size project page"><button class="private-image-close" aria-label="Close enlarged page">Close ×</button><div><img alt=""></div></dialog></article>`;
 }
 function startImages(reader){
  stopImages();events=new AbortController();const signal=events.signal,root=reader.querySelector('[data-private-case]');if(!root)return;
  const project=content[root.dataset.privateCase],dialog=root.querySelector('dialog');
  async function load(img){if(img.dataset.loaded||img.dataset.loading)return;img.dataset.loading='true';const file=img.dataset.privateAsset,status=img.closest('figure').querySelector('.private-image-status');try{const url=await imageURL(file);if(signal.aborted||!img.isConnected)return;img.src=url;img.dataset.loaded='true';if(status)status.textContent='';}catch{if(!signal.aborted&&status)status.textContent=' Image could not load.';}finally{delete img.dataset.loading;}}
  observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);load(e.target);}}),{root:reader,rootMargin:'400px 0px'});
  root.querySelectorAll('[data-private-asset]').forEach(img=>observer.observe(img));
  const deck=root.querySelector('.private-deck');
  let deckRequest=0,shownIndex=0;
  async function select(index){
   index=Math.max(0,Math.min(project.deck.length-1,index));const request=++deckRequest;deck.dataset.deckIndex=index;deck.querySelector('select').value=index;deck.querySelector('[data-deck-step="-1"]').disabled=index===0;deck.querySelector('[data-deck-step="1"]').disabled=index===project.deck.length-1;deck.setAttribute('aria-busy','true');
   try{const url=await imageURL(project.deck[index].file),ready=new Image();ready.src=url;await ready.decode();if(signal.aborted||request!==deckRequest)return;const box=document.createElement('div');box.innerHTML=figure(project.deck[index]);const img=box.querySelector('img');img.src=url;img.dataset.loaded='true';deck.querySelector('.private-deck-page').replaceChildren(...box.childNodes);shownIndex=index;deck.querySelector('.deck-announcement').textContent=`${index+1} / ${project.deck.length}`;
   }catch{if(request===deckRequest&&!signal.aborted){deck.dataset.deckIndex=shownIndex;deck.querySelector('select').value=shownIndex;deck.querySelector('[data-deck-step="-1"]').disabled=shownIndex===0;deck.querySelector('[data-deck-step="1"]').disabled=shownIndex===project.deck.length-1;deck.querySelector('.deck-announcement').textContent='Page could not load. Please try again.';}}
   finally{if(request===deckRequest)deck.removeAttribute('aria-busy');}
  }
  deck.querySelector('select').addEventListener('change',e=>select(+e.target.value),{signal});
  if(root.dataset.privateCase==='google')startGoogleCase(root,signal);
  root.addEventListener('change',e=>{const checklist=e.target.closest('.case-checklist');if(checklist)checklist.querySelector('output').textContent=`${checklist.querySelectorAll('input:checked').length} / 3 reviewed`;},{signal});
  const stage=deck.querySelector('.private-deck-stage');let gesture=null,suppressClickUntil=0;
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('.deck-arrow')||e.button!==0)return;gesture={x:e.clientX,y:e.clientY,id:e.pointerId};},{signal});
  stage.addEventListener('pointerup',e=>{if(!gesture||e.pointerId!==gesture.id)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){suppressClickUntil=performance.now()+500;select(+deck.dataset.deckIndex+(dx<0?1:-1));}},{signal});
  stage.addEventListener('pointercancel',()=>gesture=null,{signal});
  stage.addEventListener('dragstart',e=>e.preventDefault(),{signal});
  stage.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();select(+deck.dataset.deckIndex+(e.key==='ArrowRight'?1:-1));},{signal});
  root.addEventListener('click',async e=>{if(stage.contains(e.target)&&performance.now()<suppressClickUntil){e.preventDefault();return;}const step=e.target.closest('[data-deck-step]');if(step){select(+deck.dataset.deckIndex + +step.dataset.deckStep);return;}
   if(e.target.closest('.private-image-close')||e.target===dialog){dialog.close();return;}
   const trigger=e.target.closest('[data-private-open]');if(!trigger)return;const source=trigger.querySelector('img');await load(source);if(signal.aborted||!source.dataset.loaded)return;const large=dialog.querySelector('img');large.src=source.src;large.alt=source.alt;dialog.showModal();
  },{signal});
 }
 return {markup,startImages,stopImages};
})();
