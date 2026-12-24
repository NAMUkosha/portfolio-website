(() => {
  'use strict';
  const paths = {
    default:'M 16 7 C 21 7 25 11 25 16 C 25 21 21 25 16 25 C 11 25 7 21 7 16 C 7 11 11 7 16 7 Z',
    hover:'M 16 3 C 18 3 19 11 21 11 C 21 13 29 14 29 16 C 29 18 21 19 21 21 C 19 21 18 29 16 29 C 14 29 13 21 11 21 C 11 19 3 18 3 16 C 3 14 11 13 11 11 C 13 11 14 3 16 3 Z',
    arrow:'M 16 30 L 4 18 Q 2 16 4 14 Q 6 12 8 14 L 13 19 L 13 5 Q 13 2 16 2 Q 19 2 19 5 L 19 19 L 24 14 Q 26 12 28 14 Q 30 16 28 18 Z',
    beam:'M 10 3 C 10 2 22 2 22 3 C 23 4 23 6 22 7 C 21 8 19 7 19 8 C 19 8 19 24 19 24 C 19 25 21 24 22 25 C 23 26 23 28 22 29 C 22 30 10 30 10 29 C 9 28 9 26 10 25 C 11 24 13 25 13 24 C 13 24 13 8 13 8 C 13 7 11 8 10 7 C 9 6 9 4 10 3 Z'
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const css = (name, el = document.documentElement) => getComputedStyle(el).getPropertyValue(`--ds-cursor-${name}`).trim();
  const ms = (name, el) => parseFloat(css(name, el)) || 0;
  const sleep = (time, signal) => new Promise(resolve => {
    if(signal?.aborted){resolve();return;}
    const finish=()=>{clearTimeout(id);signal?.removeEventListener('abort',finish);resolve();};
    const id=setTimeout(finish,time);signal?.addEventListener('abort',finish,{once:true});
  });
  const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
  const smooth=t=>t*t*(3-2*t);
  const point=(a,b,t,bend=1)=>{
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),bow=Math.min(110,d*.25)*bend;
    const nx=d?dy/d:0,ny=d?-dx/d:0,u=1-t;
    const c1={x:a.x+dx*.25+nx*bow,y:a.y+dy*.25+ny*bow};
    const c2={x:a.x+dx*.72+nx*bow*.72,y:a.y+dy*.72+ny*bow*.72};
    return {x:u*u*u*a.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*b.x,y:u*u*u*a.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*b.y};
  };
  function glyph(wenjia = false) {
    const node = document.createElement('span');
    node.className = `cx-cursor ${wenjia ? 'cx-cursor--wenjia' : 'cx-cursor--visitor'}`;
    node.setAttribute('aria-hidden', 'true');
    node.innerHTML = `<svg viewBox="0 0 32 32"><path d="${paths.default}"/></svg>${wenjia ? '<span class="cx-name">Wenjia</span>' : ''}`;
    return node;
  }
  function shape(node, state) {
    const path = node.querySelector('path');
    const kind = state === 'click' ? 'hover' : state === 'I-beam' ? 'beam' : state;
    if (!paths[kind] || path.dataset.state === kind) return;
    path.dataset.state = kind;
    if (reduced.matches || !path.isConnected) { path.setAttribute('d', paths[kind]); return; }
    const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const points = d => { probe.setAttribute('d', d); const length = probe.getTotalLength(); return Array.from({length:64}, (_,i) => { const p = probe.getPointAtLength(length*i/64); return [p.x,p.y]; }); };
    const from = points(path.getAttribute('d')), to = points(paths[kind]), serial = (path._serial || 0) + 1;
    path._serial = serial;
    const start = performance.now(), duration = ms('morph', node);
    function frame(now) {
      if (path._serial !== serial) return;
      const p = Math.min(1, (now-start)/duration), t = 1 - (1-p)**3;
      path.setAttribute('d', 'M ' + from.map((point,i) => `${(point[0]+(to[i][0]-point[0])*t).toFixed(2)} ${(point[1]+(to[i][1]-point[1])*t).toFixed(2)}`).join(' L ') + ' Z');
      if (p < 1) requestAnimationFrame(frame); else path.setAttribute('d', paths[kind]);
    }
    requestAnimationFrame(frame);
  }
  function move(node, x, y) { node.style.left = `${x}px`; node.style.top = `${y}px`; }
  // Each move has its own continuous cubic path. Only entry/exit changes opacity.
  function travel(node, start, end, duration, signal, options = {}) {
    if(typeof options==='boolean')options={exit:options};
    const source=typeof start==='function'?start:()=>start;
    const target=typeof end==='function'?end:()=>end;
    const first=target(), initial=source(), distance=Math.hypot(first.x-initial.x,first.y-initial.y);
    const apply=pos=>{move(node,pos.x,pos.y);options.onPosition?.(pos);};
    const entering=options.enter ?? !node._cxTravelled, exiting=!!options.exit;
    const initialOpacity=entering?0:parseFloat(node.style.opacity||'1');
    // Entrance and departure use the full cinematic token; short in-scene moves stay responsive.
    const time=options.fixedDuration||entering||exiting?duration:Math.min(duration,Math.max(190,170+distance*1.45));
    node._cxTravelled=true;
    if(signal?.aborted)return Promise.resolve(false);
    if(reduced.matches||time<=0){apply(first);options.onProgress?.(1);node.style.opacity=exiting?'0':'1';return Promise.resolve(true);}
    return new Promise(resolve=>{
      let frame=0,done=false;
      const started=performance.now();
      const finish=ok=>{if(done)return;done=true;cancelAnimationFrame(frame);signal?.removeEventListener('abort',cancel);resolve(ok);};
      const cancel=()=>finish(false);
      signal?.addEventListener('abort',cancel,{once:true});
      const tick=now=>{
        if(signal?.aborted||!node.isConnected){finish(false);return;}
        const t=clamp((now-started)/time,0,1),p=smooth(t);
        const pos=point(source(),target(),p,options.bend??1);
        apply(pos);options.onProgress?.(p);
        node.style.opacity=String(exiting?initialOpacity*(1-smooth(clamp((t-.23)/.77,0,1))):initialOpacity+(1-initialOpacity)*smooth(clamp(t/.76,0,1)));
        if(t<1)frame=requestAnimationFrame(tick);else finish(true);
      };
      apply(initial);node.style.opacity=String(initialOpacity);frame=requestAnimationFrame(tick);
    });
  }
  const entryPoint=(target,width=innerWidth)=>({
    x:Math.max(-36,target.x-Math.min(285,width*.42)),
    y:clamp(target.y+94,4,innerHeight-48)
  });
  const exitPoint=(target,width=innerWidth)=>({
    x:Math.min(width+32,target.x+Math.min(265,width*.39)),
    y:clamp(target.y+85,4,innerHeight-30)
  });
  function startHighlights(article, selector, root) {
    const marks = [...article.querySelectorAll(selector)];
    const reader = root || article.closest('#note-reading');
    if (!marks.length || !reader) return () => {};
    const played = new Set(), queued = new Set();
    if(!reduced.matches)marks.forEach(mark=>mark.classList.add('cx-highlight-pending'));
    const controller = new AbortController(), {signal} = controller;
    let cursor = null, busy = false, currentFinish = null, activeMark = null, lastAnchor = null;
    let raf = 0;
    const center = rect => ({x:rect.left-14,y:rect.top+rect.height/2-14});
    // Store each cursor position in the reader's scrollable coordinate space.
    // A scroll can move the whole stroke without changing its progress.
    const toContent = pos => {
      const bounds=reader.getBoundingClientRect();
      return {x:pos.x-bounds.left+reader.scrollLeft,y:pos.y-bounds.top+reader.scrollTop};
    };
    const toViewport = pos => {
      const bounds=reader.getBoundingClientRect();
      return {x:pos.x+bounds.left-reader.scrollLeft,y:pos.y+bounds.top-reader.scrollTop};
    };
    const remember = pos => {lastAnchor=toContent(pos);};
    const place = (actor,pos) => {move(actor,pos.x,pos.y);remember(pos);};
    const syncCursor = () => {
      if(!cursor||!lastAnchor)return;
      const pos=toViewport(lastAnchor);move(cursor,pos.x,pos.y);
    };
    const stopCursor = () => {cursor?.remove();cursor=null;lastAnchor=null;};
    const complete = mark => {played.add(mark);queued.delete(mark);mark.classList.remove('cx-highlight-running','cx-highlight-pending');};
    async function draw(mark) {
      if (signal.aborted || reduced.matches || !mark.isConnected) {complete(mark);return;}
      const rects=()=>[...mark.getClientRects()].filter(box=>box.width&&box.height);
      const first=rects()[0];
      if(!first){complete(mark);return;}
      const start=center(first), fresh=!cursor;
      if(fresh){
        cursor=glyph(true);cursor.classList.add('cx-highlight-cursor');document.body.append(cursor);
      }
      const actor=cursor;
      shape(actor,'default');
      const sourceAnchor=fresh?toContent(entryPoint(start)):lastAnchor||toContent(start);
      const fallbackAnchor=toContent(start);
      const arrived=await travel(actor,()=>toViewport(sourceAnchor),()=>{
        const box=rects()[0];return box?center(box):toViewport(fallbackAnchor);
      },ms(fresh?'highlight-enter':'highlight-travel',actor),signal,{enter:fresh,onPosition:remember});
      if(!arrived||signal.aborted){complete(mark);return;}
      shape(actor,'beam');
      const parent=mark.parentElement,origin=parent.getBoundingClientRect(),boxes=rects();
      const color=getComputedStyle(mark).getPropertyValue('--cx-highlight-color').trim()||getComputedStyle(mark).backgroundColor;
      parent.classList.add('cx-highlight-host');
      const pieces=boxes.map(box=>{
        const piece=document.createElement('span');piece.className='cx-highlight-piece';
        Object.assign(piece.style,{left:`${box.left-origin.left}px`,top:`${box.top-origin.top}px`,width:`${box.width}px`,height:`${box.height}px`,backgroundColor:color,clipPath:'inset(0 100% 0 0)'});
        parent.append(piece);return piece;
      });
      mark.classList.add('cx-highlight-running');
      await new Promise(resolve=>{
        let done=false,frame=0,line=0,phase='draw',begin=performance.now();
        const duration=box=>clamp(160+box.width*1.65,220,ms('highlight',mark));
        const finish=()=>{if(done)return;done=true;cancelAnimationFrame(frame);currentFinish=null;pieces.forEach(piece=>piece.remove());complete(mark);resolve();};
        currentFinish=finish;
        const paint=now=>{
          if(signal.aborted||reduced.matches||!mark.isConnected||!actor.isConnected){finish();return;}
          const live=rects(),box=live[line];
          if(!box||live.length!==boxes.length){finish();return;}
          if(phase==='lift'){
            const prev=live[line-1],from={x:prev.right-14,y:prev.top+prev.height/2-14},to=center(box);
            const t=clamp((now-begin)/clamp(140+Math.hypot(to.x-from.x,to.y-from.y)*.62,170,380),0,1);
            const pos=point(from,to,smooth(t),-.65);place(actor,pos);
            if(t>=1){phase='draw';begin=now;shape(actor,'beam');}
          }else{
            const t=clamp((now-begin)/duration(box),0,1),progress=smooth(t);
            pieces[line].style.clipPath=`inset(0 ${100*(1-progress)}% 0 0)`;
            const pos={x:box.left+box.width*progress-14,y:box.top+box.height/2-14};
            place(actor,pos);
            if(t>=1){
              if(line===pieces.length-1){finish();return;}
              line++;phase='lift';begin=now;shape(actor,'default');
            }
          }
          frame=requestAnimationFrame(paint);
        };
        frame=requestAnimationFrame(paint);
      });
      if(!signal.aborted&&cursor===actor){
        const end=rects().at(-1);
        if(end)place(actor,{x:end.right-14,y:end.top+end.height/2-14});
      }
    }
    async function run() {
      if(busy || signal.aborted)return;
      busy=true;
      while(queued.size && !signal.aborted){
        const mark=marks.find(item=>queued.has(item));queued.delete(mark);
        if(!mark || played.has(mark))continue;
        activeMark=mark;
        await draw(mark);
        activeMark=null;
        if(signal.aborted)break;
        await sleep(Math.min(ms('hold',article),200),signal);
      }
      if(signal.aborted){busy=false;return;}
      if(cursor){
        const actor=cursor,fromAnchor=lastAnchor||toContent({x:innerWidth/2,y:innerHeight/2});
        const destinationAnchor=toContent(exitPoint(toViewport(fromAnchor)));
        shape(actor,'default');
        await travel(actor,()=>toViewport(fromAnchor),()=>toViewport(destinationAnchor),ms('exit',actor),signal,{exit:true,bend:-.8,onPosition:remember});
        if(cursor===actor)stopCursor();
      }
      busy=false;
      if(queued.size&&!signal.aborted)run();
    }
    function scan() {
      if(signal.aborted)return;
      const viewport=reader.getBoundingClientRect(),trigger=viewport.top+viewport.height*(2/3);
      const remaining=Math.max(0,reader.scrollHeight-reader.clientHeight-reader.scrollTop);
      const visibleBottom=viewport.top+reader.clientHeight;
      marks.forEach(mark=>{
        if(mark===activeMark||played.has(mark)||queued.has(mark))return;
        const box=mark.getBoundingClientRect();
        if(box.bottom<=viewport.top){complete(mark);return;}
        // Near the article end a mark may never reach the usual trigger line.
        // Once fully visible, let it play rather than keeping it pending forever.
        const endOfArticle=box.top-remaining>trigger && box.bottom<=visibleBottom;
        if(box.top<=trigger || endOfArticle)queued.add(mark);
      });
      run();
    }
    const onScroll=()=>{
      // Keep the actor attached to the running stroke, including between lines
      // and during its hold/entry/exit. Do not finish a mark on fast scroll.
      syncCursor();
      cancelAnimationFrame(raf);raf=requestAnimationFrame(scan);
    };
    const onResize=()=>{currentFinish?.();scan();};
    const onReduced=()=>{if(reduced.matches){marks.forEach(complete);currentFinish?.();stopCursor();}};
    reader.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',onResize);
    reduced.addEventListener('change',onReduced);
    document.fonts.ready.then(()=>{if(!signal.aborted)onResize();});
    scan();
    return ()=>{controller.abort();cancelAnimationFrame(raf);currentFinish?.();stopCursor();reader.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);reduced.removeEventListener('change',onReduced);};
  }
  function comment(host, {bubble, icon, message}) {
    const position = () => {
      const a=icon.getBoundingClientRect(), b=host.getBoundingClientRect();
      bubble.style.left=`${a.left-b.left}px`;
      bubble.style.top=`${Math.min(host.clientHeight-bubble.offsetHeight-8,a.bottom-b.top+8)}px`;
    };
    const show = () => {bubble.textContent=message;bubble.hidden=false;position();};
    const hide = () => {bubble.hidden=true;};
    icon.addEventListener('click',()=>bubble.hidden?show():hide());
    host.addEventListener('keydown',event=>{if(event.key==='Escape')hide();});
    return {position,show,hide};
  }
  window.CursorExperience = {glyph,shape,move,travel,startHighlights,comment};
  function visitorCursor() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const cursor=glyph(false);document.body.append(cursor);
    let seen=false;
    document.addEventListener('pointermove',event=>{
      if(event.pointerType!=='mouse')return;
      if(document.querySelector('#opening')){document.body.classList.remove('cx-visitor-active');seen=false;return;}
      if(!seen){seen=true;document.body.classList.add('cx-visitor-active');}
      move(cursor,event.clientX-14,event.clientY-14);
      const clickable=event.target.closest('button,a,summary,select,label,[role="button"],[role="link"],[role="tab"],input[type="button"],input[type="submit"]');
      shape(cursor,clickable?'hover':'default');
    },{passive:true});
    document.addEventListener('pointerleave',()=>{document.body.classList.remove('cx-visitor-active');seen=false;});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){document.body.classList.remove('cx-visitor-active');seen=false;}});
  }

  function homeWave() {
    const root=document.querySelector('#portfolio-motion');
    if(!root||reduced.matches||(location.hash&&location.hash!=='#home'))return;
    const cursor=glyph(true);cursor.classList.add('cx-home-wave');cursor.hidden=true;document.body.append(cursor);
    const controller=new AbortController(),{signal}=controller;
    let started=false,observer,previewTarget,cueLabel;
    const active=()=>!root.hidden&&!root.inert&&root.classList.contains('is-greeting')&&(!location.hash||location.hash==='#home');
    const preview=item=>root.dispatchEvent(new CustomEvent('wenjia:preview-object',{detail:item?.dataset.object||null}));
    const cleanup=()=>{observer?.disconnect();preview(null);previewTarget?.classList.remove('cx-guided-hover');cueLabel?.classList.remove('cx-cue-highlight');cueLabel?.style.removeProperty('background-size');cursor.remove();};
    const stop=()=>{if(signal.aborted)return;controller.abort();cleanup();};
    const valid=el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;};
    const center=el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width*.5-14,y:r.top+r.height*.5-14};};
    const position=(el,dx=0,dy=0)=>{const p=center(el);return{x:clamp(p.x+dx,6,innerWidth-92),y:clamp(p.y+dy,6,innerHeight-45)};};
    const begin=async()=>{
      if(signal.aborted||!active()||reduced.matches)return stop();
      const hero=root.querySelector('.personal-hero'),title=hero?.querySelector('h1');
      if(!valid(title))return stop();
      started=true;
      ['wheel','hashchange','resize'].forEach(name=>window.addEventListener(name,stop,{once:true,passive:true,signal}));
      // Object interactions never cancel Wenjia's guided preview. Explicit
      // navigation, scrolling away or interaction elsewhere still can.
      const interrupt=event=>{if(!event.target.closest?.('.hero-object'))stop();};
      ['pointerdown','touchstart','keydown'].forEach(name=>window.addEventListener(name,interrupt,{passive:true,signal}));
      // The focus exhibition has real layout bounds even before a personal object is selected.
      const focus=hero.querySelector('.hero-display');
      const greeting=valid(focus)?position(focus):{
        x:clamp(innerWidth*.76-17,12,innerWidth-105),
        y:clamp(innerHeight*.5-17,12,innerHeight-75)
      };
      const entrance={x:innerWidth+28,y:clamp(greeting.y-145,12,innerHeight-80)};
      cursor.classList.add('cx-is-hand');
      cursor.hidden=false;
      if(!await travel(cursor,entrance,greeting,ms('enter',cursor),signal,{enter:true,bend:-1.1}))return;
      cursor.classList.add('cx-is-waving');
      await sleep(ms('wave-hold',cursor),signal);
      if(signal.aborted)return;
      cursor.classList.remove('cx-is-waving','cx-is-hand');
      let from=greeting;
      const candidates=[hero.querySelector('[data-object="controller"]'),...hero.querySelectorAll('.hero-object')];
      const item=candidates.find(valid);
      if(item){
        const target=position(item,7,-6);
        if(!await travel(cursor,from,()=>position(item,7,-6),ms('enter',cursor),signal))return;
        shape(cursor,'hover');previewTarget=item;item.classList.add('cx-guided-hover');preview(item);
        await sleep(ms('home-item-hold',cursor),signal);
        if(signal.aborted)return;
        item.classList.remove('cx-guided-hover');preview(null);previewTarget=null;shape(cursor,'default');from=position(item,7,-6);
      }
      const cue=root.querySelector('.scroll-cue'),label=cue?.querySelector('span');
      if(valid(label)){
        const r=label.getBoundingClientRect(),left={x:r.left-14,y:r.top+r.height/2-14};
        if(!await travel(cursor,from,left,ms('enter',cursor),signal,{bend:-1}))return;
        cueLabel=label;label.classList.add('cx-cue-highlight');shape(cursor,'beam');
        // One brief swipe over the actual label, then point down just beside it.
        const right={x:r.right-14,y:left.y};
        if(!await travel(cursor,left,right,420,signal,{bend:0,fixedDuration:true,onProgress:p=>{label.style.backgroundSize=`${p*100}% 82%`;}}))return;
        label.style.removeProperty('background-size');label.classList.remove('cx-cue-highlight');cueLabel=null;
        const arrow={x:clamp(r.right+9,8,innerWidth-62),y:clamp(r.top-2,8,innerHeight-60)};
        if(!await travel(cursor,right,arrow,260,signal,{bend:-.5}))return;
        shape(cursor,'arrow');cursor.classList.add('cx-is-pointing');
        await sleep(ms('home-point-hold',cursor),signal);
        if(signal.aborted)return;
        cursor.classList.remove('cx-is-pointing');shape(cursor,'default');from=arrow;
      }
      const departure={x:innerWidth+30,y:clamp(from.y+150,16,innerHeight+16)};
      if(await travel(cursor,from,departure,ms('exit',cursor),signal,{exit:true,bend:-1.05}))stop();
    };
    const boot=performance.now();
    const ready=()=>{
      if(signal.aborted)return;
      if(performance.now()-boot>12000)return stop();
      if(!active()&& !document.querySelector('#opening')&&!document.documentElement.classList.contains('opening-pending'))return stop();
      if(document.querySelector('#opening')||document.documentElement.classList.contains('opening-pending')||!root.querySelector('.personal-hero.has-entered')){requestAnimationFrame(ready);return;}
      sleep(ms('home-delay',cursor),signal).then(()=>{if(!signal.aborted)begin();});
    };
    observer=new MutationObserver(()=>{if(started&&!active())stop();});
    observer.observe(root,{attributes:true,attributeFilter:['class','hidden','inert']});
    window.addEventListener('hashchange',stop,{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();},{signal});
    reduced.addEventListener('change',stop,{signal});
    ready();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{visitorCursor();homeWave();},{once:true}); else {visitorCursor();homeWave();}
})();
