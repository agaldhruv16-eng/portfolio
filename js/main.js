/* Dhruv Agal — portfolio interactions. Vanilla JS, no dependencies.
   Pages are views inside index.html, switched by the URL hash:
   #home, #videoshoots (#content-creation, #ads), #photoshoots (#couples, #artists, #proposals, #products).
   On the live site every page is a real address instead (/videoshoots/, /work/bure-din/): "website tools/build.js" makes
   those pages and marks them with <html data-page="...">. The names, titles and addresses are in "pages" in data.js. */
(() => {
  'use strict';
  const REAL = !!document.documentElement.dataset.page; // real addresses, not #
  if (REAL) Object.entries(window.VIEWS || {}).forEach(([name, html]) => { // a real page carries only its own words; the other pages come from js/views.js
    if (!document.querySelector(`.view[data-view="${name}"]`)) document.getElementById(['home', 'videoshoots'].includes(name) ? 'stories' : 'lets-work').insertAdjacentHTML('beforebegin', html);
  });

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DATA = window.PORTFOLIO || { videos: [], photos: [] };
  const LABEL = { content: 'content creation', ads: 'ads', brands: 'brands', corporate: 'corporate', personal: 'creators', films: 'short films', music: 'music videos', couples: 'couples', artists: 'artists', proposals: 'proposals', products: 'products' };

  /* ---------- 0. Project pages, home cards and showreel from data ---------- */
  const STORIES = DATA.stories || [];
  const storyFor = id => STORIES.some(s => s.id === id);
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>';
  const waFor = t => 'https://wa.me/919819731564?text=' + encodeURIComponent(`Hi Dhruv, I saw ${t} on your website and want to make something like this.`);
  const loopBox = (s, cls, inner = '') => `<div class="loop${cls}" data-loop="${esc(s.loop)}"${s.film ? ` data-film="${esc(s.film)}"` : ''}><img src="${esc(s.poster)}" alt="${esc(s.title || 'Showreel')}" loading="lazy" decoding="async">${inner}</div>`;

  // home cards: projects first, then single videos marked home (those open on the videoshoots page)
  const TAB_HASH = { content: 'content-creation', music: 'music-videos', ads: 'ads', brands: 'brands', corporate: 'corporate', personal: 'creators', films: 'short-films', couples: 'couples', artists: 'artists', proposals: 'proposals', products: 'products' };
  const PAGES = DATA.pages || {}, SERVICES = DATA.services || [], TABS = Object.values(TAB_HASH);
  const pathOf = key => TABS.includes(key) ? (['couples', 'artists', 'proposals', 'products'].includes(key) ? PAGES.photoshoots : PAGES.videoshoots).path + '#' + key : PAGES[key] ? PAGES[key].path : null;
  const linkTo = key => { const p = REAL ? pathOf(key) : null; return p === null ? '#' + key : new URL(p || './', document.baseURI).pathname + (p.includes('#') ? p.slice(p.indexOf('#')) : ''); };
  const HOME = [...STORIES.filter(s => s.home).map(s => ({ ...s, href: `project-${s.id}` })), ...(DATA.videos || []).filter(v => v.home && v.home.card).sort((a, b) => a.home.place - b.home.place).map(v => ({ ...v, ...v.home, href: TAB_HASH[v.category], open: v.id }))];
  const SHARP = matchMedia('(min-width: 1181px)').matches && !(navigator.connection && navigator.connection.saveData) ? (devicePixelRatio >= 1.75 ? '-hd' : '-md') : ''; // laptops get sharper clips, the largest only on very sharp screens
  $('#homeCards').innerHTML = HOME.map((s, i) => `
    <a class="card reveal-up${i ? '' : ' is-wide'}" href="${esc(linkTo(s.href))}"${s.open && s.href[0] !== 'p' ? ` data-open="${esc(s.open)}"` : ''}>
      <span class="loop" data-loop="${esc(s.card)}${SHARP}.mp4"><img src="${esc(s.card)}${SHARP}.jpg" alt="${esc(s.title)}, ${esc(s.type)}" loading="lazy" decoding="async"></span>
      <span class="card__meta">
        <span class="card__title">${esc(s.title.toLowerCase())}</span>
        <span class="card__type">${esc(s.type)}${s.line ? ` · ${esc(s.line)}` : ''}</span>
        <span class="card__result">${esc(s.result)}</span>
      </span>
    </a>`).join('');

  // the hire me version shows the same projects as wide films (wide: a lighter copy, made for the card's size)
  $('#hireCards').innerHTML = HOME.map(s => `
    <a class="hcard${s.tall ? ' hcard--tall' : ''}" href="${esc(linkTo(s.href))}"${s.open && s.href[0] !== 'p' ? ` data-open="${esc(s.open)}"` : ''}>
      <span class="loop" data-loop="${esc(s.tall ? s.card + SHARP + '.mp4' : s.wide || s.loop || s.video)}"><img src="${esc(s.tall ? s.card + SHARP + '.jpg' : s.poster)}" alt="${esc(s.title)}, ${esc(s.type)}" loading="lazy" decoding="async"></span>
      <span class="hcard__title">${esc(s.title.toLowerCase())}</span>
      <span class="hcard__type">${esc(s.type)}${s.line ? ` · ${esc(s.line)}` : ''}</span>
    </a>`).join('');

  /* a text link with a drawn arrow: up = opens another site. The moves are in the CSS (.go__t, .go__a) */
  const go = (text, up) => `<span class="go__t">${text}</span><svg class="go__a${up ? ' go__a--up' : ''}" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g><path class="shaft" d="M1 7h15.75"/><path class="tip" d="M11.25 1.5l5.5 5.5-5.5 5.5"/></g></svg>`;

  const faqHtml = at => (DATA.faq || []).map(([q, a], n) => `<div class="faq__i${n ? '' : ' is-open'}"><h3 class="faq__h"><button type="button" class="faq__q" aria-expanded="${!n}" aria-controls="faq-${at}-${n}"><span>${esc(q)}</span><svg class="faq__v" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></button></h3><div class="faq__a" id="faq-${at}-${n}"><div><p>${esc(a)}</p></div></div></div>`).join('');
  $('#stories').innerHTML = STORIES.map(s => {
    const facts = [['My role', s.role], ['Made for', s.madeFor], ['Shot on', s.gear], ['The idea', s.idea], ['Good to know', s.note]].filter(f => f[1]);
    return `
    <div class="view" data-view="project-${esc(s.id)}" hidden>
      <section class="story${s.tall ? ' story--tall' : ''}" data-scene="${esc(s.title.toLowerCase())}">
        <div class="wrap">
          <p class="label mono"><span><a href="${linkTo('home')}" class="crumb">home</a> / <a href="${linkTo('videoshoots')}" class="crumb">videoshoots</a></span></p>
          <div class="story__grid">
            <div class="story__media">
              ${loopBox(s, '', s.film ? `<button type="button" class="cta cta--gold loop__play" data-play>${PLAY}watch with sound</button>` : '')}
              <div class="story__stills">${(s.stills || []).map((src, i) => `<span class="still"><img src="${esc(src)}" alt="${esc(s.title)}, still ${i + 1}" loading="lazy" decoding="async"></span>`).join('')}</div>
            </div>
            <div class="story__info">
              <h1 class="story__title">${esc(s.title.toLowerCase())}</h1>
              <p class="story__type">${esc(s.type)}${s.tag && s.tag !== s.type ? ` <span class="chip">${esc(s.tag)}</span>` : ''}</p>
              ${s.numbers ? `<div class="story__nums">${s.numbers.map(n => `<div><b>${esc(n[0])}</b><span>${esc(n[1])}</span></div>`).join('')}</div>` : ''}
              <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
              <div class="story__go">
                <a class="cta cta--gold magnetic" href="${esc(waFor(s.title))}" target="_blank" rel="noopener">make something like this</a>
                ${s.link && !s.allVideos ? `<a class="more" href="${esc(s.link)}" target="_blank" rel="noopener">${go('see it on instagram', true)}</a>` : ''}
              </div>
              ${s.allVideos ? `<div class="story__all">
                <h2>all their videos</h2>
                <p>Watch the rest of ${esc(s.title)}’s videos on their Instagram.</p>
                <a class="cta cta--line magnetic" href="${esc(s.allVideos)}" target="_blank" rel="noopener">${go('see all videos', true)}</a>
              </div>` : ''}
            </div>
          </div>
        </div>
      </section>
    </div>`; }).join('') + SERVICES.map(s => {
    const work = s.work.map(id => { const st = STORIES.find(x => x.id === id); return st ? { ...st, to: `project-${id}` } : { ...DATA.videos.find(x => x.id === id), to: null }; });
    const q = (DATA.testimonials || []).find(x => x.name === s.quote);
    return `
    <div class="view" data-view="service-${esc(s.id)}" hidden>
      <section class="page-head" data-scene="${esc(s.title)}">
        <div class="wrap">
          <p class="label mono"><span><a href="${linkTo('home')}" class="crumb">home</a> / <a href="${linkTo('videoshoots')}" class="crumb">videoshoots</a></span></p>
          <h1 class="page-title"><span class="split" data-split>${esc(s.title)}</span></h1>
          <p class="svc__text">${esc(s.text)}</p>
        </div>
      </section>
      <section class="svc" data-scene="${esc(s.title)}">
        <div class="wrap">
          <ul class="svc__work">${work.map(w => `<li class="reveal-up"><a class="svc__card" href="${esc(w.to ? linkTo(w.to) : w.link)}"${w.to ? '' : ' target="_blank" rel="noopener"'}><span class="vcard__pic"><img src="${esc(w.poster)}" alt="${esc(w.title)}, ${esc(w.type)}" loading="lazy" decoding="async"></span><span class="svc__name">${esc(w.title)}</span><span class="svc__meta">${esc(w.type)}${w.role ? ` · ${esc(w.role.toLowerCase())}` : ''}</span></a></li>`).join('')}</ul>
          <div class="svc__more">
            <dl class="facts">${s.facts.map(f => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>
            ${q ? `<figure class="svc__quote"><blockquote>“${esc(q.quote)}”</blockquote><figcaption><b>${esc(q.name)}</b>${esc(q.role)}</figcaption></figure>` : ''}
          </div>
          <a class="cta cta--gold magnetic" href="https://wa.me/919819731564?text=${encodeURIComponent(s.ask)}" target="_blank" rel="noopener">WhatsApp me</a>
        </div>
      </section>
      <section class="section faq" data-scene="good to know">
        <div class="wrap"><div class="faq__grid"><div><p class="label mono">before you ask</p><h2 class="faq__title">good to know</h2></div><div class="faq__list">${faqHtml(s.id)}</div></div></div>
      </section>
    </div>`; }).join('');
  $('#faqHome').innerHTML = faqHtml('home'); $('#faqContact').innerHTML = faqHtml('contact');
  $$('.faq__q').forEach(b => b.addEventListener('click', () => { // each answer opens and closes by itself
    const open = b.closest('.faq__i').classList.toggle('is-open'); b.setAttribute('aria-expanded', open);
  }));
  if (REAL) $$('a[href^="#"]').forEach(a => { const p = pathOf(a.getAttribute('href').slice(1)); if (p !== null) a.setAttribute('href', linkTo(a.getAttribute('href').slice(1))); });

  const reel = DATA.reel || {};
  if (reel.film && reel.loop && reel.poster) { $('#reelText').textContent = reel.text || ''; $('#reelBox').outerHTML = loopBox(reel, '').replace('<div ', '<div id="reelBox" '); }
  else $('#reel').remove();

  /* Client quotes beside the reach number: each is held long enough to read, then slides to the next (section 11b); a single quote stays still */
  const quotes = $('#quotes'), QUOTES = (DATA.testimonials || []).filter(q => q.quote && q.name);
  if (!QUOTES.length) quotes.remove();
  else {
    $('#reachInner').classList.add('has-quotes');
    const side = (dir, name) => QUOTES.length < 2 ? '' : `<button type="button" class="quotes__side magnetic" data-dir="${dir}" aria-label="${name} testimonial"><svg class="go__a" viewBox="0 0 18.5 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g><path d="M1 7h16.5M11.5 1l6 6-6 6"/></g></svg></button>`;
    quotes.innerHTML = `<p class="label mono">testimonials</p>
      <div class="reveal-up quotes__box">${side(-1, 'Previous')}<div class="quotes__view" id="quotesView"><div class="quotes__track">${QUOTES.map(q => `
        <figure class="quote${q.quote.length > 240 ? ' quote--long' : ''}">
          <blockquote>“${esc(q.quote.trim().replace(/^["“]|["”]$/g, ''))}”</blockquote>
          <figcaption>${q.photo ? `<img src="${esc(q.photo)}" alt="" loading="lazy" decoding="async">` : `<i aria-hidden="true">${esc(q.name.trim()[0].toUpperCase())}</i>`}<span><b>${esc(q.name)}</b>${esc(q.role)}</span></figcaption>
        </figure>`).join('')}</div></div>${side(1, 'Next')}</div>`;
  }

  /* ---------- 1. Render project rows from data ---------- */
  /* ---------- About me page ---------- */
  const ME = DATA.about || {}, onLive = /(^|\.)dhruvagal\.co\.in$/.test(location.hostname);
  const snap = (what, wide) => (s, i) => {
    const full = s.src || s.loop;
    if (!full && onLive) return ''; // empty spots are only for the review link
    const cap = s.caption || (full ? '' : 'your caption');
    const pic = s.loop ? loopBox({ loop: s.loop, poster: s.poster, title: s.caption || what }, '')
      : s.src ? `<img src="${esc(s.src)}" alt="${esc(s.caption || 'Dhruv Agal')}" loading="lazy" decoding="async">`
      : `<span class="snap__empty">${what} ${i + 1}</span>`;
    return `<li class="reveal-up"><figure class="snap"><div class="snap__pic">${pic}</div>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure></li>`;
  };
  const fillMe = (id, box, inner) => { if (inner) $(box, $(id)).innerHTML = inner; else $(id).remove(); };
  fillMe('#meSnaps', '.snaps', (ME.photos || []).map(snap('photo')).join(''));
  fillMe('#meBloopers', '.snaps', (ME.bloopers || []).map(snap('blooper')).join(''));

  const allFrames = [];
  /* Videoshoots: small cards. A click opens the card's panel below its row, with a bigger picture,
     more frames and a button to watch it. The grid fills gaps by itself (dense), so the panel can sit
     right after its own card in the page and still show under the whole row. */
  const siteOf = link => /instagram/.test(link) ? 'instagram' : 'youtube';
  const CARDS = [];
  const numbersOf = v => v.stats || (STORIES.find(s => s.id === v.id) || {}).numbers;
  const videoCard = v => {
    const n = numbersOf(v);
    return `
    <li class="project vcard${v.tall ? ' vcard--tall' : ''}" data-cat="${esc(v.category)}" data-card="${CARDS.push(v) - 1}">
      <button type="button" class="vcard__btn" aria-expanded="false">
        <span class="vcard__pic"><img src="${esc(v.poster)}" alt="${esc(v.title)}, ${esc(v.type)}" loading="lazy" decoding="async"></span>
        <span class="vcard__text"><span class="vcard__title"><span class="roll">${esc(v.title)}</span></span>
        <span class="vcard__meta">${n ? `<b>${esc(n[0][0])}</b> ${esc(n[0][1])}` : esc(v.type)}</span></span>
      </button>
    </li>`;
  };
  // creators: a small heading for each person, then the videos shot for them
  const groupVideos = p => p.videos || DATA.videos.filter(v => v.category === p.category); // my own page lists the videos themselves
  // creators and content: a click on the name opens or closes the section. At first only the top one is open; a refresh keeps them as they were
  const FOLDS = ['personal', 'content'];
  let folds = {}; try { folds = JSON.parse(sessionStorage.getItem('dhruv-folds')) || {}; } catch (e) {}
  const isFold = p => FOLDS.includes(p.category);
  const startsOpen = p => !isFold(p) || (folds[p.id] ?? DATA.people.find(x => x.category === p.category) === p);
  const foldName = p => { const w = esc(p.title).split(' '), last = w.pop(); // the arrow stays beside the last word when a long name wraps
    return `<h2 class="vgroup__name"><button type="button" class="vgroup__btn" aria-expanded="${startsOpen(p)}" aria-controls="fold-${esc(p.id)}"><span class="roll">${w.join(' ')} <span class="vgroup__last">${last}<svg class="vgroup__v" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></span></span></button></h2>`; };
  const personGroup = p => `
    <li class="project vgroup${isFold(p) ? ' vgroup--fold' : ''}${startsOpen(p) ? ' is-unfolded' : ''}" data-cat="${esc(p.category)}" data-fold="${esc(p.id)}">
      <div class="vgroup__head">
        <div>${isFold(p) ? foldName(p) : `<h2 class="vgroup__name">${esc(p.title)}</h2>`}<p>${esc(p.role)}${p.stat ? ` · ${p.stat}` : ''}</p></div>
        <a class="cta cta--line" href="${esc(p.channel)}" target="_blank" rel="noopener">${go(esc(p.button || 'open the page'), true)}</a>
      </div>
      <div class="vgroup__fold" id="fold-${esc(p.id)}"><div><ol class="vgrid">${groupVideos(p).map(v => videoCard(p.own ? v : { note: `${p.role} for ${p.title}.`, ...v, type: p.kind || 'creator video', category: p.category })).join('')}</ol></div></div>
    </li>`;
  const videoPanel = v => {
    const n = numbersOf(v), site = v.link && siteOf(v.link), story = v.story || v.id;
    const pic = `<img src="${esc(v.poster)}" alt="">`, out = v.link && `href="${esc(v.link)}" target="_blank" rel="noopener"`;
    const media = v.film ? loopBox({ ...v, loop: v.video }, ' vpanel__media', `<button type="button" class="cta cta--gold loop__play" data-play>${PLAY}watch with sound</button>`)
      : `<a class="vpanel__media film-media is-link" ${out} tabindex="-1" aria-hidden="true"${v.video ? ` data-video="${esc(v.video)}"` : ''}>${pic}</a>`;
    return `
      <div class="vpanel__pics">${media}${v.stills ? `<div class="vpanel__frames">${v.stills.map(s => `<span><img src="${esc(s)}" alt="" decoding="async"></span>`).join('')}</div>` : ''}</div>
      <div class="vpanel__info">
        <h3 class="vpanel__title"><span class="roll">${esc(v.title)}</span></h3>
        ${v.plot ? `<p class="vpanel__plot">${esc(v.plot)}</p>` : ''}
        <p>${esc(v.note || `${v.type}${v.client ? ` for ${v.client}` : ''}`)}</p>
        ${v.collab ? `<p class="project__collab">In collaboration with <a href="${esc(v.collab.link)}" target="_blank" rel="noopener">${esc(v.collab.name)}</a></p>` : ''}
        ${n ? `<div class="vpanel__numbers">${n.map(x => `<span><b>${esc(x[0]) || '–'}</b>${esc(x[1])}</span>`).join('')}</div>` : ''}
        ${v.link ? `<a class="cta cta--gold vpanel__watch" ${out}>watch on ${site}</a>` : ''}
        ${storyFor(story) ? `<a class="vpanel__see" href="${esc(linkTo(`project-${story}`))}">see the full project</a>` : ''}
        <button type="button" class="vpanel__close">close</button>
      </div>`;
  };
  // card order matches the tabs: ads, brands, corporate, creators, short films, then the rest
  $('#filmList').innerHTML =
    DATA.videos.filter(v => v.category === 'ads').map(videoCard).join('') +
    (DATA.brands || []).map(videoCard).join('') +
    DATA.videos.filter(v => v.category === 'corporate').map(videoCard).join('') +
    (DATA.people || []).map(personGroup).join('') +
    DATA.videos.filter(v => !['ads', 'corporate', 'content'].includes(v.category)).map(videoCard).join('');

  // photoshoots: one small card per shoot; its panel shows every photo, and any of them opens full screen
  $('#shootList').innerHTML = DATA.photos.map(s => {
    const first = allFrames.length;
    s.photos.forEach((src, i) => allFrames.push({ src, cap: `${s.title} — ${pad(i + 1)} / ${pad(s.photos.length)}` }));
    return `
    <li class="project vcard" data-cat="${esc(s.category)}" data-card="${CARDS.push({ ...s, first }) - 1}">
      <button type="button" class="vcard__btn" aria-expanded="false">
        <span class="vcard__pic"${s.focus ? ` data-focus="${esc(s.focus)}"` : ''}><img src="${esc(s.cover || s.photos[0])}" alt="${esc(s.title)}, ${esc(s.type)}" loading="lazy" decoding="async"></span>
        <span class="vcard__text"><span class="vcard__title"><span class="roll">${esc(s.title)}</span></span>
        <span class="vcard__meta">${esc(s.type)} · ${s.photos.length} photos</span></span>
      </button>
    </li>`;
  }).join('');
  $$('.vcard__pic[data-focus] img').forEach(i => (i.style.objectPosition = i.parentNode.dataset.focus)); // which part of an upright photo the wide card shows
  const shootPanel = s => {
    const shot = i => `<button type="button" class="shoot__pic" data-frame="${s.first + i}" aria-label="Open ${esc(s.title)} photo ${i + 1} full screen"><img src="${esc(s.photos[i])}" alt="${esc(s.title)}, photo ${i + 1}" decoding="async"></button>`;
    return `
      <div class="shoot__pics">${shot(0)}<div class="shoot__rest">${s.photos.slice(1).map((_, i) => shot(i + 1)).join('')}</div></div>
      <div class="vpanel__info">
        <h3 class="vpanel__title"><span class="roll">${esc(s.title)}</span></h3>
        <p>${esc(s.note || s.type)}</p>
        <button type="button" class="cta cta--gold vpanel__watch" data-frame="${s.first}">view full screen</button>
        <button type="button" class="vpanel__close">close</button>
      </div>`;
  };

  // counts on tabs and the home rows
  const BRANDS = DATA.brands || [], PEOPLE = DATA.people || [];
  const films = DATA.videos.length;
  const counts = {};
  [...DATA.videos, ...BRANDS, ...PEOPLE, ...DATA.photos].forEach(p => (counts[p.category] = (counts[p.category] || 0) + 1));
  ['films', 'content'].forEach(c => (counts[c] = PEOPLE.filter(p => p.category === c).reduce((n, p) => n + groupVideos(p).length, 0))); // these count the videos, not the sections
  $$('[data-count-for]').forEach(el => (el.textContent = counts[el.dataset.countFor] || 0));
  $('#homeVideoCount').textContent = `${pad(films)} films`;
  $('#homePhotoCount').textContent = `${pad(DATA.photos.length)} shoot${DATA.photos.length === 1 ? '' : 's'}`;

  /* ---------- 2. Media: load real files, else show a labelled placeholder ---------- */
  const imageCache = new Map();
  const probeImage = src => {
    if (!imageCache.has(src)) imageCache.set(src, new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = src; }));
    return imageCache.get(src);
  };
  function placeholder(el) {
    el.classList.add('is-empty');
    const tag = document.createElement('span'); tag.className = 'media__tag';
    tag.textContent = el.dataset.label || el.dataset.src || 'media';
    el.appendChild(tag);
  }
  async function loadMedia(el) {
    const { src } = el.dataset;
    // The hero photo is already in the page, so it can load before this script runs.
    const own = el.querySelector('img');
    if (own) { if (!await probeImage(src)) { own.remove(); placeholder(el); } return; }
    if (!src) return placeholder(el);
    // Fetched only when it comes near the screen; the home page used to fetch every still on the site first.
    const img = new Image(); img.alt = ''; img.decoding = 'async'; img.loading = 'lazy';
    img.onerror = () => { img.remove(); placeholder(el); };
    img.src = src; el.appendChild(img);
  }
  $$('.media').forEach(loadMedia);

  /* Videos take turns: starting several in the same frame makes scrolling stutter.
     Each one waits its turn, and is skipped if it has left the screen by then. */
  const turns = []; let turnTimer = 0;
  const nextTurn = () => {
    turnTimer = 0; const job = turns.shift(); if (!job) return;
    job(); turnTimer = setTimeout(nextTurn, 140);
  };
  const takeTurn = job => { turns.push(job); if (!turnTimer) turnTimer = setTimeout(nextTurn, 0); };
  const playInTurn = (v, box) => { box.wantsPlay = true; takeTurn(() => { if (box.wantsPlay && v.isConnected && v.src) v.play().catch(() => {}); }); };

  // Film loops: created when a project is open and on screen, paused otherwise.
  const filmIO = new IntersectionObserver(entries => entries.forEach(e => {
    const m = e.target;
    if (e.isIntersecting && m.closest('.project').classList.contains('is-open')) {
      if (reduced) return;
      let v = $('video', m);
      if (!v) {
        v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
        v.poster = $('img', m).src; v.src = m.dataset.video;
        m.insertBefore(v, $('.film-media__cta', m));
      }
      playInTurn(v, m);
    } else { m.wantsPlay = false; const v = $('video', m); if (v) v.pause(); }
  }), { threshold: .5 });

  /* Silent loops (home cards, project pages, showreel): play only while on screen.
     "watch with sound" swaps the loop for the full film with controls. */
  // Loops download one after another, so the first is moving long before the last has arrived; those on screen go first.
  const line = []; let fetching = false;
  function fetchNext() {
    if (fetching || !line.length) return;
    const at = line.findIndex(b => b.wantsPlay), box = line.splice(Math.max(at, 0), 1)[0], v = $('video', box);
    if (!v || v.src || box.classList.contains('is-film')) return fetchNext();
    fetching = true; let timer = 0;
    const done = () => { if (!timer) return; clearTimeout(timer); timer = 0; fetching = false; fetchNext(); };
    timer = setTimeout(done, 4000); // never lets one slow clip hold up the rest
    v.addEventListener('canplaythrough', done, { once: true }); v.addEventListener('error', done, { once: true });
    v.src = box.dataset.loop;
    if (box.wantsPlay) playInTurn(v, box);
  }
  const makeLoop = box => {
    let v = $('video', box); if (v) return v;
    v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.tabIndex = -1; v.setAttribute('aria-hidden', 'true');
    v.addEventListener('playing', () => v.classList.add('is-on'), { once: true });
    $('img', box).after(v); line.push(box); setTimeout(fetchNext, 0);
    return v;
  };
  const loopIO = new IntersectionObserver(es => es.forEach(e => {
    const box = e.target;
    if (box.classList.contains('is-film')) { box.wantsPlay = false; return; }
    if (!e.isIntersecting) { box.wantsPlay = false; const v = $('video', box); if (v) v.pause(); return; }
    if (!reduced) playInTurn(makeLoop(box), box);
  }), { threshold: .25 });
  // get each loop ready a little before it is reached, one at a time
  const readyIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || reduced) return;
    readyIO.unobserve(e.target);
    takeTurn(() => { if (!e.target.classList.contains('is-film')) makeLoop(e.target); });
  }), { root: document, rootMargin: '700px 0px' });
  $$('.loop[data-loop]').forEach(b => loopIO.observe(b));
  const allLoops = $$('.loop[data-loop]'), getReady = () => allLoops.forEach(b => readyIO.observe(b)); // only once the first screen has loaded
  if (document.readyState === 'complete') getReady(); else addEventListener('load', getReady, { once: true });
  function endFilm(box) {
    if (!box.classList.contains('is-film')) return;
    const v = $('video', box); if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
    box.classList.remove('is-film'); loopIO.unobserve(box); loopIO.observe(box);
  }
  function startFilm(box) {
    if (box.classList.contains('is-film')) return;
    box.wantsPlay = false;
    const old = $('video', box); if (old) { old.pause(); old.remove(); }
    const v = document.createElement('video');
    v.className = 'is-on'; v.controls = true; v.playsInline = true; v.poster = $('img', box).src; v.src = box.dataset.film;
    v.addEventListener('ended', () => { if (document.fullscreenElement === v) document.exitFullscreen().catch(() => {}); endFilm(box); });
    v.addEventListener('error', () => endFilm(box));
    box.classList.add('is-film'); $('img', box).after(v);
    v.play().catch(() => {}); v.focus({ preventScroll: true });
  }
  $$('[data-play]').forEach(b => b.addEventListener('click', () => startFilm(b.closest('.loop'))));
  $$('[data-film-for]').forEach(b => b.addEventListener('click', () => { const box = document.getElementById(b.dataset.filmFor); startFilm(box); box.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' }); }));

  /* Home cards on narrow screens: arrows, and dragging with a mouse (touch swipes by itself) */
  const cards = $('#homeCards'), cardBtns = $$('#cardsNav button'), cardCount = $('#cardsCount');
  const cardStops = () => { const max = cards.scrollWidth - cards.clientWidth, x0 = cards.children[0].offsetLeft; return [...cards.children].map(k => clamp(k.offsetLeft - x0, 0, max)); };
  const nearestCard = () => { const s = cardStops(); return s.reduce((b, x, i) => Math.abs(x - cards.scrollLeft) < Math.abs(s[b] - cards.scrollLeft) ? i : b, 0); };
  const syncCards = () => {
    const max = cards.scrollWidth - cards.clientWidth;
    cardBtns[0].disabled = cards.scrollLeft < 4; cardBtns[1].disabled = cards.scrollLeft > max - 4;
    const n = cards.children.length, at = `${max > 4 && cards.scrollLeft > max - 4 ? n : nearestCard() + 1} / ${n}`;
    if (cardCount.textContent !== at) cardCount.textContent = at;
  };
  const goCard = i => cards.scrollTo({ left: cardStops()[clamp(i, 0, cards.children.length - 1)], behavior: reduced ? 'instant' : 'smooth' });
  cardBtns.forEach(b => b.addEventListener('click', () => {
    goCard(nearestCard() + +b.dataset.dir);
    if (!reduced) $('svg', b).animate([{ translate: '0' }, { translate: `${4 * b.dataset.dir}px`, offset: .4 }, { translate: '0' }], { duration: 600, easing: 'ease-in-out' });
  }));
  cards.addEventListener('scroll', syncCards, { passive: true });
  new ResizeObserver(syncCards).observe(cards);
  /* laptops: the picture in a card keeps one size (that of an open card) and is only scaled, so it grows smoothly.
     Here: that size, and how much smaller it is in a closed card. Used in style.css under "home project cards". */
  const sizeCards = () => {
    const w = cards.clientWidth, h = $('.loop', cards).clientHeight, n = cards.children.length; if (!w || !h) return;
    const one = (w - 12 * (n - 1)) / (n + 1.3), W = Math.max(one * 2.3, h * .8) + 2, set = (k, v) => cards.style.setProperty(k, v);
    set('--pw', W.toFixed(2) + 'px'); set('--ph', (W * 1.25).toFixed(2) + 'px'); set('--h', h + 'px');
    set('--k', ((Math.max(one, h * .8) + 2) / W).toFixed(4)); set('--r', (h / (W * 1.25)).toFixed(4));
  };
  new ResizeObserver(sizeCards).observe(cards);
  // laptops: the card under the mouse (or reached with Tab) opens wide, and stays open until another one is
  const widen = e => { const c = e.target.closest('.card'); if (c && !c.classList.contains('is-wide')) { $$('.card.is-wide', cards).forEach(x => x.classList.remove('is-wide')); c.classList.add('is-wide'); } };
  cards.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') widen(e); });
  cards.addEventListener('focusin', widen);
  let drag = null, dragged = false;
  cards.addEventListener('dragstart', e => e.preventDefault());
  cards.addEventListener('pointerdown', e => {
    dragged = false;
    if (e.pointerType === 'mouse' && e.button === 0 && cards.scrollWidth > cards.clientWidth + 4) drag = { x: e.clientX, left: cards.scrollLeft, from: nearestCard() };
  });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const d = e.clientX - drag.x;
    if (!dragged && Math.abs(d) < 6) return;
    dragged = true; cards.classList.add('is-drag'); cards.scrollTo({ left: drag.left - d, behavior: 'instant' });
  });
  const endDrag = e => {
    if (!drag) return;
    const { from, x } = drag, d = e.clientX - x; drag = null;
    if (!dragged) return;
    const near = nearestCard();
    goCard(near !== from ? near : Math.abs(d) > 45 ? from + (d < 0 ? 1 : -1) : from);
    setTimeout(() => cards.classList.remove('is-drag'), reduced ? 0 : 450);
  };
  addEventListener('pointerup', endDrag); addEventListener('pointercancel', endDrag);
  cards.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true); // a drag is not a click

  /* ---------- 3. Text effects ---------- */
  $$('[data-split]').forEach(el => {
    const text = el.textContent; el.textContent = '';
    [...text].forEach((c, i) => {
      if (c === ' ') { const s = document.createElement('span'); s.className = 'sp'; el.appendChild(s); return; }
      const ch = document.createElement('span'); ch.className = 'ch'; ch.style.setProperty('--i', i);
      const inner = document.createElement('span'); inner.textContent = c;
      ch.appendChild(inner); el.appendChild(ch);
    });
  });
  // project titles: a click grows the title a touch and warms it to yellow, then it settles (style.css)
  $$('.vcard__btn').forEach(row => row.addEventListener('click', () => {
    const t = $('.roll', row); if (!t || reduced) return;
    t.classList.remove('is-lit'); void t.offsetWidth; t.classList.add('is-lit');
  }));
  const aboutText = $('[data-words]');
  const aboutWords = [];
  if (aboutText) {
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement('span'); w.className = 'w'; w.textContent = part;
          aboutWords.push(w); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(aboutText);
  }
  const GLYPHS = '!<>-_\\/[]{}—=+*^?#01';
  function scramble(el, text) {
    if (text !== undefined) el.dataset.text = text;
    const original = el.dataset.text || (el.dataset.text = el.textContent);
    if (el._scrambling && text === undefined) return;
    const run = el._scrambling = (el._run = (el._run || 0) + 1);
    // hold the word's own size while the letters change, so nothing around it moves
    const cs = getComputedStyle(el);
    if (text === undefined && cs.width !== 'auto' && !el.style.width) {
      if (parseFloat(cs.height) < parseFloat(cs.lineHeight || 24) * 1.9 + 20) el.style.whiteSpace = 'nowrap';
      el.style.height = cs.height; el.style.width = cs.width;
    }
    const speed = parseFloat(el.dataset.scrambleSpeed) || 1, step = 2 / speed; // frames per letter
    let frame = 0; const total = Math.ceil(original.length * step + 6 / speed);
    const tick = () => {
      if (el._scrambling !== run) return;
      el.textContent = [...original].map((c, i) => c === ' ' ? ' ' : (frame / step > i ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
      if (++frame <= total) requestAnimationFrame(tick);
      else { el.textContent = original; el._scrambling = 0; el.style.width = el.style.height = el.style.whiteSpace = ''; }
    };
    tick();
  }
  if (!reduced) $$('[data-scramble]').forEach(el => {
    const host = el.closest('a, li, button') || el;
    if (finePointer) host.addEventListener('mouseenter', () => scramble(el));
    host.addEventListener('focus', () => { if (host.matches(':focus-visible')) scramble(el); });
  });

  /* ---------- 4. Expandable rows ---------- */
  // a closed row fetches its pictures as soon as someone points at it, touches it or opens it
  ['pointerover', 'pointerdown', 'focusin', 'click'].forEach(type => $$('.project').forEach(row => row.addEventListener(type, () => {
    $$('img[loading="lazy"]', row).forEach(img => (img.loading = 'eager'));
  }, { once: true, passive: true })));
  // video and photo cards: one panel open at a time
  let panel = null, openCard = null, closing = false;
  const listOf = card => card.closest('.work__list');
  function shutPanel() {
    if (!panel) return;
    const loop = $('.loop', panel), film = $('.film-media', panel);
    if (loop) { endFilm(loop); loopIO.unobserve(loop); loop.wantsPlay = false; }
    if (film) { filmIO.unobserve(film); film.wantsPlay = false; }
    $$('video', panel).forEach(v => { v.pause(); v.removeAttribute('src'); v.load(); });
    panel.remove(); panel = null; closing = false;
    listOf(openCard).classList.remove('is-busy');
    openCard.classList.remove('is-open'); $('.vcard__btn', openCard).setAttribute('aria-expanded', 'false'); openCard = null;
  }
  function openPanel(card, asLeft) { // asLeft: a refresh puts it back exactly as it was, without any movement
    const v = CARDS[card.dataset.card], from = card.getBoundingClientRect().top;
    shutPanel();
    panel = document.createElement('li');
    panel.className = `project vpanel is-open${v.tall ? ' vpanel--tall' : ''}${v.small ? ' vpanel--small' : ''}`; panel.dataset.cat = v.category;
    if (v.photos) { panel.classList.add('vpanel--shoot'); if (v.shape === '3:4') panel.classList.add('is-34'); }
    panel.innerHTML = v.photos ? shootPanel(v) : videoPanel(v);
    card.after(panel); openCard = card;
    card.classList.add('is-open'); $('.vcard__btn', card).setAttribute('aria-expanded', 'true'); listOf(card).classList.add('is-busy');
    // closing a panel higher up must not move the card that was just clicked
    if (!asLeft) scrollBy({ top: card.getBoundingClientRect().top - from, behavior: 'instant' });
    const loop = $('.loop', panel), film = $('.film-media[data-video]', panel);
    if (loop) { loopIO.observe(loop); $('[data-play]', loop).addEventListener('click', () => startFilm(loop)); }
    if (film) filmIO.observe(film);
    $('.vpanel__close', panel).addEventListener('click', closePanel);
    if (asLeft) return;
    const p = panel.getBoundingClientRect(), top = card.getBoundingClientRect().top;
    const by = Math.min(p.bottom + 24 - innerHeight, top - 96); // bring it into view, keeping the card visible
    if (by > 0) scrollBy({ top: by, behavior: reduced ? 'instant' : 'smooth' });
    if (!reduced) panel.animate([{ opacity: 0, translate: '0 -10px' }, { opacity: 1, translate: '0 0' }], { duration: 600, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  }
  // closing: the panel fades out, then whatever is below it glides up into its place
  async function closePanel() {
    if (!panel || closing) return;
    const old = panel, card = openCard, btn = $('.vcard__btn', card), list = listOf(card);
    if (!reduced) {
      closing = true; list.classList.remove('is-busy'); card.classList.remove('is-open');
      old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' });
      await wait(240);
      if (panel !== old) return; // another card or tab was chosen meanwhile
    }
    const below = [];
    if (!reduced) for (let el = old; el && el !== document.body; el = el.parentElement) for (let n = el.nextElementSibling; n; n = n.nextElementSibling) if (n.offsetHeight && getComputedStyle(n).position !== 'fixed') below.push([n, n.getBoundingClientRect().top + scrollY]);
    shutPanel();
    below.forEach(([el, was]) => {
      const by = was - el.getBoundingClientRect().top - scrollY;
      if (by > 1) el.animate([{ translate: `0 ${Math.min(by, innerHeight)}px` }, { translate: '0 0' }], { duration: 620, easing: 'cubic-bezier(.4, 0, .15, 1)' });
    });
    if (!btn.offsetWidth) return;
    btn.focus({ preventScroll: true });
    const top = btn.getBoundingClientRect().top; // on a phone the card may be above the screen by now
    if (top < 96) scrollBy({ top: top - 96, behavior: reduced ? 'instant' : 'smooth' });
  }
  $$('.vcard__btn').forEach(b => b.addEventListener('click', () => { const card = b.closest('.vcard'); if (card === openCard && !closing) closePanel(); else openPanel(card); }));
  // sections that open and close. While one moves its videos are cut off at the edge; once it is open nothing is cut, so hovers and outlines show whole
  function setFold(group, open, asIs) {
    if (group.classList.contains('is-unfolded') === open) return;
    const box = $('.vgroup__fold', group), quick = asIs || reduced;
    if (!open && openCard && group.contains(openCard)) { if (quick) shutPanel(); else { const was = openCard; setTimeout(() => { if (openCard === was && !group.classList.contains('is-unfolded')) shutPanel(); }, 560); } }
    if (open) $$('img[loading="lazy"]', box).forEach(img => (img.loading = 'eager'));
    group.classList.toggle('is-folding', !quick);
    if (quick) { box.style.transition = 'none'; box.offsetHeight; }
    group.classList.toggle('is-unfolded', open); $('.vgroup__btn', group).setAttribute('aria-expanded', open);
    if (quick) { box.offsetHeight; box.style.transition = ''; }
    clearTimeout(group.foldEnd); group.foldEnd = setTimeout(() => group.classList.remove('is-folding'), 620);
    folds[group.dataset.fold] = open; try { sessionStorage.setItem('dhruv-folds', JSON.stringify(folds)); } catch (e) {}
  }
  $$('.vgroup__btn').forEach(b => b.closest('.vgroup__head').firstElementChild.addEventListener('click', () => { const g = b.closest('.vgroup'); setFold(g, !g.classList.contains('is-unfolded')); }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel && panel.offsetWidth && lb.hidden && !document.fullscreenElement) closePanel(); });

  /* ---------- 5. Reveal on scroll ---------- */
  const revealSel = '.reveal-up, .reveal-mask, .clip-reveal, [data-split]';
  const revealIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.remove('is-pending'); revealIO.unobserve(e.target);
  }), { root: document, rootMargin: '0px 0px -10% 0px' });
  // Hide only what is below the fold; what is in view animates via the intro or the page slide.
  function armReveals(root, introSel) {
    if (reduced) return [];
    const vh = innerHeight; const intro = [];
    $$(revealSel, root).forEach(el => {
      if (introSel && el.closest(introSel)) { el.classList.add('is-pending'); intro.push(el); }
      else if (el.getBoundingClientRect().top > vh * .92) { el.classList.add('is-pending'); revealIO.observe(el); }
    });
    return intro;
  }
  const playIntro = els => els.forEach((el, i) => setTimeout(() => el.classList.remove('is-pending'), 80 + i * 110));

  /* ---------- 6. Tabs + filtering ---------- */
  const groups = {
    video: { list: $('#filmList'), tabs: $('[data-tabs="video"]'), filter: null },
    photo: { list: $('#shootList'), tabs: $('[data-tabs="photo"]'), filter: null }
  };
  Object.values(groups).forEach(g => $$('.tab', g.tabs).forEach(t => t.addEventListener('click', () => { goTo(TAB_HASH[t.dataset.filter]); })));
  function moveInk(g, instant) {
    const t = $(`.tab[data-filter="${g.filter}"]`, g.tabs);
    const ink = $('.tabs__ink', g.tabs);
    if (!t || !t.offsetParent) return;
    if (g.tabs.scrollWidth > g.tabs.clientWidth) g.tabs.scrollTo({ left: t.offsetLeft - (g.tabs.clientWidth - t.offsetWidth) / 2, behavior: instant || reduced ? 'instant' : 'smooth' });
    if (instant) ink.style.transition = 'none';
    ink.style.left = t.offsetLeft + 'px'; ink.style.width = t.offsetWidth + 'px';
    ink.style.top = t.offsetTop + 'px'; ink.style.height = t.offsetHeight + 'px';
    if (instant) { void ink.offsetWidth; ink.style.transition = ''; }
  }
  const placeInks = () => Object.values(groups).forEach(g => moveInk(g, true));
  addEventListener('resize', placeInks);
  document.fonts && document.fonts.ready.then(placeInks);
  async function applyFilter(key, filter, instant) {
    const g = groups[key];
    if (filter === g.filter && !instant) return;
    g.filter = filter;
    $$('.loop.is-film', g.list).forEach(endFilm); // a film with sound stops when its tab is left
    const run = g.run = (g.run || 0) + 1;
    $$('.tab', g.tabs).forEach(t => { const on = t.dataset.filter === filter; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); });
    requestAnimationFrame(() => moveInk(g, instant));
    const rows = [...g.list.children];
    const match = r => r.dataset.cat === filter;
    const shown = rows.filter(match);
    const soon = () => {
      if (key !== 'photo') return;
      $('#photoSoon').hidden = shown.length > 0;
      $('#soonCat').textContent = { couples: 'couple', artists: 'artist', proposals: 'proposal', products: 'product' }[filter] || filter;
    };
    const shutOther = () => { if (panel && g.list.contains(panel) && panel.dataset.cat !== filter) shutPanel(); };
    if (instant || reduced) { shutOther(); rows.forEach(r => { r.classList.toggle('is-gone', !match(r)); r.classList.remove('is-out'); }); soon(); return; }
    rows.forEach(r => { if (!r.classList.contains('is-gone')) r.classList.add('is-out'); });
    await wait(420);
    if (run !== g.run) return; // a newer tab was chosen meanwhile
    shutOther();
    rows.forEach(r => { r.classList.toggle('is-gone', !match(r)); r.classList.remove('is-out'); });
    soon();
    shown.forEach(r => r.classList.add('is-out'));
    void g.list.offsetWidth;
    shown.forEach((r, i) => setTimeout(() => { if (run === g.run) r.classList.remove('is-out'); }, i * 60));
  }

  /* ---------- 7. Router ---------- */
  const views = Object.fromEntries($$('.view').map(v => [v.dataset.view, v]));
  const firstPhotoCat = ['couples', 'artists', 'proposals', 'products'].find(c => counts[c]) || 'couples';
  // Photo categories with no shoots yet stay hidden; they appear by themselves once shoots are added in data.js.
  const photoCats = ['couples', 'artists', 'proposals', 'products'].filter(c => counts[c]);
  if (photoCats.length) {
    ['couples', 'artists', 'proposals', 'products'].forEach(c => { $(`#tab-photo-${c}`).hidden = !counts[c]; });
    $$('[data-photo-cats]').forEach(el => (el.textContent = photoCats.join(' · ')));
  }
  const VIEW_META = {
    home: { title: 'home', meta: 'dhruv agal — portfolio' },
    videoshoots: { title: 'videoshoots', meta: `${pad(films)} films · content creation · ads · brands · corporate · creators · short films` },
    photoshoots: { title: 'photoshoots', meta: 'couples · artists · proposals · products' },
    about: { title: 'about me', meta: 'photos · bloopers' },
    contact: { title: 'contact', meta: 'email · phone · instagram' }
  };
  const HASH = {
    videoshoots: ['videoshoots', 'video', 'ads'], 'all-videos': ['videoshoots', 'video', 'ads'] /* old links */, 'content-creation': ['videoshoots', 'video', 'content'], 'music-videos': ['videoshoots', 'video', 'music'], ads: ['videoshoots', 'video', 'ads'], brands: ['videoshoots', 'video', 'brands'], corporate: ['videoshoots', 'video', 'corporate'], creators: ['videoshoots', 'video', 'personal'], 'short-films': ['videoshoots', 'video', 'films'], 'personal-pages': ['videoshoots', 'video', 'personal'] /* old name */,
    photoshoots: ['photoshoots', 'photo', null], couples: ['photoshoots', 'photo', 'couples'], artists: ['photoshoots', 'photo', 'artists'], proposals: ['photoshoots', 'photo', 'proposals'], products: ['photoshoots', 'photo', 'products']
  };
  let currentView = null, navigating = false;

  // which page an address stands for: "#ads", "/videoshoots/#ads" or "/work/bure-din/"
  const ROOT = new URL(document.baseURI).pathname;
  const known = h => !!(HASH[h] || views[h] || h === 'top');
  const keyOf = (path, hash) => {
    const h = decodeURIComponent(hash.slice(1));
    if (!REAL || known(h)) return h;
    const p = path.replace(/index\.html$/, '').slice(ROOT.length).replace(/\/?$/, '/').replace(/^\/$/, '');
    return Object.keys(PAGES).find(k => PAGES[k].path === p);
  };
  let lastHref = location.href;
  function goTo(key) {
    if (!REAL) { location.hash = key; return; }
    const url = new URL(linkTo(key), location.href).href;
    if (url === location.href) return;
    history.pushState(null, '', url); dispatchEvent(new Event('hashchange'));
  }
  if (REAL) addEventListener('popstate', () => dispatchEvent(new Event('hashchange')));
  function parseHash() {
    const h = keyOf(location.pathname, location.hash) || 'home';
    if (HASH[h]) { const [view, group, f0] = HASH[h]; const f = group === 'photo' && f0 && !counts[f0] ? null : f0; return { view, group, filter: f || groups[group].filter || firstPhotoCat }; }
    if (h === 'home') return { view: 'home' };
    if (views[h] && !['home', 'contact', 'about'].includes(h)) return { view: h };
    if (h === 'contact') return { view: 'contact' };
    if (h === 'about') return { view: 'about' };
    if (h === 'top') return { view: currentView || 'home', anchor: h };
    const target = h && document.getElementById(h);
    if (target) { const v = target.closest('.view'); return { view: v ? v.dataset.view : (currentView || 'home'), anchor: h }; }
    return { view: 'home' };
  }
  // Remember how far down each visited page was, so Back / Forward / refresh return to the same spot.
  let scrollMemo = {}, entry = null;
  try { history.scrollRestoration = 'manual'; scrollMemo = JSON.parse(sessionStorage.getItem('dhruv-scroll')) || {}; } catch (e) {}
  function enterEntry() {
    let k = null;
    try {
      k = history.state && history.state.k;
      if (!k) { const n = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); history.replaceState({ ...history.state, k: n }, ''); entry = n; return 0; }
    } catch (e) { return 0; }
    entry = k; return scrollMemo[k] || 0;
  }
  const leaveEntry = () => { if (entry && !navigating) scrollMemo[entry] = Math.round(scrollY); };
  addEventListener('pagehide', () => {
    leaveEntry();
    try {
      sessionStorage.setItem('dhruv-scroll', JSON.stringify(scrollMemo));
      if (self !== top) sessionStorage.setItem('dhruv-last', JSON.stringify({ k: entry, h: location.hash, t: Date.now() })); // shown inside another page (the review link): the browser forgets the place there
      sessionStorage.setItem('dhruv-open', JSON.stringify(openCard && !closing && openCard.offsetWidth ? { k: entry, card: openCard.dataset.card } : {})); // an opened video or shoot
    } catch (e) {}
  });
  function reopen() { // after a refresh: the card that was open
    try {
      const o = JSON.parse(sessionStorage.getItem('dhruv-open')) || {}; if (!o.card || o.k !== entry) return;
      const card = $(`.vcard[data-card="${o.card}"]`); if (card && card.offsetWidth) openPanel(card, true);
    } catch (e) {}
  }

  // on a real address only the open page is in the document, so Google reads each address as its own page; the others wait beside it
  const spots = {};
  if (REAL) Object.entries(views).forEach(([k, el]) => el.before(spots[k] = document.createComment(k)));
  function showView(name) {
    Object.entries(views).forEach(([k, el]) => {
      el.hidden = k !== name;
      if (REAL && (k === name) !== el.isConnected) { if (k === name) spots[k].after(el); else el.remove(); }
    });
    if (REAL && PAGES[name]) document.title = PAGES[name].title;
    currentView = name;
    document.body.dataset.view = name;
    $$('a[data-route]').forEach(a => a.classList.toggle('is-active', a.dataset.route === (/^(project|service)-/.test(name) ? 'videoshoots' : name)));
    syncWaBar();
    cursor.classList.remove('is-link');
    $$('.loop.is-film').forEach(endFilm);
    if (name !== 'videoshoots') $$('.film-media video').forEach(v => v.pause());
  }
  let restoreY = 0;
  async function route(initial) {
    const { view, group, filter, anchor } = parseHash();
    if (view !== currentView) {
      if (initial || reduced) {
        showView(view);
        if (group) applyFilter(group, filter, true);
        if (initial && group) reopen();
        scrollTo({ top: restoreY, behavior: 'instant' });
        if (!initial) armReveals(views[view]);
      } else {
        if (navigating) return;
        navigating = true;
        // Page change: the old page fades out, the new one fades in.
        const main = $('main');
        const out = main.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 220, easing: 'ease-in', fill: 'forwards' });
        await out.finished;
        showView(view);
        if (group) applyFilter(group, filter, true);
        scrollTo({ top: restoreY, behavior: 'instant' });
        const intro = armReveals(views[view], '.page-head, .hero, .contact-page .page-title');
        const inn = main.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 480, easing: 'ease-out' });
        out.cancel();
        setTimeout(() => playIntro(intro), 120);
        await inn.finished;
        navigating = false;
        const next = parseHash();
        if (next.view !== currentView || (next.group && next.filter !== groups[next.group].filter)) return route(false); // caught up with a click made mid-slide
      }
    } else if (group) applyFilter(group, filter);
    if (anchor === 'top') scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    else if (anchor) { const t = document.getElementById(anchor); if (t) t.scrollIntoView({ behavior: initial || reduced ? 'instant' : 'smooth' }); }
  }
  let wanted = null;
  [cards, $('#hireCards')].forEach(box => box.addEventListener('click', e => { const c = e.target.closest('[data-open]'); if (c && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey) wanted = c.dataset.open; }));
  addEventListener('hashchange', () => {
    if (REAL) { if (location.href === lastHref) return; lastHref = location.href; } // Back and Forward report a change twice
    leaveEntry(); restoreY = enterEntry();
    lbClose(true); getSelection().removeAllRanges();
    const id = wanted; wanted = null;
    route(false).then(() => { // a home card that leads to one video: open that video
      const card = id && currentView === 'videoshoots' && $$('.vcard').find(c => CARDS[c.dataset.card].id === id && c.offsetWidth);
      if (card && card !== openCard) { const g = card.closest('.vgroup--fold'); if (g) setFold(g, true, true); openPanel(card); }
    });
  });
  // a link to the page you are already on scrolls back to its top
  if (REAL) document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.id === 'toTop' || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin) return;
    const key = keyOf(a.pathname, a.hash);
    if (key === undefined) return;
    e.preventDefault();
    if (a.href === location.href) { if (!navigating) scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }); } else goTo(key);
  });
  else document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || navigating) return;
    const h = a.getAttribute('href');
    if (h === location.hash || (h === '#home' && currentView === 'home')) { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }); }
  });
  $('#toTop').addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' }); });
  /* ---------- 7b. '+' menu: side page list on narrow screens ---------- */
  const menuBtn = $('#menuBtn'), drawer = $('#drawer'), backdrop = $('#drawerBackdrop');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close page list' : 'Open page list');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('is-locked', open);
    if (open) { backdrop.hidden = false; requestAnimationFrame(() => { if (drawer.classList.contains('is-open')) backdrop.classList.add('is-on'); }); }
    else { backdrop.classList.remove('is-on'); setTimeout(() => { if (!drawer.classList.contains('is-open')) backdrop.hidden = true; }, 500); }
  }
  menuBtn.addEventListener('click', () => setMenu(!drawer.classList.contains('is-open')));
  backdrop.addEventListener('click', () => setMenu(false));
  // a tapped word grows and warms to yellow like the project titles, and the menu closes once that shows
  $$('a', drawer).forEach(a => a.addEventListener('click', () => {
    const t = $('.drawer__word', a);
    if (!t || reduced) { setMenu(false); return; }
    t.classList.remove('is-lit'); void t.offsetWidth; t.classList.add('is-lit');
    setTimeout(() => setMenu(false), 300);
  }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 720 && drawer.classList.contains('is-open')) setMenu(false); });

  /* ---------- 8. Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbIndex = 0, lbRun = 0, lbFrom = null;
  async function lbShow(i) {
    lbIndex = (i + allFrames.length) % allFrames.length;
    const { src, cap } = allFrames[lbIndex], at = lbIndex;
    await probeImage(src); // wait for the photo, so the old one never flashes under the new caption
    if (at !== lbIndex) return;
    lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = '';
    lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap;
  }
  function lbOpen(i) {
    lbRun++; lbFrom = document.activeElement;
    lb.classList.remove('is-closing'); lb.hidden = false; lbShow(i);
    document.body.classList.add('is-locked'); $('#lbClose').focus({ preventScroll: true });
  }
  async function lbClose(now) {
    if (lb.hidden) return;
    const run = ++lbRun, instant = now === true || reduced;
    if (!instant) { lb.classList.add('is-closing'); await wait(320); }
    if (run !== lbRun) return; // opened again while closing
    lb.hidden = true; lb.classList.remove('is-closing'); document.body.classList.remove('is-locked');
    if (!instant && lbFrom) lbFrom.focus({ preventScroll: true });
  }
  // swipe between photos on phones
  let lbX = null;
  lb.addEventListener('touchstart', e => { lbX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (lbX === null) return;
    const d = e.changedTouches[0].clientX - lbX; lbX = null;
    if (Math.abs(d) > 45) lbShow(lbIndex + (d < 0 ? 1 : -1));
  });
  $('#shootList').addEventListener('click', e => { const b = e.target.closest('[data-frame]'); if (b) lbOpen(+b.dataset.frame); });
  $('#lbClose').addEventListener('click', lbClose);
  $('#lbPrev').addEventListener('click', () => lbShow(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => lbShow(lbIndex + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
  });

  /* ---------- 9. First page ---------- */
  function openFirst() {
    const old = REAL && location.hash && decodeURIComponent(location.hash.slice(1)); // an old #link opens the new address
    if (old && known(old) && old !== 'top') { history.replaceState(history.state, '', linkTo({ 'all-videos': 'ads', 'personal-pages': 'creators' }[old] || old)); lastHref = location.href; }
    restoreY = enterEntry();
    route(true);
    const seen = document.documentElement.classList.contains('seen');
    // The home page is simply there. A page opened by a direct link plays its title entrance, once per visit.
    const deep = document.documentElement.classList.contains('deep') && !seen;
    const intro = reduced ? [] : armReveals(views[currentView], deep ? '.page-head, .contact-page .page-title' : null);
    try { sessionStorage.setItem('dhruv-seen', '1'); } catch (e) {}
    document.body.classList.add('is-ready');
    if (!intro.length) return;
    // glide in once the fonts are there and the page has settled, so no frames are skipped
    const settled = new Promise(done => { let calm = 0, last = performance.now(); const look = now => { calm = now - last < 40 ? calm + 1 : 0; last = now; if (calm > 5) done(); else requestAnimationFrame(look); }; requestAnimationFrame(look); });
    Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, settled]), wait(900)]).then(() => playIntro(intro));
  }

  /* ---------- 10b. Phone WhatsApp bar: shown between the hero buttons and the contact section ---------- */
  const waBar = $('#waBar'), heroCtas = $('#heroCtas'), lbCtas = $('#lbCtas'), letsWork = $('#lets-work');
  const waSeen = new Map();
  const syncWaBar = () => {
    const hide = waSeen.get(heroCtas) || waSeen.get(lbCtas) || waSeen.get(letsWork) || document.body.dataset.view === 'contact';
    waBar.classList.toggle('is-on', !hide); waBar.inert = !!hide;
    document.body.classList.toggle('on-hero', !!waSeen.get(heroCtas));
  };
  const waIO = new IntersectionObserver(es => { es.forEach(e => waSeen.set(e.target, e.isIntersecting)); syncWaBar(); }, { root: document, rootMargin: '0px 0px -60px 0px' });
  [heroCtas, lbCtas, letsWork].forEach(el => waIO.observe(el));
  // is the hero photo behind the menu? (light mode swaps its colours)
  const hero = $('.hero');
  const heroFade = $('#heroFade');
  let heroH = 0, fadeH = 0;
  const syncHeroEdges = () => {
    document.body.classList.toggle('hero-top', heroH > 0 && scrollY < heroH - 50 + fadeH * .45); // the menu stays cream over the dark half of the fade
  };
  const heroSize = new ResizeObserver(() => { heroH = hero.offsetHeight; fadeH = heroFade.offsetHeight; syncHeroEdges(); });
  heroSize.observe(heroFade); heroSize.observe(hero); // 0 on the other pages
  addEventListener('scroll', syncHeroEdges, { passive: true });
  addEventListener('resize', syncHeroEdges);

  // is the last section behind the top menu? (short phone screens; light mode swaps the menu's colours)

  // links in the last section and on the contact page: a short glow on click, like the project titles
  $$('.foot, .contact-page').forEach(box => box.addEventListener('click', e => { const a = e.target.closest('a, button'); if (a) { a.classList.remove('is-lit'); void a.offsetWidth; a.classList.add('is-lit'); } }));

  /* ---------- 11. Cursor + magnetic buttons ---------- */
  const cursor = $('#cursor');
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const cur = { x: mouse.x, y: mouse.y };
  if (finePointer) {
    // the mouse becomes a text mouse only on the words themselves, not on the empty space beside them
    const root = document.documentElement, LINK = 'a[href], button, [role="button"]';
    let px = 0, py = 0, lookFrame = 0;
    const onWords = el => {
      const block = el.closest('p, h1, h2, h3, li, blockquote, figcaption, label, strong, .card__title, .display, .split') || el;
      if (!block.textContent.trim() || getComputedStyle(el).userSelect === 'none') return false;
      const g = document.createRange(); g.selectNodeContents(block);
      return [...g.getClientRects()].some(r => px > r.left - 6 && px < r.right + 6 && py > r.top && py < r.bottom);
    };
    const look = () => {
      lookFrame = 0;
      const el = document.elementFromPoint(px, py); if (!el) return;
      const link = !!el.closest(LINK);
      cursor.classList.toggle('is-link', link);
      root.classList.toggle('is-text', !link && !el.matches('html, body, main, section, .view, .wrap') && onWords(el));
    };
    const queueLook = () => { if (!lookFrame) lookFrame = requestAnimationFrame(look); };
    addEventListener('mousemove', e => { px = e.clientX; py = e.clientY; queueLook(); }, { passive: true });
    addEventListener('scroll', queueLook, { passive: true });
    addEventListener('mousedown', e => { cursor.classList.add('is-down'); if (e.button === 0 && root.classList.contains('is-text')) root.classList.add('is-selecting'); });
    ['mouseup', 'dragend', 'blur'].forEach(t => addEventListener(t, () => { cursor.classList.remove('is-down'); root.classList.remove('is-selecting'); }));
  }
  if (finePointer && !reduced) {
    addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; if (!cursor.classList.contains('is-on')) { cur.x = mouse.x - 1; cur.y = mouse.y; } cursor.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
    /* buttons drift toward the cursor while hovered, then glide back (eased, not instant) */
    $$('.magnetic, .copy').forEach(el => {
      let tx = 0, ty = 0, x = 0, y = 0, raf = 0, ease = .16;
      const step = () => {
        x += (tx - x) * ease; y += (ty - y) * ease;
        if (Math.abs(tx - x) < .05 && Math.abs(ty - y) < .05) { x = tx; y = ty; raf = 0; }
        else raf = requestAnimationFrame(step);
        el.style.translate = (x || y) ? `${x.toFixed(2)}px ${y.toFixed(2)}px` : '';
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left - x) - r.width / 2) * .11;
        ty = (e.clientY - (r.top - y) - r.height / 2) * .15;
        ease = .16; kick();
      });
      el.addEventListener('mouseleave', () => { tx = 0; ty = 0; ease = .1; kick(); });
    });
  }

  /* arrow links: on a click the arrow flies off and comes back in */
  document.addEventListener('click', e => {
    const host = e.target.closest('a, button'); if (!host || !host.querySelector('.go__a')) return;
    host.classList.remove('is-go'); void host.offsetWidth; host.classList.add('is-go');
    clearTimeout(host.goTimer); host.goTimer = setTimeout(() => host.classList.remove('is-go'), 700);
  });

  /* ---------- 12. Count-ups + copy ---------- */
  function countUp(el, end, ms) {
    if (reduced) { el.textContent = end; return; }
    const t0 = performance.now();
    const step = now => { const t = clamp((now - t0) / ms, 0, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - t, 4))); if (t < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  const countIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target); countUp(e.target, +e.target.dataset.count, 1400);
  }), { threshold: 1 });
  $$('[data-count]').forEach(el => countIO.observe(el));
  const reachIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    reachIO.unobserve(e.target); countUp(e.target, +e.target.dataset.reach, 1800);
  }), { threshold: .4 });
  $$('[data-reach]').forEach(el => reachIO.observe(el));
  $$('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); }
    catch {
      const range = document.createRange(); range.selectNodeContents(btn.closest('li').querySelector('.say__v'));
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
    }
    btn.textContent = 'copied'; setTimeout(() => (btn.textContent = 'copy'), 1600);
  }));

  /* ---------- 13. Scroll-linked effects (one rAF loop) ---------- */
  const heroMedia = $('.hero__media');
  const marquee = $('#marquee');
  let marqueeX = 0, lastY = scrollY, velocity = 0, marqueeWidth = 0;
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
    const half = marquee.children.length / 2;
    const measure = () => (marqueeWidth = marquee.children[half].offsetLeft - marquee.children[0].offsetLeft);
    measure(); addEventListener('resize', measure); document.fonts && document.fonts.ready.then(measure);
  }
  // Only animate what is on screen, and only touch the page when something actually changed.
  const onScreen = new Map();
  const visIO = new IntersectionObserver(es => es.forEach(e => onScreen.set(e.target, e.isIntersecting)), { root: document, rootMargin: '100px 0px' });
  [heroMedia, marquee, aboutText].forEach(el => el && visIO.observe(el));

  /* ---------- 11b. Client quotes: hold one long enough to read, slide to the next, hold that one… ----------
     The hold depends on how many words the quote has. It only counts down while the quote is on screen, and it
     waits while someone hovers or uses the keyboard. Click, tap, swipe or the round arrows change the quote too. */
  const quotesView = $('#quotesView');
  let driftQuotes = () => {};
  if (quotesView && QUOTES.length > 1) {
    const track = quotesView.firstElementChild, cards = [...track.children];
    cards.forEach(q => { const c = q.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.append(c); }); // a second copy, so the loop has no seam
    quotesView.classList.add('is-moving'); quotesView.tabIndex = 0;
    quotesView.setAttribute('role', 'group'); quotesView.setAttribute('aria-label', 'Client quotes. Press the right arrow key for the next one');
    visIO.observe(quotesView);
    let x = 0, target = null, loop = 0, stops = [], shown = null, hover = false, finger = null, moved = false, left = 0, inView = false;
    const measure = () => {
      const on = loop ? at(nearest(target ?? x)) : 0; // the quote on show stays in place when the screen size changes
      const pos = c => c.getBoundingClientRect().left, x0 = pos(cards[0]), was = loop; stops = cards.map(c => pos(c) - x0); loop = pos(track.children[cards.length]) - x0; // exact, not rounded
      if (loop !== was) { x = stops[Math.max(0, on)]; target = null; }
    };
    const around = v => { const m = Math.floor(v / loop); return [-1, 0, 1, 2].flatMap(k => stops.map(s => s + (m + k) * loop)); };
    const nearest = v => around(v).reduce((b, s) => Math.abs(s - v) < Math.abs(b - v) ? s : b);
    const beside = (v, dir) => dir > 0 ? around(v).find(s => s > v + 8) : around(v).filter(s => s < v - 8).pop();
    const wrap = v => ((v % loop) + loop) % loop;
    const at = v => Math.max(0, stops.findIndex(s => Math.abs(s - wrap(v)) < 2)); // which quote a stop belongs to
    const goTo = v => { target = v; if (reduced) { x = stops[at(v)]; target = null; } };
    const step = dir => goTo(beside(target ?? x, dir));
    const readTime = v => { return clamp(cards[at(v)].textContent.split(/\s+/).length * 270, 4500, 24000); };
    const rest = () => { left = readTime(target ?? x); }; // start this quote's hold
    const sides = $$('.quotes__side', quotes), focused = () => [quotesView, ...sides].some(e => e.matches(':focus-visible'));
    new IntersectionObserver(es => { const now = es[es.length - 1].isIntersecting; if (now && !inView) rest(); inView = now; }, { threshold: .5 }).observe(quotesView);
    driftQuotes = dt => {
      if (!loop || !onScreen.get(quotesView)) return;
      if (target !== null) { x += (target - x) * (1 - Math.pow(.88, dt)); if (Math.abs(target - x) < .4) { x = stops[at(target)]; target = null; } }
      else if (inView && !reduced && (left -= dt * 16.7) <= 0 && !hover && !finger && !focused()) { step(1); rest(); }
      // while sliding the strip is moved as one layer; at rest it is placed like normal page text, so the letters stay sharp
      const sliding = target !== null || !!(finger && moved), now = `${sliding}${wrap(x)}`;
      if (now === shown) return;
      shown = now; quotesView.classList.toggle('is-sliding', sliding);
      track.style.transform = sliding ? `translate3d(${-wrap(x)}px,0,0)` : ''; track.style.left = sliding || !x ? '' : `${-x}px`;
    };
    [quotesView, ...sides].forEach(el => {
      el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
      el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hover = false; left = Math.max(left, 2500); } }); // never slides off the moment the mouse leaves
    });
    // round arrows on either side: one quote back or forward (they move like the WhatsApp button)
    sides.forEach(b => b.addEventListener('click', () => { step(+b.dataset.dir); rest(); }));
    quotesView.addEventListener('focus', () => { if (focused()) goTo(nearest(x)); });
    quotesView.addEventListener('keydown', e => {
      const dir = { ArrowRight: 1, ArrowLeft: -1, Enter: 1, ' ': 1 }[e.key];
      if (dir) { e.preventDefault(); step(dir); rest(); }
    });
    quotesView.addEventListener('mousedown', e => { if (e.detail > 1) e.preventDefault(); }); // quick clicks don't highlight words
    let downX = 0;
    quotesView.addEventListener('pointerdown', e => {
      if (!e.isPrimary) return;
      moved = false; downX = e.clientX;
      if (e.pointerType !== 'mouse') { finger = { id: e.pointerId, from: x }; target = null; }
    });
    quotesView.addEventListener('pointermove', e => {
      if (e.buttons && Math.abs(e.clientX - downX) > 8) moved = true;
      if (finger && finger.id === e.pointerId && moved) x = finger.from - (e.clientX - downX);
    });
    const lift = e => {
      if (!finger || finger.id !== e.pointerId) return;
      const by = e.clientX - downX, from = finger.from; finger = null;
      if (e.type === 'pointerup' && moved) goTo(Math.abs(by) < 36 ? nearest(from) : beside(from, by < 0 ? 1 : -1)); else if (e.type === 'pointercancel') goTo(nearest(x));
      rest();
    };
    addEventListener('pointerup', lift); addEventListener('pointercancel', lift);
    quotesView.addEventListener('click', e => { if (moved) return; step(1); rest(); });
    new ResizeObserver(measure).observe(track); cards.forEach(c => new ResizeObserver(measure).observe(c));
    measure();
  }

  /* Picture drift: each photo is a little taller than its frame and moves slightly slower than the page.
     Only pictures on screen are touched, and only while the page is moving. --d is used in style.css (.drift). */
  const driftFrames = reduced ? [] : $$('.card .loop, .vcard__pic, .skills__media, .still, .snap__pic');
  let driftY = scrollY, driftStale = true;
  const driftIO = new IntersectionObserver(es => { es.forEach(e => (e.target._seen = e.isIntersecting)); driftStale = true; }, { root: document, rootMargin: '80px 0px' });
  driftFrames.forEach(el => { el.classList.add('drift'); driftIO.observe(el); });
  new ResizeObserver(() => (driftStale = true)).observe(document.body); // the window or the page changed size
  function measureDrift(y, vh, dt) {
    const gap = y - driftY;
    if (!driftStale && Math.abs(gap) < .3) return [];
    driftStale = false;
    driftY = Math.abs(gap) > vh || Math.abs(gap) < .3 ? y : driftY + gap * (1 - Math.pow(.82, dt || 1)); // follows the scroll softly
    const moves = [];
    driftFrames.forEach(el => {
      if (!el._seen) return;
      const r = el.getBoundingClientRect(); if (!r.height) return;
      const n = clamp((r.top + r.height / 2 + y - driftY - vh / 2) / ((vh + r.height) / 2), -1, 1);
      const d = (-n * 4.5).toFixed(2); if (d !== el._d) moves.push([el, d]);
    });
    return moves;
  }
  const wordOpacity = aboutWords.map(() => -1);
  let heroX = 0, lastMx = null, lastHeroY = -1, lastLit = -1, lastNow = 0;
  // remembered instead of read every frame: reading them makes the browser measure the whole page again
  let pageY = scrollY, winH = innerHeight, winW = innerWidth;
  addEventListener('scroll', () => (pageY = scrollY), { passive: true });
  addEventListener('resize', () => { pageY = scrollY; winH = innerHeight; winW = innerWidth; });
  function onFrame(now) {
    const y = pageY, vh = winH;
    velocity = lerp(velocity, clamp(y - lastY, -80, 80), .1); lastY = y;
    const dt = clamp((now - lastNow) / 16.7, 0, 3); lastNow = now;
    const moves = measureDrift(y, vh, dt); // read first, change at the end
    if (currentView === 'home') driftQuotes(dt, now);
    if (!reduced) {
      if (Math.abs(mouse.x - cur.x) + Math.abs(mouse.y - cur.y) > .3) {
        cur.x = lerp(cur.x, mouse.x, .25); cur.y = lerp(cur.y, mouse.y, .25);
        cursor.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      }
      if (currentView === 'home') {
        if (heroMedia && onScreen.get(heroMedia)) {
          heroX += ((mouse.x / winW - .5) * 12 - heroX) * .08;
          const mx = Math.round(heroX * 50) / 50;
          if (mx !== lastMx || y !== lastHeroY) {
            lastMx = mx; lastHeroY = y;
            heroMedia.style.transform = `translate3d(${-mx}px, ${y * .25}px, 0) scale(${1.05 + y / vh * .05})`;
          }
        }
        if (marquee && marqueeWidth && onScreen.get(marquee)) {
          marqueeX = (marqueeX - (.9 + Math.abs(velocity) * .4) * dt) % marqueeWidth;
          marquee.style.transform = `translate3d(${marqueeX}px,0,0) skewX(${clamp(-velocity * .4, -8, 8)}deg)`;
        }
        if (aboutText && onScreen.get(aboutText)) {
          const r = aboutText.getBoundingClientRect();
          const p = clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1);
          const lit = Math.round(p * aboutWords.length * 1.6 * 4) / 4;
          if (lit !== lastLit) {
            lastLit = lit;
            aboutWords.forEach((w, i) => {
              const o = Math.round(clamp(lit - i, .22, 1) * 20) / 20;
              if (o !== wordOpacity[i]) { wordOpacity[i] = o; w.style.setProperty('--o', o); }
            });
          }
        }
      }
    }
    moves.forEach(([el, d]) => { el._d = d; el.style.setProperty('--d', d + '%'); });
    requestAnimationFrame(onFrame);
  }

  /* ---------- 13b. Light / dark theme toggle (remembered per visitor) ---------- */
  const themeBtn = $('#themeBtn');
  const syncThemeBtn = () => {
    const light = document.documentElement.dataset.mode === 'light';
    themeBtn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeBtn.setAttribute('aria-pressed', light);
  };
  let themeTimer = 0;
  themeBtn.addEventListener('click', () => {
    const light = document.documentElement.dataset.mode !== 'light';
    const flip = () => {
      if (light) document.documentElement.dataset.mode = 'light'; else delete document.documentElement.dataset.mode;
      syncThemeBtn();
    };
    try { localStorage.setItem('dhruv-theme', light ? 'light' : 'dark'); } catch (e) {}
    document.documentElement.classList.add('theme-fade');
    flip();
    clearTimeout(themeTimer); themeTimer = setTimeout(() => document.documentElement.classList.remove('theme-fade'), 400);
    setTimeout(queueSelection, 0);
  });
  syncThemeBtn();

  /* ---------- 14. Selected text: one plain, flat highlight ----------
     It follows the mouse letter by letter. Normal text uses the browser's own highlight (css). In big titles the letters
     overlap, and the browser would cut them into two colours, so each title letter is its own piece (<l-t>, or .ch where
     the title is animated): a letter is either highlighted or not, and one flat block is drawn behind the chosen ones. */
  const SEL_WORDS = '.display > span, .display > em, .split, .story__title, .soon__title, .card__title, .roll, .reach__digits, .reach__unit';
  function cutLetters() {
    $$(SEL_WORDS).forEach(el => {
      if (el.matches('.split') || !el.getClientRects().length) return;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
      for (let n = walk.nextNode(); n; n = walk.nextNode()) if (n.data.trim() && !n.parentElement.closest('l-t, .roll__b')) texts.push(n);
      texts.forEach(n => n.replaceWith(...Array.from(n.data, ch => {
        if (!ch.trim()) return ch;
        const l = document.createElement('l-t'); l.textContent = ch; return l;
      })));
    });
  }
  // just before a selection can start (titles can change, so this runs each time; ones already cut are skipped)
  addEventListener('pointerdown', e => { if (!e.shiftKey) cutLetters(); }, { capture: true, passive: true });
  let selLetters = [];
  function markLetters(range) {
    const hit = [];
    if (range) $$(SEL_WORDS).forEach(el => {
      if (!range.intersectsNode(el) || !el.getClientRects().length || el.closest('.hero .eyebrow, button, .cta, .film-media__cta')) return;
      $$('l-t, .ch', el).forEach(l => {
        if (!range.intersectsNode(l)) return;
        const part = document.createRange(); part.selectNodeContents(l);
        if (range.compareBoundaryPoints(Range.START_TO_START, part) > 0) part.setStart(range.startContainer, range.startOffset);
        if (range.compareBoundaryPoints(Range.END_TO_END, part) < 0) part.setEnd(range.endContainer, range.endOffset);
        if (part.toString().trim()) hit.push(l);
      });
    });
    const now = new Set(hit);
    selLetters.forEach(l => { if (!now.has(l)) l.classList.remove('is-sel'); });
    hit.forEach(l => l.classList.add('is-sel'));
    selLetters = hit;
  }
  const letterBox = l => { const g = document.createRange(); g.selectNodeContents(l); return g.getBoundingClientRect(); };
  const SEL_HOSTS = '.display, .story__title, .soon__title, .card__title, .reach__num, .page-title, .hero__title, .split';
  let selBlocks = [], selFrame = 0;
  function drawSelection() {
    selFrame = 0;
    const sel = getSelection();
    markLetters(sel && sel.rangeCount && !sel.isCollapsed ? sel.getRangeAt(0) : null);
    // one group per title, one block per line of it
    const hosts = new Map();
    selLetters.forEach(l => {
      const host = l.closest(SEL_HOSTS) || l.closest(SEL_WORDS), box = letterBox(l);
      if (box.width < 1 || box.height < 1) return;
      if (!hosts.has(host)) hosts.set(host, []);
      hosts.get(host).push(box);
    });
    const next = [];
    hosts.forEach((rects, host) => {
      const lines = [];
      rects.sort((a, b) => a.top - b.top || a.left - b.left).forEach(r => {
        const l = lines.find(b => Math.min(b.bottom, r.bottom) - Math.max(b.top, r.top) > Math.min(b.bottom - b.top, r.height) * .5);
        if (l) { l.left = Math.min(l.left, r.left); l.right = Math.max(l.right, r.right); l.top = Math.min(l.top, r.top); l.bottom = Math.max(l.bottom, r.bottom); }
        else lines.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
      });
      // big letters have empty space above and below them: trim it so the block fits the words (tails of g, y… included)
      const tail = /[gjpqy]/.test(host.textContent);
      const rest = $$('l-t:not(.is-sel), .ch:not(.is-sel)', host).map(letterBox);
      lines.forEach(l => { const h = l.bottom - l.top, big = h > 80; l.top += h * (big ? .17 : .04); l.bottom -= h * (big ? (tail ? .02 : .13) : .04); 
        // a little breathing room at the ends of the title, none where the next letter isn't highlighted
        const by = rest.filter(b => Math.min(b.bottom, l.bottom) - Math.max(b.top, l.top) > h * .3);
        if (!by.some(b => b.left < l.left && l.left - b.right < h * .1)) l.left -= h * .03;
        if (!by.some(b => b.right > l.right && b.left - l.right < h * .1)) l.right += h * .06;
      });
      for (let i = 1; i < lines.length; i++) if (lines[i].top < lines[i - 1].bottom) lines[i].top = lines[i - 1].bottom = (lines[i].top + lines[i - 1].bottom) / 2;
      const o = host.getBoundingClientRect();
      // the big name sits close above the hero text: cut the block's corner out around that line, so it stays readable
      const under = host.closest('.hero__title') && $('.hero__offer');
      let cut = null;
      if (under) { const g = document.createRange(); g.selectNodeContents(under); cut = g.getClientRects()[0]; }
      lines.forEach(l => {
        const W = l.right - l.left, H = l.bottom - l.top;
        let css = `left:${l.left - o.left - host.clientLeft}px;top:${l.top - o.top - host.clientTop}px;width:${W}px;height:${H}px`;
        if (cut && cut.top + 1 < l.bottom && cut.right < l.right) { const x = cut.right + 14 - l.left, y = cut.top + 1 - l.top; css += `;clip-path:polygon(0 0,${W}px 0,${W}px ${H}px,${x}px ${H}px,${x}px ${y}px,0 ${y}px)`; }
        next.push([host, css]);
      });
    });
    selBlocks.filter(b => !next.some(n => n[0] === b.parentElement)).forEach(b => { b.parentElement?.classList.remove('sel-host'); });
    const old = selBlocks; selBlocks = [];
    next.forEach(([host, css]) => {
      const i = old.findIndex(b => b.parentElement === host);
      const el = i > -1 ? old.splice(i, 1)[0] : document.createElement('i');
      if (!el.parentElement) { el.className = 'sel-block'; el.setAttribute('aria-hidden', 'true'); host.classList.add('sel-host'); host.append(el); }
      el.style.cssText = css; selBlocks.push(el);
    });
    old.forEach(b => b.remove());
  }
  const queueSelection = () => { if (!selFrame) selFrame = requestAnimationFrame(drawSelection); };
  document.addEventListener('selectionchange', queueSelection);
  // no select-all: Ctrl+A / Cmd+A does nothing (still works inside text fields, if any are added)
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key || '').toLowerCase() === 'a' && !e.target.closest?.('input, textarea, [contenteditable]')) e.preventDefault();
  });
  addEventListener('resize', queueSelection);
  addEventListener('hashchange', () => setTimeout(queueSelection, 50));

  openFirst();
  requestAnimationFrame(onFrame);
})();
