const CaseComponents = (() => {
  const make = (tag, className, value) => {
    const element = document.createElement(tag);
    element.className = className;
    if (value) element.textContent = value;
    return element;
  };

  // The single source of truth for case-opening metadata. Keep display tags separate.
  const projectMetadata = {
    moncler: { role: 'UI/UX Designer @ DCA', team: ['4 Designers', '2 Researchers'], tools: ['Figma'], timeline: 'May – Dec, 2026' },
    rokid: { role: 'Researcher @ UXSPOT', team: ['4 Researchers'], methods: ['Diary Study', 'Interviews', 'Competitive Analysis', 'Journey Mapping'], timeline: 'Aug – Dec, 2026' },
    google: { role: 'UX Researcher @ Google', team: ['5 Researchers'], methods: ['Trend Analysis', 'Interviews', 'Workshops'], timeline: 'Jan – May, 2026' },
    aimpower: { role: 'Product Designer @ AImpower', team: ['3 Designers', '4 Researchers'], methods: ['Interviews', 'Co-design Workshops', 'Market Research'], timeline: 'Sep 2025 – Jan 2026' },
    unity: { role: 'Product Intern @ Unity', team: ['2 Product Managers', '1 Product Designer'], methods: ['On-site Research', 'UI/UX Design'], timeline: 'Jan – May, 2025' },
    pomelox: { role: 'UI/UX Intern @ Chinese Union', team: ['1 Product Manager', '2 Developers', '1 Designer'], tools: ['Figma'], timeline: 'Oct 2025 – May 2026' },
    lexicon: { role: 'Design Researcher @ HY Lab', team: ['2 Designers'], tools: ['Stable Diffusion'], timeline: 'Sep 2023 – Feb 2024' },
    quipu: { role: 'Designer & Knotting Expert', team: ['3 Designers'], methods: ['Vibe Coding', 'Installation Design'], timeline: 'Sep 2023 – Jan 2024' },
    melodeck: { role: 'Designer & Musical Instrument Expert', team: ['3 Designers'], tools: ['Blender'], timeline: 'Mar – Jun, 2024' },
    ultravision: { role: 'Designer & Coder', team: ['3 Designers'], tools: ['Figma', 'TouchDesigner', 'Blender'], timeline: 'May – Jun, 2022' },
    ariel: { role: 'Designer', team: ['3 Designers'], methods: ['On-site Research', 'Service Design'], timeline: 'Dec 2022' },
    flexi: { role: 'Self-initiated', tools: ['SOLIDWORKS', 'KeyShot'], timeline: 'Dec 2022 – Jan 2023' },
    abi: { role: 'Self-initiated', tools: ['Blender', 'KeyShot'], timeline: 'Jan – May, 2023' },
    gofie: { role: 'Self-initiated', tools: ['Figma'], timeline: 'Mar – Jun, 2023' },
    company: { role: 'Self-initiated', tools: ['Photoshop', 'Illustrator'], timeline: 'Dec 2022' },
    gpixel: { role: 'Self-initiated', tools: ['Photoshop', 'Illustrator'], timeline: 'Dec 2022' },
    steampunk: { role: 'Self-initiated', tools: ['Photoshop', 'Illustrator'], timeline: 'Apr 2022' }
  };

  function metadataFor(id) {
    const data = projectMetadata[id];
    if (!data) return null;
    const fields = [
      ['Role', data.role],
      ...(data.team ? [['Team', data.team]] : []),
      [data.methods ? 'Methods' : 'Tools', data.methods || data.tools],
      ['Timeline', data.timeline]
    ];
    const list = make('dl', 'case-metadata');
    for (const [label, value] of fields) {
      const field = make('div', '');
      const description = make('dd', '');
      for (const [index, line] of [].concat(value).entries()) {
        if (index) description.append(document.createElement('br'));
        description.append(document.createTextNode(line));
      }
      field.append(make('dt', '', label), description);
      list.append(field);
    }
    return list;
  }

  const escapeText = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  // Shared case template primitives. Chapters keep their own media and narrative content.
  function sectionHeading(eyebrow, title) {
    return `<p class="case-section-label">${escapeText(eyebrow)}</p><h2 class="case-section-heading">${escapeText(title)}</h2>`;
  }

  function contribution(copy) {
    return `<div class="case-contribution"><h3>My Contribution</h3><p class="case-body">${copy}</p></div>`;
  }

  function ndaMarkup(copy) {
    const detail = escapeText(copy);
    return `<aside class="case-nda case-nda--compact" aria-label="Confidentiality notice"><span>Thanks for visiting! This project is under NDA.</span><button class="case-nda-help" type="button" aria-label="Confidentiality details: ${detail}" aria-expanded="false">?</button><span class="case-nda-tip" aria-hidden="true">${detail}</span></aside>`;
  }

  function ndaNotice(copy) {
    const template = document.createElement('template');
    template.innerHTML = ndaMarkup(copy);
    return template.content.firstElementChild;
  }

  // The tooltip works for mouse, keyboard and touch, including dynamically mounted cases.
  document.addEventListener('click', event => {
    const active = event.target.closest('.case-nda-help');
    for (const button of document.querySelectorAll('.case-nda-help[aria-expanded="true"]')) {
      if (button !== active) button.setAttribute('aria-expanded', 'false');
    }
    if (active) {
      active.setAttribute('aria-expanded', String(active.getAttribute('aria-expanded') !== 'true'));
      active.classList.remove('case-nda-dismissed');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = [...document.querySelectorAll('.case-nda-help[aria-expanded="true"], .case-nda-help:hover, .case-nda-help:focus-visible')]
      .filter(button => !button.classList.contains('case-nda-dismissed'));
    if (!open.length) return;
    for (const button of open) {
      button.setAttribute('aria-expanded', 'false');
      button.classList.add('case-nda-dismissed');
    }
    event.stopPropagation();
    event.preventDefault();
  }, true);
  for (const type of ['pointerover', 'focusin']) document.addEventListener(type, event => {
    event.target.closest('.case-nda-help')?.classList.remove('case-nda-dismissed');
  });

  function headingText(heading) {
    const copy = heading.cloneNode(true);
    copy.querySelectorAll('br').forEach(lineBreak => lineBreak.replaceWith(' '));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }

  function prepare(article, project) {
    const opening = article.querySelector(':scope > header, .aimpower-header, :scope > .note-copy');
    if (!opening) return;
    article.dataset.caseTheme = project.id;
    opening.classList.add('case-opening');
    const title = opening.querySelector('h1,h2');
    if (!title) return;
    const oldSubtitle = opening.querySelector('.case-intro,.case-subtitle,.aimpower-subtitle,.compact-lead,.lex-question,.ultra-thesis')
      || opening.querySelector('h1 + h2, h1 + p, .gofie-header > div:nth-child(2) > h2, .note-copy > .project-story > p')
      || (opening.matches('.note-copy') ? title.nextElementSibling : null);
    const mainTitle = make('h1', 'case-title', project.title);
    const subtitle = make('p', 'case-subtitle', project.description);
    title.replaceWith(mainTitle);
    mainTitle.after(subtitle);
    if (project.id !== 'pomelox') oldSubtitle?.remove();

    // Preserve separately displayed reading time; replace only opening facts, not body deliverables.
    const legacyFacts = new Set([
      ...article.querySelectorAll(':scope > .case-facts, .aimpower-meta'),
      ...opening.querySelectorAll('dl')
    ]);
    for (const facts of legacyFacts) {
      const readingTime = [...facts.querySelectorAll('dt')].find(term => term.textContent.trim() === 'Reading time');
      if (readingTime && !opening.querySelector('.case-reading-time')) {
        opening.append(make('p', 'case-reading-time', readingTime.nextElementSibling.textContent));
      }
      facts.remove();
    }
    opening.querySelectorAll('.private-credits,.lex-meta,.ultra-collab,.compact-meta,.ultra-kicker').forEach(el => el.remove());
    const metadata = metadataFor(project.id);
    const hero = article.querySelector(':scope > .case-hero, .aimpower-hero, :scope > .lex-hero > figure, :scope > .ultra-hero > figure, :scope > .compact-figure, :scope > .gofie-overview');
    hero?.classList.add('case-opening-media');

    const titleNode = opening.querySelector('.case-title');
    const intro = opening.querySelector('.case-subtitle');
    const head = make('header', 'editorial-opening');
    opening.before(head);
    const chips = opening.querySelector('.case-keywords');
    if (chips) head.append(chips);
    const partners = opening.querySelector('.gc-partners');
    if (partners) head.append(partners);
    head.append(titleNode);
    if (intro) head.append(intro);
    const existingTime = opening.querySelector('.case-reading-time');
    const words = article.textContent.trim().split(/\s+/).length;
    const time = existingTime || make('p', 'case-reading-time', Math.max(1, Math.ceil(words / 220)) + ' min read');
    head.append(time);
    if (metadata) head.append(metadata);
    if (opening.hasAttribute('data-project-index')) {
      head.dataset.projectIndex = 'Overview';
      opening.removeAttribute('data-project-index');
      head.id = opening.id;
      opening.removeAttribute('id');
    }
    if (hero?.matches('.case-hero:not(.case-hero--wide)')) {
      hero.classList.add('editorial-cover');
      head.before(hero);
    }
    if (project.private) {
      if (!article.querySelector(':scope > .editorial-cover')) {
        const cover = make('figure', 'editorial-cover');
        const image = make('img', 'case-cover-image');
        image.src = 'assets/nda-cases/new-' + project.id + '-cover.png';
        image.alt = project.title;
        cover.append(image);
        head.before(cover);
      }
      if (!article.querySelector('.case-nda')) {
        head.after(ndaNotice('This project is under NDA. The designs and data shown here have been adapted to protect confidential information.'));
      }
    }
    if (!opening.textContent.trim() && !opening.querySelector('img,video,canvas')) opening.remove();
    const summaryIcons = {
      challenge:'scan-search', inspiration:'lightbulb', approach:'route', outcome:'flag',
      brief:'compass', 'research approach':'route', 'design directions':'compass',
      'design focus':'focus', system:'flag'
    };
    for (const term of article.querySelectorAll('.case-summary dt')) {
      const key = term.textContent.trim().toLowerCase().replace(/^the /, '');
      const icon = make('span', 'case-summary-icon');
      icon.style.setProperty('--summary-icon', `url('assets/lucide/${summaryIcons[key] || 'compass'}.svg')`);
      icon.setAttribute('aria-hidden', 'true');
      term.append(icon);
    }
    article.querySelectorAll('figcaption').forEach(caption => caption.classList.add('case-caption'));
    for (const section of article.querySelectorAll('section')) {
      const heading = section.querySelector(':scope > h2, :scope > header > h2, :scope > div > h2, :scope > .lex-section-title > h2');
      if (!heading) continue;
      heading.classList.add('case-section-heading');
      const category = section.dataset.projectIndex || '';
      const label = heading.previousElementSibling;
      const indexUsesEyebrow = label?.matches('.case-section-label') && label.textContent.trim() === category;
      if (section.hasAttribute('data-project-index') && category !== 'Overview' && !indexUsesEyebrow && !section.matches('.case-context,.case-reflection')) {
        section.dataset.projectIndex = headingText(heading);
      }
      if (label?.matches('.small,.case-label,.compact-meta,[class$="-kicker"],.ultra-rule > span')) {
        const original = label.textContent.trim();
        const name = original.replace(/^(?:section\s+)?\d+\s*(?:[·:/—–.-]\s*)?/i, '').trim();
        const text = name || (category !== headingText(heading) ? category : '');
        if (text) {
          label.textContent = text;
          label.classList.add('case-section-label');
        } else label.remove();
      }
      const topic = (label?.textContent || '') + ' ' + (section.dataset.projectIndex || '');
      if (/\b(reflections?|next steps|takeaways)\b/i.test(topic)) section.classList.add('case-reflection');
    }
  }

  document.addEventListener('click', async event => {
    const trigger = event.target.closest('[data-copy-email]');
    if (!trigger) return;
    const email = trigger.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = make('textarea', 'case-copy-buffer', email);
      field.readOnly = true;
      const active = document.activeElement;
      (trigger.closest('dialog') || document.body).append(field);
      field.select();
      try { document.execCommand('copy'); }
      finally {
        field.remove();
        active?.focus({ preventScroll: true });
      }
    }
  });

  return { ndaNotice, ndaMarkup, sectionHeading, contribution, prepare, headingText, metadataFor };
})();
