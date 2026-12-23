'use strict';
{
  const $ = (id) => document.getElementById(id);
  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };
  const icon = (name) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    const use = document.createElementNS(ns, 'use');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', `#i-${name}`);
    svg.append(use);
    return svg;
  };
  const out = { target: '_blank', rel: 'noopener' };
  const store = 'https://augustlr.beatstars.com';
  const secs = (t) => t.split(':').reduce((m, s) => m * 60 + +s, 0);

  /* Links, kits and records */
  for (const ul of document.querySelectorAll('[data-social]')) {
    const rows = ul.dataset.social === 'rows';
    ul.append(...SOCIAL.map((s) => {
      const a = make('a', { href: s.url, ...out }, icon(s.icon));
      if (rows) a.append(s.name, make('span', { textContent: s.note }));
      else a.setAttribute('aria-label', s.name);
      return make('li', {}, a);
    }));
  }
  $('kitList').append(...KITS.map((k) =>
    make('li', {}, make('a', { href: `${store}/sound-kits/${k.path}`, ...out }, make('span', { textContent: k.name }), make('span', { textContent: k.price })))));
  $('recordList').append(...RECORDS.map((r) => {
    const f = make('iframe', { title: `${r.title} by ${r.artist} on Spotify`, loading: 'lazy', allow: 'encrypted-media; clipboard-write; fullscreen' });
    f.src = `https://open.spotify.com/embed/track/${r.spotify}?theme=0`;
    return make('figure', {}, f, make('figcaption', {}, make('b', { textContent: r.artist }), `, ${r.album}, ${r.year}`));
  }));

  /* Beat list */
  let live = BEATS[0];
  let sort = 'new';
  const rows = new Map(BEATS.map((b) => {
    const pick = make('button', { type: 'button', className: 'pick' },
      make('b', { textContent: b.title }),
      make('span', { className: 'like', textContent: b.like.join(', ') }),
      make('span', { className: 'num', textContent: `${b.bpm} BPM` }),
      make('span', { className: 'num', textContent: b.time.replace(/^0/, '') }));
    pick.addEventListener('click', () => choose(b, true));
    const buy = make('a', { className: 'buy', href: `${store}/beat/${b.path}`, textContent: 'Buy', ...out });
    buy.setAttribute('aria-label', `Buy ${b.title} on BeatStars`);
    return [b, make('li', {}, pick, buy)];
  }));

  function showList() {
    const q = $('find').value.trim().toLowerCase();
    const hits = BEATS.filter((b) => `${b.title} ${b.like.join(' ')} ${b.bpm}`.toLowerCase().includes(q));
    if (sort === 'bpm') hits.sort((a, b) => a.bpm - b.bpm);
    if (sort === 'az') hits.sort((a, b) => a.title.localeCompare(b.title));
    $('list').replaceChildren(...hits.map((b) => rows.get(b)));
    $('none').hidden = hits.length > 0;
  }
  $('find').addEventListener('input', showList);
  for (const btn of document.querySelectorAll('[data-sort]')) {
    btn.addEventListener('click', () => {
      sort = btn.dataset.sort;
      for (const o of document.querySelectorAll('[data-sort]')) o.setAttribute('aria-pressed', String(o === btn));
      showList();
    });
  }

  /* The full BeatStars store, once its number is in data.js */
  const hasStore = /^\d+$/.test(BLAZE_STORE_ID);
  const trackId = (beat) => beat.path.match(/\d+$/)[0];
  // A fresh frame each time, so picking beats adds no steps to the Back button.
  function openStore(beat) {
    const f = make('iframe', { title: 'Beats By Young Cutta store on BeatStars', allow: 'autoplay; encrypted-media; payment', loading: beat ? 'eager' : 'lazy' });
    f.src = `https://player.beatstars.com/?storeId=${BLAZE_STORE_ID}${beat ? `&trackId=${trackId(beat)}` : ''}`;
    // BeatStars keeps building its page for a few seconds after it has loaded.
    f.addEventListener('load', () => setTimeout(() => note.remove(), 4000));
    const note = make('p', { className: 'wait', textContent: beat ? `Loading ${beat.title}…` : 'Loading the store…' });
    $('store').replaceChildren(note, f);
  }
  if (hasStore) {
    openStore();
    $('store').hidden = false;
    for (const id of ['tools', 'list', 'playerBox']) $(id).hidden = true;
  }

  function choose(beat, reveal) {
    live = beat;
    for (const [b, li] of rows) {
      li.classList.toggle('on', b === beat);
      li.firstChild.setAttribute('aria-pressed', String(b === beat));
    }
    if (!hasStore) {
      const old = $('player');
      const next = old.cloneNode(false);
      next.src = `https://www.beatstars.com/embed/track/?id=${trackId(beat)}`;
      next.title = `BeatStars player: ${beat.title}`;
      old.replaceWith(next);
    } else if (reveal) openStore(beat);
    setRing($('liveRing'), beat, 0.006);
    setArm(beat);
    if (reveal) {
      const r = $(hasStore ? 'store' : 'playerBox').getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight) setTimeout(() => $('beats').scrollIntoView(), 80); // after the new frame is in, or it stops the scroll
    }
  }

  /* The record: each beat is one band, as wide as the beat is long */
  const OUTER = 0.955;
  const INNER = 0.4;
  const total = BEATS.reduce((n, b) => n + secs(b.time), 0);
  let edge = OUTER;
  for (const b of BEATS) {
    b.r1 = edge;
    edge -= (secs(b.time) / total) * (OUTER - INNER);
    b.r0 = edge;
  }

  function setRing(ring, b, width) {
    ring.setAttribute('r', width ? b.r0 : (b.r0 + b.r1) / 2);
    ring.setAttribute('stroke-width', width || b.r1 - b.r0 - 0.004);
  }

  const PIVOT = { x: 1.06, y: -0.74 };
  const ARM = 1.2;
  const reach = Math.hypot(PIVOT.x, PIVOT.y);
  for (const id of ['armBase', 'armCap']) {
    $(id).setAttribute('cx', PIVOT.x);
    $(id).setAttribute('cy', PIVOT.y);
  }
  function setArm(b) {
    const r = (b.r0 + b.r1) / 2;
    const toCentre = Math.atan2(-PIVOT.y, -PIVOT.x);
    const swing = Math.acos((reach ** 2 + ARM ** 2 - r ** 2) / (2 * reach * ARM));
    const deg = ((toCentre - swing) * 180) / Math.PI;
    $('armTurn').style.transform = `translate(${PIVOT.x}px, ${PIVOT.y}px) rotate(${deg}deg)`;
  }

  function seeded(text) {
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  const night = matchMedia('(prefers-color-scheme: dark)');
  function drawDisc(force) {
    const c = $('disc');
    const lift = night.matches ? 16 : 0;
    const size = Math.round(c.clientWidth * Math.min(devicePixelRatio || 1, 2));
    if (!size || (c.width === size && force !== true)) return;
    c.width = c.height = size;
    const g = c.getContext('2d');
    const R = size / 2;
    g.translate(R, R);
    g.fillStyle = night.matches ? '#141414' : '#070707';
    g.beginPath();
    g.arc(0, 0, R * 0.996, 0, 7);
    g.fill();
    const ring = (r, shade, w) => {
      g.strokeStyle = `rgb(${shade},${shade},${shade})`;
      g.lineWidth = w;
      g.beginPath();
      g.arc(0, 0, r, 0, 7);
      g.stroke();
    };
    ring(R * 0.988, night.matches ? 150 : 74, Math.max(1.5, R * 0.004));
    const step = Math.max(2, R / 260);
    for (const b of BEATS) {
      const rnd = seeded(b.title);
      let loud = 0.35;
      for (let r = b.r1 * R - step * 1.6; r > b.r0 * R + step * 1.6; r -= step) {
        if (rnd() < 0.16) loud = 0.15 + rnd() * 0.85;
        ring(r, Math.round(20 + lift + loud * 34 + rnd() * 10), step * 0.5);
      }
    }
    for (let r = INNER * R - step * 3; r > 0.35 * R; r -= step * 4) ring(r, 34 + lift, step * 0.5);
  }
  new ResizeObserver(() => drawDisc()).observe($('disc'));
  night.addEventListener('change', () => drawDisc(true));

  const deck = $('deck');
  const bandAt = (e) => {
    const box = deck.getBoundingClientRect();
    const r = Math.hypot(e.clientX - box.left - box.width / 2, e.clientY - box.top - box.height / 2) / (box.width / 2);
    return BEATS.find((b) => r <= b.r1 && r > b.r0);
  };
  deck.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const b = bandAt(e);
    const box = deck.getBoundingClientRect();
    deck.style.setProperty('--tilt', `${((e.clientX - box.left) / box.width - 0.5) * 26}deg`);
    $('tip').hidden = !b;
    deck.style.cursor = b ? 'pointer' : 'default';
    if (!b) return $('hoverRing').setAttribute('stroke-width', 0);
    setRing($('hoverRing'), b);
    $('tip').textContent = `${b.title}, ${b.bpm} BPM`;
    const x = Math.min(e.clientX - box.left + 16, innerWidth - box.left - $('tip').offsetWidth - 12);
    $('tip').style.transform = `translate(${x}px, ${e.clientY - box.top + 18}px)`;
  });
  deck.addEventListener('pointerleave', () => {
    $('tip').hidden = true;
    $('hoverRing').setAttribute('stroke-width', 0);
  });
  deck.addEventListener('click', (e) => {
    const b = bandAt(e);
    if (b) choose(b, true);
  });

  showList();
  choose(live, false);
}
