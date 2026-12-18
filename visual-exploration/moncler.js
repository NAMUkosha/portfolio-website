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
      <div class="moncler-placeholder" aria-hidden="true"></div>
      <figcaption>${caption} · Image pending</figcaption>
    </figure>`;

  return `<article class="case-story moncler-case">
    <header id="moncler-overview" data-project-index="Overview">
      <h1>${monclerProject.title}</h1>
      <p class="case-intro">${monclerProject.description}</p>
      <dl class="case-metadata">
        <div><dt>Role</dt><dd>UI/UX Designer at Digital Creative Asia</dd></div>
        <div><dt>Team</dt><dd>Four designers, two researchers</dd></div>
        <div><dt>Duration</dt><dd>5 months <small class="moncler-period">Second half of 2026</small></dd></div>
      </dl>
    </header>
    <section id="moncler-about" data-project-index="About the Project">
      <h2>About the Project</h2>
      <p class="case-body">Founded in the French Alps in 1952, Moncler brings its mountain-sports heritage to luxury fashion. In China, customers shop across <mark>Moncler’s .cn website, its WeChat and JD Mini Programs, and its Tmall flagship store</mark>.</p>
      <p class="case-body">Through workshops with Moncler’s global and regional teams, our agency identified ways to improve the shopping experience across these channels.</p>
      <figure class="moncler-editorial">
        <img src="assets/moncler/grenoble-editorial.jpg" width="1600" height="900" loading="lazy" decoding="async" alt="Models wearing Moncler Grenoble stand on snow mounds in a nighttime Aspen runway show">
        <figcaption><a href="https://www.gqjapan.jp/article/20260202-moncler-grenoble-2026-fall-winter-news" target="_blank" rel="noopener noreferrer">Moncler Grenoble Fall/Winter 2026, Aspen · GQ Japan</a></figcaption>
      </figure>
    </section>
    <section id="moncler-contribution" data-project-index="My Contribution">
      <h2>My Contribution</h2>
      <p class="case-body">I joined during the design phase to <mark>design interfaces and build prototypes</mark>. I prepared the handover documentation and worked with the development agency on design QA.</p>
    </section>
    <aside class="case-nda moncler-nda" aria-labelledby="moncler-nda-heading">
      <p class="case-section-label">Thanks for visiting</p>
      <h2 id="moncler-nda-heading" class="case-section-heading">This project is covered by an NDA</h2>
      <p class="case-body">Research materials and business data have been redacted or anonymized.</p>
    </aside>

    <section class="moncler-feature" id="moncler-membership" data-project-index="A Shorter Path to Membership">
      <h2>A Shorter Path to Membership</h2>
      <p class="case-body">We <mark>combined several Moncler Peaks registration pages into one form</mark> so customers could sign up in fewer steps. The revised flow accommodates platform-specific requirements and promotional campaigns, including gift-with-purchase offers.</p>
      <div class="moncler-visuals">
        ${figure('membership-form', 375, 610, 'Top of the Tmall registration form with the campaign benefit above the form fields', 'Tmall · Consolidated registration form')}
        ${figure('membership-benefit', 375, 610, 'An explanation of how members qualify for the Tmall lucky draw', 'Tmall · Membership campaign details')}
      </div>
    </section>
    <section class="moncler-feature" id="moncler-product-blocks" data-project-index="Refreshing Interactive Product Blocks">
      <h2>Refreshing Interactive Product Blocks</h2>
      <p class="case-body">We redesigned existing modules to align with Moncler’s design system and introduced new ways to explore collections. Shoppers could discover product details and <mark>shop the pieces featured in editorial imagery</mark>.</p>
      <div class="moncler-visuals">
        ${figure('product-block', 363, 787, 'A collection story with category links below the campaign image', 'Explore a collection')}
        ${figure('product-look', 363, 787, 'A styled outfit with related items beside the model and a row of looks below', 'Discover individual pieces')}
      </div>
    </section>
    <section class="moncler-feature" id="moncler-shopping" data-project-index="Shopping Details">
      <h2>Shopping Details</h2>
      <p class="case-body">Smaller changes made it easier to find a piece in search, see it as part of a styled look, or check fit information before choosing a size.</p>
      <div class="moncler-visuals">
        ${figure('search', 375, 510, 'Search interface showing popular queries and suggested Moncler products', 'Product search')}
        ${figure('shop-the-look', 375, 454, 'Shopping drawer showing coordinating items after a product is added to the cart', 'Shop the look')}
      </div>
      <div class="moncler-editorial moncler-fit">
        ${figure('fit', 1240, 775, 'A product page with model measurements alongside a size selector', 'Model and fit reference')}
      </div>
    </section>
    <section class="moncler-feature" id="moncler-gifting" data-project-index="Making Digital Gifting More Personal">
      <h2>Making Digital Gifting More Personal</h2>
      <p class="case-body">We expanded the digital gift card experience so customers could <mark>choose a theme and write a personal message</mark>. The design supported seasonal campaigns and made gift cards easy to share, giving recipients a way to discover Moncler.</p>
      <div class="moncler-visuals">
        ${figure('gift-card', 375, 650, 'Controls for choosing a gift card theme and adding a personal message', 'Personalize a digital gift card')}
        ${placeholder('Recipient preview')}
      </div>
    </section>
    <dl class="case-metadata moncler-deliverables">
      <div><dt>Project Deliverables</dt><dd>Research insights, design proposal, Figma designs, and developer handover documentation</dd></div>
    </dl>
    <section id="moncler-reflection" class="case-reflection" data-project-index="Reflection">
      <h2>Reflection</h2>
      <div>
        <h3>Learning the design language first</h3>
        <p class="case-body">This was my first agency project. Learning Moncler’s design system early helped me make more confident decisions about which patterns to carry forward and where to adapt them.</p>
      </div>
      <div>
        <h3>Choosing the right benchmarks</h3>
        <p class="case-body">Luxury brands balance storytelling, product discovery, and conversion differently. I became more selective about the brands I studied and started asking what each interface choice was trying to achieve.</p>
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

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .5) continue;
      entry.target.classList.add('moncler-highlight-reveal');
      observer.unobserve(entry.target);
    }
  }, {root: article.closest('#note-reading'), threshold: .5});

  article.classList.add('moncler-highlights-ready');
  article.querySelectorAll('.case-body:has(mark)').forEach(paragraph => observer.observe(paragraph));
  return () => observer.disconnect();
}
