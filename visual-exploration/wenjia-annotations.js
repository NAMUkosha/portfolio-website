(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const svg = (name, attrs = {}) => {
    const node = document.createElementNS(NS, name);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };
  class WenjiaAnnotations {
    constructor(container) {
      this.container = container;
      this.ownsHostClass = !container.classList.contains('wa-host');
      container.classList.add('wa-host');
      this.run = 0;
      this.animations = [];
      this.position = { x: 24, y: 24 };
      this.layers = [svg('svg', { class: 'wa-layer wa-layer--fill', 'aria-hidden': 'true' }), svg('svg', { class: 'wa-layer', 'aria-hidden': 'true' })];
      this.cursor = document.createElement('div');
      this.cursor.className = 'wa-cursor';
      this.cursor.setAttribute('aria-hidden', 'true');
      this.cursor.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 2 8 21l4-7 8-3Z"/></svg><span>Wenjia</span>';
      container.append(...this.layers, this.cursor);
      this.clear();
      this.resize = new ResizeObserver(() => { this.clear(); container.dispatchEvent(new Event('wenjia:resize')); });
      this.resize.observe(container);
      this.onPreference = () => this.clear();
      reduced.addEventListener('change', this.onPreference);
    }
    token(name) { return getComputedStyle(this.container).getPropertyValue(`--ds-annotation-${name}`).trim(); }
    duration(name) { const v = this.token(name); return parseFloat(v) * (v.endsWith('ms') ? 1 : 1000); }
    clear() {
      this.run++;
      this.animations.forEach(a => a.cancel());
      this.animations = [];
      this.layers.forEach(layer => layer.replaceChildren());
      this.cursor.hidden = true;
    }
    async animate(node, frames, duration, easing = 'linear') {
      const a = node.animate(frames, { duration, easing, fill: 'forwards' });
      this.animations.push(a);
      try { await a.finished; return true; } catch { return false; }
    }
    async play(target, kind = 'ellipse', { color } = {}) {
      const previous = this.layers.filter(layer => layer.childElementCount).map(layer => layer.cloneNode(true));
      this.clear();
      if (!reduced.matches) previous.forEach(layer => {
        this.container.append(layer);
        this.animate(layer, [{ opacity: 1 }, { opacity: 0 }], parseFloat(getComputedStyle(this.container).getPropertyValue('--ds-dur-ui')) || 160)
          .then(() => layer.remove());
      });
      const run = this.run;
      if (!target || !this.container.contains(target)) return false;
      if (color) this.container.style.setProperty('--wa-color', color);
      const origin = this.container.getBoundingClientRect(), rect = target.getBoundingClientRect();
      const pad = parseFloat(this.token('pad'));
      const x = rect.left - origin.left - pad, y = rect.top - origin.top - pad;
      const w = rect.width + 2 * pad, h = rect.height + 2 * pad;
      let d;
      if (kind === 'box') d = `M${x} ${y}l${w} ${h}`;
      else if (kind === 'ellipse') d = `M${x+w} ${y+h/2}a${w/2} ${h/2} 0 1 1 ${-w} 0a${w/2} ${h/2} 0 1 1 ${w} 0`;
      else d = `M${x} ${kind === 'highlight' ? y+h/2 : y+h-pad/2}h${w}`;
      const path = svg('path', { d, class: 'wa-stroke', pathLength: '1' });
      this.layers[1].append(path);
      path.style.opacity = '0';
      const start = path.getPointAtLength(0);
      this.cursor.hidden = false;
      const label = this.cursor.querySelector('span');
      const labelOffset = parseFloat(this.token('label-offset'));
      label.style.left = x + w + labelOffset + label.offsetWidth > this.container.clientWidth - pad
        ? `${-label.offsetWidth}px` : `${labelOffset}px`;
      const transform = p => `translate(${p.x}px, ${p.y}px)`;
      if (!reduced.matches) {
        const arrived = await this.animate(this.cursor, [{ transform: transform(this.position) }, { transform: transform(start) }], this.duration('travel'), 'cubic-bezier(.16,1,.3,1)');
        if (!arrived || run !== this.run) return false;
      }
      this.cursor.style.transform = transform(start);
      path.style.opacity = '1';
      if (kind === 'box') {
        path.remove(); // Selection grows diagonally; it is not an outlined drawing.
        const outline = svg('rect', { x, y, width: w, height: h, class: 'wa-stroke' });
        const size = parseFloat(this.token('handle'));
        const handles = [[0,0],[1,0],[0,1],[1,1]].map(([dx,dy]) => {
          const handle = svg('rect', { x: -size/2, y: -size/2, width: size, height: size, class: 'wa-handle' });
          handle.style.transform = transform({ x: x + dx*w, y: y + dy*h });
          this.layers[1].append(handle);
          return { handle, dx, dy };
        });
        this.layers[1].prepend(outline);
        if (!reduced.matches) {
          const duration = this.duration('draw');
          const jobs = [this.animate(outline, [{ width: '0px', height: '0px' }, { width: `${w}px`, height: `${h}px` }], duration),
            this.animate(this.cursor, [{ transform: transform(start) }, { transform: transform({ x:x+w, y:y+h }) }], duration)];
          handles.forEach(({handle, dx, dy}) => jobs.push(this.animate(handle, [{ transform: transform(start) }, { transform: transform({ x:x+dx*w, y:y+dy*h }) }], duration)));
          await Promise.all(jobs);
          if (run !== this.run) return false;
        }
        this.position = { x:x+w, y:y+h };
        this.cursor.style.transform = transform(this.position);
        return true;
      }
      let fill;
      if (kind === 'highlight') {
        path.style.opacity = '0';
        fill = svg('rect', { x, y: y + pad, width: w, height: h - 2 * pad, class: 'wa-fill' });
        this.layers[0].append(fill);
      }
      if (!reduced.matches) {
        path.style.strokeDasharray = '1';
        const duration = this.duration(kind === 'highlight' ? 'swipe' : 'draw');
        const draw = this.animate(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], duration);
        const length = path.getTotalLength();
        // Follow the actual drawing path, including the ellipse and corner turns.
        const frames = Array.from({ length: 81 }, (_, i) => ({ transform: transform(path.getPointAtLength(length * i / 80)), offset: i / 80 }));
        const jobs = [draw, this.animate(this.cursor, frames, duration)];
        if (fill) jobs.push(this.animate(fill, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], duration));
        await Promise.all(jobs);
        if (run !== this.run) return false;
      }
      this.position = path.getPointAtLength(path.getTotalLength());
      this.cursor.style.transform = transform(this.position);
      return true;
    }
    destroy() {
      this.clear(); this.resize.disconnect(); reduced.removeEventListener('change', this.onPreference);
      this.layers.forEach(n => n.remove()); this.cursor.remove();
      if (this.ownsHostClass) this.container.classList.remove('wa-host');
    }
  }
  window.WenjiaAnnotations = WenjiaAnnotations;
  document.querySelectorAll('[data-wenjia-demo]').forEach(container => {
    const guide = new WenjiaAnnotations(container);
    if (container.dataset.wenjiaDemo === 'cursor') {
      const specimen = guide.cursor.cloneNode(true);
      specimen.classList.add('wa-cursor--specimen');
      specimen.hidden = false;
      container.querySelector('[data-mark]').append(specimen);
    }
    const status = container.querySelector('.wa-status');
    const button = container.querySelector('[data-wa-play]');
    let generation = 0;
    const stop = () => { generation++; guide.clear(); status.textContent = 'Ready'; };
    button.addEventListener('click', async () => {
      const run = ++generation;
      const targets = [...container.querySelectorAll('[data-mark]')];
      status.textContent = 'Playing';
      for (const target of targets) {
        if (run !== generation) return;
        const kind = target.dataset.mark;
        if (!await guide.play(target, kind, { color: 'var(--ds-annotation-pink)' }) || run !== generation) return;
        if (targets.length > 1) await new Promise(resolve => setTimeout(resolve, guide.duration('hold')));
      }
      if (run === generation) status.textContent = 'Complete';
    });
    container.querySelector('[data-wa-stop]').addEventListener('click', stop);
    container.addEventListener('wenjia:resize', stop);
    const visibility = new IntersectionObserver(entries => { if (!entries[0].isIntersecting) stop(); });
    visibility.observe(container);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    reduced.addEventListener('change', stop);
  });
})();
