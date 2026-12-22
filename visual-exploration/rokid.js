const rokidProject = {
  id: 'rokid',
  title: 'Rokid: AI Glasses UX Research',
  type: 'UX Research · AI Glasses',
  year: '2026',
  description: 'Understanding user experiences to guide better AI glasses design.',
  cover: 'assets/rokid/cover.png'
};
const rokidTags = ['UX Research', 'AI Glasses', 'Research Synthesis'];

function rokidMarkup() {
  return `<article class="case-story rokid-case">
    <header id="rokid-overview" data-project-index="Overview">
      <h1>${rokidProject.title}</h1>
      <p class="case-intro">${rokidProject.description}</p>
      <p class="case-reading-time">5 min read</p>
      <dl class="case-metadata">
        <div><dt>Client</dt><dd>Rokid Software Team</dd></div>
        <div><dt>Timeline</dt><dd>Aug–Dec 2026</dd></div>
        <div><dt>Role</dt><dd>UX Research<br>Design Solution Visualization</dd></div>
        <div><dt>Methods</dt><dd>Remote Diary Study<br>In-depth Interviews<br>Competitive Comparison<br>User Journey</dd></div>
      </dl>
    </header>
    <aside class="case-nda" aria-labelledby="rokid-nda-heading">
      <p class="case-section-label">Thanks for visiting</p>
      <h2 id="rokid-nda-heading" class="case-section-heading">This project is under NDA</h2>
      <p class="case-body">The material shown here has been anonymized.</p>
    </aside>
    <section id="rokid-context" data-project-index="Context">
      <p class="case-section-label">Context</p>
      <h2>Why were customers returning AI glasses?</h2>
      <p class="case-body">Founded in Hangzhou in 2014, <a href="https://global.rokid.com" target="_blank" rel="noopener noreferrer">Rokid</a> develops AI and AR glasses. Its products reach more than 100 countries, supported by a growing developer ecosystem.</p>
      <p class="case-body">Despite its market growth, Rokid faced <mark>persistent customer complaints and high product return rates</mark>. The team needed to understand where the experience fell short of user expectations.</p>
      <figure class="rokid-product">
        <img src="assets/rokid/glasses-kit.png" width="1200" height="900" loading="lazy" decoding="async" alt="Rokid AI glasses laid out with packaging and accessories">
        <figcaption><a href="https://global.rokid.com/products/b-h-rokid-glasses-with-display" target="_blank" rel="noopener noreferrer">Rokid AI Glasses Set</a></figcaption>
      </figure>
      <p class="case-body">We partnered with Rokid to investigate user behaviors, expectations, and pain points across the Chinese market, translating research findings into experience and product recommendations.</p>
    </section>
    <section id="rokid-research" data-project-index="Understanding the Experience">
      <p class="case-section-label">Two perspectives.</p>
      <h2>Understanding the Experience</h2>
      <p class="case-body">To understand both established usage patterns and early adoption behaviors, we structured the research around two distinct user groups.</p>
      <figure class="rokid-flow">
        <div class="rokid-flow-media">
          <video muted playsinline preload="metadata" poster="assets/rokid/recruitment-poster.jpg" src="assets/rokid/recruitment.mp4" aria-label="Animated participant recruitment flow" aria-describedby="rokid-recruitment-caption"></video>
          <button class="ui-icon-btn rokid-replay" type="button" aria-label="Replay recruitment flow" title="Replay recruitment flow" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11a8.5 8.5 0 1 1 .5 4.3"/><path d="M3.5 5.5V11H9"/></svg></button>
        </div>
        <figcaption id="rokid-recruitment-caption">Recruitment screening separated existing and prospective AI glasses users.</figcaption>
      </figure>
      <div class="rokid-tracks">
        <div>
          <h3>Interviews with Existing Users</h3>
          <p class="rokid-study-meta">22 participants · 3 brands</p>
          <p>The interviews explored how people used AI glasses, which features they valued, what they expected, and how their experiences compared across products.</p>
        </div>
        <div>
          <h3>Diary Study with Prospective Users</h3>
          <p class="rokid-study-meta">8 participants · 7 days</p>
          <p>Prospective users documented how they tried AI glasses in everyday settings through photos, videos, and daily feedback. Follow-up interviews helped us understand what happened in context.</p>
        </div>
      </div>
      <figure class="rokid-diary">
        <div>
          <img src="assets/rokid/rokid-diary-1.png" width="264" height="142" loading="lazy" decoding="async" alt="A participant shows a phone during an AI glasses trial">
          <img src="assets/rokid/rokid-diary-2.png" width="264" height="142" loading="lazy" decoding="async" alt="A participant tries the glasses at home with the packaging open">
          <img src="assets/rokid/rokid-diary-3.png" width="264" height="142" loading="lazy" decoding="async" alt="Diary images show evening use and interactions with the companion app">
        </div>
        <figcaption>Scenes documented during the remote diary study.</figcaption>
      </figure>
    </section>
    <section id="rokid-synthesis" data-project-index="Structuring the Evidence">
      <h2>Structuring the Evidence</h2>
      <p class="case-body">We synthesized interviews, diary entries, and competitive observations through four frameworks that linked user needs to product decisions.</p>
      <div class="rokid-analysis" aria-label="Four complementary analysis methods">
        <div class="rokid-method">
          <div class="rokid-method-art rokid-journey" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <h3>User Journey</h3><p>Locate needs and friction across stages of use.</p>
        </div>
        <div class="rokid-method">
          <div class="rokid-method-art rokid-comparison" aria-hidden="true"><i></i><i></i><i></i></div>
          <h3>Competitive Comparison</h3><p>Compare experiences across three brands.</p>
        </div>
        <div class="rokid-method">
          <div class="rokid-method-art rokid-value" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <h3>User × Product Value</h3><p>Find gaps between priorities and capabilities.</p>
        </div>
        <div class="rokid-method">
          <div class="rokid-method-art rokid-priority" aria-hidden="true"><i></i><i></i><i></i></div>
          <h3>Prioritization</h3><p>Sequence opportunities into three horizons.</p>
        </div>
      </div>
      <p class="rokid-analysis-result">We also translated the research insights into <mark>specific recommendations to guide the next design decisions</mark>.</p>
    </section>
    <section id="rokid-outcomes" data-project-index="Research Outcome">
      <h2>Research Outcome</h2>
      <p class="case-body">Our team delivered a research report, experience strategy, design recommendations, and a walkthrough issue list. We presented the findings to Rokid’s teams, who endorsed them and distributed follow-up work.</p>
      <dl class="rokid-outcome-stats">
        <div><dt>100+</dt><dd>Research report pages</dd></div>
        <div><dt>10+</dt><dd>Features explored in depth</dd></div>
        <div><dt>30+</dt><dd>Design solutions</dd></div>
        <div><dt>3</dt><dd>Priority levels</dd></div>
      </dl>
      <div class="rokid-contribution">
        <h3>My Contribution</h3>
        <p class="case-body">I stayed in contact with all eight diary participants and closely followed two throughout the study. I conducted about one-third of the 22 existing-user interviews, contributed to the research synthesis, wrote sections of the report, and created <mark>all of the design visualizations</mark>.</p>
      </div>
      <figure class="rokid-presentation">
        <img src="assets/rokid/presentation-sized.png" width="1800" height="997" loading="eager" decoding="async" alt="Me presenting the research findings at Rokid">
        <figcaption>Me presenting the research findings to Rokid’s teams.</figcaption>
      </figure>
    </section>
    <section id="rokid-reflection" data-project-index="Reflection">
      <h2>Reflection</h2>
      <h3 class="rokid-reflection-heading">Learning to interview with curiosity</h3>
      <p class="case-body">Running diary follow-ups and interviews taught me to communicate with more intention. I struggled at first, then practiced and rehearsed until I could listen more closely and guide the conversation.</p>
      <ul class="rokid-reflection-points">
        <li><mark>Start with curiosity.</mark> Approach participants as I would a friend. Genuine interest makes the next question easier to find.</li>
        <li><mark>Know the design decision behind the question.</mark> An interview should leave me with a clearer idea of what the team can do next.</li>
        <li><mark>Read the person in front of me.</mark> Give an expansive participant room to reveal something unexpected, then bring the conversation back when it stops serving the research goal.</li>
      </ul>
      <h3 class="rokid-reflection-heading">Turning evidence into direction</h3>
      <p class="case-body">Across interviews and diaries, I saw how different stages of adoption changed what people noticed. Synthesizing those perspectives into a shared framework helped the team discuss priorities and recommendations.</p>
    </section>
  </article>`;
}

