const monclerProject = {
  id: 'moncler',
  title: 'Moncler China Ecommerce',
  type: 'UI/UX Design · Ecommerce',
  year: '2026',
  description: 'Refining the luxury shopping experience across Moncler’s digital ecosystem in China.',
  cover: 'assets/moncler/cover.png'
};

function monclerMarkup() {
  const figure = (file, width, height, alt, caption) => `
    <figure>
      <img src="assets/moncler/${file}.png" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${alt}">
      <figcaption>${caption}</figcaption>
    </figure>`;
  const placeholder = (caption) => `
    <figure>
      <div class="moncler-placeholder case-media-placeholder" aria-hidden="true"></div>
      <figcaption>${caption} · Image pending</figcaption>
    </figure>`;

  return `<article class="case-story case-template moncler-case">
    <header id="moncler-overview" data-project-index="Overview">
      <h1>${monclerProject.title}</h1>
      <p class="case-intro">${monclerProject.description}</p>
      <dl class="case-metadata">
        <div><dt>Role</dt><dd>UI/UX Designer at Digital Creative Asia</dd></div>
        <div><dt>Team</dt><dd>4 Designers<br>2 Researchers</dd></div>
        <div><dt>Duration</dt><dd>5 months <small class="moncler-period">Second half of 2026</small></dd></div>
      </dl>
    </header>
    <section class="case-context" id="moncler-about" data-project-index="Context">
      ${CaseComponents.sectionHeading("Context", "One brand, multiple digital shopping channels")}
      <p class="case-body">Founded in the French Alps in 1952, Moncler brings its mountain-sports heritage to luxury fashion. In China, customers shop across Moncler’s .cn website, its WeChat and JD Mini Programs, and its Tmall flagship store.</p>
      <p class="case-body">Through workshops with Moncler’s global and regional teams, our agency <mark>identified ways to improve the shopping experience across these channels.</mark></p>
      ${CaseComponents.contribution("I joined during the design phase to design interfaces and build prototypes. I prepared the handover documentation and worked with the development agency on design QA.")}
      <figure class="moncler-editorial case-media-image">
        <img src="assets/moncler/grenoble-editorial.jpg" width="1600" height="900" loading="lazy" decoding="async" alt="Models wearing Moncler Grenoble stand on snow mounds in a nighttime Aspen runway show">
        <figcaption><a href="https://www.gqjapan.jp/article/20260202-moncler-grenoble-2026-fall-winter-news" target="_blank" rel="noopener noreferrer">Moncler Grenoble Fall/Winter 2026, Aspen · GQ Japan</a></figcaption>
      </figure>
    </section>
    ${CaseComponents.ndaMarkup("Research materials and business data have been redacted or anonymized.")}

    <section class="moncler-feature" id="moncler-membership" data-project-index="A Shorter Path to Membership">
      ${CaseComponents.sectionHeading("Membership", "A Shorter Path to Membership")}
      <p class="case-body">We combined several Moncler Peaks registration pages into one form so customers could sign up in fewer steps. The revised flow accommodates platform-specific requirements and promotional campaigns, including gift-with-purchase offers.</p>
      <div class="case-media case-media--pair">
        ${figure('membership-form', 375, 610, 'Top of the Tmall registration form with the campaign benefit above the form fields', 'Tmall · Consolidated registration form')}
        ${figure('membership-benefit', 375, 610, 'An explanation of how members qualify for the Tmall lucky draw', 'Tmall · Membership campaign details')}
      </div>
    </section>
    <section class="moncler-feature" id="moncler-product-blocks" data-project-index="Refreshing Interactive Product Blocks">
      ${CaseComponents.sectionHeading("Product discovery", "Refreshing Interactive Product Blocks")}
      <p class="case-body">We redesigned existing modules to align with Moncler’s design system and introduced new ways to explore collections. Shoppers could discover product details and shop the pieces featured in editorial imagery.</p>
      <div class="moncler-block-viewport" aria-label="Interactive product block designs">
        <div class="moncler-block-rail">
          <div class="moncler-block-stage">
          <img src="assets/moncler/interactive-1.png" width="726" height="1404" loading="lazy" alt="Interactive product block design 1">
          <img src="assets/moncler/interactive-2.png" width="750" height="1766" loading="lazy" alt="Interactive product block design 2">
          <img src="assets/moncler/interactive-3.png" width="726" height="2192" loading="lazy" alt="Interactive product block design 3">
          <img src="assets/moncler/interactive-4.png" width="726" height="1730" loading="lazy" alt="Interactive product block design 4">
          <img src="assets/moncler/interactive-5.png" width="726" height="1574" loading="lazy" alt="Interactive product block design 5">
          <img src="assets/moncler/interactive-6.png" width="726" height="1608" loading="lazy" alt="Interactive product block design 6">
          </div>
        </div>
      </div>
    </section>
    <section class="moncler-feature" id="moncler-shopping" data-project-index="Shopping Details">
      ${CaseComponents.sectionHeading("Product information", "Shopping Details")}
      <p class="case-body">Smaller changes made it easier to find a piece in search, see it as part of a styled look, or check fit information before choosing a size.</p>
      <div class="case-media case-media--stack">
        <figure><img src="assets/moncler/shopping-details-mobile.png" width="5088" height="2944" loading="lazy" alt="JD product sizing, Moncler search and shopping recommendations shown together"></figure>
        <figure><img src="assets/moncler/shopping-details-fit.png" width="5186" height="3442" loading="lazy" alt="Moncler product page with model reference and size selection"></figure>
      </div>
    </section>
    <section class="moncler-feature" id="moncler-gifting" data-project-index="Making Digital Gifting More Personal">
      ${CaseComponents.sectionHeading("Digital gifting", "Making Digital Gifting More Personal")}
      <p class="case-body">We expanded the digital gift card experience so customers could choose a theme and write a personal message. The design supported seasonal campaigns and made gift cards easy to share, giving recipients a way to discover Moncler.</p>
      <div class="case-media case-media--pair">
        ${figure('gift-card', 375, 650, 'Controls for choosing a gift card theme and adding a personal message', 'Personalize a digital gift card')}
        ${placeholder('Recipient preview')}
      </div>
    </section>
    <section id="moncler-deliverables" data-project-index="Deliverables">
      ${CaseComponents.sectionHeading("Outcome", "Project Deliverables")}
      <p class="case-body">Research insights, design proposal, Figma designs, and developer handover documentation.</p>
    </section>
    <section id="moncler-reflection" class="case-reflection" data-project-index="Reflection">
      ${CaseComponents.sectionHeading("Looking Back", "Reflection")}
      <div>
        <h3>Learning the design language first</h3>
        <p class="case-body">This was my first agency project. Learning Moncler’s design system early helped me make more confident decisions about which patterns to carry forward and where to adapt them.</p>
      </div>
      <div>
        <h3>Choosing the right benchmarks</h3>
        <p class="case-body">Luxury brands balance storytelling, product discovery, and conversion differently. <mark>I became more selective about the brands I studied and started asking what each interface choice was trying to achieve.</mark></p>
      </div>
      <div>
        <h3>Designing through implementation</h3>
        <p class="case-body">Working with the development agency showed me how much of the experience takes shape after design approval. <mark>Clear specifications, detailed handovers, and careful design QA</mark> became part of how I work.</p>
      </div>
    </section>
  </article>`;
}

function startMonclerHighlights(article) {
  if (!('IntersectionObserver' in window)) return;

  const stopHighlights = window.CursorExperience.startHighlights(article, '.case-body mark', article.closest('#note-reading'));
  const reader = article.closest('#note-reading');
  const viewport = article.querySelector('.moncler-block-viewport');
  // Native sticky positioning keeps the image row in the compositor's scroll
  // coordinate space. Only size changes need JS; scroll events no longer move it.
  const resizeBlocks = () => {
    viewport.style.setProperty('--moncler-reader-width', `${reader.clientWidth}px`);
    const paddingTop = parseFloat(getComputedStyle(reader).paddingTop) || 0;
    viewport.style.setProperty('--moncler-stage-top', `${reader.clientHeight * .38 - paddingTop}px`);
  };
  const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resizeBlocks) : null;
  resize?.observe(reader);
  viewport.classList.add('is-scroll-reveal');
  window.addEventListener('resize', resizeBlocks);
  resizeBlocks();
  return () => {
    stopHighlights();
    resize?.disconnect();
    window.removeEventListener('resize', resizeBlocks);
  };
}
