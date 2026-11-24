(() => {
  'use strict';
  const isHome = () => !location.hash || location.hash === '#home';
  if (!isHome()) return;
  const html = document.documentElement;
  const styles = getComputedStyle(html);
  const value = name => styles.getPropertyValue(`--ds-opening-${name}`).trim();
  const ms = name => parseFloat(value(name));
  html.classList.add('opening-pending');
  const bootTimeout = setTimeout(() => html.classList.remove('opening-pending'), ms('watchdog'));

  function start() {
    clearTimeout(bootTimeout);
    if (!isHome() || document.querySelector('dialog[open]')) {
      html.classList.remove('opening-pending');
      return;
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const { signal } = events;
    const root = document.createElement('section');
    root.id = 'opening'; root.tabIndex = -1;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Opening dedication');
    root.setAttribute('aria-describedby', 'opening-story');
    root.innerHTML = `
      <div class="opening-haze" aria-hidden="true"></div>
      <p id="opening-story" class="opening-sr">To the ideas that never took the stage.</p>
      <p class="opening-row" aria-hidden="true">
        <span class="opening-prefix">To the <span class="opening-origin">ideas</span> that</span>
        <span class="opening-final">never took the stage.</span>
        <span class="opening-focus"><i></i><i></i><i></i><i></i></span>
      </p>`;
    const previousFocus = document.activeElement;
    document.body.append(root);
    const blocked = [...document.body.children]
      .filter(el => el !== root && !['SCRIPT', 'STYLE', 'LINK', 'DIALOG'].includes(el.tagName))
      .map(el => [el, el.inert]);
    blocked.forEach(([el]) => { el.inert = true; });
    root.focus({ preventScroll: true });
    const row = root.querySelector('.opening-row');
    const prefix = root.querySelector('.opening-prefix');
    const origin = root.querySelector('.opening-origin');
    const final = root.querySelector('.opening-final');
    const focus = root.querySelector('.opening-focus');
    const animations = [];
    let focusAnimation = null, removed = false, leaving = false, revealed = false;
    let finishTimer = 0, removeTimer = 0, watchdog = 0;
    const duration = ms('focus-duration'), hold = ms('hold'), ease = value('ease');
    const fadeStop = parseFloat(value('focus-fade-stop'));
    const moveStart = parseFloat(value('focus-move-start'));
    const moveEnd = parseFloat(value('focus-move-end'));

    function reveal() {
      if (revealed) return;
      revealed = true;
      document.dispatchEvent(new Event('opening:reveal'));
    }
    function remove() {
      if (removed) return;
      removed = true;
      [finishTimer, removeTimer, watchdog].forEach(clearTimeout);
      events.abort();
      animations.forEach(animation => animation.cancel());
      root.remove();
      html.classList.remove('opening-pending');
      blocked.forEach(([el, wasInert]) => { if (el.isConnected) el.inert = wasInert; });
      reveal();
      if (previousFocus && previousFocus !== document.body && previousFocus.isConnected && !previousFocus.closest('[inert]')) {
        previousFocus.focus({ preventScroll: true });
      }
    }
    function animate(element, frames, options) {
      const animation = element.animate(frames, { fill: 'both', ...options });
      animations.push(animation);
      return animation;
    }
    function focusFrames() {
      const rowBox = row.getBoundingClientRect(), originBox = origin.getBoundingClientRect();
      const rowStyle = getComputedStyle(row), size = parseFloat(rowStyle.fontSize);
      const pad = size * parseFloat(value('focus-pad'));
      const source = { left: `${originBox.left - rowBox.left - pad}px`, width: `${originBox.width + pad * 2}px`, opacity: 1 };
      const target = { left: `${prefix.offsetWidth + parseFloat(rowStyle.columnGap)}px`, width: `${final.offsetWidth}px`, opacity: 1 };
      return [
        { ...source, opacity: 0, offset: 0 },
        { ...source, offset: fadeStop },
        { ...source, offset: moveStart, easing: ease },
        { ...target, offset: moveEnd },
        { ...target, offset: 1 }
      ];
    }
    function fit() {
      row.style.removeProperty('--opening-fitted-type');
      const rootStyle = getComputedStyle(root), rowStyle = getComputedStyle(row);
      const available = root.clientWidth - parseFloat(rootStyle.paddingLeft) - parseFloat(rootStyle.paddingRight);
      const natural = prefix.offsetWidth + parseFloat(rowStyle.columnGap) + final.offsetWidth;
      const base = parseFloat(rowStyle.fontSize);
      row.style.setProperty('--opening-fitted-type', `${Math.min(base, base * (available - 1) / natural)}px`);
      const frames = focusFrames(), target = frames[frames.length - 1];
      row.style.setProperty('--opening-focus-left', target.left);
      row.style.setProperty('--opening-focus-width', target.width);
      focusAnimation?.effect.setKeyframes(frames);
    }
    function finish() {
      if (removed || leaving) return;
      leaving = true;
      clearTimeout(finishTimer);
      reveal();
      const exit = ms(reduced.matches ? 'reduced-exit' : 'exit');
      animate(root, [{ opacity: 1 }, { opacity: 0 }], { duration: exit, easing: ease });
      removeTimer = setTimeout(remove, exit);
    }

    addEventListener('keydown', event => {
      // No fast-forward keys. Keep page navigation from leaking through the overlay.
      if (['Tab', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End'].includes(event.key)) event.preventDefault();
      event.stopPropagation();
    }, { capture: true, signal });
    addEventListener('wheel', event => { event.preventDefault(); event.stopPropagation(); }, { capture: true, passive: false, signal });
    root.addEventListener('touchmove', event => event.preventDefault(), { passive: false, signal });
    addEventListener('hashchange', remove, { signal });
    addEventListener('pagehide', remove, { signal });
    document.addEventListener('visibilitychange', () => { if (document.hidden) remove(); }, { signal });
    addEventListener('resize', fit, { signal });
    reduced.addEventListener('change', () => {
      if (!reduced.matches || removed || leaving) return;
      animations.forEach(animation => animation.finish());
      fit(); finish();
    }, { signal });
    watchdog = setTimeout(remove, ms('watchdog'));
    try {
      fit();
      if (!reduced.matches) {
        animate(prefix, [
          { opacity: 0, filter: `blur(${value('blur-soft')})` },
          { opacity: 1, filter: 'blur(0px)' }
        ], { duration: ms('prefix-reveal'), easing: ease });
        animate(final, [
          { filter: `blur(${value('blur')})`, opacity: 0 },
          { filter: `blur(${value('blur')})`, opacity: .15, offset: moveStart },
          { filter: `blur(${value('blur')})`, opacity: .4, offset: moveEnd, easing: ease },
          { filter: 'blur(0px)', opacity: 1 }
        ], { duration, easing: 'linear' });
        focusAnimation = animate(focus, focusFrames(), { duration, easing: 'linear' });
      }
      html.classList.remove('opening-pending');
      finishTimer = setTimeout(finish, reduced.matches ? ms('reduced-hold') : duration + hold);
      document.fonts.ready.then(() => { if (!removed && !leaving) fit(); });
    } catch (error) {
      remove();
      console.error('Opening animation:', error);
    }
  }
  function ready() {
    Promise.race([
      document.fonts.load('400 32px "Google Sans"').catch(() => {}),
      new Promise(resolve => setTimeout(resolve, ms('font-wait')))
    ]).then(start);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, { once: true });
  else ready();
})();