function startRokidVideo(article) {
  const video = article.querySelector('.rokid-flow video');
  const replay = article.querySelector('.rokid-replay');
  if (!video || !replay) return () => {};
  const play = () => {
    replay.hidden = true;
    video.currentTime = 0;
    video.play().catch(() => { replay.hidden = false; });
  };
  const ended = () => { replay.hidden = false; };
  video.addEventListener('ended', ended);
  replay.addEventListener('click', play);
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !video.ended && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.play().catch(() => { replay.hidden = false; });
    } else if (!entries[0].isIntersecting) {
      video.pause();
    }
  }, { threshold: 0.2 });
  observer.observe(video);
  const highlights = [...article.querySelectorAll('mark')];
  const highlightObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('rokid-highlight-reveal');
      highlightObserver.unobserve(entry.target);
    });
  }, { root: document.querySelector('#note-reading'), threshold: 0.5 });
  highlights.forEach(mark => highlightObserver.observe(mark));
  const analysis = article.querySelector('.rokid-analysis');
  const analysisObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      analysis.classList.add('rokid-analysis-play');
      analysisObserver.disconnect();
    }
  }, { root: document.querySelector('#note-reading'), threshold: 0.35 });
  analysisObserver.observe(analysis);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) replay.hidden = false;
  return () => {
    observer.disconnect();
    highlightObserver.disconnect();
    analysisObserver.disconnect();
    video.pause();
    video.removeEventListener('ended', ended);
    replay.removeEventListener('click', play);
  };
}
