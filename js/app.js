/* Creative City — лендинг бренд-платформы. Lenis + GSAP ScrollTrigger; 3D-фон в js/scene.js. Без сборки. */
(() => {
'use strict';
const D = window.CC_ORIGINAL || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = (n) => String(n).padStart(2, '0');
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const list = (k) => (D[k] || []).slice();
let off = false; try { off = localStorage.getItem('cc-motion') === 'off'; } catch (e) {}
const motion = !off && !!(window.gsap && window.ScrollTrigger);
const fine = matchMedia('(pointer:fine)').matches;
const BG = window.CCBG = window.CCBG || { s: 0, mx: .5, my: .5, paused: false, still: false };
BG.still = !motion;

/* ================= контент из платформы ================= */
const GLYPH = {
  'Рамка': '<path d="M8 32V8h24M168 8h24v24M192 128v24h-24M32 152H8v-24"/><rect x="24" y="22" width="152" height="116" rx="6"/><path d="M38 124l40-44 30 30 22-20 34 34"/><circle cx="136" cy="54" r="12"/>',
  'Гигантизм': '<rect x="62" y="6" width="132" height="102" rx="6"/><path d="M76 22h104M76 92h60"/><path d="M128 108v38M100 146h56"/><circle cx="24" cy="112" r="6" class="b"/><path d="M24 120v18M15 128h18M24 138l-7 13M24 138l7 13"/>',
  'Пиксель': '<rect class=\"d\" x=\"9\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"35\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"61\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"87\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"113\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"139\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"165\" y=\"2\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"9\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"35\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"61\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"87\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"113\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"139\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"165\" y=\"28\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"9\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"35\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"61\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"87\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"113\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"139\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"165\" y=\"54\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"9\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"35\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"61\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"87\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"113\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"139\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"165\" y=\"80\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"9\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"35\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"61\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"87\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"113\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"139\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"165\" y=\"106\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"9\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"35\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"61\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"f px\" x=\"87\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"113\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"139\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/><rect class=\"d\" x=\"165\" y=\"132\" width=\"22\" height=\"22\" rx=\"3\"/>',
  'Миниатюрный город': '<path d="M4 154h192"/><rect x="14" y="98" width="28" height="56"/><rect x="48" y="58" width="34" height="96"/><rect x="88" y="82" width="26" height="72"/><rect x="120" y="30" width="34" height="124"/><rect x="160" y="90" width="26" height="64"/><path d="M58 74h14M58 90h14M58 106h14M130 46h14M130 62h14M130 78h14M130 94h14M22 112h12M96 98h10M168 106h10"/>',
  'Знак': '<ellipse cx="100" cy="150" rx="44" ry="7" class="d"/><path d="M100 146s-48-52-48-90a48 48 0 0 1 96 0c0 38-48 90-48 90z"/><circle cx="100" cy="56" r="17"/><circle cx="100" cy="56" r="6" class="b"/>',
  'Импульс': '<circle cx="100" cy="80" r="10" class="b"/><path d="M78 58a32 32 0 0 0 0 44M122 58a32 32 0 0 1 0 44M60 38a60 60 0 0 0 0 84M140 38a60 60 0 0 1 0 84M42 18a88 88 0 0 0 0 124M158 18a88 88 0 0 1 0 124"/>'
};
function buildAnchors() {
  const track = $('#anchorsTrack');
  list('Якоря').forEach((a, i, arr) => {
    const el = document.createElement('article');
    el.className = 'apanel';
    el.innerHTML = `<div class="apanel__top"><span>${pad2(i + 1)} / ${pad2(arr.length)}</span><span>якорь</span></div>
      <div class="apanel__art"><svg viewBox="-8 -8 216 176" role="img" aria-label="Иллюстрация якоря «${esc(a)}»">${GLYPH[a] || '<rect x="30" y="20" width="140" height="120" rx="8"/>'}</svg></div>
      <h3 class="apanel__name">${esc(a)}</h3>`;
    track.appendChild(el);
  });
}
function buildCore() {
  const ring = $('#ring'), st = ['vcard--glossy', 'vcard--glass', 'vcard--paper'];
  list('Ядро ценностей').forEach((v, i) => {
    const c = document.createElement('div');
    c.className = 'vcard ' + st[i % 3];
    c.innerHTML = `<span class="mono">${pad2(i + 1)} / 10</span><b>${esc(v)}</b>`;
    ring.appendChild(c);
  });
}
function buildScales() {
  const box = $('#scales');
  list('Характер').forEach((x) => {
    const m = x.match(/^(.+?)\s+(\d+)%\s*\/\s*(.+?)\s+(\d+)%$/); if (!m) return;
    const l = +m[2], r = +m[4];
    const el = document.createElement('div');
    el.className = 'sc'; el.dataset.r = r;
    el.innerHTML = `<span class="sc__w ${l >= r ? 'is-on' : ''}">${esc(m[1])}<span class="sc__n">${l}%</span></span>
      <span class="sc__w sc__w--r ${r > l ? 'is-on' : ''}"><span class="sc__n">${r}%</span>${esc(m[3])}</span>
      <div class="sc__meter" role="img" aria-label="${esc(m[1])} ${l}%, ${esc(m[3])} ${r}%">${'<i></i>'.repeat(20)}</div>`;
    box.appendChild(el);
  });
}
function buildVoice() {
  const all = list('Речевые якоря'), rows = 3, box = $('#voiceRows');
  for (let r = 0; r < rows; r++) {
    const part = all.filter((_, i) => i % rows === r);
    const row = document.createElement('div');
    row.className = 'vrow';
    row.innerHTML = [...part, ...part].map((x) => `<span>${esc(x.replace(/\.$/, ''))}</span><i></i>`).join('');
    if (r) row.setAttribute('aria-hidden', 'true');
    box.appendChild(row);
  }
}
function buildAnti() {
  const x = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const tiles = list('Анти-ДНК — рабочие правила').map((t, i) => `<li class="at"><svg class="at__line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 102L102 -2" pathLength="1"/></svg><div class="at__top"><span>${pad2(i + 1)}</span><span class="at__x">${x}</span></div><p class="at__t"><span>${esc(t)}</span></p></li>`);
  tiles.push(`<li class="at at--filter"><div class="at__top"><span>фильтр идей</span><span>✓</span></div><p class="at__t">Одна мысль и коммерческая задача. Понятно без звука. Без неподтверждённых обещаний и искажений логотипа.</p></li>`);
  $('#antiList').innerHTML = tiles.join('');
}
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
          else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s); }
        });
        n.replaceWith(frag);
      } else walk(n);
    });
  };
  walk(el);
}

