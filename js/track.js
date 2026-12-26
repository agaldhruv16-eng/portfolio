/* Visitor tracking with Umami: no cookies, no personal details.
   Runs only on the live domain, and only once UMAMI_ID is filled in. */
(() => {
  'use strict';
  const UMAMI_ID = 'd686c8f6-367b-4562-9905-7f9709e2977a'; // the Website ID from Umami > Settings > Websites
  const LIVE = 'dhruvagal.co.in';
  if (!UMAMI_ID || location.hostname !== LIVE) return;

  const queue = []; // whatever happens before Umami has loaded
  let failed = false;
  const run = f => { try { Promise.resolve(f(window.umami)).catch(() => {}); } catch (e) {} };
  const send = f => { if (window.umami) run(f); else if (!failed) queue.push(f); };

  const s = document.createElement('script');
  s.async = true; s.src = 'https://cloud.umami.is/script.js';
  s.dataset.websiteId = UMAMI_ID; s.dataset.domains = LIVE; s.dataset.autoTrack = 'false';
  s.onload = () => { if (window.umami) queue.splice(0).forEach(run); };
  s.onerror = () => { failed = true; queue.length = 0; };
  document.head.appendChild(s);

  /* pages: the site swaps views without reloading, so each one is reported here */
  let last = null;
  const path = () => { const v = document.body.dataset.view || 'home'; return v === 'home' ? '/' : '/' + v; };
  function page() {
    const url = path();
    if (url === last) return;
    const first = last === null; last = url;
    send(u => u.track(p => ({ ...p, url, ...(first ? {} : { referrer: '' }) })));
  }
  page();
  new MutationObserver(page).observe(document.body, { attributes: true, attributeFilter: ['data-view'] });

  /* actions */
  const event = (name, data) => { const url = path(); send(u => u.track(p => ({ ...p, url, name, data }))); };
  const place = el =>
    el.closest('.nav-wa') ? 'top bar' :
    el.closest('.wa-bar') ? 'phone bar' :
    el.closest('.hero, .lb') ? 'hero' :
    el.closest('.story') ? 'project page' :
    el.closest('.svc') ? 'service page' :
    el.closest('.project') ? 'project' :
    el.closest('.contact-page') ? 'contact page' : 'page end';
  const title = el => { const st = el.closest('.story'); if (st) return st.dataset.scene; const p = el.closest('.project'), t = p && (p.querySelector('.roll__a') || p.querySelector('.roll')); return t ? t.textContent.trim() : ''; };

  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('a[href], button');
    if (!el) return;
    const href = el.getAttribute('href') || '', copy = el.dataset.copy || '';
    if (href.includes('wa.me/')) event('WhatsApp tap', { place: place(el), ...(title(el) && { project: title(el) }) });
    else if (href.includes('instagram.com')) event('Instagram tap', { place: place(el), ...(title(el) && { project: title(el) }) });
    else if (href.includes('linkedin.com')) event('LinkedIn tap', { place: place(el) });
    else if (/youtu\.?be/.test(href)) event('YouTube tap', { place: place(el), ...(title(el) && { project: title(el) }) });
    else if (href.startsWith('mailto:') || copy.includes('@')) event('Email tap', { place: place(el), how: copy ? 'copy' : 'open' });
    else if (href.startsWith('tel:') || copy) event('Phone tap', { place: place(el), how: copy ? 'copy' : 'open' });
    else if (el.dataset.pick) event('Version picked', { version: el.dataset.pick });
    else if ('lookSwitch' in el.dataset) event('Version switched', { to: document.documentElement.dataset.look === 'hire' ? 'cool' : 'hire' });
    else if (el.matches('[data-play], [data-film-for]')) event('Film played', { film: title(el) || 'showreel' });
    else if (el.matches('button.project__link, .vcard__btn') && !el.closest('.project').classList.contains('is-open')) event('Project opened', { project: title(el) });
  }, true); // capture: runs before the row toggles, so an opening row still reads as closed
})();
