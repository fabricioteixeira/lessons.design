// Draws the hero scribbles one after another, in page order, each once it is on screen.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('ink-on')) return;
  if (!('IntersectionObserver' in window)) return root.classList.remove('ink-on');

  const waiting = [...document.querySelectorAll('.sketch')];
  const visible = new Set();
  let busy = true;

  const next = () => {
    if (busy) return;
    const i = waiting.findIndex((s) => visible.has(s));
    if (i < 0) return;
    const [sketch] = waiting.splice(i, 1);
    const strokes = sketch.querySelectorAll('path');
    busy = true;
    strokes[strokes.length - 1].addEventListener('animationend', () => {
      sketch.classList.add('done');
      setTimeout(() => { busy = false; next(); }, 150);
    });
    sketch.classList.add('draw');
  };

  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
    next();
  }, { threshold: 0.6 });
  waiting.forEach((s) => seen.observe(s));

  // Let the headline land first. A slow font never holds the drawing back for long.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2000))])
    .then(() => setTimeout(() => { busy = false; next(); }, 600));
})();
