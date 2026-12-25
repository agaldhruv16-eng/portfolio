/* Loading icon (css/loader.css). It shows only when something on screen has been waited for longer than normal (WAIT below):
   a picture that is still coming, a film that is starting, or a full screen photo. One icon at a time in the pictures. */
(() => {
  const MARK = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect class="ld__floor" x="28" y="86" width="44" height="5" rx="2.5"/><g class="ld__up"><circle class="ld__ball" cx="50" cy="70" r="15"/></g></svg>';
  const WAIT = 1200, /* ms: normal loading never shows the ball, only a slow connection or something stuck */ PICS = '.vcard__pic, .shoot__pic, .still, .snap__pic, .loop, .film-media, .media, .vpanel__frames span';
  const lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');

  const show = box => {
    if (box.querySelector(':scope > .ld')) return;
    const el = document.createElement('span'); el.className = 'ld'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = MARK;
    if (getComputedStyle(box).position === 'static') box.classList.add('ld-box');
    box.append(el); void el.offsetWidth; el.classList.add('is-on');
  };
  const hide = box => {
    const el = box && box.querySelector(':scope > .ld'); if (!el) return;
    el.classList.remove('is-on'); setTimeout(() => { el.remove(); box.classList.remove('ld-box'); }, 260);
  };

  /* pictures: the icon sits in the waiting one nearest the middle of the screen */
  let at = null, atImg = null, timer = 0, since = new WeakMap();
  const pending = img => !img.complete;
  function look() {
    clearTimeout(timer); timer = 0;
    if (at && (!atImg.isConnected || !pending(atImg))) { hide(at); at = atImg = null; }
    const now = performance.now(), mid = innerHeight / 2; let best = null, far = Infinity, waiting = false;
    for (const img of document.images) {
      if (!pending(img)) continue;
      const box = img.closest(PICS); if (!box) continue;
      const r = box.getBoundingClientRect();
      if (r.width < 90 || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) { since.delete(img); continue; }
      waiting = true;
      if (!since.has(img)) since.set(img, now);
      if (now - since.get(img) < WAIT) continue;
      const d = Math.abs((r.top + r.bottom) / 2 - mid) + Math.abs((r.left + r.right) / 2 - innerWidth / 2) * .5;
      if (d < far) { far = d; best = img; }
    }
    if (!at && best) { atImg = best; at = best.closest(PICS); show(at); }
    if (waiting) timer = setTimeout(look, 200); // looks again only while something is still on its way
  }
  const soon = () => { if (!timer) timer = setTimeout(look, 60); };
  ['scroll', 'resize', 'hashchange', 'popstate', 'click'].forEach(n => addEventListener(n, soon, { passive: true }));
  document.addEventListener('load', e => { if (e.target === atImg) look(); }, true);
  document.addEventListener('error', e => { if (e.target === atImg) look(); }, true);

  /* a film with sound: the icon until the first frame plays, then the browser's own controls */
  document.addEventListener('loadstart', e => {
    const v = e.target; if (v.tagName !== 'VIDEO' || !v.controls || v.dataset.ld) return;
    const box = v.closest('.loop'); if (!box) return;
    v.dataset.ld = '1'; v.tabIndex = 0; v.controls = false;
    const t = setTimeout(() => { if (v.isConnected) show(box); }, WAIT);
    const end = () => { clearTimeout(t); clearTimeout(late); v.controls = true; hide(box); ['playing', 'error', 'pause', 'emptied'].forEach(n => v.removeEventListener(n, end)); };
    const late = setTimeout(end, 15000); // never leave a stuck film without its buttons
    ['playing', 'error', 'pause', 'emptied'].forEach(n => v.addEventListener(n, end));
    if (v.paused) end();
  }, true);

  /* full screen photos */
  let lbTimer = 0;
  const lbDone = () => { clearTimeout(lbTimer); lb.classList.remove('is-waiting'); hide(lb); };
  const lbAsk = () => { clearTimeout(lbTimer); lbTimer = setTimeout(() => { if (!lb.hidden) { lb.classList.add('is-waiting'); show(lb); } }, WAIT); };
  document.addEventListener('click', e => { if (e.target.closest('[data-frame], #lbPrev, #lbNext')) lbAsk(); else if (e.target === lb || e.target.closest('#lbClose')) lbDone(); }, true);
  addEventListener('keydown', e => { if (lb.hidden) return; if (/^Arrow(Left|Right)$/.test(e.key)) lbAsk(); if (e.key === 'Escape') lbDone(); }, true);
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 !== null && Math.abs(e.changedTouches[0].clientX - x0) > 45) lbAsk(); x0 = null; }, true);
  ['load', 'error'].forEach(n => lbImg.addEventListener(n, lbDone));

  document.addEventListener('DOMContentLoaded', look); // the cards are written by main.js, after this file
})();
