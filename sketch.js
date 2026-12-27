// Draws everything handwritten as it comes on screen.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('ink-on')) return;
  if (!('IntersectionObserver' in window)) return root.classList.remove('ink-on');

  const all = (selector) => [...document.querySelectorAll(selector)];
  const starts = [];

  // One hand: draws its pieces one after another, always the first one that is on screen.
  const hand = (waiting) => {
    const visible = new Set();
    let busy = true;

    const next = () => {
      if (busy) return;
      const i = waiting.findIndex((el) => visible.has(el));
      if (i < 0) return;
      const [el] = waiting.splice(i, 1);
      const moving = el.classList.contains('sketch') ? el.querySelectorAll('path') : el.children;
      busy = true;
      moving[moving.length - 1].addEventListener('animationend', () => {
        el.classList.add('done');
        setTimeout(() => { busy = false; next(); }, 80);
      });
      el.classList.add('draw');
    };

    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target);
      next();
    }, { threshold: 0.5, rootMargin: '0px 0px -8% 0px' });
    waiting.forEach((el) => seen.observe(el));
    starts.push(() => { busy = false; next(); });
  };

  // The hero's script words come first, so the headline reads whole before it gets scribbled on.
  hand([...all('.script.written'), ...all('.sketch')]);
  // Numbers have their own hand, so a long scribble never holds them back.
  hand(all('.num.written'));

  // Wait for the handwriting font, but never for long.
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2000))])
    .then(() => setTimeout(() => starts.forEach((start) => start()), 300));
})();
