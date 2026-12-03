// Melodeck content uses Abi's shared case-story markup, tokens and sticky layout.
function melodeckMarkup() {
  const image = (number, alt) => `<figure><div class="case-visual-frame"><img src="assets/melodeck/${String(number).padStart(2, '0')}.png" alt="${alt}" loading="lazy" decoding="async"></div><figcaption>${alt}</figcaption></figure>`;
  const overview = [
    ['The Inspiration', 'Skateboarders read the city through its surfaces. We imagined a board that makes this relationship audible, drawing inspiration from reed instruments.'],
    ['The Approach', 'An electric skateboard concept combines quiet wheels, under-deck air channels and reeds. Foot-controlled openings propose a way to shape sound while riding.'],
    ['The Outcome', 'Melodeck brings an instrument-like interaction into a translucent, sculpted board. Renderings explore its layered construction, exposed channels and relationship to the rider.']
  ];
  const sections = [
    { label: '01 — Final Design', title: 'A board imagined as an instrument.',
      copy: 'Melodeck proposes a skateboard played through movement and foot placement. A transparent shell reveals the channels beneath the deck, making the sound-making idea part of its visual identity.',
      visuals: [image(4, 'Deck, wheel and air-channel detail'), image(5, 'Translucent shell and underside assembly'), image(6, 'Sculpted nose and layered construction'), image(7, 'Under-deck channels from another angle'), image(9, 'Concept scenario: sound accompanying a ride')]
    },
    { label: '02 — Behind the Design', title: 'From airflow to a playable deck.',
      copy: 'The concept borrows from a harmonica: wind passing through under-deck tunnels would vibrate reeds, while the rider covers openings with their feet to vary the sound. Quiet wheels and electric propulsion support this proposal. The sketches connect stance, airflow and openings; acoustic performance remains to be tested.',
      visuals: [image(3, 'Exploring stance, openings and airflow'), image(8, 'Skateboarding reference: feet in contact with the deck')]
    },
    { label: '03 — Reflection', title: 'Learning through the activity.',
      copy: 'I learned to skateboard for this project. Revisiting Melodeck, I would build a small airflow-and-reed prototype before refining the form further, to explore how riding speed and foot placement could translate into a controllable sound.',
      visuals: [], pending: true
    }
  ];
  return `<article class="case-story">
    <header data-project-index="Overview"><h1>Melodeck</h1><p class="case-intro">Activate city surfaces with sound.</p></header>
    <dl class="case-facts"><div><dt>Project</dt><dd>Student design concept</dd></div><div><dt>Timeline</dt><dd>March–June 2024</dd></div><div><dt>Focus</dt><dd>Multisensory design · Soundscape</dd></div><div><dt>Collaborators</dt><dd>Yuqing Wu, Jiancheng Qiu</dd></div><div><dt>Reading time</dt><dd>1 min read</dd></div></dl>
    <figure class="case-hero"><img src="assets/melodeck/01.png" alt="Melodeck translucent skateboard in pink and purple" decoding="async"><figcaption>Melodeck concept. Renderings by Jiancheng Qiu.</figcaption></figure>
    <div class="case-overview" role="group" aria-label="Project summary"><p class="case-label">TL;DR</p><dl class="case-summary">${overview.map(([label, copy]) => `<div><dt>${label}</dt><dd>${copy}</dd></div>`).join('')}</dl></div>
    ${sections.map(({label, title, copy, visuals, pending}) => `<section class="case-chapter" data-project-index="${label}"><div class="case-chapter-copy"><p class="case-label">${label}${pending ? ' · Draft — pending Wenjia’s confirmation' : ''}</p><h2>${title}</h2><p>${copy}</p></div>${visuals.length ? `<div class="case-visuals">${visuals.join('')}</div>` : ''}</section>`).join('')}
  </article>`;
}