/* ================= ядро: кольцо → сетка ================= */
const core = { p: motion ? 0 : 1, mouse: 0 };
function renderCore() {
  const ring = $('#ring'); if (!ring) return;
  const cards = ring.children, N = cards.length, vw = innerWidth, vh = innerHeight;
  const cols = vw < 700 ? 3 : 5, rows = Math.ceil(N / cols);
  const cw = Math.min(196, (vw * .84) / (cols * 1.14), (vh * .58) / (rows * 1.32 * 1.1));
  ring.style.setProperty('--cw', cw + 'px');
  const R = cw * (vw < 700 ? 1.9 : 2.5);
  const p = core.p, spin = clamp01(p / .45) * 250, m = ease(clamp01((p - .42) / .36)), lift = ease(clamp01((p - .88) / .12));
  const head = $('.core__head'); if (head) { head.style.opacity = 1 - .85 * m; head.style.transform = `translateY(${-m * 60}px)`; }
  ring.style.transform = `rotateX(${lerp(-14, 6, m)}deg) rotateY(${core.mouse * 10 * m}deg)`;
  for (let i = 0; i < N; i++) {
    let a = (i * 360 / N + spin) % 360; if (a > 180) a -= 360;
    const ar = a * Math.PI / 180, rx = Math.sin(ar) * R, rz = Math.cos(ar) * R - R * .35;
    const col = i % cols, row = Math.floor(i / cols);
    const gx = (col - (cols - 1) / 2) * cw * 1.14, gy = (row - (rows - 1) / 2) * cw * 1.32 * 1.1;
    const x = lerp(rx, gx, m), y = lerp(0, gy, m) - lift * (30 + col * 24), z = lerp(rz, 0, m) + lift * 70 * (i % 2 ? 1 : -1);
    cards[i].style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${lerp(a, 0, m).toFixed(2)}deg)`;
  }
}

/* ================= связь прокрутки с 3D-сценой ================= */
const SECTIONS = $$('main > .s');
const COVERED = { anchors: [0, 1], frame: [.3, 1], char: [0, 1], anti: [0, 1] };
function updateScene() {
  const mid = innerHeight * .5;
  let s = 0, paused = false;
  SECTIONS.forEach((sec, i) => {
    const r = sec.getBoundingClientRect();
    if (r.top <= mid && r.bottom > mid) s = i + clamp01((mid - r.top) / r.height);
    const c = COVERED[sec.id];
    if (c && r.top <= 0 && r.bottom >= innerHeight) { const lp = -r.top / Math.max(1, r.height - innerHeight); if (lp >= c[0] && lp <= c[1]) paused = true; }
  });
  BG.s = s; BG.y = (window.scrollY || 0) / innerHeight; BG.paused = paused; BG.active = performance.now();
}

/* ================= заставка ================= */
function runLoader(done) {
  const L = $('#loader');
  let seen = false; try { seen = sessionStorage.getItem('cc-seen') === '1'; sessionStorage.setItem('cc-seen', '1'); } catch (e) {}
  if (!motion || seen) { L.remove(); done(); return; }
  document.documentElement.classList.add('loading');
  const n = $('#loaderN'), bar = $('#loaderBar'), o = { v: 0 };
  gsap.to(o, { v: 100, duration: .9, ease: 'power2.inOut', onUpdate: () => { n.textContent = String(Math.round(o.v)).padStart(3, '0'); bar.style.transform = `scaleX(${o.v / 100})`; },
    onComplete: () => {
      gsap.to(L, { clipPath: 'inset(0 0 100% 0)', duration: .85, ease: 'expo.inOut', onComplete: () => { L.remove(); document.documentElement.classList.remove('loading'); } });
      setTimeout(done, 250);
    } });
}

/* ================= сцены прокрутки ================= */
let lenis = null;
function scenes() {
  gsap.registerPlugin(ScrollTrigger);
  lenis = window.Lenis ? new Lenis({ lerp: .085, smoothWheel: true }) : null;
  if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => { gsap.set('#bar', { scaleX: s.progress }); updateScene(); } });
  SECTIONS.forEach((sec, i) => ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => { if (s.isActive) { $('#whereN').textContent = pad2(Math.min(9, i + 1)); $('#whereT').textContent = sec.dataset.label; } } }));
  $$('[data-theme="light"]').forEach((sec) => ScrollTrigger.create({ trigger: sec, start: 'top 60px', end: 'bottom 60px', onToggle: (s) => $('.top').classList.toggle('on-light', s.isActive) }));

  // 01 обложка: выход — строки разъезжаются, теряют резкость; 3D-капсулы остаются
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1 } })
    .to('.hero .kicker, .hero__aside', { y: -40, opacity: 0, duration: .3, ease: 'power1.in' }, .15)
    .to('.hero__line:nth-child(1) > span', { xPercent: -38, filter: 'blur(14px)', opacity: 0, duration: .85, ease: 'power2.in' }, .15)
    .to('.hero__line:nth-child(2) > span', { xPercent: 28, filter: 'blur(14px)', opacity: 0, duration: .85, ease: 'power2.in' }, .2)
    .to('.hero__line:nth-child(3) > span', { xPercent: -22, filter: 'blur(14px)', opacity: 0, duration: .85, ease: 'power2.in' }, .25);

  // 02 миссия: слова проявляются, ключевые загораются синим
  const words = $$('#missionText .w');
  gsap.timeline({ scrollTrigger: { trigger: '.mission', start: 'top 70%', end: 'bottom bottom', scrub: .6 } })
    .from('#missionText', { y: 90, duration: .25 }, 0)
    .to(words, { opacity: 1, duration: .1, stagger: .055, ease: 'none' }, .05);
  ScrollTrigger.create({ trigger: '.mission', start: 'top top', end: 'bottom bottom', onUpdate: (s) => { $$('#missionText b .w').forEach((w, i, arr) => w.classList.toggle('is-blue', s.progress > .3 + i * (.45 / arr.length))); } });
  gsap.to('.mission__pin', { opacity: 0, y: -60, ease: 'power1.in', scrollTrigger: { trigger: '.mission', start: 'bottom 95%', end: 'bottom 45%', scrub: true } });

  // 03 ядро
  ScrollTrigger.create({ trigger: '.core', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { core.p = s.progress; renderCore(); } });
  gsap.from('.core__head', { y: 70, opacity: 0, scrollTrigger: { trigger: '.core', start: 'top 75%', end: 'top 15%', scrub: 1 } });
  gsap.from('#ring', { scale: .55, opacity: 0, scrollTrigger: { trigger: '.core', start: 'top 80%', end: 'top top', scrub: 1 } });

  // 04 якоря
  gsap.fromTo('.anchors', { clipPath: 'inset(16% 12% 16% 12% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.anchors', start: 'top bottom', end: 'top top', scrub: true } });
  const track = $('#anchorsTrack');
  const horiz = gsap.to(track, { x: () => -(track.scrollWidth - innerWidth + innerWidth * .06), ease: 'none', scrollTrigger: { trigger: '.anchors', start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } });
  $$('.apanel').forEach((pnl) => {
    const lines = $$('svg :not(.f):not(.b)', pnl), fills = $$('svg .f, svg .b', pnl);
    lines.forEach((s) => { s.setAttribute('pathLength', '1'); s.style.strokeDasharray = '1'; s.style.strokeDashoffset = '1'; });
    const st = { trigger: pnl, containerAnimation: horiz, start: 'left 92%', end: 'center 62%', scrub: true };
    gsap.to(lines, { strokeDashoffset: 0, ease: 'none', stagger: .04, scrollTrigger: st });
    if (fills.length) gsap.from(fills, { opacity: 0, scale: .4, transformOrigin: 'center', transformBox: 'fill-box', ease: 'back.out(2)', stagger: .02, scrollTrigger: st });
    gsap.fromTo(pnl, { rotation: 4, y: 70, scale: .9 }, { rotation: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: pnl, containerAnimation: horiz, start: 'left right', end: 'center center', scrub: true } });
    gsap.from($('.apanel__name', pnl), { xPercent: 25, opacity: 0, ease: 'none', scrollTrigger: { trigger: pnl, containerAnimation: horiz, start: 'left 85%', end: 'center 60%', scrub: true } });
  });

  // 05 город: окно раскрывается в фото, слова уходят до раскрытия
  const imgs = $$('#frameWin img'), cap = $('#frameCap');
  gsap.set(imgs.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
  const ft = gsap.timeline({ scrollTrigger: { trigger: '.frame', start: 'top top', end: 'bottom bottom', scrub: 1, onUpdate: (s) => {
    const i = s.progress < .4 ? 0 : Math.min(imgs.length - 1, 1 + Math.floor((s.progress - .4) / (.6 / (imgs.length - 1))));
    const txt = s.progress < .14 ? 'реальные конструкции creative city' : imgs[i].dataset.cap;
    if (cap.textContent !== txt) cap.textContent = txt;
  } } });
  ft.to('.frame__w:first-child', { yPercent: -120, opacity: 0, duration: .12, ease: 'power2.in' }, .06).to('.frame__w--thin', { yPercent: 120, opacity: 0, duration: .12, ease: 'power2.in' }, .06)
    .fromTo('#frameWin', { clipPath: 'inset(32% 36% 32% 36% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: .3, ease: 'power2.inOut' }, .1)
    .fromTo(imgs[0], { scale: 1.25, xPercent: -22 }, { scale: 1, xPercent: 0, duration: .36, ease: 'power2.inOut' }, .1);
  imgs.slice(1).forEach((im, i) => {
    ft.to(im, { clipPath: 'inset(0% 0% 0% 0%)', duration: .18, ease: 'power3.inOut' }, .44 + i * .19)
      .fromTo(im, { scale: 1.3 }, { scale: 1, duration: .24, ease: 'power2.out' }, .44 + i * .19);
  });

  // 06 характер
  gsap.from('.char__head', { y: 90, opacity: 0, scrollTrigger: { trigger: '.char', start: 'top 85%', end: 'top 30%', scrub: 1 } });
  $$('.sc').forEach((sc) => {
    const cells = $$('.sc__meter i', sc), nl = 20 - Math.round(+sc.dataset.r / 5);
    ScrollTrigger.create({ trigger: sc, start: 'top 92%', end: 'top 55%', onUpdate: (s) => lightMeter(cells, nl, s.progress), onLeave: () => lightMeter(cells, nl, 1), onLeaveBack: () => lightMeter(cells, nl, 0) });
    gsap.from(sc, { opacity: .2, y: 30, ease: 'none', scrollTrigger: { trigger: sc, start: 'top 95%', end: 'top 70%', scrub: 1 } });
  });

  // 07 голос
  const rows = $$('.vrow'), skewTo = rows.map((r) => gsap.quickTo(r, 'skewX', { duration: .5, ease: 'power3' }));
  rows.forEach((row, i) => gsap.fromTo(row, { xPercent: i % 2 ? -40 : -5 }, { xPercent: i % 2 ? -5 : -40, ease: 'none', scrollTrigger: { trigger: '.voice', start: 'top bottom', end: 'bottom top', scrub: 1 } }));
  ScrollTrigger.create({ trigger: '.voice', start: 'top bottom', end: 'bottom top', onUpdate: (s) => { const v = gsap.utils.clamp(-5, 5, s.getVelocity() / -500); skewTo.forEach((q) => q(v)); } });

  // 08 анти
  const tiles = $$('#antiList .at');
  gsap.from(tiles, { y: 70, opacity: 0, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.anti__grid', start: 'top 90%', end: 'top 45%', scrub: 1 } });
  $$('#antiList .at:not(.at--filter)').forEach((t) => {
    const p = $('.at__line path', t); p.style.strokeDasharray = '1'; p.style.strokeDashoffset = '1';
    gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 80%', end: 'top 45%', scrub: 1 } }).to(p, { strokeDashoffset: 0, ease: 'none' }, 0).to(t, { '--k': 1, ease: 'power2.inOut' }, .2);
  });

  // 09 лаборатория
  gsap.from('.reel', { y: 60, opacity: 0, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: '.reels', start: 'top 92%', end: 'top 62%', scrub: 1 } });

  // финал
  gsap.timeline({ scrollTrigger: { trigger: '.final__track', start: 'top bottom', end: 'bottom bottom', scrub: 1 } })
    .fromTo('.fw--1', { xPercent: -30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power3.out', duration: .35 }, 0)
    .fromTo('.fw--2', { xPercent: 30, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power3.out', duration: .35 }, .05)
    .fromTo('#slabFloat', { yPercent: 130, rotation: -7, scale: .86 }, { yPercent: 0, rotation: 0, scale: 1, ease: 'power2.out', duration: 1 }, 0);

  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis ? lenis.scrollTo(t, { duration: 2 }) : t.scrollIntoView(); } }));
  addEventListener('resize', renderCore);
}
function lightMeter(cells, nl, p = 1) { const L = cells.length, a = Math.round(nl * p), b = Math.round((L - nl) * p); cells.forEach((c, i) => { c.className = i < a ? 'l' : i >= L - b ? 'r' : ''; }); }
function heroIntro() {
  if (!motion) return;
  gsap.from('.hero__line > span', { yPercent: 110, duration: 1.5, stagger: .12, ease: 'expo.out' });
  gsap.from('.hero .kicker, .hero__aside', { y: 24, opacity: 0, duration: 1.2, delay: .6, stagger: .1, ease: 'power3.out' });
}

/* ================= Creative Lab ================= */
const POOLS = [['Инфоповод', 'Внешние инфоповоды'], ['Ценность', 'Библиотека ценностей'], ['Якорь', 'Якоря'], ['Механика', 'Механики — рабочая библиотека'], ['Сообщение', 'Речевые якоря']];
const lab = POOLS.map(([, k], i) => ({ a: list(k), i: [32, 9, 1, 8, 24][i] }));
const curv = (p) => lab[p].a[lab[p].i % lab[p].a.length] || '';
const brief = () => `Разработай 5 концепций Creative City.
Инфоповод: ${curv(0)} · Ценность: ${curv(1)} · Якорь: ${curv(2)} · Механика: ${curv(3)}
Сообщение: ${curv(4)}
Правила: ${list('Видео — рабочие правила').join(' ')}
Фильтр: ${list('Фильтр идей — рабочие правила').join(' ')}
Для каждой идеи: визуальная метафора, сценарий, текст, проверка ограничений.`;
function buildLab() {
  $('#reels').innerHTML = POOLS.map(([k], p) => `<button class="reel glass ${p === 2 ? 'reel--hot' : ''}" type="button" data-p="${p}" aria-label="${k}: сменить"><span class="reel__k"><b>${pad2(p + 1)}</b><span>${k} · ${lab[p].a.length}</span></span><span class="reel__v" id="rv${p}">${esc(curv(p))}</span><span class="reel__hint">сменить</span></button>`).join('');
  $('#brief').textContent = brief();
  $('#briefCount').textContent = lab.reduce((n, x) => n * x.a.length, 1).toLocaleString('ru') + ' комбинаций';
  const spin = (p, delay = 0) => setTimeout(() => {
    const btn = $(`.reel[data-p="${p}"]`), v = $('#rv' + p);
    if (!motion) { lab[p].i = Math.floor(Math.random() * lab[p].a.length); v.textContent = curv(p); $('#brief').textContent = brief(); return; }
    btn.classList.add('is-spin'); let n = 0; const steps = 10 + Math.floor(Math.random() * 6);
    const t = setInterval(() => {
      lab[p].i = Math.floor(Math.random() * lab[p].a.length); v.textContent = curv(p);
      if (++n >= steps) { clearInterval(t); btn.classList.remove('is-spin'); $('#brief').textContent = brief(); gsap.fromTo(v, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: 'back.out(2)' }); }
    }, 55);
  }, delay);
  $('#reels').addEventListener('click', (e) => { const b = e.target.closest('.reel'); if (b) spin(+b.dataset.p); });
  $('#spinAll').addEventListener('click', () => POOLS.forEach((_, p) => spin(p, p * 120)));
  $('#copyBrief').addEventListener('click', () => {
    const msg = $('#labMsg'), txt = $('#brief').textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => { msg.textContent = 'бриф скопирован'; }, () => { msg.textContent = 'выделите текст брифа и скопируйте'; });
    setTimeout(() => { msg.textContent = ''; }, 3000);
  });
}

/* ================= тактильность: курсор, блики стекла, наклон ================= */
function initPointer() {
  addEventListener('pointermove', (e) => {
    BG.mx = e.clientX / innerWidth; BG.my = 1 - e.clientY / innerHeight; if (BG.redraw && BG.still) BG.redraw();
    core.mouse = (BG.mx - .5) * 2; if (core.p > .5) renderCore();
    const g = e.target.closest && e.target.closest('.glass');
    if (g) { const r = g.getBoundingClientRect(); g.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100) + '%'); g.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100) + '%'); }
    BG.active = performance.now();
    const slab = motion && document.getElementById('slab');
    if (slab) { const r = slab.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) { const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight; slab.style.transform = `perspective(1200px) rotateY(${(dx * 14).toFixed(2)}deg) rotateX(${(-dy * 14).toFixed(2)}deg)`; } }
  }, { passive: true });
  if (!fine || !motion) return;
  document.documentElement.classList.add('has-cursor');
  const cur = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; }, { passive: true });
  const loop = () => { rx = lerp(rx, x, .16); ry = lerp(ry, y, .16); dot.style.transform = `translate(${x - 3}px,${y - 3}px)`; const s = ring.offsetWidth / 2; ring.style.transform = `translate(${rx - s}px,${ry - s}px)`; requestAnimationFrame(loop); };
  loop();
  document.addEventListener('pointerover', (e) => cur.classList.toggle('is-hover', !!e.target.closest('a,button,.reel')));
}

/* ================= кнопка анимации ================= */
function initMotionToggle() {
  const b = $('#motionToggle');
  b.textContent = off ? 'Включить анимацию' : 'Отключить анимацию';
  b.setAttribute('aria-pressed', String(off));
  b.setAttribute('aria-label', b.textContent);
  b.addEventListener('click', () => { try { off ? localStorage.removeItem('cc-motion') : localStorage.setItem('cc-motion', 'off'); } catch (e) {} location.reload(); });
}

/* ================= старт ================= */
initMotionToggle();
buildCore(); buildAnchors(); buildScales(); buildVoice(); buildAnti(); buildLab();
splitWords($('#missionText'));
if (motion) { scenes(); runLoader(heroIntro); }
else {
  document.documentElement.classList.add('no-motion');
  runLoader(() => {});
  $$('.sc').forEach((sc) => lightMeter($$('.sc__meter i', sc), 20 - Math.round(+sc.dataset.r / 5)));
  $$('#antiList .at').forEach((li) => li.style.setProperty('--k', 1));
  $$('#missionText b .w').forEach((w) => w.classList.add('is-blue'));
  addEventListener('scroll', updateScene, { passive: true });
  $$('[data-theme="light"]').forEach((sec) => { const io = new IntersectionObserver(([en]) => $('.top').classList.toggle('on-light', en.isIntersecting), { rootMargin: '-60px 0px -90% 0px' }); io.observe(sec); });
}
renderCore(); updateScene();
initPointer();
})();
