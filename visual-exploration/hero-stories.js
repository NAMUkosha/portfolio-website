(() => {
  const root = document.querySelector('#portfolio-motion');
  if (!root) return;
  const { reduced, content } = WenjiaMotion;
  // Content and assets are independent of the interaction/animation implementation.
  const objects = [
    {id:'hair-tie', name:'Hair tie', title:'Hair up. Game on.'},
    {id:'coffee-tea', name:'Coffee and tea', title:'Coffee or tea? Yes.'},
    {id:'puzzle', name:'Puzzle', title:'Occupational hazard: asking why.'},
    {id:'knitting', name:'Knitting', title:'One stitch at a time.'},
    {id:'controller', name:'Indie games', title:'Ask me about indie games.'}
  ].map(item => ({...item, image:mediaVariants.hero[`assets/personal-objects/${item.id}.png`]?.[0]||`assets/personal-objects/${item.id}.png`}));
  // Tight visible bounds; retain original PNGs and crop their transparent margins in CSS.
  const bounds = {'hair-tie':[1536,1024,380,184,744,622],'coffee-tea':[1774,887,377,233,918,449],puzzle:[1536,1024,388,193,744,603],knitting:[1774,887,400,174,1056,547],controller:[1536,1024,238,156,1055,742]};
  const inline = id => {
    const item = objects.find(o => o.id === id);
    const [w,h,x,y,cw,ch]=bounds[id];
    const crop=`--object-ratio:${cw/ch};--asset-width:${w/cw*100}%;--asset-height:${h/ch*100}%;--asset-left:${-x/cw*100}%;--asset-top:${-y/ch*100}%`;
    return `<button style="${crop}" type="button" class="hero-object" data-object="${id}" aria-label="${item.name}: ${item.title}" aria-controls="hero-story" aria-pressed="false"><img src="${item.image}" alt="" width="60" height="54" decoding="async"></button>`;
  };
  const hero = document.createElement('section');
  hero.className = 'personal-hero'; hero.setAttribute('aria-labelledby','personal-title');
  hero.innerHTML = `<div class="hero-introduction"><h1 id="personal-title" tabindex="-1">Hi, I'm Wenjia Shi</h1><p class="hero-sentence">
    <span class="hero-keep">a designer, ${inline('hair-tie')}</span>
    <span class="hero-keep">curious ${inline('controller')} tinkerer,</span>
    <span class="hero-keep">occasional ${inline('coffee-tea')} overthinker,</span>
    <span class="hero-keep">and ${inline('puzzle')} an AI optimist. ${inline('knitting')}</span>
  </p><div class="hero-credentials"><span class="ui-chip">Information Science @ Cornell</span><span class="ui-chip">UI/UX Designer &amp; Researcher @ UXSPOT</span></div></div><div class="hero-exhibition" id="hero-story" role="region" aria-label="Personal object story" aria-live="polite" aria-atomic="true"><div class="hero-display"></div><div class="hero-story-copy"><h2></h2></div></div>`;
  const scrollCue = root.querySelector('.scroll-cue');
  root.append(hero);
  const display = hero.querySelector('.hero-display'), copy = hero.querySelector('.hero-story-copy');
  const buttons = [...hero.querySelectorAll('.hero-object')];
  // Pre-create all five small assets. Only the selected image participates in accessibility.
  objects.forEach(item => {
    const img = new Image(300,270); img.src=item.image; img.alt=item.name;
    img.dataset.object=item.id; img.hidden=true; display.append(img);
  });
  const images = [...display.querySelectorAll('img')];
  const exhibition = hero.querySelector('.hero-exhibition');
  const transitions = new Map();
  let entrance = [], selected = null, entered = false, wasVisible = false, exitAnimation;
  function finishStories() {
    transitions.forEach(animation => animation.cancel());
    transitions.clear();
    images.forEach(img => { img.hidden = img.dataset.object !== selected; });
  }

  function select(id, animate = true) {
    if (selected === id) return;
    selected = id;
    hero.dataset.selected = id || 'idle';
    exhibition.classList.toggle('is-active', Boolean(id));
    exhibition.setAttribute('aria-hidden', String(!id));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.object === id)));
    for (const img of images) {
      const showing = img.dataset.object === id;
      img.setAttribute('aria-hidden', String(!showing));
      if (!animate || reduced.matches) continue;
      if (!showing && img.hidden) continue;
      const current = transitions.get(img);
      let from;
      if (current) {
        const { opacity, transform } = getComputedStyle(img);
        from = { opacity, transform };
        current.cancel();
      }
      img.hidden = false;
      const animation = content(img, { entering: showing, role: showing ? 'control' : 'micro', from });
      transitions.set(img, animation);
      animation.finished.then(() => {
        if (transitions.get(img) !== animation) return;
        img.hidden = img.dataset.object !== selected;
        animation.cancel();
        transitions.delete(img);
      }).catch(() => {});
    }
    if (!animate || reduced.matches) finishStories();
    copy.querySelector('h2').textContent = objects.find(item => item.id === id)?.title || '';
  }
  let hovered=null, focused=null, touchSelected=null, guided=null;
  // The scripted preview owns the exhibition until Wenjia releases it.
  const refresh=()=>select(guided||hovered||focused||touchSelected);
  root.addEventListener('wenjia:preview-object',event=>{guided=objects.some(item=>item.id===event.detail)?event.detail:null;refresh();});
  buttons.forEach(button=>{
    button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=button.dataset.object;refresh();}});
    button.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hovered=null;refresh();}});
    button.addEventListener('focus',()=>{if(button.matches(':focus-visible')){focused=button.dataset.object;refresh();}});
    button.addEventListener('blur',()=>{focused=null;refresh();});
    button.addEventListener('click',event=>{
      if(event.detail===0){focused=button.dataset.object;}
      else if(event.pointerType==='touch'||event.pointerType==='pen'||!matchMedia('(hover: hover)').matches){
        touchSelected=touchSelected===button.dataset.object?null:button.dataset.object;
      }
      refresh();
    });
  });
  document.addEventListener('pointerdown',event=>{if(!event.target.closest('.hero-object')){touchSelected=null;focused=null;hovered=null;refresh();}});
  hero.querySelector('.hero-exhibition').setAttribute('aria-hidden','true');
  // Greeting text scrolls naturally. Project swipes belong to the image stage.
  let assetsReady=false, revealing=false;
  const readyAssets=Promise.all([document.fonts.ready,...[...hero.querySelectorAll('img'),...display.querySelectorAll('img')].map(img=>img.decode().catch(()=>{}))]);
  Promise.race([readyAssets,new Promise(resolve=>setTimeout(resolve,1800))]).then(()=>{
    assetsReady=true;document.documentElement.classList.remove('home-booting');sync();
  });
  document.addEventListener('opening:reveal',()=>{revealing=true;sync();});
  function sync() {
    const visible=root.classList.contains('is-greeting')&&!root.hidden;
    hero.inert=!visible;
    if(!visible){hovered=null;focused=null;touchSelected=null;guided=null;select(null,false);}
    if(visible){exitAnimation?.cancel();hero.hidden=false;}
    else if(wasVisible&&!reduced.matches&&!root.hidden){
      exitAnimation = content(hero, { entering: false, role: 'ui' });
      exitAnimation.finished.then(()=>{if(!root.classList.contains('is-greeting'))hero.hidden=true;}).catch(()=>{});
    }else if(!wasVisible&&!exitAnimation)hero.hidden=true;
    else if(reduced.matches||root.hidden)hero.hidden=true;
    wasVisible=visible;
    const opening=document.querySelector('#opening')||document.documentElement.classList.contains('opening-pending');
    if(!visible||!assetsReady||(opening&&!revealing)||entered)return;
    entered=true;hero.classList.add('has-entered');
    if(reduced.matches)return;
    const sequence = [hero.querySelector('.hero-introduction'), scrollCue];
    entrance = sequence.map((element, index) => content(element, { role: 'surface', delay: index * 60 }));
  }
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    finishStories();
    entrance.forEach(animation => animation?.cancel());
    entrance = [];
    exitAnimation?.cancel();
    exitAnimation = null;
    sync();
  });
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class','hidden']});
  const openingObserver=new MutationObserver(()=>{sync();if(entered)openingObserver.disconnect();});
  openingObserver.observe(document.body,{childList:true});
  openingObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
  sync();
})();
