(() => {
  'use strict';
  const stage=document.querySelector('[data-cursor-library]');
  if(!stage)return;
  const {glyph,shape,move,travel}=window.CursorExperience;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const token=name=>parseFloat(getComputedStyle(stage).getPropertyValue(`--ds-cursor-${name}`))||0;
  const actor=stage.querySelector('[data-cx-actor]');
  const state=stage.querySelector('[data-cx-state]');
  const chat=stage.querySelector('.cx-chat');
  const icon=stage.querySelector('.cx-comment-icon');
  const text=stage.querySelector('[data-cx-text]');
  const status=stage.querySelector('[data-cx-status]');
  let control;
  let cursor;
  function clear(staticPreview=true){control?.abort();control=new AbortController();cursor?.remove();cursor=null;chat.hidden=true;icon.hidden=true;text.style.background='';if(staticPreview){cursor=glyph(actor.value==='wenjia');stage.append(cursor);shape(cursor,actor.value==='wenjia'&&state.value==='beam'?'beam':'default');move(cursor,stage.clientWidth*.53,95);}status.textContent='Ready';}
  const wait=(ms,signal)=>new Promise(resolve=>{const timer=setTimeout(resolve,ms);signal.addEventListener('abort',()=>{clearTimeout(timer);resolve();},{once:true});});
  function point(el){const a=el.getBoundingClientRect(),b=stage.getBoundingClientRect();return{x:a.left-b.left+a.width*.5-14,y:a.top-b.top+a.height*.5-14};}
  const note=window.CursorExperience.comment(stage,{bubble:chat,icon,message:'The framework helped us navigate conversations.'});
  stage.addEventListener('pointerdown',e=>{if(!e.target.closest('.cx-chat,.cx-comment-icon'))chat.hidden=true});
  async function play(){
    clear(false);const signal=control.signal,who=actor.value,kind=state.value;
    cursor=glyph(who==='wenjia');stage.append(cursor);
    const start={x:-45,y:70},target=point(text),end={x:stage.clientWidth+45,y:40};
    status.textContent='Playing';
    if(kind==='wave'){
      cursor.classList.add('cx-is-hand');
      await travel(cursor,start,{x:stage.clientWidth*.5,y:90},token('enter'),signal);
      if(signal.aborted)return;cursor.classList.add('cx-is-waving');
      await wait(token('wave-hold'),signal);if(signal.aborted)return;
      cursor.classList.remove('cx-is-waving','cx-is-hand');await travel(cursor,{x:stage.clientWidth*.5,y:90},end,token('exit'),signal,true);
    }else if(kind==='highlight'){
      const a=text.getBoundingClientRect(),b=stage.getBoundingClientRect();
      text.style.background='linear-gradient(transparent 18%,var(--ds-google-blue-light) 18% 95%,transparent 95%) left center / 0% 100% no-repeat';
      const from={x:a.left-b.left-14,y:a.top-b.top+a.height/2-14},to={x:a.right-b.left-14,y:from.y};
      await travel(cursor,start,from,token('enter'),signal);
      if(signal.aborted)return;
      shape(cursor,'beam');
      await travel(cursor,from,to,Math.min(token('highlight'),Math.max(220,160+a.width*1.65)),signal,{
        bend:0,fixedDuration:true,onProgress:t=>{text.style.background=`linear-gradient(transparent 18%,var(--ds-google-blue-light) 18% 95%,transparent 95%) left center / ${t*100}% 100% no-repeat`;}
      });
      if(signal.aborted)return;
      shape(cursor,'default');
      await wait(180,signal);
      if(signal.aborted)return;
      await travel(cursor,to,{x:Math.min(stage.clientWidth-20,to.x+110),y:to.y+40},token('exit'),signal,{exit:true,bend:-.8});
    }else if(kind==='chat'){
      await travel(cursor,start,target,token('enter'),signal);if(signal.aborted)return;
      chat.textContent='';chat.hidden=false;chat.style.left=`${Math.min(stage.clientWidth-270,target.x+30)}px`;chat.style.top=`${target.y+35}px`;
      const message='The framework helped us navigate conversations.';
      if(reduced.matches)chat.textContent=message;else for(let i=1;i<=message.length&&!signal.aborted;i++){chat.textContent=message.slice(0,i);await wait(token('type-step'),signal)}
      await wait(token('chat-hold'),signal);if(signal.aborted)return;
      icon.style.left=chat.style.left;icon.style.top=chat.style.top;
      const a=chat.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate(-10px,-10px) scale(.12)'}],{duration:reduced.matches?0:token('collapse'),easing:getComputedStyle(stage).getPropertyValue('--ds-ease-out'),fill:'forwards'});
      try{await a.finished}catch{}a.cancel();if(signal.aborted)return;chat.hidden=true;icon.hidden=false;
      await travel(cursor,target,end,token('exit'),signal,true);
    }else{
      await travel(cursor,start,target,token('enter'),signal);
      if(signal.aborted)return;
      if(kind==='hover')shape(cursor,'hover');
      if(kind==='beam')shape(cursor,'beam');
      await wait(token('hold'),signal);
      await travel(cursor,target,end,token('exit'),signal,true);
    }
    if(!signal.aborted){cursor.remove();status.textContent='Complete'}
  }
  stage.querySelector('[data-cx-replay]').addEventListener('click',play);
  stage.querySelector('[data-cx-clear]').addEventListener('click',clear);
  const syncStates=()=>{const visitor=actor.value==='visitor';[...state.options].forEach(option=>{const unavailable=visitor&&!['default','hover'].includes(option.value);option.disabled=unavailable;option.hidden=unavailable;});if(visitor&&!['default','hover'].includes(state.value))state.value='default';};
  actor.addEventListener('change',()=>{syncStates();play()});state.addEventListener('change',play);
  window.addEventListener('resize',()=>{if(!chat.hidden&&!icon.hidden)note.position()});
  syncStates();clear();
})();
