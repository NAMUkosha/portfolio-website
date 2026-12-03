const visualCases = {
  company: {
    title: 'Company',
    intro: 'Two eras of a musical in one poster.',
    project: 'Poster design',
    hero: ['01.png', 'Company poster comparing the original musical with the revival'],
    summary: [
      'Marianne Elliott’s revival of Company revisits the original musical’s questions about marriage through Bobbie, a single woman turning 35.',
      'The poster reads left to right, using torn paper and tape for the earlier production and layered digital windows for the revival.',
      'One composition brings the two productions side by side, connecting changes in the story with a shift in visual language.'
    ],
    final: {
      title: 'Fifty years, side by side.',
      copy: 'The poster turns the history of Company into a visual comparison. The title connects the two halves, while cast imagery, dates and annotations give the reader ways to move between the productions.',
      visuals: [['01.png', 'Full poster with the 1970 production on the left and the revival on the right', true]]
    }
  },
  gpixel: {
    title: 'G-PIXEL',
    intro: 'A green pixel in your life.',
    project: 'Brand design concept',
    focus: 'Visual identity · Packaging · Web',
    hero: ['16.png', 'G-PIXEL identity across packaging, print and a tablet storefront'],
    summary: [
      'G-PIXEL imagines an online plant shop for young people who want to bring greenery into their everyday spaces.',
      'A chlorella-inspired character, pixel lettering and bright green form a visual identity with a mark that changes by season.',
      'Packaging, product labels and a storefront concept carry the same identity from choosing a plant online to receiving it at home.'
    ],
    final: {
      title: 'From storefront to plant label.',
      copy: 'G-PIXEL pairs its bright green character with pixel illustrations that identify products such as mint and gardening tools. The storefront concept extends the shop with space for plant care guidance and community exchange.',
      visuals: [
        ['01.png', 'G-PIXEL poster with its green character and pixel wordmark'],
        ['12.png', 'Storefront concept featuring cactus on a tablet'],
        ['11.png', 'Bilingual mint packaging label'],
        ['10.png', 'Bilingual garden tools packaging label']
      ]
    },
    behind: {
      title: 'One character across the seasons.',
      copy: 'The name treats a plant as a small green pixel in everyday life. Chlorella inspired the character, and the pixel grid keeps its face recognizable as the silhouette and surrounding details change in the spring and autumn variants.',
      visuals: [
        ['13.png', 'Spring variant with blue accents around the character'],
        ['14.png', 'Autumn variant with an irregular silhouette']
      ]
    },
    reflection: 'If I developed the concept further, I would try the labels at actual packaging size. Comparing how quickly someone can find the plant name and care essentials would help me decide how much room to give the character.'
  }
};

function visualCaseMarkup(id) {
  const { title, intro, project, focus, hero, summary, final, behind, reflection } = visualCases[id];
  const asset = file => `assets/${id}/${file}`;
  const figure = ([file, alt, fullSize]) => `<figure>
    <div class="case-visual-frame"><img src="${asset(file)}" alt="${alt}" loading="lazy" decoding="async"></div>
    <figcaption>${alt}${fullSize ? ` · <a href="${asset(file)}" target="_blank" rel="noopener">View full-size poster</a>` : ''}</figcaption>
  </figure>`;
  const sections = [['01 — Final Design', final]];
  if (behind) sections.push(['02 — Behind the Design', behind]);
  if (reflection) sections.push(['03 — Reflection', { title: 'What I would revisit.', copy: reflection, visuals: [], pending: true }]);
  return `<article class="case-story">
    <header data-project-index="Overview"><h1>${title}</h1><p class="case-intro">${intro}</p></header>
    <dl class="case-facts"><div><dt>Project</dt><dd>${project}</dd></div><div><dt>Timeline</dt><dd>December 2022</dd></div>${focus ? `<div><dt>Focus</dt><dd>${focus}</dd></div>` : ''}<div><dt>Reading time</dt><dd>1 min read</dd></div></dl>
    <figure class="case-hero${id === 'company' ? ' case-hero--wide' : ''}"><img src="${asset(hero[0])}" alt="${hero[1]}" decoding="async"><figcaption>${hero[1]}</figcaption></figure>
    <div class="case-overview" role="group" aria-label="Project summary"><p class="case-label">TL;DR</p><dl class="case-summary">
      ${['The Inspiration', 'The Approach', 'The Outcome'].map((label, index) => `<div><dt>${label}</dt><dd>${summary[index]}</dd></div>`).join('')}
    </dl></div>
    ${sections.map(([label, section]) => `<section class="case-chapter" data-project-index="${label.slice(5)}">
      <div class="case-chapter-copy"><p class="case-label">${label}${section.pending ? ' · Draft — pending Wenjia’s confirmation' : ''}</p><h2>${section.title}</h2><p>${section.copy}</p></div>
      ${section.visuals.length ? `<div class="case-visuals">${section.visuals.map(figure).join('')}</div>` : ''}
    </section>`).join('')}
  </article>`;
}
