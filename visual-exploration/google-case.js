function startGoogleCase(root, signal) {
  const map = root.querySelector('.gc-map');
  if (!map) return;
  const bubbles = [...map.querySelectorAll('[data-glass-bubble]')];
  const plot = map.querySelector('.gc-plot');
  const reader = root.closest('#note-reading');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  mountTrendGlass(plot, bubbles, reader, signal, reduce);
  const methods = root.querySelector('.gc-methods');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      methods.classList.add('is-visible');
      observer.disconnect();
    }
  }, {root:reader});
  observer.observe(methods);
  signal.addEventListener('abort', () => observer.disconnect(), {once:true});
  function showTrend(active) {
    for (const bubble of bubbles) {
      const selected = bubble === active;
      bubble.setAttribute('aria-pressed', String(selected));
      map.querySelector('#' + bubble.getAttribute('aria-controls')).hidden = !selected;
    }
    map.dispatchEvent(new Event('glass:change'));
  }
  for (const bubble of bubbles) {
    bubble.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') showTrend(bubble);
    }, {signal});
    bubble.addEventListener('focus', () => showTrend(bubble), {signal});
    bubble.addEventListener('click', () => showTrend(bubble), {signal});
  }
  if (bubbles.length) showTrend(bubbles[0]);
}

function mountTrendGlass(plot,buttons,reader,signal,reduce){
 const canvas=plot.querySelector('canvas'),gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const vertex='attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}';
 const fragment=`precision highp float;
 uniform vec2 resolution;uniform vec4 bubbles[8];uniform vec4 colors[8];uniform float emphasis[8];uniform vec2 pointer;
 float coverage(vec2 p,vec4 b){return 1.-smoothstep(b.z-1.4,b.z+1.4,length(p-b.xy));}
 vec3 background(vec2 p){vec3 c=vec3(.973,.978,.982);float ax=min(abs(p.x-456.),abs(p.y-385.));float dash=step(.42,fract((p.x+p.y)/10.));return mix(c,vec3(.79,.83,.86),.45*(1.-smoothstep(.25,1.,ax))*dash);}
 vec3 behind(vec2 p,int layer){vec3 c=background(p);for(int j=0;j<8;j++){if(j<layer){float a=coverage(p,bubbles[j])*colors[j].a;c=mix(c,colors[j].rgb,a);}}return c;}
 void main(){vec2 p=vec2(gl_FragCoord.x/resolution.x*912.,(1.-gl_FragCoord.y/resolution.y)*801.6);vec3 outColor=background(p);
 for(int i=0;i<8;i++){
  vec4 b=bubbles[i];vec2 v=p-b.xy;float len=length(v),radius=b.z;vec2 normal=v/max(len,.01);float dist=len-radius;
  // A shallow contact indentation and refracted sampling make overlapping surfaces read as glass.
  for(int j=0;j<8;j++){if(j!=i){float contact=abs(length(p-bubbles[j].xy)-bubbles[j].z)/bubbles[j].z;float touch=1.-smoothstep(radius+bubbles[j].z,radius+bubbles[j].z+6.,length(b.xy-bubbles[j].xy));dist+=exp(-contact*22.)*radius*.019*touch*colors[j].a;}}
  float alpha=1.-smoothstep(-1.4,1.4,dist);if(alpha>.001){float q=clamp(len/radius,0.,1.);float rim=pow(q,7.);vec2 bend=normal*(2.+13.*rim)*(1.+emphasis[i]*.16);vec3 transmitted=behind(p-bend,i);float dispersion=.7*rim;transmitted.r=behind(p-bend-normal*dispersion,i).r;transmitted.b=behind(p-bend+normal*dispersion,i).b;
   vec3 tint=mix(transmitted,colors[i].rgb,colors[i].a);float light=dot(normal,normalize(vec2(-.7,-.7)));float inner=exp(-pow((q-.85)*12.,2.));float edge=exp(-pow((q-.982)*85.,2.));float shine=max(light,0.)*edge*.44+pow(max(light,0.),3.)*inner*.10;float shade=max(-light,0.)*edge*.12+inner*.035;
   float mouseLight=exp(-length(p-pointer)/190.)*.035;vec3 surface=tint*(1.-shade)+vec3(shine+mouseLight);outColor=mix(outColor,surface,alpha);
  }
 }gl_FragColor=vec4(outColor,1.);}`;
 const shaders=[];let program,buffer;try{const compile=(type,source)=>{const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);}catch(error){shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program);console.warn('Trend glass uses its transparent CSS fallback.',error.message);return;}
 const U=Object.fromEntries(['resolution','bubbles[0]','colors[0]','emphasis[0]','pointer'].map(n=>[n,gl.getUniformLocation(program,n)]));
 const geometry = buttons.map(button => {
  const css = button.style;
  return {x:parseFloat(css.getPropertyValue('--x'))*9.12,
          y:parseFloat(css.getPropertyValue('--y'))*8.016,
          r:parseFloat(css.getPropertyValue('--diameter'))*4.56,
          c:css.getPropertyValue('--bubble').trim().split(/\s+/).map(Number)};
 });
 const levels=buttons.map(()=>0),mouse={x:-500,y:-500},target={x:-500,y:-500};let raf=0,active=true,until=0,last=0,lost=false;
 function schedule(){if(signal.aborted||lost||!active)return;until=performance.now()+650;if(!raf)raf=requestAnimationFrame(draw);}
 function size(){const rect=plot.getBoundingClientRect(),dpr=Math.min(devicePixelRatio,1.4);canvas.width=Math.max(1,Math.round(rect.width*dpr));canvas.height=Math.max(1,Math.round(rect.height*dpr));gl.viewport(0,0,canvas.width,canvas.height);schedule();}
 function draw(now){raf=0;if(signal.aborted||lost||!active)return;const dt=Math.min(40,last?now-last:16);last=now;const ease=reduce.matches?1:1-Math.exp(-dt/120),selected=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true');mouse.x+=(target.x-mouse.x)*ease;mouse.y+=(target.y-mouse.y)*ease;const positions=[],palette=[];
 geometry.forEach((b,i)=>{levels[i]+=((selected===i?1:0)-levels[i])*ease;const pressure=reduce.matches?0:levels[i]*.035;positions.push(b.x,b.y,b.r*(1+pressure),0);palette.push(b.c[0]/255,b.c[1]/255,b.c[2]/255,.30);});
 gl.useProgram(program);gl.uniform2f(U.resolution,canvas.width,canvas.height);gl.uniform4fv(U['bubbles[0]'],new Float32Array(positions));gl.uniform4fv(U['colors[0]'],new Float32Array(palette));gl.uniform1fv(U['emphasis[0]'],new Float32Array(levels));gl.uniform2f(U.pointer,mouse.x,mouse.y);gl.drawArrays(gl.TRIANGLES,0,6);plot.classList.add('glass-ready');if(now<until&&!reduce.matches)raf=requestAnimationFrame(draw);
 }
 plot.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType!=='mouse')return;const r=plot.getBoundingClientRect();target.x=(e.clientX-r.left)/r.width*912;target.y=(e.clientY-r.top)/r.height*801.6;schedule();},{signal});
 plot.addEventListener('pointerleave',()=>{target.x=-500;target.y=-500;schedule();},{signal});plot.closest('.gc-map').addEventListener('glass:change',schedule,{signal});
 const resize=new ResizeObserver(size);resize.observe(plot);const visible=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active)schedule();else{cancelAnimationFrame(raf);raf=0;last=0;}},{root:reader,rootMargin:'100px'});visible.observe(plot);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;cancelAnimationFrame(raf);plot.classList.remove('glass-ready');},{signal});
 signal.addEventListener('abort',()=>{cancelAnimationFrame(raf);resize.disconnect();visible.disconnect();gl.deleteBuffer(buffer);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));gl.getExtension('WEBGL_lose_context')?.loseContext();},{once:true});size();
}

