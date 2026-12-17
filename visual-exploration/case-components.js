const CaseComponents = (() => {
  const make = (tag, className, value) => {
    const element = document.createElement(tag);
    element.className = className;
    if (value) element.textContent = value;
    return element;
  };

  function ndaNotice(copy, heading = 'Thanks for stopping by!') {
    const notice = make('aside', 'case-nda');
    notice.setAttribute('aria-label', 'Confidentiality notice');
    notice.append(make('h2', 'case-section-heading', heading), make('p', 'case-body', copy));
    return notice;
  }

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
    if (title.tagName === 'H2') {
      const mainTitle = make('h1', 'case-title');
      mainTitle.append(...title.childNodes);
      title.replaceWith(mainTitle);
    } else title.classList.add('case-title');

    const subtitle = opening.querySelector('.case-intro,.case-subtitle,.aimpower-subtitle,.compact-lead,.lex-question,.ultra-thesis')
      || opening.querySelector('h1 + h2, h1 + p, .gofie-header > div:nth-child(2) > h2, .note-copy > .project-story > p');
    if (subtitle) {
      if (subtitle.tagName === 'H2') {
        const paragraph = make('p', 'case-subtitle');
        paragraph.append(...subtitle.childNodes);
        subtitle.replaceWith(paragraph);
      } else subtitle.classList.add('case-subtitle');
    } else if (project.description || project.summary) {
      opening.querySelector('h1').after(make('p', 'case-subtitle', project.description || project.summary));
    }

    let metadata = article.querySelector(':scope > .case-facts, .aimpower-meta, :scope > header dl');
    const credits = opening.querySelector('.private-credits,.lex-meta,.ultra-collab');
    if (credits) {
      const lines = credits.innerHTML.split(/<br\s*\/?\s*>/i).map(html => {
        const line = document.createElement('span');
        line.innerHTML = html;
        return line.textContent.trim();
      });
      const fields = project.id === 'unity' ? lines[0].split(' · ') : lines;
      const names = {
        unity: ['Role', 'Organization', 'Duration'],
        google: ['Team', 'Scope'],
        lexicon: ['Timeline'],
        quipu: ['Timeline', 'Collaborators'],
        ultravision: ['Collaborators']
      }[project.id] || ['Credits'];
      metadata ||= make('dl', 'case-metadata');
      fields.forEach((value, index) => {
        const field = make('div', '');
        field.append(make('dt', '', names[index] || 'Credits'), make('dd', '', value));
        metadata.append(field);
      });
      credits.remove();
    }
    if (metadata) {
      metadata.classList.add('case-metadata');
      const readingTime = [...metadata.querySelectorAll('dt')].find(term => term.textContent.trim() === 'Reading time');
      if (readingTime) {
        const reading = make('p', 'case-reading-time', readingTime.nextElementSibling.textContent);
        readingTime.parentElement.remove();
        opening.append(reading);
      }
    }
    const hero = article.querySelector(':scope > .case-hero, .aimpower-hero, :scope > .lex-hero > figure, :scope > .ultra-hero > figure, :scope > .compact-figure, :scope > .gofie-overview');
    hero?.classList.add('case-opening-media');
    if (metadata?.matches('.aimpower-meta')) hero?.before(metadata);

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
      if (section.hasAttribute('data-project-index') && category !== 'Overview' && !indexUsesEyebrow) {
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

  return { ndaNotice, prepare, headingText };
})();
