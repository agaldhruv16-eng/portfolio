/* Two versions of one site: "cool" (css/style.css) and "hire" (css/hire.css, switched on by data-look on <html>).
   The small script in index.html's head decides if the question is asked: once per visit, and never on a direct link to a page. */
(() => {
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ask = $('#ask'), reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHire = () => root.dataset.look === 'hire';
  const label = () => $$('[data-look-switch]').forEach(b => { const t = isHire() ? 'Switch to the cool version' : 'Switch to the hire me version'; b.setAttribute('aria-label', t); b.title = t; });
  const keep = () => { try { sessionStorage.setItem('dhruv-look', isHire() ? 'hire' : 'cool'); } catch (e) {} };

  // the section you are reading stays where it is, even though the two versions are not the same height
  const parts = () => $$('.view:not([hidden]) > section, #lets-work').filter(e => e.offsetHeight);
  function apply(hire) {
    const line = innerHeight * .35, top = scrollY < 80, all = parts();
    const at = all.find(e => { const r = e.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
    const r = at && at.getBoundingClientRect(), part = r && (line - r.top) / r.height;
    if (hire) root.dataset.look = 'hire'; else delete root.dataset.look;
    label(); keep(); dispatchEvent(new Event('resize'));
    if (top) scrollTo({ top: 0, behavior: 'instant' });
    else if (at) {
      const now = at.offsetHeight ? at : parts()[0], n = now.getBoundingClientRect();
      scrollBy({ top: n.top + n.height * part - line, behavior: 'instant' });
    }
  }
  // one soft fade from one version to the other (older browsers fade the new one in)
  function change(hire, before) {
    const done = () => { if (before) before(); root.classList.add('switched'); apply(hire); };
    if (reduced) return done();
    if (document.startViewTransition) return document.startViewTransition(done);
    done(); document.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: 'ease-out' });
  }
  $$('[data-look-switch]').forEach(b => b.addEventListener('click', () => change(!isHire())));
  label();

  /* the question */
  if (!root.classList.contains('asking')) return;
  const rest = [...document.body.children].filter(e => e !== ask && e.tagName !== 'SCRIPT' && !e.inert);
  rest.forEach(e => (e.inert = true));
  ask.tabIndex = -1; ask.focus({ preventScroll: true }); // the box, not a button: both arrows start at rest
  const top = () => scrollY && scrollTo({ top: 0, behavior: 'instant' }); addEventListener('scroll', top); top(); // the question belongs to the first screen
  const close = () => { removeEventListener('scroll', top); root.classList.remove('asking', 'leaving'); rest.forEach(e => (e.inert = false)); ask.remove(); };
  let picked = false;
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    if (picked) return; picked = true;
    const hire = b.dataset.pick === 'hire';
    const fly = reduced ? 0 : 560; // the arrow flies off and returns first (.is-go, js/main.js), then the version opens
    if (hire) { setTimeout(() => change(true, () => { close(); }), fly); return; }
    keep(); setTimeout(() => { ask.classList.add('is-off'); root.classList.add('leaving'); }, fly);
    setTimeout(close, reduced ? 0 : fly + 850);
  }));
})();