function googleRetrospectiveMarkup() {
  return `<article class="case-story google-retrospective">
    <figure class="editorial-cover google-banner">
      <img src="assets/google/gradient-cover.png" width="2880" height="642" alt="">
    </figure>
    <header id="google-overview" data-project-index="Overview">
      <h1>The Future of Work</h1>
      <p class="case-intro">How might AI, hybrid work, and changing roles reshape the way teams work together?</p>
      <dl class="case-metadata">
        <div><dt>Timeline</dt><dd>Spring 2026</dd></div>
        <div><dt>Partner</dt><dd>Google Cloud · GCBP IX</dd></div>
        <div><dt>Team</dt><dd>Wenjia Shi, Quang Mai, Annie Xu, Rex Gu, and Aishwarya Khubchandani</dd></div>
      </dl>
    </header>
    <section class="case-nda" id="google-context" data-project-index="Context">
      <div class="google-nda-copy">
        <p class="case-section-label">Thanks for visiting</p>
        <h2 class="case-section-heading">This project is under NDA</h2>
        <p class="case-body">Our Cornell MPS team partnered with GCBP IX throughout the project to explore how changes in technology and workforce expectations could shape everyday work. We mapped eight emerging trends, then used interviews and stakeholder discussions to explore what those trends could mean for teams in practice.</p>
        <p class="case-body"><mark class="google-highlight">My main contributions were shaping the framework for our trend research and moderating employee interviews.</mark></p>
      </div>
      <dl class="case-metrics">
        <div data-tone="blue"><dt>Articles and reports reviewed</dt><dd>50+</dd></div>
        <div data-tone="red"><dt>Emerging trends identified</dt><dd>8</dd></div>
        <div data-tone="amber"><dt>Employee interviews</dt><dd>6</dd></div>
        <div data-tone="green"><dt>Stakeholder review and voting sessions</dt><dd>2</dd></div>
      </dl>
      <figure class="google-team">
        <img src="assets/google/cornell-team.png" width="1270" height="832" loading="lazy" decoding="async" alt="The Cornell Future of Work team and mentor Katie in a video meeting">
        <figcaption class="case-caption">Meet the Cornell team, and our mentor Katie.</figcaption>
      </figure>
    </section>
    <section id="google-research" data-project-index="Research Approach">
      <h2 class="case-section-heading">Research Approach</h2>
      <div class="google-process">
        <p class="case-body">The Triple Diamond traces how we moved from trend research to interviews, then used what we learned to develop and review design concepts.</p>
        <figure class="google-diagram">
          <button class="google-diagram-open" type="button" aria-label="Enlarge the Triple Diamond diagram">
            <img src="assets/google/triple-diamond.png" width="3382" height="1055" loading="lazy" decoding="async"
              alt="Three rounds of divergence and convergence: desk research and horizon scanning to trend clustering; an industry deep dive to scenario and How Might We synthesis; a design sprint to feasibility review.">
          </button>
        </figure>
        <p class="case-body">We presented our findings and design directions to the wider GCBP IX UX team. The presentation was well received and sparked an active discussion. The project materials remained internal to Google.</p>
      </div>
    </section>
    <section id="google-reflection" class="case-reflection" data-project-index="Reflection">
      <h2 class="case-section-heading">Reflection</h2>
      <div>
        <h3>We kept coming back to AI</h3>
        <p class="case-body">My earlier research on lifestyle trends took me in all sorts of directions. In this project on how work is changing inside large organizations, <mark class="google-highlight">AI came up in our very first discussion, and we came back to it again in the conversation after our final presentation</mark>. I found myself watching how people reacted when AI came up. Their expressions and the mood in the room were part of what made those conversations so interesting to me.</p>
      </div>
      <div>
        <h3>The framework was a communication tool</h3>
        <p class="case-body">The Triple Diamond was a <mark class="google-highlight">communication tool</mark>. It gave us something concrete to bring into conversations with teammates and stakeholders. We could point to it to explain why we moved from trend research to interviews, and others could use it to question or <mark class="google-highlight">build on our approach</mark>.</p>
      </div>
    </section>
    <dialog class="private-image-dialog google-diagram-dialog" aria-label="Enlarged Triple Diamond diagram">
      <button class="private-image-close" type="button">Close</button>
      <div><img alt=""></div>
    </dialog>
  </article>`;
}

