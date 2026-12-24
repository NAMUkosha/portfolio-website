const aimIllustrations = {
  goal: '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="11"/><path d="m24 24 17-17m-7 0h7v7"/>',
  meeting: '<rect x="5" y="9" width="38" height="28" rx="4"/><path d="M19 42h10m-5-5v5M8 16h32"/><circle cx="24" cy="23" r="3"/><path d="M17 32c0-5 14-5 14 0"/>',
  chat: '<path d="M10 8h28a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H24l-10 8v-8h-4a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5Z"/><path d="M14 18h19m-19 7h12"/>',
  pressure: '<circle cx="24" cy="25" r="15"/><path d="M24 16v10l6 3M19 5h10M8 8l-4 5m36-5 4 5"/>',
  context: '<rect x="10" y="6" width="28" height="36" rx="4" stroke-dasharray="4 4"/><path d="M19 20a5 5 0 0 1 10 0c0 4-5 4-5 8m0 5h.01"/>',
  progress: '<path d="M8 39h32M11 34l9-9 7 4L39 15m-8 0h8v8"/><circle cx="12" cy="14" r="5"/>',
  choice: '<path d="M5 24s7-12 19-12 19 12 19 12-7 12-19 12S5 24 5 24Z"/><circle cx="24" cy="24" r="5"/><path d="M38 8l-4 4M10 40l4-4"/>',
  reflect: '<rect x="10" y="6" width="28" height="36" rx="4"/><path d="M16 15h16m-16 8h16m-16 8h10"/>',
  track: '<rect x="7" y="10" width="34" height="28" rx="5"/><path d="M12 25h5l4-7 5 12 4-5h6"/>',
  lock: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6m-8 8v5"/>',
  synthesis: '<path d="M24 6c0 10 8 18 18 18-10 0-18 8-18 18 0-10-8-18-18-18 10 0 18-8 18-18Zm14 0v8m-4-4h8"/>',
  review: '<rect x="9" y="6" width="30" height="36" rx="4"/><path d="m16 25 5 5 11-12"/>',
  video: '<rect x="5" y="10" width="28" height="28" rx="4"/><path d="m33 20 10-6v20l-10-6"/>'
};

function aimIcon(name) {
  return `<svg class="aim-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${aimIllustrations[name]}</svg>`;
}

