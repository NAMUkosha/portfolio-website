(() => {
  const value = name => getComputedStyle(document.documentElement).getPropertyValue(`--ds-${name}`).trim();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = role => {
    const raw = value(`dur-${role}`);
    const number = parseFloat(raw);
    return Number.isFinite(number) ? number * (raw.endsWith('ms') ? 1 : 1000) : 0;
  };
  const easing = () => value('ease-out');
  const springs = Object.freeze({
    selected: Object.freeze({ stiffness: 165, damping: 22 }),
    archive: Object.freeze({ stiffness: 210, damping: 25 })
  });

  function content(element, { entering = true, role = 'control', delay = 0, from } = {}) {
    if (reduced.matches) return null;
    const offset = entering ? value('space-4') : `-${value('space-3')}`;
    const displaced = { opacity: 0, transform: `translateY(${offset})` };
    const rest = { opacity: 1, transform: 'none' };
    return element.animate(
      [from ?? (entering ? displaced : rest), entering ? rest : displaced],
      { duration: duration(role), delay, easing: easing(), fill: entering ? 'backwards' : 'forwards' }
    );
  }

  window.WenjiaMotion = Object.freeze({ duration, easing, reduced, content, springs });
  function clean(node){
    if(node.nodeType===Node.TEXT_NODE){if(/[↗↖↘↙➚➘]/.test(node.data))node.data=node.data.replace(/\s*[↗↖↘↙➚➘]/g,'');return;}
    if(node.nodeType!==Node.ELEMENT_NODE||node.matches('script,style,svg'))return;
    [...node.childNodes].forEach(clean);
  }
  addEventListener('DOMContentLoaded',()=>{
    clean(document.body);
    new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(clean))).observe(document.body,{childList:true,subtree:true});
  },{once:true});
})();