function startGoogleRetrospective(article) {
  article.before(article.querySelector('.google-banner'));
  const reader = article.closest('#note-reading');
  const banner = reader.querySelector('.google-banner');
  const close = reader.querySelector('#close-note');
  const syncCloseTone = () => {
    reader.classList.toggle('google-cover-at-close', banner.getBoundingClientRect().bottom > close.getBoundingClientRect().bottom);
  };
  reader.addEventListener('scroll', syncCloseTone, {passive:true});
  window.addEventListener('resize', syncCloseTone);
  syncCloseTone();
  const button = article.querySelector('.google-diagram-open');
  const source = button.querySelector('img');
  const dialog = article.querySelector('.google-diagram-dialog');
  const enlarged = dialog.querySelector('img');

  button.addEventListener('click', () => {
    enlarged.src = source.src;
    enlarged.alt = source.alt;
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  let observer;
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const paragraphs = [...article.querySelectorAll('.case-body:has(.google-highlight)')];
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('google-highlight-reveal');
        observer.unobserve(entry.target);
      }
    }, {root:reader, threshold:.5});
    paragraphs.forEach(paragraph => observer.observe(paragraph));
  }
  return () => {
    observer?.disconnect();
    reader.removeEventListener('scroll', syncCloseTone);
    window.removeEventListener('resize', syncCloseTone);
    reader.classList.remove('google-cover-at-close');
  };
}