function aimPortrait(role, position = '') {
  const pws = role === 'pws';
  return `<svg class="aim-portrait" viewBox="0 0 96 96" aria-hidden="true" ${position}>
    <circle cx="48" cy="48" r="42" fill="var(--aim-tint)"/>
    <path d="M18 77c6-14 16-18 30-18s24 4 30 18c-8 8-18 12-30 12S26 85 18 77Z" fill="currentColor" fill-opacity=".2"/>
    <path d="M43 58v7c2 4 8 4 10 0v-7" fill="var(--ds-paper)" stroke="currentColor" stroke-width="2"/>
    <path d="M31 43c0-16 7-23 17-23s17 7 17 23c0 11-7 20-17 20s-17-9-17-20Z" fill="var(--ds-paper)" stroke="currentColor" stroke-width="2"/>
    ${pws ? '<path d="M29 44c-5-11 2-24 10-24 4-7 23-6 27 6 3 6 0 12-1 15-4-3-6-8-8-12-5 9-17 13-28 15Z" fill="currentColor"/>' : '<path d="M29 43c-4-15 3-24 14-25 5-4 17-3 22 4 7 8 4 16 1 21-1-8-4-13-9-17-7 7-15 10-26 11Z" fill="currentColor"/><path d="M32 42h12v8H32zm20 0h12v8H52zm-8 3h8" fill="none" stroke="currentColor" stroke-width="1.6"/>'}
    <path d="M40 46h.1m16 0h.1m-12 7c2 3 6 3 8 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
}

function aimFlow(items, label, returnLabel = '') {
  const illustration = name => name === 'pws' || name === 'slp' ? aimPortrait(name) : aimIcon(name);
  return `<figure class="aim-flow-panel">
    <ol class="aim-flow-list" aria-label="${label}">
      ${items.map(([icon, title, context]) => `<li>${illustration(icon)}<strong>${title}</strong>${context ? `<span>${context}</span>` : ''}</li>`).join('')}
    </ol>
    ${returnLabel ? `<figcaption class="aim-return"><svg viewBox="0 0 100 12" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M98 1v4q0 5-4 5H6q-4 0-4-5V1m-1 2 1-2 1 2" stroke="currentColor" vector-effect="non-scaling-stroke"/></svg>${returnLabel}</figcaption>` : ''}
  </figure>`;
}

function aimSidebarState(expanded) {
  return `<figure class="aim-sidebar-state">
    <svg viewBox="0 0 320 172" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="318" height="170" rx="12" fill="var(--ds-paper)" stroke="var(--ds-line)"/>
      <path d="M2 23h316" stroke="var(--ds-line)"/><circle cx="15" cy="12" r="3" fill="var(--case-accent)"/><path d="M245 12h58" stroke="var(--ds-line-strong)" stroke-linecap="round"/>
      <rect x="12" y="35" width="${expanded ? 194 : 296}" height="101" rx="6" fill="var(--aim-tint)"/>
      ${aimPortrait('pws', `x="${expanded ? 75 : 126}" y="52" width="68" height="68"`)}
      <rect x="70" y="149" width="${expanded ? 78 : 180}" height="9" rx="4.5" fill="var(--ds-paper-tint)"/>
      ${expanded ? '<rect x="218" y="35" width="90" height="123" rx="6" fill="var(--ds-paper-soft)" stroke="var(--ds-line)"/><path d="m292 45 4 4-4 4m-62 12h54m-54 25h48m-48 25h59" stroke="var(--case-accent)" stroke-linecap="round"/><path d="M229 75h67m-67 25h67m-67 25h67" stroke="var(--ds-line-strong)"/>' : '<rect x="279" y="147" width="29" height="13" rx="5" fill="var(--aim-tint)"/><path d="m295 151-3 3 3 3" stroke="var(--case-accent)"/>'}
    </svg>
    <figcaption>${expanded ? 'Support panel expanded' : 'Support panel collapsed'}</figcaption>
  </figure>`;
}

function aimpowerMarkup() {
  const image = (file, alt, width, height, eager = false) => `<img src="assets/aimpower/${file}" alt="${alt}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  const media = (markup, alt, caption = '', zoom = false) => `<figure class="aim-figure">${zoom ? `<button type="button" class="aim-image-frame aim-image-open" data-aim-image aria-label="Enlarge: ${alt}">${markup}</button>` : `<div class="aim-image-frame">${markup}</div>`}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
  const shot = (page, name, alt, caption = '') => {
    const asset = aimpowerAssets.find(item => item.page === `378:${page}` && item.variable === name);
    return media(image(`process/${asset.display}`, alt, asset.width, asset.height), alt, caption);
  };
  const metrics = items => `<dl class="case-metrics aim-metrics">${items.map(([value, label]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
  const head = (eyebrow, title) => `<p class="case-section-label">${eyebrow}</p><h2 class="case-section-heading">${title}</h2>`;
  const body = copy => `<p class="case-body">${copy}</p>`;
  const surfaces = [
    ['cover.webp', 'Zoom companion', 'AImpower sidebar beside a live Zoom conversation', 1920, 1080],
    ['web-pws.webp', 'PWS web platform', 'A person who stutters viewing the web dashboard', 3840, 2160],
    ['web-slp.webp', 'SLP web platform', 'A speech-language pathologist reviewing the web dashboard', 3840, 2160]
  ];
  const supportLoop = [
    ['goal', 'Goal', 'SLP web platform'],
    ['track', 'Track', 'Zoom companion'],
    ['reflect', 'Reflect', 'PWS web platform']
  ];
  const feedbackLoop = [
    ['pws', 'Choose a reflection', 'PWS web platform'],
    ['slp', 'Review shared context', 'SLP web platform'],
    ['goal', 'Adjust the next goal', 'Next therapy session']
  ];

  return `<article class="case-story aimpower-case" data-case-keywords="off">
    <header>
      <h1>Stutter-Affirming Meeting Support</h1>
      <p class="case-intro">A Zoom companion and web platform that bring stuttering-affirmative therapy into everyday conversations.</p>
      <dl class="case-metadata">
        <div><dt>Client</dt><dd>AImpower</dd></div>
        <div><dt>Project</dt><dd>Cornell MPS Client Project</dd></div>
        <div><dt>Timeline</dt><dd>Fall 2025</dd></div>
        <div><dt>Role</dt><dd>Product Designer · Design Lead</dd></div>
        <div><dt>Focus</dt><dd>Accessibility · Product Design · Design Systems</dd></div>
      </dl>
    </header>

    <div class="aim-hero" role="group" aria-label="Three AImpower product experiences">
      ${surfaces.map(([file, name, alt, width, height], index) => `<figure>${image(file, alt, width, height, index === 0)}<figcaption>${name}</figcaption></figure>`).join('')}
    </div>

    <section class="aim-section" id="aim-overview" data-project-index="Overview">
      ${head('Overview', 'Rethinking progress in speech therapy')}
      ${body('AImpower is a nonprofit organization that co-designs communication technologies with marginalized communities. We partnered with its team to explore how stuttering-affirmative therapy could extend into everyday virtual meetings.')}
      ${body("For people who stutter (PWS), communication tools often prioritize fluency over confidence and participation. Meanwhile, speech-language pathologists (SLPs) have limited insight into their clients' communication experiences between therapy sessions.")}

      <div class="aim-block">
        <h3>Two disconnected experiences</h3>
        <div class="aim-grid aim-grid--two">
          <article class="aim-person">
            <header>${aimPortrait('pws')}<h4>For people who stutter</h4></header>
            ${body('Strategies developed in therapy can be difficult to apply in real conversations, particularly when speakers feel rushed or judged.')}
            ${aimFlow([['chat', 'Therapy session'], ['meeting', 'Entering a Zoom meeting'], ['pressure', 'Feeling pressure']], 'Scenario for a person who stutters')}
          </article>
          <article class="aim-person aim-person--slp">
            <header>${aimPortrait('slp')}<h4>For speech-language pathologists</h4></header>
            ${body("Without sufficient context from everyday conversations, therapists rely on retrospective accounts to understand their clients' progress.")}
            ${aimFlow([['meeting', 'Virtual meetings'], ['context', 'Missing context'], ['chat', 'Next therapy session']], 'Scenario for a speech-language pathologist')}
          </article>
        </div>
      </div>
      <p class="aim-question">How might we bring meaningful support into real conversations while giving people greater control over their communication experience?</p>
    </section>

    <section class="aim-section" id="aim-research" data-project-index="Research &amp; Validation">
      ${head('Research &amp; Validation', 'Looking beyond fluency')}
      ${body('We combined clinical expertise and lived experiences to understand how existing tools support communication and where they fall short.')}
      <div class="aim-block">
        <h3>Research at a glance</h3>
        ${metrics([['10+', 'Research publications reviewed'], ['15+', 'Existing products analyzed'], ['3', 'Dual-role expert participants']])}
        ${body('We invited participants who were both speech-language pathologists and people who stutter to map real meeting experiences, identify challenges, and explore potential solutions together.')}
        <div class="aim-grid aim-grid--three aim-research-strip">
          <figure class="aim-research-map">
            ${aimFlow([['chat', 'Before'], ['meeting', 'During'], ['reflect', 'After']], 'Moments mapped in the interviews')}
            <figcaption><strong>Experience mapping</strong> Walk through a real virtual meeting.</figcaption>
          </figure>
          ${shot(9049, 'imgImage61', 'Workshop board with participant notes grouped by priority', '<strong>Co-design</strong> Prioritize ideas for in-meeting support.')}
          ${shot(9049, 'imgImage60', 'Coded notes organized into themes on the research board', '<strong>Thematic analysis</strong> Group recurring experiences.')}
        </div>
      </div>
      <div class="aim-block">
        <h3>What we learned</h3>
        <div class="aim-grid aim-grid--three">
          ${[
            ['progress', 'Progress is personal', 'Confidence and participation matter more than speaking without stuttering.'],
            ['choice', 'Visibility needs to be a choice', 'Virtual meetings can amplify pressure. Users need control over how they participate and what they disclose.'],
            ['chat', 'Support belongs in real moments', 'Therapeutic strategies need to be accessible when everyday communication happens.']
          ].map(([icon, title, copy]) => `<div class="aim-insight">${aimIcon(icon)}<h4>${title}</h4>${body(copy)}</div>`).join('')}
        </div>
      </div>
      <div class="aim-block">
        <h3>Validating our direction</h3>
        ${body('We later evaluated the prototypes through an internal pilot and remote usability testing.')}
        ${metrics([['3', 'External usability test participants'], ['3', 'Core tasks evaluated'], ['2', 'Stages of prototype evaluation']])}
        ${body('We used think-aloud sessions and the System Usability Scale (SUS) to identify opportunities to improve navigation, reduce cognitive load, and strengthen privacy controls.')}
        <details class="aim-evidence">
          <summary>Selected usability feedback</summary>
          ${body('Participants described the tone and step-by-step flows as calming and supportive. In-meeting tracking felt meaningful.')}
        </details>
      </div>
    </section>

    <section class="aim-section" id="aim-design" data-project-index="Product Design">
      ${head('Product Design', 'Bringing therapy into everyday conversations')}
      ${body('We designed a connected experience across Zoom and the web, supporting people before, during, and after meetings while maintaining continuity between therapy sessions.')}
      <div class="aim-ecosystem">
        ${aimFlow(supportLoop, 'Goal, track and reflect across the three product experiences', 'Shared reflections inform the next goal')}
      </div>

      <div class="aim-feature" id="aim-goals">
        <div class="aim-feature-copy">
          <h3>Start with meaningful goals</h3>
          ${body('Therapists and clients can define personalized goals around confidence, participation, and communication. These goals shape the support available during real meetings.')}
        </div>
        <div class="case-visuals">
          ${shot(10631, 'imgImage126', 'SLP goal creation screen with metric selection and a live preview', 'The clinician selects a goal metric. The preview shows how the task will appear to the client.')}
          ${aimFlow([['goal', 'Set a confidence goal', 'SLP web'], ['track', 'Log a quick rating', 'Zoom widget']], 'How a therapist-defined goal becomes an in-meeting task')}
        </div>
      </div>

      <div class="aim-feature aim-feature--wide" id="aim-zoom">
        <div class="aim-feature-copy">
          <h3>Stay present in the conversation</h3>
          ${body('The Zoom companion brings personalized goals, quick check-ins, affirmative messages, and communication tools into the meeting itself.')}
          ${body('Rather than automatically evaluating speech, the experience lets users record progress on their own terms.')}
        </div>
        <figure class="aim-demo">
          <div class="aim-demo-frame">
            ${image('process/378-9353-imgImage68.webp', '', 2910, 1636)}
            <div>${aimIcon('video')}<strong>Zoom meeting demo</strong><span>Video placeholder</span></div>
          </div>
          <figcaption>Preview of the Zoom meeting and AImpower side panel.</figcaption>
        </figure>
        <div class="aim-grid aim-grid--four aim-widget-grid" aria-label="Zoom companion controls">
          ${shot(10581, 'imgImage75', 'Confidence rating slider', 'Confidence check-in')}
          ${shot(10581, 'imgImage76', 'Feared-word logging field', 'Feared words')}
          ${shot(10581, 'imgImage77', 'Participation counter with incremental progress', 'Participation tracking')}
          ${shot(10581, 'imgImage79', 'Short text field for in-meeting notes', 'Quick reflection')}
        </div>
        <div class="aim-inline-feature">
          <div><h4>Support without distraction</h4>${body('Users can collapse the sidebar whenever they want to focus on the conversation.')}</div>
          <div class="aim-grid aim-grid--two aim-sidebar-pair">${aimSidebarState(true)}${aimSidebarState(false)}</div>
        </div>
      </div>

      <div class="aim-feature aim-feature--wide" id="aim-pws">
        <div class="aim-feature-copy">
          <h3>Make reflection part of the routine</h3>
          ${body('After a meeting, users can record their experiences through structured check-ins and personal journaling. Reflections can be linked to a specific meeting or created independently.')}
        </div>
        <div class="aim-grid aim-grid--four aim-storyboard" aria-label="Post-meeting reflection storyboard">
          ${shot(10828, 'imgImage111', 'Choose a general reflection or link it to a meeting', 'Choose a meeting')}
          ${shot(10815, 'imgImage112', 'Structured post-meeting survey', 'Complete a check-in')}
          ${shot(10879, 'imgImage119', 'Open-text journaling field', 'Write a journal entry')}
          ${shot(10879, 'imgImage121', 'Review reflection details before saving', 'Review and save')}
        </div>
        <div class="aim-inline-feature">
          <div><h4>Share on your own terms</h4>${body("Personal reflections remain under the user's control, with the choice to share individual entries with their therapist.")}</div>
          <figure class="aim-share">
            <div class="aim-share-card">
              ${aimIcon('lock')}
              <div><strong>Personal reflection</strong><span data-aim-share-status aria-live="polite">Private to you</span></div>
              <button type="button" class="ui-btn ui-btn--secondary" data-aim-share aria-pressed="false">Share with therapist</button>
            </div>
            <figcaption>Sharing interaction preview</figcaption>
          </figure>
        </div>
      </div>

      <div class="aim-feature" id="aim-slp">
        <div class="aim-feature-copy">
          <h3>Close the loop with therapists</h3>
          ${body('The SLP workspace brings shared reflections and communication insights together, helping therapists understand experiences between sessions and adjust future goals.')}
        </div>
        <div class="case-visuals">
          ${shot(10741, 'imgImage123', 'Clinician dashboard with client progress chart, summary cards and recent activity', 'Client updates and progress patterns help guide a follow-up or goal adjustment.')}
        </div>
      </div>
      <div class="aim-ecosystem aim-ecosystem--return">
        ${aimFlow(feedbackLoop, 'How shared reflections inform the next therapy session', 'The next goal returns to the Zoom companion')}
      </div>
    </section>

    <section class="aim-section" id="aim-outcomes" data-project-index="Outcomes">
      ${head('Outcomes', 'From research to a connected product')}
      ${body('Our team delivered a high-fidelity MVP prototype connecting three product experiences through a consistent interaction and visual system.')}
      ${metrics([['50+', 'High-fidelity screens'], ['3', 'Connected product experiences'], ['1', 'Shared design system']])}
      <div class="aim-block aim-showcase">
        ${media(image('system-overview.webp', 'Representative screens across the Zoom companion and both web platforms', 3622, 2160), 'AImpower product showcase')}
      </div>
      <div class="aim-block">
        <h3>My contribution</h3>
        ${body('As Design Lead, I established and maintained the design system, coordinated feature ownership across the design team, and contributed to key product and interaction decisions.')}
        ${body('Working across multiple platforms required us to balance distinct user needs with a consistent overall experience.')}
        <div class="aim-grid aim-grid--three aim-system">
          ${shot(9408, 'imgImage140', 'Confidence check-in slider component', 'Reusable check-in controls')}
          ${shot(9408, 'imgImage145', 'Reusable stack of in-meeting task widgets', 'Zoom task widgets')}
          ${shot(9408, 'imgImage141', 'Reflection type selector in the web platform', 'Web reflection patterns')}
        </div>
      </div>
      <div class="aim-block aim-team">
        <h3>Project team</h3>
        ${body('3 designers · 4 researchers')}
        <figure><div class="aim-team-placeholder" role="img" aria-label="Space reserved for the project team photo"></div><figcaption>Team photo placeholder</figcaption></figure>
      </div>
      <div class="aim-block">
        <h3>Client feedback</h3>
        <figure class="case-quote">
          <blockquote>“This feels like a complete workflow, not a feature... real-time support in Zoom plus structured reflection and clinician insights in one connected system.”</blockquote>
          <figcaption>Shaomei Wu, Founder &amp; CEO of AImpower <span>· Publication permission pending</span></figcaption>
        </figure>
        <div class="aim-prototype">
          <span class="ui-btn ui-btn--secondary" aria-disabled="true">Explore the interactive prototype</span>
          <span class="case-caption">Prototype link placeholder</span>
        </div>
      </div>
    </section>

    <section class="aim-section case-reflection" id="aim-reflections" data-project-index="Reflections">
      ${head('Reflections', 'What I learned and what comes next')}
      <div class="aim-block">
        <h3>Question the definition of success</h3>
        ${body("This project taught me to question what a product measures before deciding how to measure it. Improving fluency is not necessarily the same as improving someone's communication experience.")}
      </div>
      <div class="aim-block">
        <h3>Design beyond individual interfaces</h3>
        ${body('The most meaningful part of the experience was the continuity between meetings and therapy sessions. Designing across platforms reinforced the importance of considering how information, context, and user intent travel through a system.')}
      </div>
      <div class="aim-block">
        <h3>Exploring the role of AI</h3>
        ${body("AI was intentionally excluded from the project scope in alignment with our client's direction. However, I continued to consider where it might contribute to a stuttering-affirmative experience.")}
        ${body('Rather than detecting or correcting stuttering, AI could help users organize their own reflections, surface recurring communication experiences, or prepare personalized discussion points for future therapy sessions.')}
        ${body('For therapists, AI-assisted summaries could reduce the effort of reviewing shared reflections while preserving the context behind each experience.')}
        ${body("Any such feature would need to respect user consent, privacy, and clinical judgment. AI should support people's understanding of their experiences, not decide whether they are communicating successfully.")}
        ${aimFlow([['lock', 'User-authorized reflections'], ['synthesis', 'AI-assisted synthesis'], ['review', 'Human review'], ['chat', 'Personalized discussion']], 'Future concept for human-reviewed reflection summaries')}
        <p class="case-caption">These AI directions are speculative extensions, not implemented or evaluated as part of the original project.</p>
      </div>
    </section>

    <dialog class="aim-image-dialog" aria-label="Enlarged project image">
      <button type="button" class="ui-btn ui-btn--secondary">Close</button>
      <img alt="">
    </dialog>
  </article>`;
}

function startAimpowerInteractions() {
  const root = document.querySelector('.aimpower-case');
  if (!root) return;

  const dialog = root.querySelector('.aim-image-dialog');
  const image = dialog.querySelector('img');
  root.addEventListener('click', event => {
    const trigger = event.target.closest('[data-aim-image]');
    if (!trigger) return;
    const source = trigger.querySelector('img');
    image.src = source.dataset.fullSrc || source.currentSrc || source.src;
    image.alt = source.alt;
    dialog.showModal();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  const share = root.querySelector('[data-aim-share]');
  const status = root.querySelector('[data-aim-share-status]');
  share.addEventListener('click', () => {
    const shared = share.getAttribute('aria-pressed') === 'false';
    share.setAttribute('aria-pressed', String(shared));
    status.textContent = shared ? 'Shared with your therapist' : 'Private to you';
  });
}
