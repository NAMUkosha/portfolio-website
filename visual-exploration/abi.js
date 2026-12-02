// The reader and component catalog share the same semantic markup and CSS.
function abiMarkup() {
  const image = (file, alt, width, height) => `<figure><div class="case-visual-frame"><img width="${width}" height="${height}" loading="lazy" src="assets/abi/${file}" alt="${alt}"></div><figcaption>${alt}</figcaption></figure>`;
  const overview = [
    ['The Challenge', 'For a young person with elevated blood pressure, a reading can be easy to put aside. Remembering to check again or finding time to practice is a different kind of challenge.'],
    ['The Approach', 'Abi explores how a small object worn against the skin could guide a breathing session through touch, with a phone nearby for instructions and a record of past sessions.'],
    ['The Outcome', 'A wearable concept with interchangeable attachments and a companion app bring measurement, breathing practice and a personal history together in one proposed routine.']
  ];
  const sections = [
    {
      label: 'Research & Insights', title: 'What happens after the first reading?',
      copy: 'The research boards traced three moments when a routine might break down. A young person might put off a first check because the risk feels distant, hesitate at the prospect of lifelong monitoring, or stop checking once things seem better. Each raised the same design question. What could someone actually do in the moment after seeing a number?',
      visuals: [image('detail-11.png', 'Audience study highlighting young adults across five age groups', 1600, 330)]
    },
    {
      label: 'Design Concept', title: 'A health device you can choose how to wear.',
      copy: 'Abi takes the form of a small curved module with a loop at either end. Changing the attachment lets the same object sit at the wrist or hang from a cord. Keeping the controls on the module gives the wearer a familiar gesture whichever form they choose.',
      visuals: [image('detail-16.png', 'Alternative loops and cord attachments for the curved module', 1600, 900), image('detail-26.png', 'A wearer reaching for Abi at the wrist', 1600, 1065)]
    },
    {
      label: 'Product Experience', title: 'Feel the cue. Review the session later.',
      copy: 'In the proposed interaction, a long press wakes the wearable and two pinches start a measurement. During breathing practice, light and vibration give the wearer a rhythm to follow without having to keep a phone in view. The app has a different job. It introduces the exercise and keeps individual readings together so the wearer can revisit them over time. Someone using a separate monitor could enter or sync a reading there, too.',
      visuals: [image('1.jpg', 'Abi breathing practice scenario', 1600, 1601), image('detail-30.png', 'Breathing practice in the companion app', 1600, 2640), image('detail-31.png', 'Trends view for reviewing earlier readings', 1600, 2640)]
    },
    {
      label: 'Prototyping & Iteration', title: 'Finding room for the sensor.',
      copy: 'The exploded assembly places the electronics inside the narrow curved shell. A second study considers where an optical sensor would meet the skin at the wrist. Together they expose a practical question for a physical prototype. Would the attachment keep the sensor in contact as the wearer moves? The drawings describe a sensing proposal. Blood pressure estimation and its accuracy would need separate validation.',
      visuals: [image('detail-37.png', 'Exploded assembly of the shell and electronics', 1600, 2182), image('detail-38.png', 'Cross section showing proposed optical sensor placement', 1600, 691)]
    },
    {
      label: 'Reflection', title: 'Which interaction earns a second use?',
      copy: 'A useful next study would follow one breathing cue through an ordinary week. When would someone welcome a vibration, when would they dismiss it, and would they choose to start a session themselves? Those observations could guide which features deserve a place on the wearable.',
      visuals: []
    }
  ];
  const wordCount = [...overview.map(([, copy]) => copy), ...sections.map(({title, copy}) => title + ' ' + copy)]
    .join(' ').trim().split(/\s+/).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));
  return `<article class="case-story">
    <header data-project-index="Overview"><h1>Abi</h1><p class="case-intro">A wearable companion<br>for everyday blood pressure awareness.</p></header>
    <dl class="case-facts"><div><dt>Project</dt><dd>Student design concept</dd></div><div><dt>Timeline</dt><dd>January–May 2023</dd></div><div><dt>Focus</dt><dd>Industrial design<br>Interaction design</dd></div><div><dt>Reading time</dt><dd>${readingMinutes} min read</dd></div></dl>
    <figure class="case-hero"><img width="1600" height="751" src="assets/abi/3.jpg" alt="Abi wearable and its attachment"><figcaption>Abi wearable concept with cord attachment.</figcaption></figure>
    <div class="case-overview" role="group" aria-label="Project summary"><p class="case-label">TL;DR</p><dl class="case-summary">${overview.map(([label, copy]) => `<div><dt>${label}</dt><dd>${copy}</dd></div>`).join('')}</dl></div>
    ${sections.map(({label, title, copy, visuals}) => `<section class="case-chapter" data-project-index="${label}">
      <div class="case-chapter-copy"><p class="case-label">${label}</p><h2>${title}</h2><p>${copy}</p></div>
      ${visuals.length ? `<div class="case-visuals">${visuals.join('')}</div>` : ''}
    </section>`).join('')}
  </article>`;
}
