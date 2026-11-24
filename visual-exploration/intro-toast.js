(() => {
  'use strict';
  const finalOnly = new URLSearchParams(location.search).get('mode') !== 'iterations';
  const allPhrases = [...document.querySelectorAll('.phrase')];
  const phrases = finalOnly ? allPhrases.filter(phrase => phrase.classList.contains('finale')) : allPhrases;
  const chapters = finalOnly ? [] : [...document.querySelectorAll('[data-scene]')];
  const finalIndex = phrases.length - 1;
  document.body.classList.toggle('final-only', finalOnly);
  allPhrases.forEach(phrase => { phrase.hidden = !phrases.includes(phrase) || !phrase.classList.contains('finale'); });
  const pauseButton = document.querySelector('#pause');
  const speedSelect = document.querySelector('#speed');
  const flipStyle = document.querySelector('#flip-style');
  const focusFrame = document.querySelector('.focus-frame');
  const status = document.querySelector('#status');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const css = getComputedStyle(document.documentElement);
  const milliseconds = name => parseFloat(css.getPropertyValue(name));
  const flip = milliseconds('--study-flip');
  const settle = milliseconds('--study-settle');
  const focusDuration = milliseconds('--study-focus');
  const prefixReveal = milliseconds('--study-prefix-reveal');
  const ease = css.getPropertyValue('--study-ease').trim();
  const holds = finalOnly ? [950] : [0, 0, 0, 950];
  const entranceStagger = 5, exitStagger = 5;
  let animations = [], clock = null, active = 0, frame = 0, run = 0;
  let paused = false, ended = false, ready = false;
  let fittedWidths = [];
  let focusAnimation = null;
  const letters = phrases.map(phrase => {
    const glyphs = Array.from(phrase.textContent, character => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = character;
      return span;
    });
    phrase.replaceChildren(...glyphs);
    return glyphs;
  });

  function fitRow() {
    const toast = document.querySelector('.toast');
    const stage = document.querySelector('.stage');
    const prefix = document.querySelector('.prefix');
    const stageStyle = getComputedStyle(stage);
    const available = stage.clientWidth - parseFloat(stageStyle.paddingLeft) - parseFloat(stageStyle.paddingRight);
    toast.style.removeProperty('--study-fitted-type');
    // Measure untransformed copies, including hidden phrases, at the same font size.
    const measure = document.createElement('div');
    measure.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;left:0;top:0';
    measure.style.fontSize = getComputedStyle(toast).fontSize;
    document.body.append(measure);
    function widths() {
      return phrases.map(phrase => {
        const copy = phrase.cloneNode(true);
        copy.hidden = false;
        copy.style.position = 'relative';
        measure.append(copy);
        const width = copy.offsetWidth;
        copy.remove();
        return width;
      });
    }
    let widest = Math.max(...widths());
    const base = parseFloat(getComputedStyle(toast).fontSize);
    const natural = prefix.offsetWidth + base * .28 + widest;
    const fitted = Math.min(base, base * (available - 4) / natural);
    toast.style.setProperty('--study-fitted-type', `${fitted}px`);
    measure.style.fontSize = `${fitted}px`;
    fittedWidths = widths();
    const window = document.querySelector('.phrase-window');
    // Responsive refitting is immediate; only phrase changes animate the width.
    window.style.transition = 'none';
    toast.style.setProperty('--study-phrase-width', `${fittedWidths[active]}px`);
    void window.offsetWidth;
    window.style.removeProperty('transition');
    measure.remove();
    const frames = focusTravelFrames();
    focusFrame.style.setProperty('--study-focus-left', frames.at(-1).left);
    focusFrame.style.setProperty('--study-focus-width', frames.at(-1).width);
    if (focusAnimation) focusAnimation.effect.setKeyframes(frames);
  }

  function focusTravelFrames() {
    const toast = document.querySelector('.toast');
    const prefix = document.querySelector('.prefix');
    const origin = document.querySelector('.focus-origin');
    const toastBox = toast.getBoundingClientRect(), originBox = origin.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(toast).fontSize);
    const padding = size * .12;
    const source = { left: `${originBox.left - toastBox.left - padding}px`, width: `${originBox.width + padding * 2}px`, opacity: 1 };
    const target = { left: `${prefix.offsetWidth + size * .28}px`, width: `${fittedWidths[finalIndex]}px`, opacity: 1 };
    return [
      { ...source, opacity: 0, offset: 0 },
      { ...source, offset: .18 },
      { ...source, offset: .34, easing: ease },
      { ...target, offset: .57 },
      { ...target, offset: 1 }
    ];
  }

  // The same timing can be previewed as a whole phrase or staggered letters.
  const entrances = [
    [
      { transform: 'translateY(38%) rotateX(-68deg) scale(.97,1.03)', opacity: 0 },
      { transform: 'translateY(-4%) rotateX(0deg) scale(1.015,.985)', opacity: 1, offset: .6 },
      { transform: 'none', opacity: 1 }
    ],
    [
      { transform: 'translate(3%,42%) rotateX(-60deg) skewX(-5deg)', opacity: 0 },
      { transform: 'translate(-.5%,0) rotateX(0deg) skewX(1deg)', opacity: 1, offset: .65 },
      { transform: 'none', opacity: 1 }
    ],
    [
      { transform: 'translateY(35%) rotateX(-60deg)', filter: 'blur(8px)', opacity: 0 },
      { transform: 'translateY(0) rotateX(0deg)', filter: 'blur(2px)', opacity: 1, offset: .55 },
      { transform: 'none', filter: 'blur(0px)', opacity: 1 }
    ],
    [
      { filter: 'blur(12px)', opacity: 0 },
      { filter: 'blur(12px)', opacity: .15, offset: .34 },
      { filter: 'blur(12px)', opacity: .4, offset: .57, easing: ease },
      { filter: 'blur(0px)', opacity: 1 }
    ]
  ];

  function updateControls() {
    pauseButton.textContent = ended ? 'Finished' : paused ? 'Play' : 'Pause';
    pauseButton.disabled = ended;
    pauseButton.setAttribute('aria-label', paused ? 'Resume animation' : 'Pause animation');
  }

  function cancel() {
    run++;
    cancelAnimationFrame(frame);
    animations.forEach(animation => animation.cancel());
    animations = []; clock = null;
    focusAnimation = null;
  }

  function show(index) {
    active = index;
    focusFrame.hidden = index !== finalIndex;
    if (fittedWidths.length) document.querySelector('.toast').style.setProperty('--study-phrase-width', `${fittedWidths[index]}px`);
    phrases.forEach((phrase, i) => { phrase.hidden = i !== index; });
    chapters.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function addAnimation(element, frames, options) {
    const animation = element.animate(frames, options);
    animation.pause();
    animation.currentTime = 0;
    animation.playbackRate = Number(speedSelect.value);
    animations.push(animation);
    return animation;
  }

  function start(index = 0, autoplay = true) {
    if (!ready) return;
    cancel();
    show(index);
    paused = !autoplay; ended = false;
    // Readable holds start after the final letter has finished entering.
    const segments = holds.map((hold, i) => {
      const stagger = i !== finalIndex && !reduced.matches && flipStyle.value === 'letters' ? (letters[i].length - 1) * entranceStagger : 0;
      return (i === finalIndex ? focusDuration : i === 2 ? settle : flip) + stagger + hold;
    });
    const total = segments.reduce((sum, duration) => sum + duration, 0);
    const schedules = segments.map((_, i) => segments.slice(0, i).reduce((sum, duration) => sum + duration, 0));
    const offset = schedules[index];
    clock = addAnimation(document.querySelector('.toast'), [{ opacity: 1 }, { opacity: 1 }], { duration: total, fill: 'both' });
    if (!reduced.matches) {
      addAnimation(document.querySelector('.prefix'), [
        { opacity: 0, filter: 'blur(2px)' },
        { opacity: 1, filter: 'blur(0px)' }
      ], { duration: prefixReveal, easing: ease, fill: 'both' });
    }
    phrases.forEach((phrase, i) => {
      phrase.hidden = false;
      if (reduced.matches) {
        addAnimation(phrase, [{ opacity: 1 }, { opacity: 1 }], { delay: schedules[i], duration: segments[i], fill: 'none' });
      } else {
        const targets = i !== finalIndex && flipStyle.value === 'letters' ? letters[i] : [phrase];
        targets.forEach((target, letterIndex) => addAnimation(target, entrances[finalOnly ? 3 : i], {
          delay: schedules[i] + letterIndex * entranceStagger,
          duration: i === finalIndex ? focusDuration : i === 2 ? settle : flip, easing: i === finalIndex ? 'linear' : ease, fill: 'both'
        }));
        if (i < phrases.length - 1) {
          targets.forEach((target, letterIndex) => addAnimation(target, [
            { transform: 'none', opacity: 1 },
            { transform: 'translateY(-45%) rotateX(65deg)', opacity: 0 }
          ], { delay: schedules[i + 1] + letterIndex * exitStagger, duration: flip, easing: ease, fill: 'forwards' }));
        }
      }
    });
    if (!reduced.matches) {
      focusAnimation = addAnimation(focusFrame, focusTravelFrames(), {
        delay: schedules[finalIndex], duration: focusDuration, easing: 'linear', fill: 'both'
      });
    }
    animations.forEach(animation => {
      animation.currentTime = offset;
      if (autoplay) animation.play();
    });
    status.textContent = '';
    const currentRun = run;
    function draw() {
      if (currentRun !== run) return;
      const time = Math.min(total, Number(clock.currentTime) || 0);
      const scene = schedules.reduce((found, startTime, i) => time >= startTime ? i : found, 0);
      focusFrame.hidden = scene !== finalIndex;
      if (active !== scene) {
        active = scene;
        document.querySelector('.toast').style.setProperty('--study-phrase-width', `${fittedWidths[scene]}px`);
      }
      phrases.forEach((phrase, i) => {
        // Only the outgoing and incoming lines are present during a flip.
        const exitDuration = flip + (flipStyle.value === 'letters' ? letters[i].length * exitStagger : 0);
        phrase.hidden = i !== scene && !(i === scene - 1 && time - schedules[scene] < exitDuration && !reduced.matches);
      });
      chapters.forEach((button, i) => {
        if (i === scene) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
        const progress = Math.max(0, Math.min(1, (time - schedules[i]) / segments[i]));
        button.querySelector('i').style.transform = `scaleX(${progress})`;
      });
      if (time >= total) {
        ended = true; updateControls();
        status.textContent = 'To the ideas that never took the stage.';
        return;
      }
      if (!paused) frame = requestAnimationFrame(draw);
    }
    draw(); updateControls();
    // Store the current draw callback for resuming the same timeline.
    clock.onfinish = () => { if (currentRun === run) draw(); };
    resumeDraw = draw;
  }

  let resumeDraw = () => {};
  document.querySelector('#replay').addEventListener('click', () => start());
  pauseButton.addEventListener('click', () => {
    if (!clock || ended) return;
    paused = !paused;
    animations.forEach(animation => paused ? animation.pause() : animation.play());
    cancelAnimationFrame(frame);
    if (!paused) resumeDraw();
    updateControls();
  });
  speedSelect.addEventListener('change', () => animations.forEach(animation => animation.updatePlaybackRate(Number(speedSelect.value))));
  flipStyle.addEventListener('change', () => start());
  chapters.forEach((button, i) => button.addEventListener('click', () => start(i)));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && clock && !paused && !ended) pauseButton.click();
  });
  reduced.addEventListener('change', () => start(active, false));
  addEventListener('resize', () => { if (ready) fitRow(); });
  Promise.all([
    document.fonts.load('400 40px "Toast Sans"'),
    document.fonts.load('500 40px "Toast Rounded"'),
    document.fonts.load('700 40px "Toast Condensed"'),
    document.fonts.load('400 40px "Toast Serif"')
  ]).catch(() => {}).then(() => {
    ready = true;
    fitRow();
    // Default to the final readable dedication when reduced motion is requested.
    start(reduced.matches ? finalIndex : 0, !reduced.matches);
  });
})();
