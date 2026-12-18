// BrandIt Studio: sign in (simulated), Library, Editor, Sets and Brands over the shared library.
// Everything is stored in this browser's localStorage, per account. Nothing is sent anywhere.
import { templates, categories, formats, palettes, fonts, pagerKinds, gradients, customGrad, shadeCss, hasPhoto, render, getTemplate, css, toSVG, toPNG, brandDefaults, DEFAULT_MARK, srcKey, ARROWS, arrowSvg, hasArrows, shadeHtml } from '../lib/brandit.js?v=58';
import Lenis from './vendor/lenis.mjs?v=1';


/* clean addresses: /studio/library instead of /studio/#/library. GitHub Pages serves 404.html for a deep link,
   which sends it here as ?r=library; old #/ links still work and are tidied on load. */
const APP_BASE = new URL('./', document.baseURI).pathname;
const curHash = () => { const p = location.pathname.startsWith(APP_BASE) ? location.pathname.slice(APP_BASE.length).replace(/\/+$/, '') : ''; return p ? '#/' + decodeURI(p) : ''; };
const appUrl = (h) => APP_BASE + String(h || '').replace(/^#?\/?/, '');
function go(h, replace = false) {
  const to = appUrl(h); if (to === location.pathname) return;
  const old = curHash(); history[replace ? 'replaceState' : 'pushState'](null, '', to);
  const ev = new Event('routechange'); ev.oldURL = old; ev.newURL = curHash(); dispatchEvent(ev);
}
{ const q = new URLSearchParams(location.search), r = q.get('r');
  if (r != null) { q.delete('r'); const rest = q.toString(); history.replaceState(null, '', appUrl(r) + (rest ? '?' + rest : '') + location.hash); }
  else if (location.hash.startsWith('#/')) history.replaceState(null, '', appUrl(location.hash) + location.search); }
let routeShown = curHash();
addEventListener('popstate', () => setTimeout(() => { const now = curHash(); if (now === routeShown) return; const ev = new Event('routechange'); ev.oldURL = routeShown; ev.newURL = now; dispatchEvent(ev); }, 0));
addEventListener('routechange', () => { routeShown = curHash(); });
// in-app links keep their #/ form in the markup; a plain click moves without reloading
addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest?.('a[href^="#/"]'); if (!a || a.target === '_blank') return;
  e.preventDefault(); go(a.getAttribute('href'));
});
const FONTS = '../fonts/';
document.getElementById('bi-css').textContent = css(FONTS);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rng = (attr, k, label, min, max, step, v) => `<label class="range"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" ${attr}="${k}"><em>${Math.round(((v - min) / (max - min)) * 100)}</em></label>`;
const BLENDS = [['normal', 'Normal'], ['multiply', 'Multiply'], ['screen', 'Screen'], ['overlay', 'Overlay'], ['soft-light', 'Soft light'], ['color', 'Colour'], ['luminosity', 'Luminosity']];
// the editor fills the window under the top bar; keep its height in step with the bar
const topH = () => { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--toph', t.offsetHeight + 'px'); };
addEventListener('resize', topH); addEventListener('routechange', topH); setTimeout(topH, 0);
if (document.querySelector('.top')) new ResizeObserver(topH).observe(document.querySelector('.top'));
// forms that only hold controls never navigate (no inline handlers, so the page can run under a strict CSP)
document.addEventListener('submit', (e) => { if (e.target.matches?.('[data-form], [data-kit], [data-pfs-form]')) e.preventDefault(); }, true);
/* Smooth wheel scrolling for the whole page (Lenis). Only for a mouse or trackpad: touch keeps the phone's own scrolling,
   and "reduce motion" keeps the browser's. Inner scroll areas (lists, menus, panels, the canvas) scroll on their own. */
const LENIS_SKIP = '.dd-list, [data-layers], .lib-sheet, .lf-body, .confirm, .mnote, .ed-pop, .xlist, textarea, select, .panel, .variants, .cv-scroll, [data-crop-frame], .hist-list, .pfs, .sheet, [data-lenis-prevent]';
let lenis = null;
try {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    lenis = new Lenis({ autoRaf: true, lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, anchors: false, allowNestedScroll: true, autoToggle: true, stopInertiaOnNavigate: true,
      prevent: (node) => !!node?.closest?.(LENIS_SKIP),
      // over a sideways slider (a pack's posts) an up/down wheel still scrolls the page smoothly; only a sideways swipe moves the slider
      virtualScroll: ({ event, deltaX, deltaY }) => !(event?.target?.closest?.('.pkv-track') && Math.abs(deltaX) > Math.abs(deltaY)) });
  }
} catch { lenis = null; }
// every scroll the app makes itself goes through here, so Lenis and the page never pull in two directions
function pageTo(y, smooth = false, done) {
  y = Math.max(0, Math.round(y));
  if (lenis) lenis.scrollTo(y, { immediate: !smooth, force: true, duration: smooth ? .8 : undefined, onComplete: done });
  else { scrollTo({ top: y, behavior: smooth ? 'smooth' : 'auto' }); if (done) smooth ? setTimeout(done, 600) : done(); }
}
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uid = () => (globalThis.crypto?.randomUUID ? crypto.randomUUID().replace(/-/g, '').slice(0, 9) : Math.random().toString(36).slice(2, 9));
const readFile = (file, as = 'dataURL') => new Promise((r, j) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = j; as === 'buffer' ? fr.readAsArrayBuffer(file) : fr.readAsDataURL(file); });

/* ---------------- sounds: short synthesised clicks, off with the speaker toggle ---------------- */
let actx = null, actxOut = null;
// every studio sound goes through one quiet master, so clicks stay soft
const sfxOut = () => { if (!actxOut) { actxOut = actx.createGain(); actxOut.gain.value = .38; actxOut.connect(actx.destination); } return actxOut; };
function pop() {
  if (state?.muted) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime;
    // two soft bubble pops, the second a little higher
    [[0, 520, 1250], [0.075, 760, 1700]].forEach(([d, f0, f1]) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t + d); o.frequency.exponentialRampToValueAtTime(f1, t + d + 0.05); g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.18, t + d + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.11); o.connect(g).connect(sfxOut()); o.start(t + d); o.stop(t + d + 0.13); });
  } catch { /* audio blocked */ }
}
function click(kind = 'tap') {
  if (kind !== 'nav' || state?.muted) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain(), f = actx.createBiquadFilter();
    const p = { tap: [1800, 0.035, 0.12], nav: [1100, 0.06, 0.16], key: [2600, 0.025, 0.08], ok: [880, 0.12, 0.12] }[kind] || [1500, 0.04, 0.1];
    o.type = kind === 'ok' ? 'sine' : 'square'; o.frequency.setValueAtTime(p[0], t); o.frequency.exponentialRampToValueAtTime(p[0] * 0.5, t + p[1]);
    f.type = 'bandpass'; f.frequency.value = p[0]; f.Q.value = 1.4;
    g.gain.setValueAtTime(p[2], t); g.gain.exponentialRampToValueAtTime(0.0001, t + p[1]);
    o.connect(f).connect(g).connect(sfxOut()); o.start(t); o.stop(t + p[1] + 0.02);
    if (kind === 'nav') { const n = actx.createBufferSource(), b = actx.createBuffer(1, 800, actx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; const ng = actx.createGain(); ng.gain.value = 0.08; n.buffer = b; n.connect(ng).connect(sfxOut()); n.start(t); }
  } catch { /* audio blocked */ }
}

/* ---------------- accounts (simulated, localStorage) ---------------- */
const LS = { users: 'brandit.users', session: 'brandit.session' };
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
async function hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('brandit:' + s)); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }

const newBrand = (o = {}) => ({ id: uid(), ...brandDefaults, logo: '', useLogo: true, colors: { bg: '#0b0b0b', ink: '#ffffff', accent: '#e8401c', g1: '#e8401c', g2: '#0b0b0b' }, fonts: { d: '', t: '', m: '' }, ...o });
const freshState = (name) => ({ name, tpl: 'mo-crosshair', format: 'portrait', custom: { w: 1080, h: 1350 }, libFormat: 'portrait', libPal: 'own', libCols: 2, cat: 'All', set: 'Launch week', setFormat: 'portrait', fields: {}, styles: {}, pal: {}, brands: [newBrand({ name: 'north.', short: 'NO' })], brand: null, userFonts: [], muted: false, fx: true, snap: true, rulers: true, mirror: true, guides: { v: [], h: [] }, myPalettes: [], projects: [{ id: uid(), name: 'My first series', posts: [] }], project: null, editing: null });
let user = null, state = null, image = null, picked = null;
// `image` is only the photo picked with "Preview with my photo" (it shows on every template);
// a photo that belongs to one template (a saved post, a pack post, one added in the editor) lives in tplImg and stays on that template
const tplImg = {};
const ownImg = (id) => tplImg[id] || image;
const slotImgs = {};
/* ---------------- showcase: random photos and colours on every refresh ---------------- */
// Photos from a folder the user picks, kept in IndexedDB in this browser only (never uploaded).
let pool = [], ownPool = false;
// Built-in showcase photos (shipped with the site) are used until the user loads their own folder.
let builtin = null;
let minePool = [], sportPool = [], tints = {}, safeSets = null;
async function loadMine() { try { const list = await (await fetch('photos/mine/manifest.json')).json(); minePool = list.map((n) => new URL('photos/mine/' + n, document.baseURI).href); } catch { minePool = []; } return minePool; }
// sport photos for the Sport templates (and now and then a bold photo, fashion or event poster); tints are each photo's average colour, shown while it loads
// Readable looks: for every template a handful of photo and colour pairs that were rendered and checked for text contrast
// in two formats beforehand (photos/safe.json). A shuffle or a refresh only ever picks from these, so no text lands on a photo of its own colour.
async function loadSafe() { try { safeSets = await (await fetch('photos/safe.json')).json(); } catch { safeSets = null; } }
async function loadSport() { try { const [list, tn] = await Promise.all([(await fetch('photos/sport/manifest.json')).json(), fetch('photos/tints.json').then((r) => r.json()).catch(() => ({}))]); sportPool = list.map((n) => new URL('photos/sport/' + n, document.baseURI).href); tints = tn; } catch { sportPool = []; } return sportPool; }
// does the poster actually show its main photo? (checked once by rendering it with a marker)
const photoUse = {};
const usesPhoto = (t) => (photoUse[t.id] ??= (() => { try { return render(t.id, { image: 'https://x/__p__.jpg', images: (t.slots || []).map(() => 'https://x/__p__.jpg'), fields: {}, brand: {} }).includes('__p__'); } catch { return false; } })());
async function builtinPool() { if (builtin) return builtin; try { const list = await (await fetch('photos/manifest.json')).json(); builtin = list.map((n) => new URL('photos/' + n, document.baseURI).href); } catch { builtin = []; } return builtin; }
const shuf = { photo: {}, slots: {}, pal: {}, font: {}, fx: {} };
// fonts that hold up in every layout; a poster gets a headline font and a text font, never more than two
const HEAD_FONTS = ['tight', 'grotesk', 'space', 'manrope', 'sora', 'figtree', 'onest', 'bricolage', 'schibsted', 'familjen', 'redhat', 'lexend', 'garamond', 'fraunces', 'dmserif', 'young', 'inter', 'geist', 'hanken', 'instrsans', 'funnel', 'dmsans', 'playfair', 'newsreader'];
const TEXT_FONTS = ['grotesk', 'tight', 'manrope', 'figtree', 'onest', 'schibsted', 'space', 'redhat', 'dmmono', 'inter', 'geist', 'hanken', 'instrsans', 'dmsans', 'geistmono'];
const idb = () => new Promise((res, rej) => { const r = indexedDB.open('brandit-showcase', 1); r.onupgradeneeded = () => r.result.createObjectStore('photos'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
async function poolLoad() { try { const db = await idb(); return await new Promise((res) => { const q = db.transaction('photos').objectStore('photos').get(user); q.onsuccess = () => res(q.result || []); q.onerror = () => res([]); }); } catch { return []; } }
async function poolSave(list) { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction('photos', 'readwrite'); t.objectStore('photos').put(list, user); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
const lum = (h) => { const m = String(h).match(/^#?([0-9a-f]{6})/i); if (!m) return .5; const n = parseInt(m[1], 16); return (.299 * (n >> 16) + .587 * ((n >> 8) & 255) + .114 * (n & 255)) / 255; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const lastPick = {};
// the shuffle's black and white is only a starting look: once other colours are chosen for the design, its photo shows in colour
const shufFx = (id) => { const f = shuf.fx[id]; if (!f || ownImg(id)) return null; if (f.sat === 0) { const cs = state.styles?.[id] || {}; if (cs.bg || cs.ink || cs.accent || !neutralPal(palFor(id), getTemplate(id))) return null; } return f; };
const chroma = (h) => { const m = String(h || '').match(/^#?([0-9a-f]{6})/i); if (!m) return 0; const n = parseInt(m[1], 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (Math.max(r, g, b) - Math.min(r, g, b)) / 255; };
const neutralPal = (pal, t) => { const c = pal === 'own' ? t.look : palettes[pal]; return !!c && chroma(c.bg) < .12 && chroma(c.ink) < .12; };
function reshuffle() {
  shuf.photo = {}; shuf.slots = {}; shuf.pal = {}; shuf.font = {}; shuf.fx = {};
  if (state.shuffle === false) return;
  if (!ownPool && safeSets) {
    // spread the photos: each template takes the checked look whose photo has been used least so far
    const base = new URL('photos/', document.baseURI).href, used = new Map(), n = (u) => used.get(u) || 0;
    const order = [...templates].sort(() => Math.random() - .5);
    let rest = false;
    for (const t of order) {
      const vs = safeSets[t.id]; if (!vs?.length) { rest = true; continue; }
      const parsed = vs.map((v) => { const [ph, pal, sat, sl] = v.split('|'); return { ph, pal: pal || 'own', sat: sat === '' || sat == null ? null : +sat, sl: sl ? sl.split(',') : [] }; });
      // a shuffle always changes the look: the variant shown last time sits this round out
      const was = lastPick[t.id]; let fresh = parsed.length > 1 ? parsed.filter((v) => v.ph + '|' + v.pal !== was) : parsed;
      // most designs come out black and white (neutral background and text); about a third keep colour
      const mono = Math.random() < .7, bw = fresh.filter((v) => neutralPal(v.pal, t)), col = fresh.filter((v) => !neutralPal(v.pal, t));
      fresh = (mono ? bw : col).length ? (mono ? bw : col) : fresh;
      const low = Math.min(...fresh.map((v) => (v.ph ? n(v.ph) : 0)));
      const pickv = pick(fresh.filter((v) => (v.ph ? n(v.ph) : 0) === low)); lastPick[t.id] = pickv.ph + '|' + pickv.pal;
      if (pickv.ph) { shuf.photo[t.id] = base + pickv.ph; used.set(pickv.ph, n(pickv.ph) + 1); }
      if (pickv.sl.length) shuf.slots[t.id] = pickv.sl.map((x) => base + x);
      // photos keep their own colour; only a photo the template itself shows in grey stays grey
      // a black and white design sits on coal rather than pure black
      const pc = pickv.pal === 'own' ? t.look : palettes[pickv.pal];
      shuf.pal[t.id] = mono && pc && neutralPal(pickv.pal, t) && lum(pc.bg) < .06 && lum(pc.ink) > .6 ? 'coal' : pickv.pal;
    }
    if (!rest) return;
  }
  const bag = [...pool].sort(() => Math.random() - .5); let k = 0;
  const next = () => (bag.length ? bag[k++ % bag.length] : undefined);
  // the studio's own photo set goes to the templates made for it; most of them run black and white
  const mbag = ownPool ? [] : [...minePool].sort(() => Math.random() - .5); let mk = 0;
  const nextMine = () => mbag[mk++ % mbag.length];
  // every sport photo is used on each refresh: Sport templates take them first, a few other photo posters share the rest
  const sbag = ownPool ? [] : [...sportPool].sort(() => Math.random() - .5); let sk = 0;
  const nextSport = () => sbag[sk++ % sbag.length];
  const sportIds = new Set(sbag.length ? [...templates.filter((t) => t.cat === 'Sport'), ...templates.filter((t) => ['Bold photo', 'Fashion', 'Event'].includes(t.cat) && Math.random() < .3)].filter(usesPhoto).map((t) => t.id) : []);
  for (const id of sportIds) { const t = getTemplate(id); shuf.photo[id] = nextSport(); if (t.slots) shuf.slots[id] = t.slots.map(() => nextSport()); }
  const sporty = (t) => sportIds.has(t.id);
  // palettes with light text stay readable over photos; all palettes are fine on flat backgrounds
  const lightInk = Object.keys(palettes).filter((p) => lum(palettes[p].ink) > .7);
  const any = Object.keys(palettes);
  for (const t of templates) {
    if (!ownPool && safeSets?.[t.id]?.length) continue;
    if (sporty(t)) {}
    else if (t.pool === 'mine' && mbag.length) { shuf.photo[t.id] = nextMine(); if (t.slots) shuf.slots[t.id] = t.slots.map(() => nextMine()); }
    else if (pool.length) { shuf.photo[t.id] = next(); if (t.slots) shuf.slots[t.id] = t.slots.map(() => next()); }
    const photo = !!(t.art || t.photo || t.slots);
    // the photo-led templates keep their own colours: several have fixed light or dark panels, and a random palette could hide their text
    shuf.pal[t.id] = t.pool === 'mine' ? 'own' : Math.random() < .4 ? 'own' : pick(photo ? lightInk : any);
  }
}
const photoFor = (id) => tplImg[id] || image || shuf.photo[id];
const slotsFor = (id) => slotImgs[id] || shuf.slots[id] || [];
const palFor = (id) => state.pal[id] ?? shuf.pal[id] ?? 'own';
// one calm look everywhere: Inter Tight on about seven in ten templates, never a serif, and never more than two families
const SERIFS = ['serif', 'dmserif', 'young', 'gloock', 'bodoni', 'garamond', 'caslon', 'fraunces'];
const KEEP_DISPLAY = ['condensed', 'pixel', 'dot', 'wide', 'michroma', 'unbounded', 'black'];
const hashId = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const baseFonts = (id) => {
  const lf = getTemplate(id)?.look?.fonts || {}, fix = (k) => (!k || SERIFS.includes(k) ? 'tight' : k);
  const d = fix(lf.d), t = fix(lf.t);
  const hv = hashId(id) % 10, own = KEEP_DISPLAY.includes(d) ? hv >= 5 : hv >= 7;
  return { fd: own ? d : 'tight', ft: 'tight', fm: 'tight' };
};
// brand fonts win over a template's default and over looks from packs; only a font picked for this template in the editor wins over the brand
const styleFor = (id) => {
  const st = state.styles[id] || {}, bf = (state.brands.find((b) => b.id === state.brand) || state.brands[0])?.fonts || {};
  const out = st.fd || st.ft || st.fm ? { ...st } : { ...baseFonts(id), ...st };
  if (bf.d && !st.fdOwn) out.fd = bf.d; if (bf.t && !st.ftOwn) out.ft = bf.t;
  if (!st.photoFx && shufFx(id)) out.photoFx = shufFx(id);
  return out;
};

// Saving writes the whole account to localStorage, which is slow with photos and fonts in it,
// so changes are written once the person pauses (and always before the page goes away).
let saveTimer = 0;
function saveNow() {
  clearTimeout(saveTimer); saveTimer = 0;
  if (!user) return;
  const users = load(LS.users, {});
  if (!users[user]) return;
  try { syncPackEdit(); } catch { /* never block saving */ }
  users[user].data = state;
  const ok = store(LS.users, users); if (!ok) status('Storage is full: remove a big logo or font so changes keep saving.');
  return ok;
}
// the last six templates the person changed, newest first, for Template history in the editor
function recTpl() {
  if (!state?.tpl || !curHash().startsWith('#/editor')) return;
  const h = state.tplHist ||= []; if (h[0] === state.tpl) return;
  const i = h.indexOf(state.tpl); if (i >= 0) h.splice(i, 1); h.unshift(state.tpl); h.length = Math.min(h.length, 6);
}
function save() {
  clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 400);
  histTrack();
  return true;
}
addEventListener('pagehide', () => { if (saveTimer) saveNow(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && saveTimer) saveNow(); });
// with no brand saved the studio still renders, with a neutral stand-in that is never stored
const NO_BRAND = newBrand({ id: 'none', name: 'set.', short: 'SE' });
// a logo is either an uploaded picture or one of the studio's own SVG marks
const logoView = (l, alt) => (String(l).startsWith('<svg') ? `<span class="bmark">${l}</span>` : `<img src="${esc(l)}" alt="${alt}">`);
const brand = () => state.brands.find((b) => b.id === state.brand) || state.brands[0] || NO_BRAND;
// starting points for a new brand, picked three at a time when there is none
const BRAND_STARTERS = [
  { name: 'north.', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M50 6 94 92H6z\"/></g></svg>", useLogo: true, fonts: { d: 'unbounded', t: 'grotesk', m: '' }, short: 'NO', handle: '@north.studio', url: 'north.studio', place: 'Oslo', colors: { bg: '#0b0b0b', ink: '#ffffff', accent: '#e8401c', g1: '#e8401c', g2: '#0b0b0b' } },
  { name: 'Fieldhouse', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M50 4C80 24 92 54 50 96 8 54 20 24 50 4z\"/></g></svg>", useLogo: true, fonts: { d: 'fraunces', t: 'manrope', m: '' }, short: 'FH', handle: '@fieldhouse', url: 'fieldhouse.co', place: 'Copenhagen', colors: { bg: '#efe9de', ink: '#1d1b17', accent: '#2f5d3a', g1: '#2f5d3a', g2: '#efe9de' } },
  { name: 'Pulse Lab', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><rect x=\"6\" y=\"40\" width=\"14\" height=\"20\" rx=\"7\"/><rect x=\"28\" y=\"18\" width=\"14\" height=\"64\" rx=\"7\"/><rect x=\"50\" y=\"6\" width=\"14\" height=\"88\" rx=\"7\"/><rect x=\"72\" y=\"30\" width=\"14\" height=\"40\" rx=\"7\"/></g></svg>", useLogo: true, fonts: { d: 'syne', t: 'sora', m: '' }, short: 'PL', handle: '@pulselab', url: 'pulselab.io', place: 'Berlin', colors: { bg: '#0d0f2b', ink: '#f3f4ff', accent: '#5b6cff', g1: '#5b6cff', g2: '#ff5fa2' } },
  { name: 'Citrus', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M46 46V8A38 38 0 0 0 8 46zM54 46h38A38 38 0 0 0 54 8zM46 54H8a38 38 0 0 0 38 38zM54 54v38a38 38 0 0 0 38-38z\"/></g></svg>", useLogo: true, fonts: { d: 'bricolage', t: 'figtree', m: '' }, short: 'CI', handle: '@citrus.shop', url: 'citrus.shop', place: 'Lisbon', colors: { bg: '#fff6e5', ink: '#1a1a1a', accent: '#ff7a00', g1: '#ffb800', g2: '#ff7a00' } },
  { name: 'Moss & Stone', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><ellipse cx=\"50\" cy=\"72\" rx=\"44\" ry=\"20\"/><ellipse cx=\"50\" cy=\"34\" rx=\"28\" ry=\"16\"/></g></svg>", useLogo: true, fonts: { d: 'gloock', t: 'onest', m: '' }, short: 'MS', handle: '@mossandstone', url: 'mossandstone.com', place: 'Edinburgh', colors: { bg: '#20261f', ink: '#e9e6dc', accent: '#b9c48a', g1: '#b9c48a', g2: '#20261f' } },
  { name: 'Volt', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M60 2 14 58h30l-8 40 50-58H56z\"/></g></svg>", useLogo: true, fonts: { d: 'bebas', t: 'barlow', m: '' }, short: 'VO', handle: '@volt.run', url: 'volt.run', place: 'Prague', colors: { bg: '#111111', ink: '#ffffff', accent: '#c6f432', g1: '#c6f432', g2: '#111111' } },
  { name: 'Blush Studio', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><circle cx=\"36\" cy=\"50\" r=\"32\"/><circle cx=\"64\" cy=\"50\" r=\"32\" fill-opacity=\".55\"/></g></svg>", useLogo: true, fonts: { d: 'dmserif', t: 'lexend', m: '' }, short: 'BS', handle: '@blush.studio', url: 'blush.studio', place: 'Paris', colors: { bg: '#f7e8e4', ink: '#2b1a1a', accent: '#d9475b', g1: '#d9475b', g2: '#f7e8e4' } },
  { name: 'Harbour', logo: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M6 36q22-22 44 0t44 0v16q-22-22-44 0T6 52zM6 64q22-22 44 0t44 0v16q-22-22-44 0T6 80z\"/></g></svg>", useLogo: true, fonts: { d: 'familjen', t: 'redhat', m: '' }, short: 'HA', handle: '@harbour', url: 'harbour.travel', place: 'Rotterdam', colors: { bg: '#f2f5f7', ink: '#0e2233', accent: '#0a6fb5', g1: '#0a6fb5', g2: '#7cc4f0' } },
];
const brandForRender = () => { const b = brand(); return { ...b, logo: b.useLogo ? b.logo || DEFAULT_MARK : '' }; };

/* ---------------- custom fonts ---------------- */
function installFonts() {
  $('#bi-user-fonts').textContent = state.userFonts.map((f) => `@font-face{font-family:"${f.name}";src:url(${f.data})}`).join('');
}
const userFontCss = () => state.userFonts.map((f) => `@font-face{font-family:"${f.name}";src:url(${f.data})}`).join('');

/* ---------------- dropdown component ---------------- */
// <div class="dd" data-dd="key" data-label="Label"></div>  → dd('key', items, value, onChange)
function dd(key, items, value, onChange) {
  const host = $(`[data-dd="${key}"]`); if (!host) return;
  const label = host.dataset.label;
  const cur = items.find((i) => i.value === value) || items[0];
  host.innerHTML = `${label ? `<span class="dd-label">${esc(label)}</span>` : ''}<button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false">${cur?.swatch ? `<i class="dd-sw" style="background:${cur.swatch}"></i>` : ''}<span${cur?.font ? ` style="font-family:${cur.font}"` : ''}>${esc(cur?.label ?? '')}</span><svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
    <ul class="dd-list" role="listbox" hidden>${items.map((i, k) => i.group ? `<li class="dd-group" role="presentation">${esc(i.group)}</li>` : `<li role="option" tabindex="-1" data-i="${k}" aria-selected="${i.value === value}">${i.swatch ? `<i class="dd-sw" style="background:${i.swatch}"></i>` : ''}<span${i.font ? ` style="font-family:${i.font}"` : ''}>${esc(i.label)}</span>${i.note ? `<em>${esc(i.note)}</em>` : ''}</li>`).join('')}</ul>`;
  const btn = $('.dd-btn', host), list = $('.dd-list', host);
  const open = (v) => { list.hidden = !v; btn.setAttribute('aria-expanded', String(v)); host.classList.toggle('open', v); if (v) { ($('[aria-selected="true"]', list) || $('[role=option]', list))?.focus({ preventScroll: true }); click('key'); } };
  btn.onclick = () => open(list.hidden);
  list.onclick = (e) => { const li = e.target.closest('[role=option]'); if (!li) return; open(false); btn.focus(); click('tap'); onChange(items[+li.dataset.i].value); };
  list.onkeydown = (e) => {
    const opts = $$('[role=option]', list), i = opts.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); opts[Math.min(opts.length - 1, i + 1)]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); opts[Math.max(0, i - 1)]?.focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); document.activeElement.click(); }
    else if (e.key === 'Escape' || e.key === 'Tab') { open(false); btn.focus(); }
  };
}
// while the pointer is over an open menu, the wheel only ever scrolls that menu: at its top or bottom the page (and Lenis) stays still
addEventListener('wheel', (e) => {
  const m = e.target.closest?.('.dd-list, .xlist, [role="menu"]'); if (!m || m.hidden) return;
  const up = e.deltaY < 0, can = m.scrollHeight > m.clientHeight + 1 && (up ? m.scrollTop > 0 : m.scrollTop + m.clientHeight < m.scrollHeight - 1);
  e.stopPropagation(); if (!can) e.preventDefault();
}, { passive: false, capture: true });
/* ---------------- middle-click autoscroll that works with the smooth scroll ----------------
   The browser's own autoscroll fights Lenis, so the studio draws its own: press the wheel, move the mouse up or down,
   and the page (or the sidebar under the mouse) glides that way, faster the further you move; click again or press Esc to stop. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let on = false, ax = 0, ay = 0, my = 0, v = 0, box = null, raf = 0, moved = false, held = false;
  const mark = document.createElement('div'); mark.className = 'as-mark'; mark.setAttribute('aria-hidden', 'true');
  mark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 9l4-4 4 4M8 15l4 4 4-4"/><circle cx="12" cy="12" r="1.6"/></svg>';
  const scroller = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e); if (/(auto|scroll)/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2) return e; } return null; };
  const stop = () => { if (!on) return; on = false; cancelAnimationFrame(raf); mark.classList.remove('on'); document.documentElement.classList.remove('as-on'); setTimeout(() => mark.remove(), 200); };
  const tick = () => {
    if (!on) return;
    const d = my - ay, dead = 14, target = Math.abs(d) < dead ? 0 : Math.sign(d) * Math.pow(Math.abs(d) - dead, 1.25) * .09;
    v += (target - v) * .14; // eased speed, so start and stop feel soft
    if (Math.abs(v) > .05) {
      if (box) box.scrollTop += v;
      else if (lenis && !document.documentElement.classList.contains('ed-lock')) lenis.scrollTo(lenis.targetScroll + v, { immediate: true });
      else scrollBy(0, v);
    }
    mark.dataset.dir = Math.abs(d) < dead ? '' : d < 0 ? 'up' : 'down';
    raf = requestAnimationFrame(tick);
  };
  addEventListener('mousedown', (e) => {
    if (on) { e.preventDefault(); stop(); return; }
    if (e.button !== 1 || e.target.closest('a, input, textarea, select, [contenteditable], .canvas .ad')) return;
    e.preventDefault();
    on = true; moved = false; held = true; ax = e.clientX; ay = my = e.clientY; v = 0;
    box = scroller(e.target); if (box === document.documentElement || box === document.scrollingElement) box = null;
    mark.style.left = ax + 'px'; mark.style.top = ay + 'px'; document.body.appendChild(mark);
    requestAnimationFrame(() => mark.classList.add('on')); document.documentElement.classList.add('as-on');
    raf = requestAnimationFrame(tick);
  }, true);
  addEventListener('mousemove', (e) => { if (!on) return; my = e.clientY; if (Math.abs(e.clientY - ay) > 10) moved = true; }, { passive: true });
  addEventListener('mouseup', (e) => { if (on && e.button === 1) { held = false; if (moved) stop(); } }, true);
  // a middle click on a link opens it in a new tab as usual; only the autoscroll's own clicks are swallowed
  addEventListener('auxclick', (e) => { if (e.button === 1 && !e.target.closest?.('a[href]') && (on || !held)) e.preventDefault(); }, true);
  addEventListener('keydown', (e) => { if (on && e.key === 'Escape') stop(); });
  addEventListener('wheel', () => stop(), { passive: true });
  addEventListener('blur', stop);
})();
/* ---------------- menus never open outside the window ----------------
   Every drop-down and pop-up menu is measured when it opens: if it would run past the bottom of the window (or under the dock),
   it opens upwards when there is more room above, otherwise it gets a shorter scrolling list; it is also kept inside the left and right edges. */
const POP_SEL = '.dd-list, .xlist, .cv-pop, [role="menu"]';
function fitPop(el) {
  if (!el || el.hidden || !el.isConnected) return;
  for (const k of ['top', 'bottom', 'left', 'right', 'max-height', 'max-width', 'overflow-y']) if (el.dataset.fit?.includes(k)) el.style.removeProperty(k);
  const set = []; const put = (k, v) => { el.style.setProperty(k, v); set.push(k); };
  const cs = getComputedStyle(el); if (cs.position !== 'absolute' && cs.position !== 'fixed') return;
  const dock = $('.dock:not([hidden])'), dr = dock && dock.offsetParent !== null ? dock.getBoundingClientRect() : null;
  let r = el.getBoundingClientRect();
  const overDock = dr && dr.height && r.right > dr.left && r.left < dr.right;
  const topBar = $('.top:not(.bi-ad *)'), tb = topBar && !topBar.classList.contains('top-hide') ? topBar.getBoundingClientRect().bottom : 0;
  const lo = Math.min(innerHeight, overDock ? dr.top : innerHeight) - 8, hi = Math.max(8, tb > 0 && tb < innerHeight / 3 ? tb + 6 : 8);
  // a menu never grows past the height its stylesheet gives it, up or down
  const cap = cs.maxHeight !== 'none' && !cs.maxHeight.includes('%') ? parseFloat(cs.maxHeight) || Infinity : Infinity;
  const full = Math.min(cap, Math.max(el.scrollHeight, r.height));
  // phones: a menu always opens downwards, at most half the screen tall; when there is too little room below, the page glides up first
  if (innerWidth <= 720 && cs.position === 'absolute') {
    const want = Math.min(full, innerHeight * .5), below = lo - r.top;
    if (below < want && !el._lift) {
      const sb = Math.max(hi, ...['#editor:not([hidden]) .stage', '#editor:not([hidden]) .tabs'].map((q) => $(q)?.getBoundingClientRect().bottom || 0)), room = r.top - sb - 56;
      const d = Math.min(want - below, room);
      if (d > 24) { el._lift = true; pageTo(scrollY + d, fxOn()); setTimeout(() => { fitPop(el); el._lift = false; }, fxOn() ? 520 : 30); }
    }
    const b2 = lo - el.getBoundingClientRect().top;
    put('max-height', Math.max(140, Math.min(want, b2, cap)) + 'px'); put('overflow-y', 'auto');
    r = el.getBoundingClientRect();
    let dx = 0; if (r.right > innerWidth - 8) dx = innerWidth - 8 - r.right; if (r.left + dx < 8) dx = 8 - r.left;
    if (dx) { const host = el.offsetParent?.getBoundingClientRect(); put('left', Math.round(r.left + dx - (host ? host.left : 0)) + 'px'); put('right', 'auto'); }
    el.dataset.fit = set.join(' '); return;
  }
  if (r.bottom > lo || r.top < hi) {
    const host = el.offsetParent?.getBoundingClientRect(), below = lo - r.top, above = host ? host.top - 6 - hi : 0;
    if (cs.position === 'absolute' && host && r.bottom > lo && above > below && full > below) { put('top', 'auto'); put('bottom', 'calc(100% + 6px)'); put('max-height', Math.max(120, Math.min(full, above)) + 'px'); }
    else if (r.bottom > lo) put('max-height', Math.max(120, Math.min(cap, below)) + 'px');
    if (el.style.maxHeight) put('overflow-y', 'auto');
  }
  put('max-width', `min(${cs.maxWidth === 'none' ? '100vw' : cs.maxWidth}, ${innerWidth - 16}px)`);
  r = el.getBoundingClientRect();
  const host = cs.position === 'absolute' ? el.offsetParent?.getBoundingClientRect() : null;
  // too far right: first try lining the menu up with the right edge of its button, then nudge it in
  if (host && r.right > innerWidth - 8) { put('left', 'auto'); put('right', '0px'); r = el.getBoundingClientRect(); }
  let dx = 0; if (r.right > innerWidth - 8) dx = innerWidth - 8 - r.right; if (r.left + dx < 8) dx = 8 - r.left;
  if (dx) { put('left', Math.round(r.left + dx - (host ? host.left : 0)) + 'px'); put('right', 'auto'); }
  el.dataset.fit = set.join(' ');
}
new MutationObserver((ms) => { for (const m of ms) { const t = m.target; if (m.type === 'attributes' && t.nodeType === 1 && !t.hidden && t.matches(POP_SEL)) { requestAnimationFrame(() => fitPop(t)); setTimeout(() => fitPop(t), 160); document.fonts?.ready.then(() => fitPop(t)); } } })
  .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
addEventListener('resize', () => $$(POP_SEL).forEach((el) => { if (!el.hidden && el.offsetParent) fitPop(el); }));
document.addEventListener('click', (e) => { $$('.dd.open').forEach((d) => { if (!d.contains(e.target)) { $('.dd-list', d).hidden = true; d.classList.remove('open'); $('.dd-btn', d).setAttribute('aria-expanded', 'false'); } }); });

/* ---------------- shared helpers ---------------- */
const fmt = (k) => (k === 'custom' ? { label: `Custom ${state.custom.w} × ${state.custom.h}`, w: state.custom.w, h: state.custom.h } : formats[k]);
const formatItems = () => [...Object.entries(formats).map(([k, v]) => ({ value: k, label: v.label, note: `${v.w}×${v.h}` })), { value: 'custom', label: 'Custom size', note: `${state.custom.w}×${state.custom.h}` }];
const palList = () => [['own', 'Own look'], ['brand', 'Brand'], ...(state.myPalettes || []).map((p) => ['my:' + p.id, p.label]), ...Object.entries(palettes).map(([k, v]) => [k, v.label])];
const palObj = (k) => (typeof k === 'string' && k.startsWith('my:') ? (state.myPalettes || []).find((p) => 'my:' + p.id === k) || 'own' : k);
const palSwatch = (k) => { const p = k === 'brand' ? brand().colors : typeof k === 'string' && k.startsWith('my:') ? palObj(k) : palettes[k]; return p ? `linear-gradient(135deg,${p.bg} 50%,${p.accent} 50%)` : 'conic-gradient(#e8401c,#1f3fe0,#c6f432,#e8401c)'; };
const styleOf = (id) => (state.styles[id] ||= {});
// small WebP copies of the built-in photos for previews; the editor and exports use the full photo
const thumbOf = (u) => (typeof u !== 'string' ? u : /\/photos\/photo-\d+\.jpg$/.test(u) ? u.replace(/\/photos\/(photo-\d+)\.jpg$/, '/photos/thumb/$1.webp') : /\/photos\/(mine|sport)\/(mine|sport)-\d+\.jpg$/.test(u) ? u.replace(/\/photos\/(mine|sport)\/((?:mine|sport)-\d+)\.jpg$/, '/photos/$1/thumb/$2.webp') : u);
const ad = (id, { format, palette, image: im, fields, style, full } = {}) => {
  const f = fmt(format), t = full ? (u) => u : thumbOf;
  return `<div class="ad" style="--ar:${f.w}/${f.h}">${render(id, { palette: palObj(palette ?? palFor(id)), style: style ?? styleFor(id), fields: fields || state.fields[id] || {}, brand: brandForRender(), image: im ?? t(photoFor(id)), images: slotsFor(id).map(t) })}</div>`;
};

/* ---------------- top bar: brand switcher and account ---------------- */
function drawTop() {
  dd('brand', [...state.brands.map((b) => ({ value: b.id, label: b.name, swatch: `linear-gradient(135deg,${b.colors.bg} 50%,${b.colors.accent} 50%)` })), { value: '+', label: '+ New brand' }], state.brand || state.brands[0]?.id || '+', (v) => {
    if (v === '+') { const b = newBrand({ name: `Brand ${state.brands.length + 1}`, short: 'BR', logo: randMark(), useLogo: true }); state.brands.push(b); state.brand = b.id; save(); go('/brands'); drawTop(); show(); return; }
    state.brand = v; save(); click('ok'); drawTop(); show(true);
  });
  dd('user', [{ value: 'profile', label: 'My profile' }, { value: 'projects', label: 'My projects' }, { value: 'mypacks', label: 'My packs' }, { value: 'settings', label: 'Settings' }, { value: 'out', label: 'Sign out' }], null, (v) => {
    if (v === 'projects') go('/projects');
    if (v === 'mypacks') go('/mypacks');
    if (v === 'profile') go('/profile');
    if (v === 'settings') openSettings();
    if (v === 'backup') backup();
    if (v === 'out') signOut();
  });
  $('[data-dd="user"] .dd-btn span').textContent = state.name || user;
}

/* ---------------- screens ---------------- */
const BASE_TITLE = document.title;
const screens = ['library', 'editor', 'sets', 'projects', 'brands', 'guide', 'profile', 'mypacks', 'notfound'];
let lastScreen = '';
// first time a phone opens the editor: say once that the screens menu moved behind the round button
function dockTip() {
  if (!state || state.seenDockTip || lastScreen !== 'editor' || !matchMedia('(max-width: 720px)').matches || $('.dock-tip')) return;
  const el = document.createElement('div'); el.className = 'dock-tip'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'The menu has moved');
  el.innerHTML = `<b>The menu has moved</b><p>To give the editor the whole screen, Library, Packs, Projects and Brands now sit behind the <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg> button in the corner. Tap it any time to open them.</p><button type="button" class="btn">Got it</button>`;
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
  $('[data-dock-tog]')?.classList.add('pulse');
  const done = () => { state.seenDockTip = true; save(); el.classList.remove('on'); $('[data-dock-tog]')?.classList.remove('pulse'); setTimeout(() => el.remove(), 350); };
  el.querySelector('button').onclick = done;
  $('[data-dock-tog]')?.addEventListener('click', done, { once: true });
}
function dockOpen(on) {
  const d = document.documentElement, b = $('[data-dock-tog]'); if (!b) return;
  d.classList.toggle('dock-open', on); b.setAttribute('aria-expanded', String(on)); b.setAttribute('aria-label', on ? 'Hide screens menu' : 'Show screens menu');
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-dock-tog]')) { dockOpen(!document.documentElement.classList.contains('dock-open')); click('tap'); return; }
  if (document.documentElement.classList.contains('dock-open') && !e.target.closest('[data-dock]')) dockOpen(false);
});
function show(keepScroll) {
  const [name, arg] = (curHash().replace(/^#\/?/, '') || 'library').split('/');
  const s = !screens.includes(name) || name === 'notfound' || (name === 'editor' && arg && !templates.some((t) => t.id === arg)) ? 'notfound' : name;
  if (s === 'editor' && arg && templates.some((t) => t.id === arg)) { if (state.tpl !== arg) { picked = null; layerSel = null; } state.tpl = arg; }
  // a saved pack's post stays linked only while that post's template is the one open
  if (state.editing?.mp && s === 'editor' && packEdit()?.p.tpl !== state.tpl) state.editing = null;
  if (s === 'editor' && lastScreen !== 'editor') { zoom = 1; pan = null; }
  if (s === 'editor') histMark();
  if (s !== 'notfound') document.title = BASE_TITLE;
  screens.forEach((n) => { $('#' + n).hidden = n !== s; });
  $$('[data-screen]').forEach((a) => (a.dataset.screen === s ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  lastScreen = s;
  // phone editor: the screens menu folds into a small round button, so a tap on the canvas never lands on Library or Packs
  document.documentElement.classList.toggle('ed-mob', s === 'editor'); dockOpen(false);
  if (s === 'editor') setTimeout(dockTip, 700); else $('.dock-tip')?.remove();
  // the desktop editor fills the window: the page itself never scrolls there, only the two sidebars do
  const lock = s === 'editor' && matchMedia('(min-width: 1101px)').matches;
  if (lock !== document.documentElement.classList.contains('ed-lock')) { document.documentElement.classList.toggle('ed-lock', lock); if (lock) { scrollTo(0, 0); try { lenis?.scrollTo(0, { immediate: true, force: true }); lenis?.stop(); } catch {} } else { try { lenis?.start(); } catch {} } }
  const mem = navBack ? scrollMem[navKey(curHash())] : null; navBack = false; libNeed = mem?.lib || 0;
  ({ library: drawLibrary, editor: drawEditor, sets: () => drawSets(false, arg), projects: drawProjects, brands: drawBrands, guide: () => {}, notfound: drawNotFound, profile: () => drawProfile(arg), mypacks: () => drawMyPacks(arg) })[s]();
  libNeed = 0;
  if (mem) { const go = () => { try { lenis?.resize(); } catch {} pageTo(mem.y); }; go(); requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 120); }
  else if (!keepScroll) pageTo(0);
}
// a page that does not exist: say so plainly, and offer the way back plus a few designs to start from
function drawNotFound() {
  $('[data-nf-path]').textContent = decodeURI(location.pathname);
  const pick = [...templates].filter((t) => usesPhoto(t)).sort(() => Math.random() - .5).slice(0, 4);
  $('[data-nf-grid]').innerHTML = pick.map((t, i) => `<li style="--i:${i}"><a class="card" href="#/editor/${t.id}">${lazyImg(ad(t.id, { format: 'portrait', palette: palFor(t.id) }))}<span class="name"><b>${esc(t.name)}</b><span>${esc(t.cat)}</span></span></a></li>`).join('');
  document.title = 'Page not found · BrandIt Studio';
}
// the browser's back and forward buttons bring the reader back to where they were on that screen
const navKey = (h) => (h || '').replace(/^#\/?/, '') || 'library';
const scrollMem = {}; let lastHash = curHash(), prevKey = '', navBack = false, libNeed = 0;
try { history.scrollRestoration = 'manual'; } catch {}
addEventListener('popstate', () => { navBack = true; });
const loaded = (sel) => $$(sel + ' > li:not(.sk):not(.lib-sentinel):not(.soon-li)').length;
addEventListener('routechange', () => {
  scrollMem[navKey(lastHash)] = { y: scrollY, lib: loaded('[data-lib-grid]'), pk: loaded('[data-pk-grid]') };
  prevKey = navKey(lastHash); lastHash = curHash();
  show();
});
document.addEventListener('click', (e) => { const a = e.target.closest('.dock a, .top .logo'); if (!a) return; click('nav'); if (a.getAttribute('href') === curHash()) { e.preventDefault(); show(); } });

/* ---------------- Library ---------------- */
let libPaintToken = 0, libIO = null;
const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 120 }) : setTimeout(fn, 16));
// pictures in long grids load only when they come near the screen
const lazyImg = (html) => html.replace(/<img (?![^>]*loading=)([^>]*)>/g, (m, rest) => { const k = (rest.match(/src="[^"]*\/((?:photo|mine|sport)-\d+)\.(?:jpg|webp)"/) || [])[1], c = k && tints[k];
  return `<img loading="lazy" decoding="async" ${c && !/\bstyle=/.test(rest) ? `style="background-color:${c}" ` : ''}${rest}>`; });
// a picture that arrives late fades in instead of popping (its own opacity from the template is kept)
document.addEventListener('load', (e) => { const im = e.target; if (im.tagName !== 'IMG' || !im.closest('.card, .pk-card, .pf-grid') || matchMedia('(prefers-reduced-motion: reduce)').matches) return; im.animate?.([{ opacity: 0 }, { opacity: getComputedStyle(im).opacity }], { duration: 380, easing: 'ease-out' }); }, true);
function drawLibrary(animate, skeleton) { mobileNote();
  // on small screens only All, Minimal and Gradient show; the dots open the rest as a grid
  // phones show the styles up to Swiss and a "See more" chip after them; it opens the rest and turns into "Close". Wider screens show every style.
  const cats = ['All', ...categories], catsEl = $('[data-cats]'), wasOpen = catsEl.classList.contains('open');
  const cut = Math.max(3, cats.indexOf('Swiss') + 1 || 9);
  const catBtn = (c, k) => `<button type="button" class="chip${k >= cut ? ' cat-x' : ''}"${k >= cut ? ` style="--i:${k - cut}"` : ''} data-c="${c}" aria-pressed="${c === state.cat}">${c}<span>${c === 'All' ? templates.length : templates.filter((t) => t.cat === c).length}</span></button>`;
  catsEl.innerHTML = cats.slice(0, cut).map(catBtn).join('') + `<button type="button" class="chip cat-more" data-cat-more aria-expanded="${wasOpen}" aria-label="${wasOpen ? 'Show fewer styles' : 'Show more styles'}"><span class="cm-t cm-more">See more</span><span class="cm-t cm-close">Close</span></button>` + cats.slice(cut).map((c, k) => catBtn(c, k + cut)).join('');
  dd('lib-format', formatItems(), state.libFormat, (v) => { state.libFormat = v; save(); drawLibrary(true); });
  { const ls = $('[data-lib-size]'); const on = state.libFormat === 'custom'; if (ls.hidden === on) { ls.hidden = !on; if (on) ls.animate?.([{ opacity: 0, transform: 'translateX(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
    $$('[data-lsize]', ls).forEach((i) => { if (document.activeElement !== i) i.value = state.custom[i.dataset.lsize]; }); }
  dd('lib-pal', [{ value: 'own', label: 'Each its own' }, ...palList().slice(1).map(([k, l]) => ({ value: k, label: l, swatch: palSwatch(k) }))], state.libPal, (v) => { state.libPal = v; save(); drawLibrary(true); });
  $('[data-sc-note]').textContent ||= ownPool ? `${pool.length} of your photos · shuffled on every refresh` : '';
  $('[data-sc-clear]').hidden = !ownPool;
  const grid = $('[data-lib-grid]'); grid.classList.toggle('cols-1', state.libCols === 1); grid.classList.toggle('big', !!state.libBig); bigUI(); lfDot();
  if (lf.open) { lf.dirty = true; return; }
  const paint = () => {
    // only the first screens of cards are built; when the reader nears the end, grey wireframes appear and turn into the next posts
    // a template marked late sits at the end of the library
    const list = templates.filter((t) => state.cat === 'All' || t.cat === state.cat).sort((a, b) => (a.late ? 1 : 0) - (b.late ? 1 : 0)), token = (libPaintToken = (libPaintToken || 0) + 1);
    const card = (t, i, pop) => `<li style="--i:${i % 12}"${pop ? ' class="is-pop"' : ''}><a class="card" href="#/editor/${t.id}">${lazyImg(ad(t.id, { format: state.libFormat, palette: state.libPal === 'own' || state.palMine?.[t.id] ? palFor(t.id) : state.libPal }))}<span class="name"><b>${esc(t.name)}</b><span>${t.cat}</span></span></a></li>`;
    const soon = () => `<li class="soon-li"><div class="soon" style="--ar:${fmt(state.libFormat).w}/${fmt(state.libFormat).h}"><div class="soon-in" data-soon><video class="soon-vid" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"><source src="media/solar-bloom.webm" type="video/webm"><source src="media/solar-bloom.mp4" type="video/mp4"></video><span class="soon-mark" aria-hidden="true">${DEFAULT_MARK}</span><b>More coming soon</b></div></div></li>`;
    const per = () => Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length);
    // whole rows: enough for about two screens first, then three rows at a time
    const rowsOf = (n) => Math.ceil(n / per()) * per();
    let at = Math.min(list.length, Math.max(rowsOf(12), rowsOf(Math.ceil((innerHeight * 2) / 260) * per()), rowsOf(libNeed)));
    grid.innerHTML = list.slice(0, at).map((t, i) => card(t, i)).join('') + (at >= list.length ? soon() : '<li class="lib-sentinel" aria-hidden="true"></li>');
    if (at >= list.length) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, f = fmt(state.libFormat);
    const sk = (i) => `<li class="sk" style="--i:${i % 12}" aria-hidden="true"><div class="ad sk-ad" style="--ar:${f.w}/${f.h}"><i></i><i></i><i></i></div><span class="name"><i class="sk-l"></i></span></li>`;
    let busy = false;
    const near = () => { const s = grid.querySelector('.lib-sentinel'); return s && s.getBoundingClientRect().top < innerHeight + 320; };
    const batch = () => {
      if (busy || token !== libPaintToken || at >= list.length) return;
      busy = true;
      const from = at, n = Math.min(list.length - at, rowsOf(per() * 3)), sent = grid.querySelector('.lib-sentinel');
      at += n;
      sent.insertAdjacentHTML('beforebegin', Array.from({ length: n }, (_, k) => sk(from + k)).join(''));
      const fill = () => {
        if (token !== libPaintToken) return;
        const sks = [...grid.querySelectorAll(':scope > li.sk')];
        const tmp = document.createElement('template');
        tmp.innerHTML = list.slice(from, from + n).map((t, k) => card(t, k, !calm)).join('');
        sks.forEach((el, k) => tmp.content.firstElementChild && el.replaceWith(tmp.content.firstElementChild));
        if (at >= list.length) { sent.outerHTML = soon(); io.disconnect(); }
        busy = false;
        if (near()) requestAnimationFrame(batch);
      };
      calm ? fill() : setTimeout(() => idle(fill), 420);
    };
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) batch(); }, { rootMargin: '0px 0px 320px 0px' });
    io.observe(grid.querySelector('.lib-sentinel'));
    libIO?.disconnect(); libIO = io;
  };
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return paint();
  if (skeleton) {
    const f = fmt(state.libFormat), n = Math.min(24, templates.filter((t) => state.cat === 'All' || t.cat === state.cat).length);
    grid.innerHTML = Array.from({ length: n }, (_, i) => `<li class="sk" style="--i:${i % 12}"><div class="ad sk-ad" style="--ar:${f.w}/${f.h}"><i></i><i></i><i></i></div><span class="name"><i class="sk-l"></i></span></li>`).join('');
    setTimeout(() => { paint(); grid.classList.add('is-revealing'); setTimeout(() => grid.classList.remove('is-revealing'), 900); }, 750);
    return;
  }
  grid.classList.add('is-swapping');
  setTimeout(() => { paint(); requestAnimationFrame(() => requestAnimationFrame(() => grid.classList.remove('is-swapping'))); }, 220);
}
$('[data-sc-folder]').onchange = async (e) => {
  const files = [...e.target.files].filter((f) => /^image\//.test(f.type)).slice(0, 120); if (!files.length) return;
  const note = $('[data-sc-note]'); note.textContent = `Loading ${files.length} photos…`;
  const out = []; for (const f of files) out.push(await shrink(await readFile(f), 1200));
  pool = out; ownPool = true; try { await poolSave(out); note.textContent = `${out.length} photos saved in this browser. They shuffle on every refresh.`; } catch { note.textContent = `${out.length} photos loaded for this visit (the browser has no room to keep them).`; }
  image = null; reshuffle(); drawLibrary(true);
};
/* ---------------- Library filters on phones: a floating button opens a full-screen sheet ---------------- */
const lf = { open: false, dirty: false, snap: null, cols: 2, homes: [] };
function lfDot() { const d = $('[data-lib-fab-dot]'); if (d) d.hidden = state.cat === 'All' && state.libFormat === 'portrait' && state.libPal === 'own'; colsUI(); }
// one or two posts per row (phones): the grid fades, switches and keeps the post you were looking at in place
function colsUI() { const n = state.libCols || 2; $$('[data-lib-cols]').forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.libCols === n))); const bar = $('.lib-colsbar'); if (bar) bar.dataset.on = n; }
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-lib-cols]'); if (!b) return;
  const n = +b.dataset.libCols; if (n === (state.libCols || 2)) return;
  state.libCols = n; save(); colsUI(); click('tap');
  const grid = $('[data-lib-grid]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = (document.querySelector('.top:not(.top-hide)')?.offsetHeight || 0) + 70;
  const anchor = [...grid.children].find((li) => li.getBoundingClientRect().bottom > top);
  if (!calm) await grid.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.985)' }], { duration: 140, easing: 'ease-in', fill: 'forwards' }).finished;
  grid.classList.toggle('cols-1', n === 1);
  if (anchor && scrollY > 200) pageTo(anchor.getBoundingClientRect().top + scrollY - top);
  grid.getAnimations().forEach((a) => a.cancel());
  if (!calm) grid.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.22,1,.36,1)' });
});
// on wider screens: small cards (about seven a row on a full HD screen) or large ones (about four)
function bigUI() { const on = !!state.libBig; $$('[data-lib-big]').forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.libBig === +on))); const bar = $('.lib-gridbar'); if (bar) bar.dataset.on = on ? 1 : 0; }
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-lib-big]'); if (!b) return;
  const on = b.dataset.libBig === '1'; if (on === !!state.libBig) return;
  state.libBig = on; save(); bigUI(); click('tap');
  const grid = $('[data-lib-grid]'), calm = reduceMotion();
  if (!calm) await grid.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(6px)', transform: 'scale(.99)' }], { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished;
  grid.classList.toggle('big', on);
  grid.getAnimations().forEach((a) => a.cancel());
  if (!calm) grid.animate([{ opacity: 0, filter: 'blur(6px)', transform: 'translateY(12px)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
});
function lfMove(node, slot) { if (!node) return; const mark = document.createComment('lf'); node.before(mark); lf.homes.push([node, mark]); $(`[data-lf-slot="${slot}"]`).append(node); }
function lfOpen() {
  if (lf.open) return; lf.open = true; lf.dirty = false;
  lf.snap = { cat: state.cat, libFormat: state.libFormat, libPal: state.libPal, custom: { ...state.custom } };
  const cats = $('[data-cats]'); lf.catsWasOpen = cats.classList.contains('open'); cats.classList.add('in-sheet'); cats.classList.remove('open'); $('[data-cat-more]', cats)?.setAttribute('aria-expanded', 'false');
  lfMove(cats, 'cats'); lfMove($('[data-dd="lib-format"]'), 'format'); lfMove($('[data-lib-size]'), 'format'); lfMove($('[data-dd="lib-pal"]'), 'pal');
  lfMove($('.lib-photo'), 'preview'); lfMove($('[data-sc-shuffle]'), 'preview');
  const sh = $('[data-lib-sheet]'); sh.hidden = false; document.documentElement.classList.add('lf-lock');
  requestAnimationFrame(() => requestAnimationFrame(() => sh.classList.add('in')));
  click('tap');
}
function lfClose(apply) {
  if (!lf.open) return;
  const changed = lf.dirty;
  if (!apply && lf.snap) { Object.assign(state, { cat: lf.snap.cat, libFormat: lf.snap.libFormat, libPal: lf.snap.libPal, custom: lf.snap.custom }); save(); }
  if (apply) save();
  const sh = $('[data-lib-sheet]'); sh.classList.remove('in');
  const done = () => {
    sh.hidden = true; document.documentElement.classList.remove('lf-lock');
    lf.homes.reverse().forEach(([n, m]) => { m.replaceWith(n); }); lf.homes = [];
    const cats = $('[data-cats]'); cats.classList.remove('in-sheet'); cats.classList.toggle('open', lf.catsWasOpen);
    lf.open = false;
    if (apply && changed) { const g = $('[data-lib-grid]'); const y = g.getBoundingClientRect().top + scrollY - 90; if (scrollY > y) pageTo(y, fxOn()); drawLibrary(true, true); }
    else drawLibrary(false);
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) done(); else setTimeout(done, 300);
  click(apply ? 'ok' : 'tap');
}
$('[data-lib-fab]').onclick = lfOpen;
$('[data-lf-close]').onclick = () => lfClose(false);
$('[data-lf-apply]').onclick = () => lfClose(true);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && lf.open && !document.querySelector('.dd.open, .dd [aria-expanded="true"]')) lfClose(false); });
matchMedia('(max-width: 720px)').addEventListener('change', (e) => { if (!e.matches && lf.open) lfClose(true); });
addEventListener('routechange', () => { if (lf.open) lfClose(false); });

// Shuffle really mixes things up: your preview photo steps aside and every design takes its own colours again
$('[data-sc-shuffle]').onclick = () => { image = null; state.libPal = 'own'; save(); reshuffle(); click('tap'); drawLibrary(true, true); };
$('[data-sc-clear]').onclick = async () => { if (!(await ask('Remove the showcase photos?', 'They are deleted from this browser. Your own uploads and projects stay.'))) return; ownPool = false; try { await poolSave([]); } catch {} pool = await builtinPool(); reshuffle(); drawLibrary(true); $('[data-sc-note]').textContent = 'Your photos were removed. The built-in showcase is back.'; };
$('[data-lib-image]').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; image = await shrink(await readFile(f)); click('ok'); drawLibrary(true); };
$('[data-lib-grid]').addEventListener('click', (e) => {
  const a = e.target.closest('a.card'); if (!a) return;
  const id = a.getAttribute('href').split('/').pop();
  state.format = state.libFormat;
  // a palette you picked in the editor stays yours; the library palette only fills designs you have not coloured yourself
  if (state.palMine?.[id]) { /* keep it */ } else if (state.libPal !== 'own') state.pal[id] = state.libPal; else if (state.pal[id] == null && shuf.pal[id]) state.pal[id] = shuf.pal[id];
  const st = state.styles[id] ||= {}; if (!st.fd && !st.ft && !st.fm) Object.assign(st, baseFonts(id)); st.sf = 2;
  save();
});
$('[data-cats]').addEventListener('click', (e) => { const m = e.target.closest('[data-cat-more]'); if (m) { const box = $('[data-cats]'), on = !box.classList.contains('open'), h0 = box.offsetHeight; box.classList.toggle('open', on); m.setAttribute('aria-expanded', String(on)); m.setAttribute('aria-label', on ? 'Show fewer styles' : 'Show more styles'); const h1 = box.offsetHeight; if (h0 !== h1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) { box.style.overflow = 'hidden'; box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: on ? 300 : 240, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => { box.style.overflow = ''; }; } click('tap'); return; } const b = e.target.closest('.chip'); if (!b) return; state.cat = b.dataset.c; save(); click('tap'); drawLibrary(true); });

/* ---------------- Editor ---------------- */
const FONT_KIND = { Serif: ['serif', 'dmserif', 'young', 'gloock', 'bodoni', 'garamond', 'caslon', 'fraunces', 'playfair', 'cormorant', 'newsreader', 'librebodoni'], Mono: ['mono', 'jet', 'spacemono', 'dmmono', 'rubikmono', 'geistmono', 'martian', 'azeret', 'redhatmono'], Display: ['wide', 'black', 'condensed', 'unbounded', 'michroma', 'syne', 'bebas', 'oswald', 'barlow', 'shoulders', 'chakra', 'orbitron', 'narrow', 'leaguegothic', 'sixcaps', 'alumni', 'dela', 'krona', 'syncopate', 'tiltwarp', 'bowlby', 'climate', 'bungee', 'zendots'], 'Pixel & experimental': ['pixel', 'dot', 'monoton', 'press2p', 'vt323', 'pixelify', 'jersey', 'tiny5', 'micro5', 'sixtyfour', 'handjet', 'dotgothic', 'bytesized', 'workbench', 'glitch', 'majormono'] };
const fontKind = (k) => Object.keys(FONT_KIND).find((g) => FONT_KIND[g].includes(k)) || 'Sans';
const fontItems = (lbl) => [...(lbl ? [{ value: '', label: lbl }] : []), ...['Sans', 'Display', 'Serif', 'Mono', 'Pixel & experimental'].flatMap((g) => [{ group: g }, ...Object.entries(fonts).filter(([k]) => fontKind(k) === g).map(([k, v]) => ({ value: k, label: v.label, font: `'${v.family}'` }))]), ...(state.userFonts.length ? [{ group: 'Imported' }, ...state.userFonts.map((f) => ({ value: f.name, label: f.name, font: `'${f.name}'` }))] : []), { group: ' ' }, { value: '__import', label: '+ Import font (TTF, OTF, WOFF)' }];
let fontImportTo = null;
const withImport = (fn) => (v) => { if (v === '__import') { fontImportTo = fn; $('[data-font-file]').click(); return; } fn(v); };
let edShownTpl = null;
function drawEditor() {
  const tpl = getTemplate(state.tpl), st = styleOf(tpl.id);
  // switching to another template: the canvas blurs out and the new design sharpens in
  if (edShownTpl && edShownTpl !== tpl.id && !reduceMotion()) { const cv = $('[data-canvas]'); cv.classList.add('swap'); cv.animate([{ filter: 'blur(14px)', opacity: .35, transform: 'scale(.985)' }, { filter: 'blur(0)', opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => cv.classList.remove('swap'); }
  edShownTpl = tpl.id;
  // the editor starts with the fonts the library showed; after that the choice is the user's
  if (st.sf !== 2) { if (!st.fd && !st.ft && !st.fm) Object.assign(st, baseFonts(tpl.id)); st.sf = 2; save(); }
  $('[data-ed-name]').textContent = tpl.name;
  $('[data-ed-cat]').textContent = tpl.cat;
  dd('template', [...categories.flatMap((c) => [{ group: c }, ...templates.filter((t) => t.cat === c).map((t) => ({ value: t.id, label: t.name }))])], tpl.id, (v) => { go('/editor/' + v); });
  $('[data-ed-formats]').innerHTML = formatItems().map((f) => `<button type="button" class="chip" data-format="${f.value}" aria-pressed="${f.value === state.format}">${f.value === 'custom' ? 'Custom' : esc(f.label)}</button>`).join('')
    + (state.format === 'custom' ? `<span class="size"><input type="number" min="200" max="4000" value="${state.custom.w}" data-size="w" aria-label="Width in pixels"> × <input type="number" min="200" max="4000" value="${state.custom.h}" data-size="h" aria-label="Height in pixels"> px</span>` : '');
  // colours
  const cur = palFor(tpl.id);
  { const all = palList(), FEW = 11, ci = all.findIndex(([k]) => k === cur);
    const sw = ([k, l], i) => `<button type="button" class="sw${i >= FEW && i !== ci ? ' more' : ''}" data-pal="${k}" aria-pressed="${k === cur}" title="${esc(l)}" aria-label="${esc(l)} colours" style="background:${palSwatch(k)}"></button>`;
    const box = $('[data-ed-pals]'); box.innerHTML = all.map(sw).join('') + (all.length > FEW ? `<button type="button" class="sw sw-more" data-pals-more aria-expanded="${box.classList.contains('open')}" aria-label="More colours"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>` : ''); }
  const look = tpl.look || {};
  const pobj = palObj(cur);
  const base = cur === 'own' ? look : cur === 'brand' ? brand().colors : typeof pobj === 'object' ? pobj : palettes[cur] || look;
  $('[data-ed-colours]').innerHTML = [['bg', 'Background'], ['ink', 'Text'], ['accent', 'Accent'], ['accent2', 'Shapes'], ['g1', 'Gradient 1'], ['g2', 'Gradient 2'], ['logo', 'Logo']].map(([k, l]) => { const v = st[k] || base[k] || look[k] || (k === 'accent2' ? base.accent || look.accent : '') || (k === 'logo' ? base.ink || look.ink : '') || '#000000'; return `<button type="button" class="cbtn" data-colbtn="${k}" data-v="${esc(v)}"><i style="--c:${esc(v)}"></i><span>${l}</span><em>${esc(String(v).toUpperCase())}</em></button>`; }).join('');
  // shade with an arrow
  { const d = st.dg, box = $('[data-shade]');
    if (!d) box.innerHTML = `<button type="button" class="btn btn--line" data-dg-on><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M10 5h9v9"/></svg>Add shade</button>`;
    else {
      const cols = [['#000000', 'Black'], ['#ffffff', 'White'], [st.accent || base.accent, 'Accent'], [st.bg || base.bg, 'Background']], cur = d.c || '#000000', known = cols.some(([c]) => c === cur);
      box.innerHTML = `<div class="chips dg-kinds" role="group" aria-label="Shape">${[['fade', 'Fade'], ['arch', 'Arch'], ['vignette', 'Vignette']].map(([k, l]) => `<button type="button" class="chip" data-dgk="${k}" aria-pressed="${(d.kind || 'fade') === k}">${l}</button>`).join('')}</div>
        <div class="dg-cols">${cols.map(([c, l]) => `<button type="button" class="dg-col" data-dgc="${esc(c)}" aria-pressed="${cur === c}" title="${l}" aria-label="${l}"><i style="--c:${esc(c)}"></i></button>`).join('')}<button type="button" class="dg-col own" data-dg-pick data-v="${esc(cur)}" aria-pressed="${!known}" title="Your own colour" aria-label="Your own colour"><i style="--c:${esc(known ? 'transparent' : cur)}"></i></button></div>
        <div class="group dg-ranges">${rng('data-dgr', 's', 'Reach', .05, 1, .01, d.s ?? .6)}${rng('data-dgr', 'soft', 'Softness', .08, 1, .01, d.soft ?? 1)}${rng('data-dgr', 'op', 'Opacity', 0, 1, .01, d.op ?? +(0.35 + (d.s ?? .6) * 0.65).toFixed(2))}${isLineShade(d) ? rng('data-dgr', 'curve', 'Curve', -1, 1, .01, d.curve ?? 0) : ''}${d.kind === 'arch' ? rng('data-dgr', 'w', 'Arch width', 0, 1, .01, d.w ?? .6) : ''}</div>
        <div class="dd full" data-dd="dg-blend" data-label="Blend"></div>
        <button type="button" class="btn btn--line" data-dg-off>Remove shade</button>`;
      dd('dg-blend', BLENDS.map(([k, l]) => ({ value: k, label: l })), d.blend || 'normal', (v) => { st.dg.blend = v; save(); soon(); });
    } }
  // type
  dd('fd', fontItems(''), styleFor(state.tpl).fd || 'tight', withImport((v) => { st.fd = v; st.fdOwn = true; save(); drawEditor(); }));
  dd('ft', fontItems(''), styleFor(state.tpl).ft || 'tight', withImport((v) => { st.ft = v; st.fm = v; st.ftOwn = true; save(); drawEditor(); }));
  // photo sliders
  const slots = tpl.slots || [];
  { const cov = (st.extra || []).find((x) => x.cover);
    const bgRow = cov
      ? `<div class="slot bg-slot" data-layer-go="x:${cov.id}" role="button" tabindex="0"><img src="${cov.src}" alt=""><span>Background image</span><span class="slot-acts"><label class="slot-rep">Replace<input type="file" accept="image/*" data-bg-image hidden></label><button type="button" class="slot-del" data-bg-del aria-label="Remove the background image" title="Remove">${IC.trash}</button></span></div>`
      : `<label class="btn btn--line file-btn bg-add"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Add background image<input type="file" accept="image/*" data-bg-image hidden></label>`;
    // a template whose first photo slot is its background shows that photo under Background only, not twice
    const bgSlot = slots[0] === 'Background';
    const bgRowT = bgSlot && !cov ? (() => { const src = slotsFor(tpl.id)[0], on = !!src && selKey() === srcKey(src); return `<div class="slot bg-slot${on ? ' on' : ''}" data-slot-sel="0" role="button" tabindex="0" aria-pressed="${on}">${src ? `<img src="${src}" alt="">` : '<i>+</i>'}<span>Background image</span><label class="slot-rep">${src ? 'Replace' : 'Upload'}<input type="file" accept="image/*" data-slot="0" hidden></label></div>`; })() : '';
    const photoRows = !hasPhoto(tpl) ? '' : slots.length
      ? slots.map((l, i) => { if (bgSlot && i === 0) return ''; const src = slotsFor(tpl.id)[i], on = !!src && selKey() === srcKey(src); return `<div class="slot${on ? ' on' : ''}" data-slot-sel="${i}" role="button" tabindex="0" aria-pressed="${on}">${src ? `<img src="${src}" alt="">` : '<i>+</i>'}<span>${esc(l)}</span><label class="slot-rep">${src ? 'Replace' : 'Upload'}<input type="file" accept="image/*" data-slot="${i}" hidden></label></div>`; }).join('')
      : `<div class="slot" data-main-sel role="button" tabindex="0" aria-pressed="false"><img data-main-thumb alt=""><span>Photo</span><label class="slot-rep">Replace<input type="file" accept="image/*" data-ed-image hidden></label></div>`;
    $('[data-slots]').innerHTML = `<p class="g-title">Background</p>${bgRowT || bgRow}` + (photoRows ? `<p class="g-title">Template photos</p>${photoRows}` : '') + `<p class="g-title g-info">Other media<button type="button" class="info" data-info="A new picture on top of the design. Move it in the preview, round its corners and adjust it in Layers." aria-label="About other media"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></button></p>`; }
  syncPhotoSliders();
  { const ph = hasPhoto(tpl); $('[data-photo-pos]').hidden = !ph; $('[data-photo-pos-t]').hidden = !ph; $('[data-reset="photo"]').hidden = !ph; }
  { const ls = $('[data-logo-show]'); if (ls) ls.checked = !st.hideLogo; $('[data-logo-wrap]')?.classList.toggle('is-open', !st.hideLogo); }
  $('[data-ed-grads]').hidden = !hasPhoto(tpl); $('[data-ed-grads-l]').hidden = !hasPhoto(tpl);
  $('[data-ed-grads]').innerHTML = [['', 'None'], ...Object.entries(gradients).map(([k, v]) => [k, v.label]), ...(state.myGrads || []).map((g) => ['my:' + g.id, g.label])].map(([k, l]) => `<button type="button" class="chip" data-grad="${k}" aria-pressed="${(k.startsWith('my:') ? st.grad === 'custom' && st.gradFrom === k : (st.grad || '') === k)}">${esc(l)}</button>`).join('')
    + `<button type="button" class="chip chip--edit" data-grad="custom" aria-pressed="${st.grad === 'custom' && !st.gradFrom}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"/></svg>Make your own</button>`;
  drawGradEditor();
  // text fields, each with its own font, size and colour
  const addt = st.addt || [], values = { ...tpl.fields, ...Object.fromEntries(addt.map((k) => [k, (state.fields[tpl.id] || {})[k] ?? 'Lorem ipsum'])), ...Object.fromEntries(Object.entries(state.fields[tpl.id] || {}).filter(([k]) => k in tpl.fields)) };
  const map = fieldMap(tpl.id);
  // one look for the whole template: a headline font and a text font; untick it to set each text on its own
  $('[data-lookone]').checked = !st.perField;
  $('[data-fontrow-wrap]').classList.toggle('is-open', !st.perField);
  if (false) dd('onefont', fontItems(''), st.fd || 'tight', withImport((v) => { ['fd', 'ft', 'fm'].forEach((k) => (v ? (st[k] = v) : delete st[k])); if (v) { st.fdOwn = st.ftOwn = true; } else { delete st.fdOwn; delete st.ftOwn; } Object.values(st.el || {}).forEach((e) => delete e.f); save(); drawEditor(); }));
  // template tools: a dice for the running route
  { const tt = $('[data-tpl-tools]'), hasRoute = !!tpl.route;
    const hasArr = hasArrows(render(tpl.id, {}));
    tt.hidden = !hasRoute && !hasArr;
    tt.innerHTML = (hasArr ? `<p class="g-title">Arrows in this design</p>${arwBar('*', st.arrow)}` : '') + (hasRoute ? `<button type="button" class="btn btn--line wide" data-route-dice><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="15" cy="9" r="1.3" fill="currentColor"/><circle cx="9" cy="15" r="1.3" fill="currentColor"/></svg>New route</button>${st.rseed ? '<button type="button" class="link" data-route-reset>Back to the original route</button>' : ''}` : ''); }
  $('[data-fields]').innerHTML = Object.entries(values).map(([k, v]) => {
    const long = String(tpl.fields[k] ?? v).includes('\n') || String(tpl.fields[k] ?? v).length > 40;
    const ns = map[k] || [], e = (st.el || {})[ns[0]] || {};
    const tools = ns.length ? `<div class="ftools">${!st.perField ? '' : `<div class="dd mini" data-dd="ff-${k}"></div>`}<span class="sizer"><button type="button" data-fz="${k},-1" aria-label="Smaller text">A−</button><output data-fzpx="${k}">–</output><button type="button" data-fz="${k},1" aria-label="Bigger text">A+</button></span><button type="button" class="sel" data-select="${k}">Select</button><button type="button" class="cdot" title="Text colour" aria-label="Text colour" data-fcp="${k}" data-v="${esc(e.c || '#ffffff')}"><i style="background:${e.c || 'conic-gradient(#e8401c,#1f3fe0,#c6f432,#e8401c)'}"></i></button>${e.c ? `<button type="button" class="link" data-fcx="${k}">Reset colour</button>` : ''}</div>` : '';
    const added = addt.includes(k);
    return `<div class="field${added ? ' field--added' : ''}"><label for="f-${k}">${added ? `Added text ${addt.indexOf(k) + 1}<button type="button" class="fdel" data-addt-del="${k}" aria-label="Delete this text" title="Delete this text">${IC.trash}</button>` : esc({ values: 'chart values · 1 to 9 numbers', bars: 'bars · 1 to 9 numbers' }[k] || k)}</label>${long ? `<textarea id="f-${k}" data-k="${k}" rows="${Math.min(8, String(v).split('\n').length + 1)}">${esc(v)}</textarea>` : `<input id="f-${k}" data-k="${k}" value="${esc(v)}">`}${tools}${/[→↗↑↖←↙↓↘⌄➔➝⟶]/.test(String(v)) ? arwBar(k, (st.arw || {})[k]) : ''}</div>`;
  }).join('');
  if (st.perField) for (const [k, ns] of Object.entries(map)) if (ns.length) dd(`ff-${k}`, fontItems('Font'), ((st.el || {})[ns[0]] || {}).f || '', withImport((v) => { ns.forEach((n) => { const e = elOf(n); v ? (e.f = v) : delete e.f; }); save(); drawEditor(); }));
  // series
  const pg = st.pager || {};
  $('[data-pager-kinds]').innerHTML = [['none', 'None'], ...Object.entries(pagerKinds)].map(([k, l]) => `<button type="button" class="chip" data-pk="${k}" aria-pressed="${(pg.kind || 'none') === k}">${l}</button>`).join('');
  $('[data-pager-ctl]').hidden = !pg.kind || pg.kind === 'none';
  $('[data-pg-i]').textContent = pg.i || 1; $('[data-pg-n]').textContent = pg.n || 5;
  $('[data-pager-pos]').innerHTML = [['tl', 'Top left'], ['tc', 'Top'], ['tr', 'Top right'], ['bl', 'Bottom left'], ['bc', 'Bottom'], ['br', 'Bottom right']].map(([k, l]) => `<button type="button" class="chip" data-pp="${k}" aria-pressed="${(pg.pos || 'tr') === k}">${l}</button>`).join('');
  $('[data-pager-cbtn] i').style.background = pg.c || '#ffffff';
  // story bars always run across the top in the middle, so there is no position to pick
  { const fixed = pg.kind === 'bars'; $('[data-pager-pos]').hidden = fixed; $('[data-pager-pos]').previousElementSibling.hidden = fixed; }
  // projects
  if (state.projects.length) state.project = projectOf(state.project)?.id || state.projects[0].id; else state.project = '';
  dd('project', [...(state.projects.length ? state.projects.map((p) => ({ value: p.id, label: p.name, note: String(p.posts.length) })) : [{ value: '', label: 'My first series', note: 'New' }]), { value: '+', label: '+ New project' }], state.project, (v) => { if (v === '+') { const pr = { id: uid(), name: `Project ${state.projects.length + 1}`, posts: [] }; state.projects.push(pr); v = pr.id; } state.project = v; save(); drawEditor(); });
  const ed = state.editing && projectOf(state.editing.pid)?.posts.find((x) => x.id === state.editing.postId);
  const pe = packEdit() && packEdit().p.tpl === state.tpl ? packEdit() : null;
  $('[data-editing]').hidden = !ed && !pe;
  if (ed) { const pr = projectOf(state.editing.pid); $('[data-editing]').innerHTML = `Editing post ${pr.posts.indexOf(ed) + 1} of “${esc(pr.name)}”. <button type="button" class="link" data-stop-edit>Stop editing</button>`; }
  else if (pe) { const i = pe.m.posts.indexOf(pe.p), n = pe.m.posts.length; $('[data-editing]').innerHTML = `<span>Post ${i + 1} of ${n} in “${esc(pe.m.name)}” · changes save to My packs</span> <span class="ed-pk-nav"><button type="button" class="link" data-pk-post="-1"${i ? '' : ' disabled'}>‹ Previous</button><button type="button" class="link" data-pk-post="1"${i < n - 1 ? '' : ' disabled'}>Next ›</button><a class="link" href="#/mypacks/${pe.m.id}">Back to pack</a></span>`; }
  $('[data-save-post]').textContent = ed ? 'Update' : 'Save';
  drawCanvas();
  drawLayers();
  drawPhotoFx();
  // each text's font menu names the font it really uses
  // text sizes in pixels of the finished post
  { const ad = $('[data-canvas] .bi-ad'), F = fmt(state.format), sc = ad && F ? F.w / ad.clientWidth : 1;
    for (const [k, ns] of Object.entries(map)) { const o = $(`[data-fzpx="${k}"]`), el = ns.length && $(`[data-canvas] [data-n="${ns[0]}"]`); if (o && el) o.textContent = Math.round(parseFloat(getComputedStyle(el).fontSize) * sc) + ' px'; } }
  if (st.perField) for (const [k, ns] of Object.entries(map)) {
    const host = $(`[data-dd="ff-${k}"]`); if (!host || ((st.el || {})[ns[0]] || {}).f) continue;
    const el = $(`[data-canvas] [data-n="${ns[0]}"]`); if (!el) continue;
    const fam = getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim(), fk = Object.values(fonts).find((v) => v.family === fam), sp = $('.dd-btn span', host);
    if (sp) { sp.textContent = fk ? fk.label : fam; sp.style.fontFamily = `'${fam}'`; }
  }
}
const fmCache = {};
// Which text blocks (data-n) show which field: render once with marker text and look for the markers.
// added texts map to the numbers after the template's own texts
function fieldMap(id) {
  const base = baseFieldMap(id), add = (state.styles[id]?.addt) || [];
  if (!add.length) return base;
  const n0 = fmCount[id] ?? 0; return { ...base, ...Object.fromEntries(add.map((k, i) => [k, [String(n0 + i)]])) };
}
const fmCount = {};
function baseFieldMap(id) {
  if (fmCache[id]) return fmCache[id];
  const t = getTemplate(id), keys = Object.keys(t.fields), mark = Object.fromEntries(keys.map((k, i) => [k, `QZ${i}QZ`]));
  let html = ''; try { html = render(id, { fields: mark }); } catch { html = ''; }
  const out = Object.fromEntries(keys.map((k) => [k, []]));
  for (const m of html.matchAll(/<p data-n="(\d+)"[^>]*>([\s\S]*?)<\/p>/g)) keys.forEach((k, i) => { if (m[2].includes(`QZ${i}QZ`)) out[k].push(m[1]); });
  fmCount[id] = (html.match(/<p data-n="/g) || []).length;
  return (fmCache[id] = out);
}
const elOf = (n) => { const st = styleOf(state.tpl); st.el ||= {}; return (st.el[n] ||= {}); };
const projectOf = (id) => state.projects.find((p) => p.id === id);
const toHex = (c) => { if (/^#[0-9a-f]{6}$/i.test(c)) return c; const p = typeof parseCol === 'function' && parseCol(c); return p ? '#' + p.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') : '#000000'; };
let zoom = 1;
const tickStep = (pxPerUnit) => { for (const st of [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]) if (st * pxPerUnit >= 46) return st; return 1000; };
function rulerHtml(axis, len, total) {
  const k = len / total, st = tickStep(k), out = [];
  for (let v = 0; v <= total; v += st / 5) { const major = Math.abs(v / st - Math.round(v / st)) < 1e-6; out.push(`<i class="${major ? 'mj' : ''}" style="${axis === 'x' ? 'left' : 'top'}:${(v * k).toFixed(1)}px"></i>${major ? `<b style="${axis === 'x' ? 'left' : 'top'}:${(v * k).toFixed(1)}px">${Math.round(v)}</b>` : ''}`); }
  return out.join('');
}
function drawCanvas(light) {
  const f = fmt(state.format), canvas = $('[data-canvas]'), R = state.rulers !== false ? 22 : 0;
  const phone = innerWidth <= 720; // phones: the picture takes most of the width and about half the screen; the tools sit under it
  const avail = Math.max(200, canvas.clientWidth - (phone ? 16 + R : 24 + 44)), maxH = phone ? Math.max(220, innerHeight * .44 - R - 16) : Math.max(260, innerHeight * (innerWidth < 1100 ? .62 : .8) - 130);
  const base = Math.min(avail, 720 * Math.min(1.7, f.w / f.h), maxH * (f.w / f.h)); const H1 = Math.round(base * f.h / f.w);
  const W = Math.round(base * zoom), H = Math.round(W * f.h / f.w);
  const g = state.guides || { v: [], h: [] };
  // While dragging a slider only the ad itself changes: swap that and keep the toolbar, rulers and guides.
  const gr = state.grid || null, gx = gr ? W / f.w * gr.x : 0, gy = gr ? H / f.h * gr.y : 0;
  const shape = [W, H, H1, R, zoom, g.v.join(), g.h.join(), hist.undo.length, hist.redo.length, state.mirror, gr ? gr.x + 'x' + gr.y : '', gridOpen].join('|');
  const art = canvas.querySelector('.cv-art > .ad');
  if (light && art && canvas.dataset.shape === shape) {
    art.outerHTML = ad(state.tpl, { format: state.format, full: true });
    afterCanvas();
    return;
  }
  canvas.dataset.shape = shape;
  canvas.innerHTML = `<div class="cv-tools">
      <div class="cv-l"><button type="button" class="tb tb-lock${state.snap !== false ? ' on' : ''}" data-cv="snap" aria-pressed="${state.snap !== false}" title="${state.snap !== false ? 'Snap on: texts lock to the grid, the centre and the edges' : 'Snap off: move freely'}" aria-label="Snap to grid and centre"><svg viewBox="0 0 24 24">${state.snap !== false ? '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>' : '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>'}</svg></button><button type="button" class="tb${R ? ' on' : ''}" data-cv="rulers" title="${R ? 'Hide rulers' : 'Show rulers'}" aria-label="${R ? 'Hide rulers' : 'Show rulers'}"><svg viewBox="0 0 24 24"><path d="M3 8h18v8H3zM7 8v3M11 8v4M15 8v3M19 8v4"/></svg></button><span class="cv-gridw"><button type="button" class="tb${gr ? ' on' : ''}" data-cv="grid" aria-expanded="${gridOpen}" title="${gr ? 'Hide the guides' : 'Choose guides'}" aria-label="${gr ? 'Hide the guides' : 'Choose guides'}"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/></svg></button>${gridOpen ? gridPop(f, gr) : ''}</span>${R ? `<button type="button" class="tb${state.mirror !== false ? ' on' : ''}" data-cv="mirror" title="Mirror new guides from the centre"><svg viewBox="0 0 24 24"><path d="M12 3v18M8 7l-4 5 4 5M16 7l4 5-4 5"/></svg><span>Mirror</span></button>${g.v.length + g.h.length ? '<button type="button" class="tb" data-cv="clear" title="Clear guides" aria-label="Clear guides"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg><span>Clear guides</span></button>' : ''}` : ''}</div>
      <div class="cv-r"><button type="button" class="tb tb-reset" data-cv="reset" title="Reset template"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg><span>Reset</span></button><button type="button" class="tb ic" data-undo aria-label="Undo" title="Undo (Ctrl+Z)"${hist.undo.length ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button><button type="button" class="tb ic" data-redo aria-label="Redo" title="Redo (Ctrl+Shift+Z)"${hist.redo.length ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/></svg></button><i class="cv-sep"></i><button type="button" class="tb ic" data-cv="out" aria-label="Zoom out"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6"/></svg></button><button type="button" class="tb zl" data-cv="fit" title="Fit">${Math.round(zoom * 100)}%</button><button type="button" class="tb ic" data-cv="in" aria-label="Zoom in"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M7.5 10.5h6M10.5 7.5v6"/></svg></button><button type="button" class="tb ic" data-cv="hist" aria-label="Template history" title="Templates you changed lately"><svg viewBox="0 0 24 24"><path d="M3.5 12a8.5 8.5 0 1 0 2.5-6M3.5 4v4h4M12 8v4.5l3 2"/></svg></button></div></div>
    <div class="cv-scroll" style="height:${H1 + (phone ? R + 16 : 52)}px"><div class="cv-wrap" style="--R:22px">
      ${R ? `<div class="ruler x" data-ruler="h" style="width:${W}px">${rulerHtml('x', W, f.w)}</div><div class="ruler y" data-ruler="v" style="height:${H}px">${rulerHtml('y', H, f.h)}</div><i class="ruler-c"></i>` : ''}
      <div class="cv-art" style="width:${W}px;height:${H}px">${ad(state.tpl, { format: state.format, full: true })}
        ${gr ? `<div class="cv-grid" style="background-size:${gx}px ${gy}px"></div>` : ''}
        ${R ? `<div class="guides">${g.v.map((x, i) => `<i class="gl v" data-g="v,${i}" style="left:${x}%"></i>`).join('')}${g.h.map((y, i) => `<i class="gl h" data-g="h,${i}" style="top:${y}%"></i>`).join('')}<i class="gl c v" style="left:50%"></i><i class="gl c h" style="top:50%"></i></div>` : ''}
      </div></div></div>`;
  placeWrap();
  afterCanvas();
  if (!light) drawSide();
}
let gridOpen = false, gridCustom = false;
const GRID_PRESETS = [[0, 0, 'None'], [10, 10], [20, 20], [50, 50], [100, 100]];
const numBox = (k, label, v, max) => `<label class="nb"><span>${label}</span><span class="nb-f"><input type="number" min="2" max="${max}" value="${v}" data-grid-${k} inputmode="numeric"><span class="nb-s"><button type="button" tabindex="-1" data-nb="${k},1" aria-label="${label} up"><svg viewBox="0 0 12 12"><path d="m3 7.5 3-3 3 3"/></svg></button><button type="button" tabindex="-1" data-nb="${k},-1" aria-label="${label} down"><svg viewBox="0 0 12 12"><path d="m3 4.5 3 3 3-3"/></svg></button></span></span></label>`;
function gridPop(f, gr) {
  const isPreset = gr && GRID_PRESETS.some(([x, y]) => x && gr.x === x && gr.y === y), custom = gridCustom || (gr && !isPreset);
  return `<div class="cv-pop" role="dialog" aria-label="Guides"><p class="cv-pop-t">Guides</p>
    <div class="cv-pop-grid">${GRID_PRESETS.map(([x, y, l]) => `<button type="button" class="chip" data-gridp="${x}x${y}" aria-pressed="${!custom && (gr ? gr.x === x && gr.y === y : !x)}">${l || `${x}×${y}`}</button>`).join('')}<button type="button" class="chip" data-grid-custom aria-pressed="${!!custom}">Custom</button></div>
    ${custom ? `<div class="cv-pop-row">${numBox('x', 'Across', gr?.x || 24, f.w)}${numBox('y', 'Down', gr?.y || 24, f.h)}<button type="button" class="btn" data-grid-apply>Apply</button></div>` : ''}</div>`;
}
document.addEventListener('pointerdown', (e) => { if (gridOpen && !e.target.closest('.cv-gridw')) { gridOpen = false; drawCanvas(); } });
document.addEventListener('keydown', (e) => { if (gridOpen && e.key === 'Escape') { gridOpen = false; drawCanvas(); } if (gridOpen && e.key === 'Enter' && e.target.matches?.('[data-grid-x],[data-grid-y]')) $('[data-grid-apply]')?.click(); });
function afterCanvas() {
  const cvAd = $('[data-canvas] .cv-art .bi-ad'); if (cvAd) fitAd(cvAd);
  if (picked != null) $(`[data-canvas] [data-n="${picked}"]`)?.classList.add('is-picked');
  if (layerSel?.startsWith('x:')) $(`[data-canvas] [data-x="${layerSel.slice(2)}"]`)?.classList.add('is-picked');
  markPhoto();
  drawShadeHandle();
  { const pk = $('[data-picked]'); if (pk) pk.hidden = true; }
  { const fm = fieldMap(state.tpl); $$('[data-select]').forEach((b) => { const on = picked != null && (fm[b.dataset.select] || []).map(String).includes(String(picked)); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Selected' : 'Select'; }); }
  drawPhotoSel();
}
// The previews on the right (every format, gradients, palettes) are the heaviest part of a redraw:
// while something is being dragged they wait until the movement stops.
function drawSide() {
  clearTimeout(sideTimer); sideTimer = 0;
  if (!state?.tpl || $('#editor').hidden) return;
  $('[data-v-formats]').innerHTML = formatItems().slice(0, 5).map((x) => `<button type="button" data-format="${x.value}">${ad(state.tpl, { format: x.value })}${esc(x.label)}</button>`).join('');
  const tplNow = getTemplate(state.tpl), gsec = $('[data-v-grads]');
  gsec.hidden = !hasPhoto(tplNow); $('[data-v-grads-l]').hidden = !hasPhoto(tplNow);
  if (hasPhoto(tplNow)) gsec.innerHTML = [['', 'None'], ...Object.entries(gradients).map(([k, v]) => [k, v.label])].map(([k, l]) => `<button type="button" data-grad="${k}" aria-pressed="${(styleOf(state.tpl).grad || '') === k}">${ad(state.tpl, { format: 'square', style: { ...styleOf(state.tpl), grad: k } })}${esc(l)}</button>`).join('');
  $('[data-v-pals]').innerHTML = palList().slice(0, 9).map(([k, l]) => `<button type="button" data-pal="${k}">${ad(state.tpl, { format: 'square', palette: k, style: { ...styleOf(state.tpl), bg: '', ink: '', accent: '', g1: '', g2: '' } })}${esc(l)}</button>`).join('');
}
// The text's own ink box (not its full CSS box), so short lines can move to the edge.
function inkRect(el) { try { const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect(); return b.width ? b : el.getBoundingClientRect(); } catch { return el.getBoundingClientRect(); } }
// Magnetic snapping: the slower you move, the wider the pull, like Photoshop. Returns [value, snappedTo|null].
function magnet(v, targets, speed, px) { const th = (px || 8) / (1 + speed * 2.5); let best = null; for (const t of targets) if (Math.abs(v - t) <= th && (best == null || Math.abs(v - t) < Math.abs(v - best))) best = t; return best == null ? [v, null] : [best, best]; }
function speedOf(tr, ev) { const now = performance.now(), d = Math.hypot(ev.clientX - tr.x, ev.clientY - tr.y) / Math.max(1, now - tr.t); tr.v = tr.v * .7 + d * .3; tr.x = ev.clientX; tr.y = ev.clientY; tr.t = now; return tr.v; }
function dragGuide(axis, idx, e) {
  const art = $('[data-canvas] .cv-art'); if (!art) return; e.preventDefault();
  const g = state.guides ||= { v: [], h: [] }, list = g[axis], r = art.getBoundingClientRect(), len = axis === 'v' ? r.width : r.height;
  const old = idx == null ? null : list[idx], partner = old == null || state.mirror === false ? -1 : list.findIndex((x, j) => j !== idx && Math.abs(x - (100 - old)) < .3);
  let line = idx == null ? null : art.querySelector(`[data-g="${axis},${idx}"]`);
  if (!line) { line = document.createElement('i'); line.className = `gl ${axis} live`; art.querySelector('.guides').appendChild(line); }
  const mline = partner >= 0 ? art.querySelector(`[data-g="${axis},${partner}"]`) : null;
  const tr = { x: e.clientX, y: e.clientY, t: performance.now(), v: 0 }; let pos = old ?? 0;
  const others = list.filter((_, j) => j !== idx && j !== partner);
  const move = (ev) => {
    const sp = speedOf(tr, ev), raw = ((axis === 'v' ? ev.clientX - r.left : ev.clientY - r.top) / len) * 100;
    const tg = [50, 0, 100, ...others, ...others.map((x) => 100 - x)];
    const [p, hit] = magnet(raw * len / 100, tg.map((x) => x * len / 100), sp, 10);
    pos = +(p / len * 100).toFixed(2);
    line.style[axis === 'v' ? 'left' : 'top'] = pos + '%'; line.classList.toggle('hit', hit != null); line.classList.toggle('out', pos < -1 || pos > 101);
    if (mline) mline.style[axis === 'v' ? 'left' : 'top'] = (100 - pos) + '%';
  };
  const up = () => {
    removeEventListener('pointermove', move);
    const gone = pos < -1 || pos > 101;
    const rest = list.filter((_, j) => j !== idx && j !== partner);
    if (!gone) { rest.push(pos); if (state.mirror !== false && Math.abs(pos - 50) > .3 && (partner >= 0 || idx == null)) rest.push(+(100 - pos).toFixed(2)); }
    g[axis] = [...new Set(rest.map((x) => +x.toFixed(2)))].sort((a, b) => a - b); save(); drawCanvas();
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true });
}
// the artboard floats in a fixed viewport; pan holds its top-left corner (null = centred)
let pan = null;
function placeWrap() {
  const sc = $('[data-canvas] .cv-scroll'), w = sc?.querySelector('.cv-wrap'); if (!w) return;
  const sw = sc.clientWidth, sh = sc.clientHeight, ww = w.offsetWidth, wh = w.offsetHeight;
  const clamp = (v, size, box) => Math.max(Math.min(0, box - size) - 120, Math.min(Math.max(0, box - size) + 120, v));
  if (!pan || zoom <= 1) pan = null;
  const x = pan ? clamp(pan.x, ww, sw) : (sw - ww) / 2, y = pan ? clamp(pan.y, wh, sh) : (sh - wh) / 2;
  if (pan) pan = { x, y };
  w.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  sc.classList.toggle('can-pan', zoom > 1);
}
// the plus and minus buttons step through set zoom levels; the mouse wheel zooms freely
const ZOOMS = [.5, .6, .7, .8, .9, 1, 1.2, 1.5, 1.75, 2, 2.5, 3, 4, 5];
function setZoom(z, cx, cy) {
  const sc = $('[data-canvas] .cv-scroll'), art = $('[data-canvas] .cv-art'); if (!sc || !art) return;
  const old = zoom; zoom = Math.max(.5, Math.min(5, +z.toFixed(3))); if (zoom === old) return;
  const s0 = sc.getBoundingClientRect(), a = art.getBoundingClientRect();
  if (cx == null) { cx = s0.left + s0.width / 2; cy = s0.top + s0.height / 2; }
  const fx = (cx - a.left) / a.width, fy = (cy - a.top) / a.height;
  drawCanvas();
  const a2 = $('[data-canvas] .cv-art'); if (!a2 || zoom <= 1) return;
  // keep the point under the pointer where it was
  pan = { x: cx - s0.left - fx * a2.offsetWidth - a2.offsetLeft, y: cy - s0.top - fy * a2.offsetHeight - a2.offsetTop };
  placeWrap();
}
$('[data-canvas]').addEventListener('wheel', (e) => { if (!e.target.closest('.cv-scroll')) return; e.preventDefault(); const d = Math.max(-60, Math.min(60, e.deltaMode ? e.deltaY * 16 : e.deltaY)); setZoom(zoom * Math.exp(-d * .0025), e.clientX, e.clientY); }, { passive: false });
// drag the empty area around the artboard to pan when zoomed in
$('[data-canvas]').addEventListener('pointerdown', (e) => {
  const sc = e.target.closest('.cv-scroll'); if (!sc || zoom <= 1 || e.target.closest('.cv-art, [data-ruler], [data-g]')) return;
  e.preventDefault(); const w = sc.querySelector('.cv-wrap'), m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(w.style.transform) || [0, 0, 0];
  const x0 = +m[1], y0 = +m[2], sx = e.clientX, sy = e.clientY; sc.classList.add('panning');
  const move = (ev) => { pan = { x: x0 + ev.clientX - sx, y: y0 + ev.clientY - sy }; placeWrap(); };
  addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); sc.classList.remove('panning'); }, { once: true });
});
$('[data-canvas]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cv]');
  const k = b?.dataset.cv;
  if (k === 'in') setZoom(ZOOMS.find((z) => z > zoom + .001) ?? 5); if (k === 'out') setZoom([...ZOOMS].reverse().find((z) => z < zoom - .001) ?? .5); if (k === 'fit') { zoom = 1; pan = null; drawCanvas(); }
  if (k === 'rulers') { state.rulers = state.rulers === false; save(); drawCanvas(); }
  if (k === 'snap') { state.snap = state.snap === false; save(); click('tap'); drawCanvas(); }
  if (k === 'hist') { openTplHist(); return; }
  if (k === 'reset') { resetTpl(); return; }
  if (k === 'grid') { if (state.grid && !gridOpen) { state.grid = null; save(); click('tap'); drawCanvas(); return; } gridOpen = !gridOpen; gridCustom = false; drawCanvas(); }
  if (e.target.closest('[data-grid-custom]')) { gridCustom = true; drawCanvas(); setTimeout(() => $('[data-grid-x]')?.focus(), 30); }
  const nb = e.target.closest('[data-nb]'); if (nb) { const [k, d] = nb.dataset.nb.split(','), inp = $(`[data-grid-${k}]`); inp.value = Math.max(2, Math.min(+inp.max, (Math.round(+inp.value) || 24) + +d)); }
  const gp = e.target.closest('[data-gridp]'); if (gp) { const [x, y] = gp.dataset.gridp.split('x').map(Number); state.grid = x ? { x, y } : null; gridOpen = false; gridCustom = false; save(); click('tap'); drawCanvas(); }
  if (e.target.closest('[data-grid-apply]')) { const x = Math.round(+$('[data-grid-x]').value), y = Math.round(+$('[data-grid-y]').value); if (x >= 2 && y >= 2) { state.grid = { x, y }; gridOpen = false; save(); click('ok'); drawCanvas(); } else toast('Use a spacing of at least 2 px.'); }
  if (k === 'mirror') { state.mirror = state.mirror === false; save(); drawCanvas(); }
  if (k === 'clear') ask('Remove all guides?', 'The rulers stay, only the guide lines go.').then((ok) => { if (ok) { state.guides = { v: [], h: [] }; save(); drawCanvas(); } });
});
new ResizeObserver(() => { if (!$('#editor').hidden) soon(); }).observe($('[data-canvas]'));
let redraw = 0, sideTimer = 0;
const soon = () => { cancelAnimationFrame(redraw); redraw = requestAnimationFrame(() => drawCanvas(true)); clearTimeout(sideTimer); sideTimer = setTimeout(drawSide, 380); };
$('#editor').addEventListener('click', (e) => {
  const tab = e.target.closest('[data-tab]');
  if (tab) { $$('[data-tab]').forEach((t) => t.setAttribute('aria-selected', String(t === tab))); $$('[data-pane]').forEach((pn) => { pn.hidden = pn.dataset.pane !== tab.dataset.tab; }); }
  const f = e.target.closest('[data-format]'), p = e.target.closest('[data-pal]'), r = e.target.closest('[data-reset]'), m = e.target.closest('[data-move]');
  if (f) { state.format = f.dataset.format; save(); click('tap'); drawEditor(); }
  if (p) { state.pal[state.tpl] = p.dataset.pal; (state.palMine ||= {})[state.tpl] = 1; const st = styleOf(state.tpl); ['bg', 'ink', 'accent', 'accent2', 'g1', 'g2'].forEach((k) => delete st[k]); save(); click('tap'); drawEditor(); }
  if (r) {
    const st = styleOf(state.tpl), k = r.dataset.reset;
    const msg = { text: ['Back to the example text?', 'Your texts, fonts, sizes and colours of this template are replaced by the example.'], nudge: ['Reset all positions?', 'Every text you moved goes back to its place.'], colours: ['Reset colours?', 'Your own colours for this template are removed.'], photo: ['Reset all photos?', 'Every picture you added or replaced is removed, and position, zoom, overlay and logo size go back to default.'] }[k];
    if (msg) { ask(msg[0], msg[1]).then((ok) => { if (ok) doReset(k); }); return; }
  }
  if (false) {
    if (k === 'colours') ['bg', 'ink', 'accent', 'accent2', 'g1', 'g2', 'logo'].forEach((x) => delete st[x]);
    if (k === 'photo') { ['ix', 'iy', 'iz', 'ov', 'ls'].forEach((x) => delete st[x]); delete st.photoFx; if (st.layers?.op) delete st.layers.op.photo; }
    if (k === 'text') delete state.fields[state.tpl];
    if (k === 'nudge') { delete st.nudge; picked = null; }
    if (k === 'text') delete st.el;
    save(); click('tap'); drawEditor();
  }
  if (m && picked != null) { if (m.dataset.move === 'center') centreX(); else { const [dx, dy] = m.dataset.move.split(',').map(Number); const k = state.snap !== false ? 2 : 1; nudgeBy(dx * k, dy * k); } }
  const gb = e.target.closest('[data-grad]'); if (gb) {
    const st = styleOf(state.tpl), k = gb.dataset.grad;
    if (k === 'custom') { st.gradC ||= gradStart(st.grad); st.grad = 'custom'; delete st.gradFrom; }
    else if (k.startsWith('my:')) { const g = (state.myGrads || []).find((x) => 'my:' + x.id === k); if (g) { st.gradC = JSON.parse(JSON.stringify(g.g)); st.grad = 'custom'; st.gradFrom = k; } }
    else if (k) { st.grad = k; delete st.gradFrom; } else { delete st.grad; delete st.gradFrom; }
    save(); click('tap'); drawEditor();
  }
  const sel = e.target.closest('[data-select]'); if (sel) { const ns = fieldMap(state.tpl)[sel.dataset.select] || []; if (ns.length) { const on = ns.map(String).includes(String(picked)); picked = on ? null : ns[0]; layerSel = on ? null : 't' + ns[0]; photoSel = null; click('tap'); drawCanvas(); drawLayers(); const c = $('[data-canvas]'); if (c.getBoundingClientRect().bottom < 0 || c.getBoundingClientRect().top > innerHeight) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
  const fz = e.target.closest('[data-fz]'); if (fz) { const [k, d] = fz.dataset.fz.split(','); (fieldMap(state.tpl)[k] || []).forEach((n) => { const el = elOf(n); el.z = Math.max(.4, Math.min(3, +((el.z || 1) + d * .1).toFixed(2))); }); save(); drawEditor(); }
  const fcx = e.target.closest('[data-fcx]'); if (fcx) { (fieldMap(state.tpl)[fcx.dataset.fcx] || []).forEach((n) => delete elOf(n).c); save(); drawEditor(); }
  const pk = e.target.closest('[data-pk]'); if (pk) { const st = styleOf(state.tpl); st.pager = { i: 1, n: 5, pos: 'tr', ...(st.pager || {}), kind: pk.dataset.pk }; save(); drawEditor(); }
  const pp = e.target.closest("[data-pp]"); if (pp && pp.closest('[data-pager-pos]')) { styleOf(state.tpl).pager.pos = pp.dataset.pp; save(); click('tap'); drawEditor(); }
  const pgb = e.target.closest('[data-pg]'); if (pgb) { const p = styleOf(state.tpl).pager; const [k, d] = pgb.dataset.pg.split(','); p[k] = Math.max(1, Math.min(20, (+p[k] || (k === 'n' ? 5 : 1)) + +d)); if (p.i > p.n) p.i = p.n; save(); drawEditor(); }
  if (e.target.closest('[data-save-post]')) savePost();
  const cb = e.target.closest('[data-colbtn]'); if (cb) { const k = cb.dataset.colbtn; openPicker(cb, cb.dataset.v, (v) => { styleOf(state.tpl)[k] = v; cb.dataset.v = v; cb.querySelector('i').style.setProperty('--c', v); cb.querySelector('em').textContent = v.toUpperCase(); save(); soon(); }); }
  const fcp = e.target.closest('[data-fcp]'); if (fcp) { const k = fcp.dataset.fcp; openPicker(fcp, fcp.dataset.v, (v) => { (fieldMap(state.tpl)[k] || []).forEach((n) => { elOf(n).c = v; }); fcp.querySelector('i').style.background = v; save(); soon(); }); }
  const pcb = e.target.closest('[data-pager-cbtn]'); if (pcb) openPicker(pcb, styleOf(state.tpl).pager?.c || '#ffffff', (v) => { styleOf(state.tpl).pager.c = v; pcb.querySelector('i').style.background = v; save(); soon(); });
  if (e.target.closest('[data-save-pal]')) { const st = styleOf(state.tpl); const vals = Object.fromEntries($$('[data-colbtn]').map((b) => [b.dataset.colbtn, b.dataset.v])); const pal = { id: uid(), label: `My palette ${(state.myPalettes || []).length + 1}`, ...vals, ...Object.fromEntries(['bg', 'ink', 'accent', 'accent2', 'g1', 'g2'].filter((k) => st[k]).map((k) => [k, st[k]])) }; (state.myPalettes ||= []).push(pal); state.pal[state.tpl] = 'my:' + pal.id; ['bg', 'ink', 'accent', 'accent2', 'g1', 'g2'].forEach((k) => delete st[k]); save(); drawEditor(); status(`Saved as “${pal.label}”. It is now in every palette list.`); }
  if (e.target.closest('[data-stop-edit]')) { delete tplImg[state.tpl]; delete slotImgs[state.tpl]; state.editing = null; save(); drawEditor(); }
  const pkp = e.target.closest('[data-pk-post]'); if (pkp) { const pe = packEdit(); if (pe) { saveNow(); const q = pe.m.posts[pe.m.posts.indexOf(pe.p) + +pkp.dataset.pkPost]; if (q) openPackPost(pe.m, q); } }
});
function centreX() {
  const adEl = $('[data-canvas] .bi-ad'), el = $(`[data-canvas] [data-n="${picked}"]`); if (!adEl || !el) return;
  const a = adEl.getBoundingClientRect(), r = inkRect(el), u = Math.min(a.width, a.height) / 100;
  nudgeBy(((a.left + a.width / 2) - (r.left + r.width / 2)) / u, 0);
}
function nudgeBy(dx, dy) {
  const st = styleOf(state.tpl); st.nudge ||= {}; const v = st.nudge[picked] || [0, 0];
  const adEl = $('[data-canvas] .bi-ad'), el = $(`[data-canvas] [data-n="${picked}"]`);
  // with "keep inside the edges" on, the pad and the arrow keys stop at the edge too, same as the mouse
  if (state.snap !== false && adEl && el) {
    const a = adEl.getBoundingClientRect(), r = inkRect(el), u = Math.min(a.width, a.height) / 100;
    const lim = (d, lo, hi) => (hi < lo ? d : Math.max(lo, Math.min(hi, d)));
    dx = lim(dx, (a.left - r.left) / u, (a.right - r.right) / u); dy = lim(dy, (a.top - r.top) / u, (a.bottom - r.bottom) / u);
    if (Math.abs(dx) < .005 && Math.abs(dy) < .005) return;
  }
  st.nudge[picked] = [+(v[0] + dx).toFixed(2), +(v[1] + dy).toFixed(2)];
  if (el) { el.style.setProperty('--nx', st.nudge[picked][0]); el.style.setProperty('--ny', st.nudge[picked][1]); } // move it now, so the next press measures the new place
  save(); soon();
}
$('#editor').addEventListener('input', (e) => {
  const t = e.target, st = styleOf(state.tpl);
  if (t.dataset.k) {
    // an empty text would leave nothing on the design to grab: the field may be cleared while typing,
    // but the design keeps its last text and the field shows a red note until something is written
    const fld = t.closest('.field');
    if (!t.value.trim()) { if (fld && !fld.querySelector('.f-empty')) fld.insertAdjacentHTML('beforeend', '<p class="f-empty" role="alert">This text can’t be empty. Write at least one character.</p>'); fld?.classList.add('is-empty'); return; }
    fld?.classList.remove('is-empty');
    (state.fields[state.tpl] ||= {})[t.dataset.k] = t.value; save(); soon();
  }
  if (t.dataset.col) { st[t.dataset.col] = t.value; save(); soon(); }
  if (t.dataset.st) { const k = t.dataset.st, sk = selKey(); if (sk && ['ix', 'iy', 'iz'].includes(k)) { st.mpos ||= {}; const p = st.mpos[sk] || [st.ix ?? 50, st.iy ?? 50, st.iz ?? 1]; p[{ ix: 0, iy: 1, iz: 2 }[k]] = +t.value; st.mpos[sk] = p; } else st[k] = +t.value; save(); soon(); }
  if (t.dataset.logoShow !== undefined) { st.hideLogo = !t.checked; $('[data-logo-wrap]')?.classList.toggle('is-open', t.checked); save(); soon(); }
  if (t.dataset.fc) { (fieldMap(state.tpl)[t.dataset.fc] || []).forEach((n) => { elOf(n).c = t.value; }); save(); soon(); }
  if (t.dataset.pagerC !== undefined) { styleOf(state.tpl).pager.c = t.value; save(); soon(); }
  if (t.dataset.lookone !== undefined) { st.perField = !t.checked; if (t.checked) { Object.values(st.el || {}).forEach((x) => delete x.f); delete st.oneFont; } save(); click('tap'); drawEditor(); }
  if (t.dataset.snap !== undefined) { state.snap = t.checked; save(); }
  if (t.dataset.size) { state.custom[t.dataset.size] = Math.max(200, Math.min(4000, +t.value || 1080)); save(); soon(); }
});
// pick and drag text, or drag the photo
$('[data-canvas]').addEventListener('pointerdown', (e) => {
  const rl = e.target.closest('[data-ruler]'); if (rl) return dragGuide(rl.dataset.ruler, null, e);
  const gl = e.target.closest('[data-g]'); if (gl) { const [ax, i] = gl.dataset.g.split(','); return dragGuide(ax, +i, e); }
  const adEl = e.target.closest('.bi-ad'); if (!adEl) return;
  const rect = adEl.getBoundingClientRect(), u = Math.min(rect.width, rect.height) / 100;
  // pick the text whose own letters are under the pointer (a wide text box must not hide a smaller one)
  const hits = $$('[data-n]', adEl).filter((n) => { const r = inkRect(n); return e.clientX >= r.left - 4 && e.clientX <= r.right + 4 && e.clientY >= r.top - 4 && e.clientY <= r.bottom + 4; });
  // nothing is picked by clicking the preview: choose a text, picture or photo in the panel on the left, then drag it here
  const st = styleOf(state.tpl), sx = e.clientX, sy = e.clientY, under = document.elementsFromPoint(sx, sy);
  const textEl = picked != null ? hits.find((n) => n.dataset.n === String(picked)) || null : null;
  const xEl = layerSel?.startsWith('x:') ? under.find((n) => n.matches?.('.bi-extra') && n.dataset.x === layerSel.slice(2)) || null : null;
  const photoHit = layerSel === 'photo' ? under.find((n) => n.matches?.('.bi-media') && adEl.contains(n) && (!photoSel?.startsWith('photo:') || srcKey(n.getAttribute('src')) === photoSel.slice(6))) || null : null;
  if (!textEl && !xEl && !photoHit) return;
  e.preventDefault();
  if (xEl) {
    const x = (st.extra || []).find((q) => q.id === xEl.dataset.x); if (!x) return;
    // the background photo fills the canvas, so dragging slides the picture inside it and the spot is kept after you let go
    if (x.cover) {
      const p0 = x.px ?? 50, q0 = x.py ?? 50, cl = (v) => Math.max(0, Math.min(100, v));
      const move = (ev) => { x.px = +cl(p0 - ((ev.clientX - sx) / rect.width) * 160).toFixed(1); x.py = +cl(q0 - ((ev.clientY - sy) / rect.height) * 160).toFixed(1); xEl.style.objectPosition = `${x.px}% ${x.py}%`; };
      addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); save(); drawLayerProps(); soon(); }, { once: true });
      return;
    }
    const x0 = x.x ?? 50, y0 = x.y ?? 50;
    const move = (ev) => {
      let nx = x0 + ((ev.clientX - sx) / rect.width) * 100, ny = y0 + ((ev.clientY - sy) / rect.height) * 100;
      if (!ev.altKey) { if (Math.abs(nx - 50) < 1.2) nx = 50; if (Math.abs(ny - 50) < 1.2) ny = 50; }
      x.x = +nx.toFixed(2); x.y = +ny.toFixed(2);
      xEl.style.left = x.x + '%'; xEl.style.top = x.y + '%';
    };
    addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); save(); soon(); }, { once: true });
    return;
  }
  if (textEl) {
    const v0 = (st.nudge || {})[picked] || [0, 0], r0 = inkRect(textEl), snap = state.snap !== false;
    const canvas = $('[data-canvas]'); canvas.classList.add('guiding');
    const lim = (d, lo, hi) => (hi < lo ? d : Math.max(lo, Math.min(hi, d)));
    const g = state.guides || { v: [], h: [] }, tr = { x: sx, y: sy, t: performance.now(), v: 0 };
    const vx = [50, ...(state.rulers !== false ? g.v : [])].map((p) => rect.left + rect.width * p / 100), hy = [50, ...(state.rulers !== false ? g.h : [])].map((p) => rect.top + rect.height * p / 100);
    const move = (ev) => {
      let dx = (ev.clientX - sx) / u, dy = (ev.clientY - sy) / u;
      // hold Alt to move freely: no edges, no magnets, no rounding
      if (ev.altKey) { canvas.classList.remove('on-x', 'on-y'); $$('[data-canvas] .gl').forEach((l) => l.classList.remove('hit')); }
      else if (snap) {
        const sp = speedOf(tr, ev);
        dx = lim(dx, (rect.left - r0.left) / u, (rect.right - r0.right) / u); dy = lim(dy, (rect.top - r0.top) / u, (rect.bottom - r0.bottom) / u);
        const L = r0.left + dx * u, Rr = r0.right + dx * u, C = (L + Rr) / 2, T = r0.top + dy * u, B = r0.bottom + dy * u, M = (T + B) / 2;
        let sxHit = null, syHit = null;
        for (const edge of [C, L, Rr]) { const [v, h] = magnet(edge, vx, sp, 9); if (h != null) { dx += (v - edge) / u; sxHit = h; break; } }
        for (const edge of [M, T, B]) { const [v, h] = magnet(edge, hy, sp, 9); if (h != null) { dy += (v - edge) / u; syHit = h; break; } }
        canvas.classList.toggle('on-x', sxHit === vx[0]); canvas.classList.toggle('on-y', syHit === hy[0]);
        $$('[data-canvas] .gl').forEach((l) => l.classList.remove('hit'));
        if (sxHit != null && sxHit !== vx[0]) $(`[data-canvas] [data-g="v,${vx.indexOf(sxHit) - 1}"]`)?.classList.add('hit');
        if (syHit != null && syHit !== hy[0]) $(`[data-canvas] [data-g="h,${hy.indexOf(syHit) - 1}"]`)?.classList.add('hit');
        if (sxHit == null) dx = Math.round((v0[0] + dx) * 2) / 2 - v0[0];
        if (syHit == null) dy = Math.round((v0[1] + dy) * 2) / 2 - v0[1];
      }
      st.nudge ||= {}; st.nudge[picked] = [+(v0[0] + dx).toFixed(2), +(v0[1] + dy).toFixed(2)];
      textEl.style.setProperty('--nx', st.nudge[picked][0]); textEl.style.setProperty('--ny', st.nudge[picked][1]);
    };
    const up = () => { removeEventListener('pointermove', move); canvas.classList.remove('guiding', 'on-x', 'on-y'); save(); drawCanvas(); };
    addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true });
  } else {
    const media = photoHit;
    const srcs = [...new Set($$('.bi-media', adEl).map((n) => n.getAttribute('src')))];
    const key = srcs.length > 1 ? srcKey(media.getAttribute('src')) : null;
    if (key) {
      st.mpos ||= {}; const p0 = st.mpos[key] || [st.ix ?? 50, st.iy ?? 50, st.iz ?? 1]; const r = media.getBoundingClientRect();
      const same = $$('.bi-media', adEl).filter((n) => n.getAttribute('src') === media.getAttribute('src'));
      const move = (ev) => { const nx = Math.max(0, Math.min(100, p0[0] - ((ev.clientX - sx) / r.width) * 100 / p0[2])), ny = Math.max(0, Math.min(100, p0[1] - ((ev.clientY - sy) / r.height) * 100 / p0[2])); st.mpos[key] = [+nx.toFixed(2), +ny.toFixed(2), p0[2]]; same.forEach((n) => { n.style.objectPosition = `${nx}% ${ny}%`; n.style.transformOrigin = `${nx}% ${ny}%`; }); };
      const up = () => { removeEventListener('pointermove', move); save(); drawEditor(); };
      addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true });
      return;
    }
    const x0 = st.ix ?? 50, y0 = st.iy ?? 50, z = st.iz ?? 1;
    const move = (ev) => { st.ix = Math.max(0, Math.min(100, x0 - ((ev.clientX - sx) / rect.width) * 100 / z)); st.iy = Math.max(0, Math.min(100, y0 - ((ev.clientY - sy) / rect.height) * 100 / z)); adEl.style.setProperty('--ix', st.ix + '%'); adEl.style.setProperty('--iy', st.iy + '%'); };
    const up = () => { removeEventListener('pointermove', move); save(); drawEditor(); };
    addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true });
  }
});
addEventListener('keydown', (e) => {
  if (picked == null || $('#editor').hidden || /INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  const k = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (!k) return;
  e.preventDefault(); const s = e.shiftKey ? 5 : 1; nudgeBy(k[0] * s, k[1] * s);
});
$('[data-slots]').addEventListener('click', (e) => {
  if (e.target.closest('.slot-rep')) return; const row = e.target.closest('[data-slot-sel]'); if (!row) return;
  const src = slotsFor(state.tpl)[+row.dataset.slotSel]; if (!src) { row.querySelector('input')?.click(); return; }
  const k = 'photo:' + srcKey(src), on = layerSel === 'photo' && photoSel === k; picked = null; layerSel = on ? null : 'photo'; photoSel = on ? null : k; click('tap'); drawCanvas(); drawLayers();
});
$('[data-slots]').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-slot-sel]')) { e.preventDefault(); e.target.click(); } });
$('[data-slots]').addEventListener('change', async (e) => { const i = e.target.dataset.slot; const f = e.target.files?.[0]; if (i == null || !f) return; (slotImgs[state.tpl] ||= [...slotsFor(state.tpl)])[+i] = await shrink(await readFile(f)); drawEditor(); });
const onMainImage = async (e) => { const f = e.target.files[0]; if (!f) return; e.target.value = '';
  if (!hasPhoto(getTemplate(state.tpl))) { const st = styleOf(state.tpl), src = await shrink(await readFile(f), 1600); st.extra = (st.extra || []).filter((x) => !x.cover); const id = uid(); st.extra.unshift({ id, src, cover: true, px: 50, py: 50 }); if (st.layers?.order) st.layers.order = ['x:' + id, ...st.layers.order.filter((k) => !k.startsWith('x:') || st.extra.some((x) => 'x:' + x.id === k))]; save(); click('ok'); drawEditor(); status('Photo set as the background. Remove it in Layers.'); return; }
  tplImg[state.tpl] = await shrink(await readFile(f)); click('ok'); drawEditor(); status('Photo added. Drag it in the preview to move it.'); };
$('[data-slots]').addEventListener('change', (e) => { if (e.target.matches('[data-ed-image]')) onMainImage(e); });
// the background colour can always be swapped for a picture; it sits at the very back
$('[data-slots]').addEventListener('change', async (e) => {
  const t = e.target; if (!t.matches('[data-bg-image]') || !t.files[0]) return;
  const st = styleOf(state.tpl), src = await shrink(await readFile(t.files[0]), 1600); t.value = '';
  const cov = (st.extra || []).find((x) => x.cover);
  // the template's own full-size background shapes (no text, no pictures) step aside for the picture
  { const ad = $('[data-canvas] .bi-ad'); if (ad && !cov) { const R = ad.getBoundingClientRect(); st.bgHide = [...ad.children].filter((n) => !n.matches('p, img, .bi-extra, .bi-cover, .bi-dg, .bi-addt') && !n.textContent.trim() && !n.querySelector('img, p, svg') && n.classList[0] && (() => { const r = n.getBoundingClientRect(); return r.width >= R.width * .9 && r.height >= R.height * .9; })()).map((n) => n.classList[0]); } }
  if (cov) cov.src = src; else { const id = uid(); (st.extra ||= []).unshift({ id, src, cover: true, px: 50, py: 50 }); if (st.layers?.order) st.layers.order = ['x:' + id, ...st.layers.order]; }
  layerSel = 'x:' + (st.extra.find((x) => x.cover)?.id); picked = null;
  save(); click('ok'); { const box = $('[data-slots]'); if (cov) drawEditor(); else { smoothHeight(box, () => drawEditor(), 380); popIn($('.bg-slot', box)); } } status('Background image set. Drag it in the preview to place it.');
});
$('[data-slots]').addEventListener('click', (e) => {
  if (e.target.closest('[data-bg-del]')) { const st = styleOf(state.tpl), cov = (st.extra || []).find((x) => x.cover); if (!cov) return; st.extra = st.extra.filter((x) => x !== cov); delete st.bgHide; if (st.layers?.order) st.layers.order = st.layers.order.filter((k) => k !== 'x:' + cov.id); if (layerSel === 'x:' + cov.id) layerSel = null; save(); click('tap'); { const box = $('[data-slots]'); scrollBackTo(box); popOut($('.bg-slot', box), () => { smoothHeight(box, () => drawEditor(), 380); popIn($('.bg-add', box)); }); } return; }
  if (e.target.closest('.slot-rep')) return;
  if (e.target.closest('[data-main-sel]')) { const on = layerSel === 'photo' && photoSel === 'photo'; picked = null; layerSel = on ? null : 'photo'; photoSel = on ? null : 'photo'; click('tap'); drawCanvas(); drawLayers(); return; }
  const go = e.target.closest('[data-layer-go]'); if (go) { layerSel = go.dataset.layerGo; photoSel = null; picked = null; $$('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === 'layers'))); $$('[data-pane]').forEach((pn) => { pn.hidden = pn.dataset.pane !== 'layers'; }); drawLayers(); drawCanvas(); }
});
if ($('[data-ed-logo]')) $('[data-ed-logo]').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const b = brand(); b.logo = await readFile(f); b.useLogo = true; save(); click('ok'); drawEditor(); status(`Logo saved to ${b.name}.`, { go: '/brands', at: '#brands .kit', goLabel: 'Open brand' }); };
$('[data-font-file]').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  const name = f.name.replace(/\.[^.]+$/, '').replace(/[^\w -]/g, '').slice(0, 30) || 'My font';
  try {
    const face = new FontFace(name, await readFile(f, 'buffer')); await face.load(); document.fonts.add(face);
    state.userFonts = state.userFonts.filter((x) => x.name !== name).concat({ name, data: await readFile(f) });
    installFonts(); (fontImportTo || ((v) => { styleOf(state.tpl).fd = v; }))(name); fontImportTo = null; e.target.value = '';
    toast(`${name} imported. It is listed under Imported in every font menu.`);
  } catch { fontImportTo = null; e.target.value = ''; toast('This file could not be read as a font. Try a TTF, OTF or WOFF file.'); }
};

// Photos are scaled to at most 1600 px and saved as JPEG, so projects fit in the browser's storage.
function shrink(src, max = 1600) {
  return new Promise((res) => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); if (k === 1 && src.length < 900000) return res(src); const c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .85)); }; im.onerror = () => res(src); im.src = src; });
}

/* A card leaves: it fades and shrinks, then the cards after it slide into the gap (FLIP). */
function flipOut(li) {
  if (!li || !fxOn()) return Promise.resolve();
  const sibs = [...li.parentElement.children].filter((x) => x !== li), first = new Map(sibs.map((x) => [x, x.getBoundingClientRect()]));
  li.style.pointerEvents = 'none';
  return li.animate([{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(.86)', filter: 'blur(4px)' }], { duration: 240, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished.then(() => {
    li.style.display = 'none';
    const moves = sibs.map((x) => { const a = first.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; return dx || dy ? x.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.22,1,.36,1)' }).finished : null; }).filter(Boolean);
    return Promise.all(moves);
  });
}

/* ---------------- Projects: save designs, order them, number them ---------------- */
const snapshot = () => ({ tpl: state.tpl, format: state.format, custom: { ...state.custom }, palette: palFor(state.tpl), style: JSON.parse(JSON.stringify({ ...(shufFx(state.tpl) ? { photoFx: shuf.fx[state.tpl] } : {}), ...(state.styles[state.tpl] || {}) })), fields: { ...(state.fields[state.tpl] || {}) }, image: photoFor(state.tpl), images: [...slotsFor(state.tpl)] });
function savePost() {
  if (!state.projects.length) { const n = { id: uid(), name: 'My first series', posts: [] }; state.projects.push(n); state.project = n.id; }
  const pr = projectOf(state.project) || state.projects[0]; state.project = pr.id;
  const ed = state.editing && projectOf(state.editing.pid)?.posts.find((x) => x.id === state.editing.postId);
  const post = ed || { id: uid(), ...snapshot() }; if (ed) Object.assign(ed, snapshot()); else pr.posts.push(post);
  if (!saveNow()) {}
  status(ed ? 'Post updated.' : `Saved as post ${pr.posts.length} in “${pr.name}”.`, { go: () => { state.project = pr.id; save(); goTo('/projects', `[data-proj-grid] [data-post="${post.id}"]`); }, goLabel: 'Open project' }); drawEditor();
}
let newProj = null;
// No project, or an empty one: a short line and four templates to start from, picked at random.
function drawProjStart(pr) {
  const box = $('[data-proj-start]'), show = !pr || !pr.posts.length; box.hidden = !show; if (!show) { box.innerHTML = ''; delete box.dataset.for; return; }
  const key = pr ? pr.id : 'none'; if (box.dataset.for === key) return; box.dataset.for = key;
  const pick = templates.slice().sort(() => Math.random() - .5).slice(0, 4);
  box.innerHTML = `<div class="ps-text"><p class="ps-t">${pr ? 'You have not saved any templates yet.' : 'No projects yet.'}</p><p class="ps-s">Pick one of these, make it yours in the Editor.</p></div>
    <ul class="grid ps-grid">${pick.map((t, i) => `<li style="--i:${i}"><a class="card" href="#/editor/${t.id}">${lazyImg(ad(t.id, { format: 'portrait', palette: palFor(t.id) }))}<span class="name"><b>${esc(t.name)}</b><span>${esc(t.cat)}</span></span></a></li>`).join('')}</ul>`;
}
const postStyle = (pr, p) => { const st = JSON.parse(JSON.stringify(p.style || {})); if (st.pager && st.pager.kind && st.pager.kind !== 'none') { st.pager.i = pr.posts.indexOf(p) + 1; st.pager.n = pr.posts.length; } return st; };
function drawProjects() {
  const none = !state.projects.length, pr = none ? null : projectOf(state.project) || state.projects[0];
  if (pr) state.project = pr.id;
  $('#projects .projects').classList.toggle('is-none', none);
  $('.proj-head').hidden = none;
  drawProjStart(pr);
  if (none) { $('[data-proj-list]').innerHTML = ''; $('[data-proj-grid]').innerHTML = ''; return; }
  $('[data-proj-list]').innerHTML = state.projects.map((p) => `<li${p.id === newProj ? ' class="is-new"' : ''}><button type="button" class="brand-card" data-pid="${p.id}" aria-pressed="${p.id === pr.id}"><i class="pcount${p.pic ? ' has-pic' : ''}">${p.pic ? `<img src="${esc(p.pic)}" alt="">` : p.posts.length}</i><span>${esc(p.name)}</span></button></li>`).join('');
  $('.proj-head').dataset.name = pr.name;
  $('[data-proj-grid]').innerHTML = pr.posts.map((p, i) => { const f = p.format === 'custom' ? p.custom : formats[p.format] || formats.portrait;
    return `<li class="post" data-post="${p.id}"><div class="ad" style="--ar:${f.w}/${f.h}">${render(p.tpl, { palette: palObj(p.palette), style: postStyle(pr, p), fields: p.fields, brand: brandForRender(), image: p.image, images: p.images || [] })}</div>
      <div class="post-bar"><span class="pb-name">${esc(getTemplate(p.tpl).name)}<em class="tcat">${esc(getTemplate(p.tpl).cat)}</em></span><button type="button" class="p-edit" data-popen="${p.id}">Edit</button><button type="button" class="p-del" data-pdel="${p.id}" aria-label="Remove post" title="Remove post"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></button></div></li>`; }).join('');
}
$('#projects').addEventListener('click', async (e) => {
  const pr = projectOf(state.project) || state.projects[0];
  if (!pr && !e.target.closest('[data-proj-new]')) return;
  const pid = e.target.closest('[data-pid]'); if (pid) { if (pid.dataset.pid === state.project) return; state.project = pid.dataset.pid; save(); click('tap');
    // switching projects: the highlight moves across, the old posts fade out and the new ones come in one after another
    $$('[data-proj-list] [data-pid]').forEach((b) => b.setAttribute('aria-pressed', String(b === pid)));
    const grid = $('[data-proj-grid]'), start = $('[data-proj-start]'), olds = [...grid.children, ...(start.hidden ? [] : [start])];
    const show = () => { start.getAnimations().forEach((a) => a.cancel()); drawProjects(); if (reduceMotion()) return; const st = $('[data-proj-start]');
      [...$('[data-proj-grid]').children, ...(st.hidden ? [] : [st.querySelector('.ps-text'), ...st.querySelectorAll('.ps-grid > li')].filter(Boolean))].forEach((li, i) => li.animate([{ opacity: 0, transform: 'translateY(12px) scale(.98)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 420, delay: Math.min(i, 10) * 45, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' })); };
    if (reduceMotion() || !olds.length) return show();
    olds.forEach((li) => li.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 150, easing: 'ease-in', fill: 'forwards' }));
    setTimeout(show, 150); return; }
  if (e.target.closest('[data-proj-new]')) { const n = { id: uid(), name: state.projects.length ? `Project ${state.projects.length + 1}` : 'My first series', posts: [] }; state.projects.push(n); state.project = n.id; newProj = n.id; save(); click('ok'); drawProjects(); newProj = null; }
  const mv = e.target.closest('[data-pmove]'); if (mv) { const [id, d] = mv.dataset.pmove.split(','); const i = pr.posts.findIndex((x) => x.id === id), j = i + +d; if (j >= 0 && j < pr.posts.length) { [pr.posts[i], pr.posts[j]] = [pr.posts[j], pr.posts[i]]; save(); drawProjects(); } }
  const del = e.target.closest('[data-pdel]'); if (del && await ask('Remove this post?', 'It is taken out of this project. This cannot be undone.')) { const id = del.dataset.pdel; await flipOut($(`[data-proj-grid] [data-post="${id}"]`)); pr.posts = pr.posts.filter((x) => x.id !== id); save(); drawProjects(); }
  const op = e.target.closest('[data-popen]'); if (op) { const p = pr.posts.find((x) => x.id === op.dataset.popen); state.tpl = p.tpl; state.format = p.format; if (p.custom) state.custom = { ...p.custom }; state.pal[p.tpl] = p.palette; state.styles[p.tpl] = JSON.parse(JSON.stringify(p.style || {})); state.fields[p.tpl] = { ...p.fields }; (p.image ? (tplImg[p.tpl] = p.image) : delete tplImg[p.tpl]); slotImgs[p.tpl] = [...(p.images || [])]; state.editing = { pid: pr.id, postId: p.id }; state.project = pr.id; save(); go('/editor/' + p.tpl); }
  if (e.target.closest('[data-proj-set]')) { const m = $('[data-proj-menu]'); m.hidden = !m.hidden; $('[data-proj-set]').setAttribute('aria-expanded', String(!m.hidden)); }
  if (e.target.closest('[data-proj-delete]')) { $('[data-proj-menu]').hidden = true; $('[data-proj-set]').setAttribute('aria-expanded', 'false'); if (await ask(`Delete “${pr.name}”?`, `The project and its ${pr.posts.length} saved post${pr.posts.length === 1 ? '' : 's'} are removed. This cannot be undone.`)) { state.projects = state.projects.filter((x) => x.id !== pr.id); state.project = null; save(); drawProjects(); } }
  if (e.target.closest('[data-proj-rename],[data-proj-pic]')) { $('[data-proj-menu]').hidden = true; $('[data-proj-set]').setAttribute('aria-expanded', 'false'); openProjEdit(pr, !!e.target.closest('[data-proj-rename]')); }
  if (e.target.closest('[data-proj-export]')) { $('[data-proj-menu]').hidden = true; $('[data-proj-set]').setAttribute('aria-expanded', 'false'); if (!pr.posts.length) { toast('Nothing to export yet. Save a post first.'); return; } for (const [i, p] of pr.posts.entries()) { const f = p.format === 'custom' ? p.custom : formats[p.format] || formats.portrait; const svg = await toSVG(await fitMarkup(render(p.tpl, { palette: palObj(p.palette), style: postStyle(pr, p), fields: p.fields, brand: brandForRender(), image: p.image, images: p.images || [] }), f.w, f.h), { w: f.w, h: f.h, fontBase: new URL(FONTS, document.baseURI).href, extraCss: userFontCss() }); download(await toPNG(svg, { w: f.w, h: f.h }), `${pr.name.replace(/\W+/g, '-')}-${String(i + 1).padStart(2, '0')}.png`); await new Promise((r) => setTimeout(r, 350)); } }
});
/* edit project: picture for the bubble and the name */
let peDraft = null;
const peAv = () => { const a = $('[data-pe-av]'); a.innerHTML = peDraft.pic ? `<img src="${esc(peDraft.pic)}" alt="">` : `<b>${esc((peDraft.name || 'P').trim().charAt(0).toUpperCase())}</b>`; $('[data-pe-clear]').hidden = !peDraft.pic; };
function openProjEdit(pr, focusName) {
  peDraft = { id: pr.id, name: pr.name, pic: pr.pic || '' }; $('[data-pe-name]').value = pr.name; peAv();
  const m = $('[data-pe]'); m.hidden = false; m.getBoundingClientRect(); m.classList.add('open');
  setTimeout(() => { if (focusName) { $('[data-pe-name]').focus(); $('[data-pe-name]').select(); } }, 60);
}
function closeProjEdit() { const m = $('[data-pe]'); m.classList.remove('open'); peDraft = null; setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 260); }
$('[data-pe]').addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-pe-close]')) return closeProjEdit();
  if (e.target.closest('[data-pe-clear]')) { peDraft.pic = ''; peAv(); return; }
  if (e.target.closest('[data-pe-save]')) {
    const pr = projectOf(peDraft.id); if (!pr) return closeProjEdit();
    const prev = { name: pr.name, pic: pr.pic }; pr.name = $('[data-pe-name]').value.trim() || 'Untitled'; if (peDraft.pic) pr.pic = peDraft.pic; else delete pr.pic;
    if (!saveNow()) { Object.assign(pr, prev); toast('This picture is too large for the browser storage. Try a smaller one.'); return; }
    click('ok'); closeProjEdit(); drawProjects();
  }
});
$('[data-pe-name]').addEventListener('input', (e) => { if (peDraft) { peDraft.name = e.target.value; if (!peDraft.pic) peAv(); } });
$('[data-pe-name]').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('[data-pe-save]').click(); } });
$('[data-pe-file]').onchange = async (e) => { const f = e.target.files[0]; e.target.value = ''; if (!f || !peDraft) return; peDraft.pic = await shrink(await readFile(f), 640); peAv(); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && peDraft) closeProjEdit(); });

function doReset(k) {
  const st = styleOf(state.tpl);
  if (k === 'colours') ['bg', 'ink', 'accent', 'accent2', 'g1', 'g2', 'logo'].forEach((x) => delete st[x]);
  if (k === 'photo') { ['ix', 'iy', 'iz', 'ov', 'ls'].forEach((x) => delete st[x]); delete st.photoFx; if (st.layers?.op) delete st.layers.op.photo;
    // every picture goes: added images, the background image and the photos put into the template
    const gone = (st.extra || []).map((x) => 'x:' + x.id); delete st.extra; delete st.bgHide;
    if (st.layers) { if (st.layers.order) st.layers.order = st.layers.order.filter((q) => !gone.includes(q)); gone.forEach((q) => { delete st.layers.hide?.[q]; delete st.layers.op?.[q]; }); }
    delete tplImg[state.tpl]; delete slotImgs[state.tpl]; layerSel = null; photoSel = null; }
  if (k === 'text') { delete state.fields[state.tpl]; delete st.el; }
  if (k === 'nudge') { delete st.nudge; picked = null; }
  save(); drawEditor(); status('Done.');
}
// A small confirm dialog: resolves true or false.
function ask(title, text, { yes = 'Yes, do it', no = 'Cancel', danger = true } = {}) {
  const d = $('[data-confirm]'); $('[data-cf-title]').textContent = title; $('[data-cf-text]').textContent = text;
  const y = $('[data-cf-yes]'); y.textContent = yes; y.classList.toggle('btn--danger', danger); $('[data-cf-no]').textContent = no;
  clearTimeout(d._t); d.hidden = false; d.getBoundingClientRect(); d.classList.add('open'); $('[data-cf-no]').focus();
  return new Promise((res) => {
    const end = (v) => { d.classList.remove('open'); clearTimeout(d._t); d._t = setTimeout(() => { if (!d.classList.contains('open')) d.hidden = true; }, 250); d.onclick = null; removeEventListener('keydown', key); res(v); };
    const key = (e) => { if (e.key === 'Escape') end(false); };
    addEventListener('keydown', key);
    d.onclick = (e) => { if (e.target.closest('[data-cf-yes]')) end(true); else if (e.target.closest('[data-cf-no]') || e.target === d) end(false); };
  });
}

/* ---------------- colour picker: saturation and brightness, hue, opacity, hex, swatches ---------------- */
const hsv2rgb = (h, s, v) => { const f = (n) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); }; return [f(5), f(3), f(1)].map((x) => Math.round(x * 255)); };
const rgb2hsv = (r, g, b) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; let h = 0; if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx]; };
const parseCol = (c) => { const m = String(c).trim().match(/^#?([0-9a-f]{6})([0-9a-f]{2})?$/i); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255, m[2] ? parseInt(m[2], 16) / 255 : 1]; };
const toCol = (r, g, b, a) => '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('') + (a < 1 ? Math.round(a * 255).toString(16).padStart(2, '0') : '');
let cpEl = null;
function openPicker(anchor, value, onChange) {
  // the same colour button closes its picker again
  if (cpEl && !cpEl.hidden && cpEl._anchor === anchor) { closePicker(); return; }
  if (!cpEl) {
    cpEl = document.createElement('div'); cpEl.className = 'cp'; cpEl.hidden = true;
    cpEl.innerHTML = `<div class="cp-sv" data-sv><i class="cp-knob"></i></div><label class="cp-l">Hue<input type="range" min="0" max="360" class="cp-hue" data-h></label><label class="cp-l">Opacity<input type="range" min="0" max="100" class="cp-alpha" data-a></label><div class="cp-row"><i class="cp-prev"></i><input class="cp-hex" data-hex spellcheck="false" aria-label="Hex colour"><output data-ao></output></div><p class="cp-t">This palette</p><div class="cp-sw" data-sw></div><p class="cp-t">Recent</p><div class="cp-sw" data-recent></div>`;
    document.body.appendChild(cpEl);
    document.addEventListener('pointerdown', (e) => { if (!cpEl.hidden && !cpEl.contains(e.target) && !e.target.closest('[data-colbtn],[data-fcp],[data-pager-cbtn],[data-bcol],[data-gc-col],[data-dg-pick]')) closePicker(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !cpEl.hidden) closePicker(); });
  }
  const rgba = parseCol(value) || [255, 255, 255, 1];
  let [h, sv, vv] = rgb2hsv(...rgba), a = rgba[3];
  const sw = cpEl.querySelector('[data-sw]'), rec = cpEl.querySelector('[data-recent]');
  const pal = [...new Set($$('[data-colbtn], [data-bcol]').filter((b) => b.offsetParent).map((b) => b.dataset.v))];
  sw.innerHTML = pal.map((c) => `<button type="button" style="--c:${c}" data-pick="${c}" aria-label="${c}"></button>`).join('');
  rec.innerHTML = (state.recentColours || []).map((c) => `<button type="button" style="--c:${c}" data-pick="${c}" aria-label="${c}"></button>`).join('');
  const out = () => {
    const [r, g, b] = hsv2rgb(h, sv, vv), c = toCol(r, g, b, a);
    cpEl.style.setProperty('--hue', `hsl(${h} 100% 50%)`); cpEl.style.setProperty('--cur', c); cpEl.style.setProperty('--solid', toCol(r, g, b, 1));
    const k = cpEl.querySelector('.cp-knob'); k.style.left = sv * 100 + '%'; k.style.top = (1 - vv) * 100 + '%';
    cpEl.querySelector('[data-h]').value = h; cpEl.querySelector('[data-a]').value = Math.round(a * 100); cpEl.querySelector('[data-ao]').textContent = Math.round(a * 100) + '%';
    if (document.activeElement !== cpEl.querySelector('[data-hex]')) cpEl.querySelector('[data-hex]').value = c.toUpperCase();
    return c;
  };
  const emit = () => { const c = out(); onChange(c); cpEl.dataset.last = c; };
  const svEl = cpEl.querySelector('[data-sv]');
  svEl.onpointerdown = (e) => { const r = svEl.getBoundingClientRect(); const mv = (ev) => { sv = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); vv = Math.max(0, Math.min(1, 1 - (ev.clientY - r.top) / r.height)); emit(); }; mv(e); const up = () => removeEventListener('pointermove', mv); addEventListener('pointermove', mv); addEventListener('pointerup', up, { once: true }); };
  cpEl.querySelector('[data-h]').oninput = (e) => { h = +e.target.value; emit(); };
  cpEl.querySelector('[data-a]').oninput = (e) => { a = +e.target.value / 100; emit(); };
  cpEl.querySelector('[data-hex]').oninput = (e) => { const p = parseCol(e.target.value); if (p) { [h, sv, vv] = rgb2hsv(p[0], p[1], p[2]); a = p[3]; emit(); } };
  cpEl.onclick = (e) => { const b = e.target.closest('[data-pick]'); if (b) { const p = parseCol(b.dataset.pick); if (p) { [h, sv, vv] = rgb2hsv(p[0], p[1], p[2]); a = p[3]; emit(); } } };
  cpEl.hidden = false; cpEl._anchor = anchor; out();
  const r = anchor.getBoundingClientRect(), w = 264, hh = cpEl.offsetHeight || 420;
  if (innerWidth < 720) { cpEl.style.left = '8px'; cpEl.style.right = '8px'; cpEl.style.top = 'auto'; cpEl.style.bottom = '8px'; }
  else { cpEl.style.right = 'auto'; cpEl.style.bottom = 'auto'; cpEl.style.left = Math.min(innerWidth - w - 12, Math.max(12, r.left)) + 'px'; cpEl.style.top = (r.bottom + hh + 12 > innerHeight ? Math.max(12, r.top - hh - 8) : r.bottom + 8) + 'px'; }
  requestAnimationFrame(() => cpEl.classList.add('open'));
}
function closePicker() {
  if (!cpEl) return; const c = cpEl.dataset.last;
  if (c) { state.recentColours = [c, ...(state.recentColours || []).filter((x) => x !== c)].slice(0, 12); save(); delete cpEl.dataset.last; }
  cpEl.classList.remove('open'); cpEl.hidden = true; cpEl._anchor = null;
}

/* ---------------- Export ---------------- */
function status(t, o) { if (t) toast(t, o); }
// small notices in the bottom right corner: they pop in with a sound and leave after a few seconds
// A notice can lead somewhere: `go` is a screen (hash) and `at` an element there. Clicking the notice goes to that screen,
// glides to the element and makes it glow once, so the person sees where their thing was saved.
function goTo(hash, at) {
  const here = curHash().replace(/^#/, '') === hash.replace(/^#/, '');
  const find = () => (typeof at === 'function' ? at() : at && $(at));
  const land = (tries = 0) => {
    const el = find();
    if (!el) { if (tries < 12) setTimeout(() => land(tries + 1), 120); return; }
    const r = el.getBoundingClientRect(), y = r.top + scrollY - Math.max(90, (innerHeight - Math.min(r.height, innerHeight * .7)) / 2);
    pageTo(y, fxOn(), () => { el.classList.remove('go-flash'); void el.offsetWidth; el.classList.add('go-flash'); setTimeout(() => el.classList.remove('go-flash'), 1700); });
  };
  if (!here) { go(hash); setTimeout(() => land(), fxOn() ? 420 : 60); } else land();
}
function toast(text, { time = 4200, ok = false, go = null, at = null, goLabel = 'Show me' } = {}) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const last = box.lastElementChild; if (last && last.dataset.text === text) return;
  const busy = /…$/.test(text);
  const el = document.createElement('div'); el.className = 'toast'; el.dataset.text = text;
  el.innerHTML = `<i class="toast-ic${busy ? ' busy' : ok ? ' ok' : ''}">${busy ? '' : ok ? CHECK : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 11v5M12 7.5v.01"/></svg>'}</i><p>${esc(text)}</p><button type="button" aria-label="Close">×</button><b class="toast-bar" style="animation-duration:${time}ms"></b>`;
  box.appendChild(el); while (box.children.length > 3) box.firstElementChild.remove();
  // an "…in progress" notice is replaced by the next one
  [...box.children].forEach((x) => { if (x !== el && /…$/.test(x.dataset.text)) x.remove(); });
  requestAnimationFrame(() => el.classList.add('in')); if (!busy) pop();
  let timer; const close = () => { clearTimeout(timer); el.classList.remove('in'); el.classList.add('out'); setTimeout(() => el.remove(), 320); };
  const arm = () => { timer = setTimeout(close, time); };
  if (go) {
    el.classList.add('toast-go'); el.tabIndex = 0; el.setAttribute('role', 'link'); el.setAttribute('aria-label', `${text} ${goLabel}`);
    el.querySelector('p').insertAdjacentHTML('afterend', `<span class="toast-to">${esc(goLabel)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>`);
    const follow = (e) => { if (e.target.closest('button')) return; close(); click('nav'); typeof go === 'function' ? go() : goTo(go, at); };
    el.addEventListener('click', follow); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); follow(e); } });
    time = Math.max(time, 5600);
  }
  el.querySelector('button').onclick = close; el.onmouseenter = () => { clearTimeout(timer); el.classList.add('hold'); }; el.onmouseleave = () => { el.classList.remove('hold'); arm(); }; arm();
}
const download = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
async function exportOne(id, format, kind = 'png', scale = 1) {
  const f = fmt(format);
  const markup = await fitMarkup(render(id, { palette: palObj(palFor(id)), style: styleFor(id), fields: state.fields[id] || {}, brand: brandForRender(), image: photoFor(id), images: slotsFor(id) }), f.w, f.h);
  const svg = await toSVG(markup, { w: f.w, h: f.h, fontBase: new URL(FONTS, document.baseURI).href, extraCss: userFontCss() });
  const name = `${id}-${f.w}x${f.h}`;
  if (kind === 'svg') return download(new Blob([svg], { type: 'image/svg+xml' }), name + '.svg');
  download(await toPNG(svg, { w: f.w, h: f.h, scale }), name + (scale > 1 ? '@2x' : '') + '.png');
}
$('.actions').addEventListener('click', async (e) => {
  const b = e.target.closest('[data-export]'); if (!b) return;
  const kind = b.dataset.export; click('tap');
  if (kind === 'json') {
    const json = JSON.stringify({ template: state.tpl, format: state.format, palette: state.pal[state.tpl] ?? 'own', style: state.styles[state.tpl] || {}, fields: state.fields[state.tpl] || {}, brand: { ...brand(), logo: brand().logo ? '(image)' : '' } }, null, 2);
    try { await navigator.clipboard.writeText(json); status('Settings copied.'); } catch { status('Copy is blocked here.'); }
    return;
  }
  status('Exporting…');
  try { await exportOne(state.tpl, state.format, kind === 'svg' ? 'svg' : 'png', kind === 'png2' ? 2 : 1); const f = fmt(state.format); status(`Saved ${f.w * (kind === 'png2' ? 2 : 1)} × ${f.h * (kind === 'png2' ? 2 : 1)} px.`); click('ok'); }
  catch (err) { status('Export failed: ' + err.message); }
});

/* ---------------- Sets ---------------- */
// Packs: ten posts that share one look (fonts, colours and the same kind of components)
const PACKS = [
  { name: 'Studio launch', about: 'Big photos, one wordmark, quiet type. For a studio or a brand that opens or shows new work.', pal: 'ink', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['mo-crosshair', 'wordmark-photo', 'x-photo-headline', 'mo-three-words', 'year-mark', 'mo-giant-word', 'x-swiss', 'statement', 'new-work', 'launch'] },
  { name: 'Performance agency', about: 'Numbers, charts and questions in one cool blue. For results, case studies and offers.', pal: 'cobalt', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['q-question', 'q-donut', 'q-percent-star', 'q-dark-metric', 'q-chrome-stat', 'q-curve', 'x-big-stat', 'x-kpi', 'x-growth', 'x-bar-chart'] },
  { name: 'Red studio', about: 'Cinematic photos with red blocks and discs. For a bold creative studio or a launch with attitude.', pal: 'crimson', fd: 'grotesk', ft: 'grotesk', fm: 'mono', ids: ['q-cinema', 'q-red-words', 'q-red-block', 'q-services', 'q-centre-mark', 'q-cut-word', 'x-red-wall', 'y-red-profile', 's-accent-bar', 'k-red-lineup'] },
  { name: 'Soft gradients', about: 'Haze, glow and soft colour fields. For wellness, apps and calm brands.', pal: 'violet', fd: 'sora', ft: 'sora', fm: 'dmmono', ids: ['mo-haze', 'mo-blur-word', 'mo-glow-step', 'mo-pills', 'z-ribbon-headline', 'x-badge', 'v-grad-stats', 's-bracket-year', 's-offer', 's-reset'] },
  { name: 'Editorial', about: 'Big quiet headlines, dates and calm layouts. For magazines, galleries, architects and events.', pal: 'paper', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['z-serif-centre', 'z-year', 'z-vertical-address', 'z-oval', 'z-date-card', 'x-zine', 'x-type-stack', 'y-numbered-quote', 'q-asterisk', 'q-trends'] },
  { name: 'Run club', about: 'Condensed type, speed and routes. For sport clubs, races and training plans.', pal: 'acid', fd: 'oswald', ft: 'barlow', fm: 'mono', ids: ['mo-route', 'mo-vertical', 'mo-echo', 'mo-ghost-stack', 'mo-cover', 'y-speed', 'y-lineup', 'court-match', 'x-acid', 'k-strides'] },
  { name: 'App release', about: 'Screens, specs and dark tech blue. For product launches and feature updates.', pal: 'midnight', fd: 'space', ft: 'space', fm: 'jet', ids: ['mo-data-frame', 'mo-spec-sheet', 'mo-bracket', 'mo-app-tile', 'mo-story', 'x-claim', 'x-profile-card', 'x-wordmark-phone', 'z-cta-black', 'k-product-app'] },
  { name: 'Strategy deck', about: 'Warm orange statements, bars and portraits. For consultants, coaches and B2B services.', pal: 'tangerine', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['z-orange-statement', 'z-peach-stat', 'z-bars', 'z-split-underline', 'z-navy-photo', 'z-deep-white', 'z-portrait-card', 'x-method', 'book-call', 'team-strip'] },
  { name: 'Brand launch', about: 'Stacked wordmarks, chrome blue, grid paper and a serif card. For a new studio or product showing its identity for the first time.', pal: 'own', fd: 'wide', ft: 'tight', fm: 'tight', ids: ['r-stack-word', 'r-chrome-field', 'r-grid-mark', 'r-serif-card', 'r-split-dark', 'r-mark-portrait', 'r-chrome-word', 'r-horizon', 'r-terrain', 'k-wordmark-stack'] },
  { name: 'Tips carousel', about: 'A cover, tips and a closing slide with one accent colour. For teaching what you know, one swipe at a time.', pal: 'signalblue', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['r-tips-cover', 'r-pill-cloud', 'r-sun-face', 'r-tip', 'r-save-end', 'q-question', 'q-mixed', 'q-percent-star', 'x-method', 'book-call'] },
  { name: 'Grey editorial', about: 'Paper grey, quiet type and black and white photos. For studios, magazines, galleries and personal brands.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['s-inspired', 's-impact', 's-free-fonts', 's-date-card', 's-selection', 's-dont-waste', 's-details', 's-lounge', 's-vertical-city', 's-delay'] },
  { name: 'Run club stories', about: 'Blurred motion, routes, stats and big italic marks. For running clubs, races and sport brands.', pal: 'own', fd: 'wide', ft: 'tight', fm: 'tight', ids: ['s-run-mark', 's-route-stats', 's-vertical-run', 's-staggered', 's-manifesto', 's-motion-word', 's-blur-centre', 's-callouts', 's-blue-fade', 'k-enduro'] },
  { name: 'Tech partner', about: 'Speed lines, big claims, lab sheets and glowing scores. For agencies, software studios and B2B products.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['s-speed', 's-white-claim', 's-blur-name', 's-macro', 's-structural', 's-blob-pattern', 's-orange-glow', 's-roi', 's-scale', 's-ring-mark'] },
  { name: 'Soft minimal', about: 'Lowercase, pills and lots of air. For personal brands, newsletters and small shops.', pal: 'frost', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['q-mixed', 'q-blue-claim', 'q-wave', 'q-lowercase', 'x-soft-story', 'z-pills-lower', 'mo-quiet-card', 'mo-verse', 'x-percent', 'x-asterisk'] },
  { name: 'Shapes', about: 'One photo seen through a star, a flower, an arch or two thick bands. Bold, simple, easy to remember.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['t-star', 't-flower', 't-flower-mark', 't-giant-flower', 't-stripes', 't-arch', 't-quarter', 't-half', 't-circle', 't-plus', 't-blob', 't-pills'] },
  { name: 'Swiss sheets', about: 'Thin rules, big grotesk words, one photo and a lot of white. Grain, grid paper, scan lines and a few symbols of our own.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['u-pass', 'u-index', 'u-burst', 'u-letter', 'u-workshop', 'u-giant-cols', 'u-house', 'u-grain-word', 'u-nodes', 'u-symbols', 'u-stamp', 'u-dot-word'] },
  { name: 'Big type', about: 'Very big numbers and words, a photo and many small parts around them: stats, events, calls, launches, teams and routes.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'tight', ids: ['v-stat-split', 'v-stat-band', 'v-event-day', 'v-event-ticket', 'v-call-slots', 'v-num-photo', 'v-team-grid', 'v-spec-table', 'v-launch-giant', 'v-car-number', 'v-route-map', 'v-bnp-chart', 'v-grad-word'] },
  // ---- paid packs (Dec 2026): themed campaigns built from the library, one look per pack ----
  { name: 'Fashion campaign', price: 24, tag: 'Instagram', about: 'A full Instagram campaign for a clothing drop: stacked names, lookbook letters, split words and a noir sheet. Black, white and one sharp accent.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-campaign', 'k-fashion-stack', 'k-fashion-week', 'k-lookbook', 'k-badge-center', 'k-noir-studio', 'k-checker-name', 'k-confidence', 'k-crosshair-sheet', 'k-spec-icons', 'x-shop-drop', 'k-magazine'] },
  { name: 'Sneaker collab concept', price: 29, tag: 'Product drop', about: 'A two-brand collaboration story from teaser to sold out: product callouts, a giant launch date, the price and an Out now badge.', pal: 'own', fd: 'wide', ft: 'tight', fm: 'mono', ids: ['launch', 'v-launch-giant', 's-callouts', 'k-product-hero', 'k-tech-product', 'mo-crosshair', 'x-acid', 's-speed', 'v-max-price', 'product', 'v-launch-out', 'k-badge-center'] },
  { name: 'Marathon race week', price: 19, tag: 'Running', about: 'Everything a running brand posts around a race: the countdown, the route, the elevation, split times, the calendar and the recap.', pal: 'own', fd: 'oswald', ft: 'barlow', fm: 'mono', ids: ['v-event-count', 'k-run-numbers', 'v-route-map', 'v-route-elev', 'v-route-splits', 's-route-stats', 'mo-route', 'k-race-time', 'k-run-table', 'k-note-card', 'k-run-stats', 'k-event-recap'] },
  { name: 'Basketball season', price: 19, tag: 'Sport club', about: 'A club season in posts: the lineup, match day, the contest, the players and the season numbers.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['court-match', 'y-lineup', 'court-contest', 'k-stat-portrait', 'y-red-profile', 'stat-poster', 'k-landing-star', 'v-bnp-half', 'y-team-intro', 'v-city-code'] },
  { name: 'Gym and training', price: 15, tag: 'Fitness', about: 'Loud, condensed and in motion: training plans, notes, routines and slogans for a gym, a coach or a sport brand.', pal: 'own', fd: 'condensed', ft: 'tight', fm: 'mono', ids: ['y-speed', 'mo-vertical', 'mo-echo', 's-blue-fade', 's-staggered', 'k-grid-title', 's-routine', 'k-slogan-bottom', 'k-repeat-fade', 'k-klutch', 'mo-ghost-stack', 'k-note-card'] },
  { name: 'Music tour', price: 19, tag: 'Music', about: 'Tour dates, line-ups, club nights and city pairs. For artists, DJs, venues and promoters.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-dj-tour', 'k-star-tour', 'k-mono-dates', 'k-tour-dates', 'k-concert', 'k-club-night', 'k-jazz-bars', 'k-indie-gig', 'k-le-nid', 'k-shallou', 'k-split-city', 'k-make-music'] },
  { name: 'Album release', price: 15, tag: 'Music', about: 'From the first teaser to release day: chrome, red duotone, neon notes, a receipt cover and a weekly mix.', pal: 'own', fd: 'wide', ft: 'tight', fm: 'mono', ids: ['k-thorn', 'k-receipt', 'mo-duotone', 'q-cinema', 's-neon', 'mo-three-words', 'k-highlighter', 's-lounge', 'k-podcast', 'v-launch-out', 'k-make-music'] },
  { name: 'Architecture studio', price: 24, tag: 'Portfolio', about: 'Calm Swiss layouts for an architecture or interior studio: projects, structure, white space, addresses and a show.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-architecture', 'k-structure-visible', 'k-space-walls', 'k-balanced-architect', 'k-architect-show', 'k-folio-index', 'u-house', 's-vertical-city', 'k-berlin-type', 'k-address-poster', 'k-white-space', 'u-portfolio'] },
  { name: 'Real estate listing', price: 19, tag: 'Property', about: 'Sell or rent a home: the open house, a tour, home cards, the price, free viewing slots and a review.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-open-house', 'k-estate-tour', 'k-home-cards', 'k-space-walls', 'u-house', 'z-oval', 'x-price', 'v-call-slots', 'book-call', 'k-review-card', 'k-structure-visible'] },
  { name: 'Gallery and exhibition', price: 19, tag: 'Culture', about: 'Posters and posts for an exhibition from the first announcement to the last day: openings, artists, talks and fairs.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-exhibition', 'k-opening', 'k-biennale', 'k-archetypes', 'k-artist-series', 'u-index', 'k-metal-fair', 'k-expo-cut', 'k-lime-expo', 'k-escapism', 'k-graphic-dialogue', 'k-two-talks'] },
  { name: 'Conference and talks', price: 19, tag: 'Event', about: 'Speakers, schedule, tickets, the day number and a countdown. For conferences, symposiums and meetups.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['k-gesta', 'k-graphic-dialogue', 'k-two-talks', 'k-bill-schedule', 'v-event-ticket', 'v-event-day', 'v-event-cal', 'v-city-list', 'k-countdown', 's-event-dark', 's-event-22', 'k-badges'] },
  { name: 'SaaS launch', price: 24, tag: 'Tech', about: 'Launch a product the way modern software sites look: Geist type, app tiles, features, a timeline, trust and growth.', pal: 'own', fd: 'geist', ft: 'geist', fm: 'geistmono', ids: ['mo-app-tile', 'k-innovate', 'k-website-trust', 'x-features', 'mo-spec-sheet', 'v-launch-line', 'k-plugins-post', 'k-one-agency', 'q-curve', 'k-analytics-card', 'x-kpi'] },
  { name: 'Year in numbers', price: 19, tag: 'Report', about: 'An annual report for social: big stats, donuts, rings, dot charts, bars and growth lines in one quiet system.', pal: 'own', fd: 'inter', ft: 'inter', fm: 'geistmono', ids: ['x-big-stat', 'q-donut', 'q-dark-metric', 'q-chrome-stat', 'v-stat-grid', 'v-stat-ring', 'v-dot-chart', 'v-num-stack', 'k-report-card', 'x-bar-chart', 'x-growth', 's-roi'] },
  { name: 'Pixel drop', price: 15, tag: 'Experimental', about: 'Pixel and dot-matrix type, scan lines, glitches and halftones. For a game, a tech drop, a club night or anything a little strange.', pal: 'own', fd: 'pixelify', ft: 'geistmono', fm: 'vt323', ids: ['k-pixel-poem', 'k-pixel-mosaic', 'u-dot-word', 'u-scan', 's-neon', 'v-dot-photos', 'y-dot-grid', 'u-dot-photo', 'k-disruption', 'k-numbers-grid'] },
  { name: 'Glass and glow', price: 24, tag: 'Glassmorphism', about: 'Frosted captions, ribbed glass, glowing frames, mist and soft orbs. For apps, beauty, tech and calm premium brands.', pal: 'own', fd: 'funnel', ft: 'instrsans', fm: 'geistmono', ids: ['x-glass-caption', 'k-mood-trend', 's-ribbed', 'v-grad-photo', 'k-one-agency', 'k-plugins-post', 'r-hud', 'y-focus-window', 'v-num-ring', 'k-glass-panels'] },
  { name: 'Nature and wellness', price: 15, tag: 'Lifestyle', about: 'Soft serif type, seasons, water and growth. For wellness studios, outdoor brands, retreats and journals.', pal: 'own', fd: 'newsreader', ft: 'tight', fm: 'mono', ids: ['k-bloom', 'k-wander', 'k-free-growth', 'k-life-water', 'k-season-teal', 'k-solar-card', 'k-donghae', 'k-summer-photo', 'k-summer-quotes', 'z-oval', 'k-stoic'] },
  { name: 'Creator personal brand', price: 15, tag: 'Creator', about: 'Introduce yourself, share tips and quotes and end every carousel with a save slide. For designers, coaches and creators.', pal: 'own', fd: 'tight', ft: 'tight', fm: 'mono', ids: ['x-profile-card', 'q-portrait-pill', 'z-portrait-card', 'k-portrait-quote', 'k-design-quote', 's-free-fonts', 'k-studio-welcome', 'mo-about', 'r-tips-cover', 'r-tip', 'k-tips-list', 'r-save-end'] },
].map((p) => ({ ...p, ids: p.ids.filter((id) => getTemplate(id)) }));
const slugOf = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
PACKS.forEach((p) => { p.slug = slugOf(p.name); p.price = p.price || 0; });
const packBySlug = (sl) => PACKS.find((p) => p.slug === sl);
const packOf = () => PACKS.find((p) => p.name === state.set) || PACKS[0];
const packLook = (pk) => ({ palette: state.setPal === 'brand' ? 'brand' : pk.pal, style: { fd: pk.fd, ft: pk.ft, fm: pk.fm } });
const priceTxt = (pk) => (pk.price ? `€${pk.price}` : 'Free');
const myPacks = () => (state.myPacks ||= []);
const savedOf = (pk) => myPacks().find((m) => m.slug === pk.slug);

/* ---------------- Packs: a grid of themed packs; a pack opens into a slider; saved packs live in My packs ---------------- */
// a pack card: three posts fanned like a small deck, the name, one line about it, the count and the price
function packCard(pk, { saved, href } = {}) {
  const look = packLook(pk);
  const covers = (saved ? saved.posts.slice(0, 3).map((p) => lazyImg(postAd(p))) : pk.ids.slice(0, 3).map((id) => lazyImg(ad(id, { format: 'portrait', ...look })))).map((h, i) => `<span class="pk-c pk-c${i}">${h}</span>`).join('');
  const n = saved ? saved.posts.length : pk.ids.length;
  return `<a class="pk-card" href="${href}"><span class="pk-deck">${covers}</span><span class="pk-meta"><b>${esc(saved ? saved.name : pk.name)}</b><span class="pk-sub">${esc(pk.about)}</span><span class="pk-row"><span>${n} templates${pk.tag ? ` · ${esc(pk.tag)}` : ''}</span>${saved ? '<em class="pk-own">Saved</em>' : `<em class="${pk.price ? 'pk-price' : 'pk-free'}">${priceTxt(pk)}</em>`}</span></span></a>`;
}
// a long grid builds its first rows at once; near the end, grey wireframes appear and turn into the next cards
const progIO = new WeakMap();
function progressive(grid, list, cardFn, skFn, { rowsFirst = 2, rowsStep = 2, tail = '' } = {}) {
  progIO.get(grid)?.disconnect();
  const token = (grid._tok = (grid._tok || 0) + 1), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const per = () => Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length);
  let at = Math.min(list.length, per() * rowsFirst);
  grid.innerHTML = list.slice(0, at).map((x, i) => cardFn(x, i, false)).join('') + (at >= list.length ? tail : '<li class="lib-sentinel" aria-hidden="true"></li>');
  if (at >= list.length) return;
  let busy = false;
  const near = () => { const s = grid.querySelector(':scope > .lib-sentinel'); return s && s.getBoundingClientRect().top < innerHeight + 320; };
  const batch = () => {
    if (busy || token !== grid._tok || at >= list.length) return;
    busy = true;
    const from = at, n = Math.min(list.length - at, per() * rowsStep), sent = grid.querySelector(':scope > .lib-sentinel');
    at += n;
    sent.insertAdjacentHTML('beforebegin', Array.from({ length: n }, (_, k) => skFn(from + k)).join(''));
    const fill = () => {
      if (token !== grid._tok) return;
      const tmp = document.createElement('template');
      tmp.innerHTML = list.slice(from, from + n).map((x, k) => cardFn(x, from + k, !calm)).join('');
      grid.querySelectorAll(':scope > li.sk').forEach((el) => tmp.content.firstElementChild && el.replaceWith(tmp.content.firstElementChild));
      if (at >= list.length) { sent.outerHTML = tail; io.disconnect(); }
      busy = false;
      if (near()) requestAnimationFrame(batch);
    };
    calm ? fill() : setTimeout(() => idle(fill), 420);
  };
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) batch(); }, { rootMargin: '0px 0px 320px 0px' });
  io.observe(grid.querySelector(':scope > .lib-sentinel')); progIO.set(grid, io);
}
const pkSk = (i) => `<li class="sk pk-skl" style="--i:${i % 12}" aria-hidden="true"><span class="pk-sk-deck"><i></i><i></i><i></i></span><i class="sk-l"></i><i class="sk-l sk-l2"></i></li>`;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pkf]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
  state.packFilter = b.dataset.pkf; save(); click('tap');
  const g = $('[data-pk-grid]');
  if (!fxOn()) return drawSets(false, null);
  $$('[data-pkf]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  g.classList.add('is-swapping'); setTimeout(() => { drawSets(false, null); requestAnimationFrame(() => requestAnimationFrame(() => g.classList.remove('is-swapping'))); }, 220);
});
function drawSets(_animate, arg) {
  const grid = $('[data-pk-grid]'), view = $('[data-pk-view]'), intro = $('#sets .intro');
  const pk = arg && packBySlug(arg);
  intro.hidden = !!pk; grid.hidden = !!pk; view.hidden = !pk; $('[data-pk-filter]').hidden = !!pk;
  { const n = myPacks().length; $('[data-pk-mine-n]').textContent = n ? `(${n})` : ''; }
  if (!pk) {
    // All, Free or Paid: the same chips as the Library's style filter
    const pf = state.packFilter || 'All', fl = $('[data-pk-filter]');
    fl.hidden = false;
    fl.innerHTML = [['All', PACKS.length], ['Free', PACKS.filter((p) => !p.price).length], ['Paid', PACKS.filter((p) => p.price).length]].map(([k, n]) => `<button type="button" class="chip" data-pkf="${k}" aria-pressed="${k === pf}">${k}<span>${n}</span></button>`).join('');
    const want = (p) => pf === 'All' || (pf === 'Free' ? !p.price : !!p.price);
    if (grid.dataset.drawn !== String(state.setPal) + pf) { progressive(grid, [...PACKS.filter((p) => p.price), ...PACKS.filter((p) => !p.price)].filter(want), (p, i, pop) => `<li style="--i:${i % 12}"${pop ? ' class="is-pop"' : ''}>${packCard(p, { href: '#/sets/' + p.slug })}</li>`, pkSk, { rowsFirst: 3, rowsStep: 2 }); grid.dataset.drawn = String(state.setPal) + pf; }
    return;
  }
  state.set = pk.name; drawPackView(pk, null);
}
// one viewer for a catalogue pack and for a saved one: header, a slider of posts with arrows and dots, and the actions
function drawPackView(pk, saved) {
  const view = saved ? $('[data-mp-view]') : $('[data-pk-view]'), look = packLook(pk);
  const posts = saved ? saved.posts : pk.ids.map((id) => ({ id, tpl: id }));
  const has = !saved && savedOf(pk);
  view.innerHTML = `    <div class="pkv-head"><div class="pkv-t"><div class="pkv-tr"><a class="pkv-back" href="${saved ? '#/mypacks' : '#/sets'}" data-pkv-back aria-label="Back to ${saved ? 'My packs' : 'all packs'}" title="Back to ${saved ? 'My packs' : 'all packs'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></a><h1>${esc(saved ? saved.name : pk.name)}</h1></div><p class="pkv-pills"><span>${posts.length} templates</span>${pk.tag ? `<span>${esc(pk.tag)}</span>` : ''}<span${saved ? '' : ` class="${pk.price ? 'is-price' : 'is-free'}"`}>${saved ? 'Saved pack' : priceTxt(pk)}</span></p><p class="pkv-about">${esc(pk.about)}</p></div>
      <div class="pkv-act">${saved ? `<button type="button" class="btn btn--line" data-mp-delete>Delete pack</button>` : `<div class="dd" data-dd="set-pal" data-label="Colours"></div><div class="dd" data-dd="set-format" data-label="Format"></div>${has ? `<a class="btn" href="#/mypacks/${has.id}">Open in My packs</a>` : `<button type="button" class="btn pkv-save" data-pk-save>Save pack <span>${priceTxt(pk)}</span></button>`}`}</div></div>
    <div class="pkv-rail"><button type="button" class="pkv-arr prev" data-pk-step="-1" aria-label="Previous posts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
      <ol class="pkv-track" data-pk-track tabindex="0" aria-label="Posts in this pack">${posts.map((p, i) => `<li class="pkv-slide" style="--i:${i}"><button type="button" class="card" ${saved ? `data-mp-open="${p.id}"` : `data-pack-open="${p.tpl}"`}>${saved ? postAd(p) : lazyImg(ad(p.tpl, { format: state.setFormat, ...look }))}<span class="name"><b>${i + 1}. ${esc(getTemplate(p.tpl)?.name || '')}</b><span>${saved ? 'Edit' : 'Open'}</span></span></button></li>`).join('')}</ol>
      <button type="button" class="pkv-arr next" data-pk-step="1" aria-label="Next posts"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
    <div class="pkv-dots" data-pk-dots></div>`;
  if (!saved) {
    dd('set-format', formatItems(), state.setFormat, (v) => { state.setFormat = v; save(); drawPackView(pk, null); });
    dd('set-pal', [{ value: 'pack', label: 'Pack colours' }, { value: 'brand', label: 'My brand colours' }], state.setPal === 'brand' ? 'brand' : 'pack', (v) => { state.setPal = v === 'brand' ? 'brand' : 'pack'; save(); drawPackView(pk, null); });
  }
  railSync(view);
}
// the slider: arrows move one screen of posts, the dots follow the scroll and jump to a post
// the slider moves a page at a time (as many posts as fit); there is one dot per page, so three dots mean two moves to the right
function railPage(track) {
  const li = track.children[0]; if (!li) return { step: 1, pages: 1 };
  const gap = parseFloat(getComputedStyle(track).columnGap) || 16, per = Math.max(1, Math.floor((track.clientWidth + gap) / (li.offsetWidth + gap))), step = per * (li.offsetWidth + gap);
  const max = Math.max(0, track.scrollWidth - track.clientWidth);
  return { step, max, pages: max < 4 ? 1 : Math.ceil((max - 4) / step) + 1 };
}
function railSync(view) {
  const track = $('[data-pk-track]', view); if (!track) return;
  const rail = track.closest('.pkv-rail'), box = $('[data-pk-dots]', view);
  let n = -1;
  const upd = () => {
    const { step, max, pages } = railPage(track), x = track.scrollLeft;
    if (pages !== n) { n = pages; box.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button type="button" data-pk-dot="${i}" aria-label="Page ${i + 1} of ${pages}"></button>`).join('') : ''; }
    const cur = x >= max - 4 ? pages - 1 : Math.min(pages - 1, Math.round(x / step));
    $$('[data-pk-dot]', box).forEach((d, i) => { d.classList.toggle('on', i === cur); d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    $('[data-pk-step="-1"]', view).disabled = x < 4; $('[data-pk-step="1"]', view).disabled = x >= max - 4;
    rail?.classList.toggle('at-end', x >= max - 4); rail?.classList.toggle('at-start', x < 4);
  };
  track.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
  new ResizeObserver(() => upd()).observe(track);
  upd(); setTimeout(upd, 300);
}
const railGo = (view, step) => { const track = $('[data-pk-track]', view); if (!track) return; const r = railPage(track); track.scrollTo({ left: Math.max(0, Math.min(r.max, (Math.round(track.scrollLeft / r.step) + step) * r.step)), behavior: fxOn() ? 'smooth' : 'auto' }); };
document.addEventListener('click', (e) => {
  const st = e.target.closest('[data-pk-step]'); if (st) { railGo(st.closest('[data-pk-view], [data-mp-view]'), +st.dataset.pkStep); click('tap'); return; }
  const dt = e.target.closest('[data-pk-dot]'); if (dt) { const view = dt.closest('[data-pk-view], [data-mp-view]'), track = $('[data-pk-track]', view), r = railPage(track); track.scrollTo({ left: Math.min(r.max, +dt.dataset.pkDot * r.step), behavior: fxOn() ? 'smooth' : 'auto' }); return; }
});
document.addEventListener('keydown', (e) => {
  if (e.target.closest?.('input, textarea, [contenteditable]') || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
  const view = [$('[data-pk-view]'), $('[data-mp-view]')].find((v) => v && !v.hidden && v.offsetParent); if (!view) return;
  e.preventDefault(); railGo(view, e.key === 'ArrowLeft' ? -1 : 1);
});
// opening a post from a catalogue pack carries the pack's colours, fonts and format into the editor
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pkv-back]'); if (!b) return;
  click('nav'); const to = navKey(b.getAttribute('href'));
  if (prevKey === to && history.length > 1) { e.preventDefault(); history.back(); }
});
$('[data-pk-view]').addEventListener('click', async (e) => {
  const a = e.target.closest('[data-pack-open]');
  if (a) { const id = a.dataset.packOpen, pk = packOf(), look = packLook(pk); state.pal[id] = look.palette; Object.assign(state.styles[id] ||= {}, look.style); state.format = state.setFormat; state.editing = null; save(); go('/editor/' + id); return; }
  if (e.target.closest('[data-pk-save]')) {
    const pk = packOf(), look = packLook(pk);
    const m = { id: uid(), slug: pk.slug, name: pk.name, saved: Date.now(), posts: pk.ids.map((id) => ({ id: uid(), tpl: id, format: state.setFormat, custom: { ...state.custom }, palette: look.palette, style: { ...(state.styles[id] || {}), ...look.style }, fields: { ...(state.fields[id] || {}) }, image: photoFor(id), images: [...slotsFor(id)] })) };
    myPacks().unshift(m); saveNow(); click('ok');
    toast(`“${pk.name}” is in My packs.`, { ok: true, go: '/mypacks/' + m.id, at: '[data-mp-view] .pkv-head', goLabel: 'Open pack' });
    drawPackView(pk, null);
  }
});
/* My packs: saved copies; every post opens in the editor and its changes are written back to the pack as you work */
function drawMyPacks(arg) {
  const grid = $('[data-mp-grid]'), view = $('[data-mp-view]'), intro = $('#mypacks .intro'), empty = $('[data-mp-empty]');
  const m = arg && myPacks().find((x) => x.id === arg);
  intro.hidden = !!m; view.hidden = !m;
  if (m) { grid.hidden = true; empty.hidden = true; drawPackView(packBySlug(m.slug) || { name: m.name, about: '', tag: '' }, m); return; }
  grid.hidden = !myPacks().length; empty.hidden = !!myPacks().length;
  // nothing saved yet: the same start as an empty project, with three packs to begin from (two paid, one free), different on each visit
  if (!myPacks().length) {
    const pickN = (a, n) => [...a].sort(() => Math.random() - .5).slice(0, n);
    const offer = [...pickN(PACKS.filter((p) => p.price), 2), ...pickN(PACKS.filter((p) => !p.price), 1)];
    empty.innerHTML = `<div class="ps-text"><p class="ps-t">No saved packs yet.</p><p class="ps-s">Start with one of these. Save a pack and every post in it stays editable here.</p></div>
      <ul class="pk-grid mp-offer">${offer.map((p, i) => `<li style="--i:${i}">${packCard(p, { href: '#/sets/' + p.slug })}</li>`).join('')}</ul>
      <a class="btn btn--line mp-all" href="#/sets">See all ${PACKS.length} packs</a>`;
  }
  grid.innerHTML = myPacks().map((x, i) => `<li style="--i:${i % 12}">${packCard(packBySlug(x.slug) || { name: x.name, about: '', ids: [] }, { saved: x, href: '#/mypacks/' + x.id })}</li>`).join('');
}
function openPackPost(m, p) {
  state.tpl = p.tpl; state.format = p.format; if (p.custom) state.custom = { ...p.custom };
  state.pal[p.tpl] = p.palette; state.styles[p.tpl] = JSON.parse(JSON.stringify(p.style || {})); state.fields[p.tpl] = { ...(p.fields || {}) };
  (p.image ? (tplImg[p.tpl] = p.image) : delete tplImg[p.tpl]); slotImgs[p.tpl] = [...(p.images || [])];
  state.editing = { mp: m.id, postId: p.id }; saveNow(); go('/editor/' + p.tpl);
}
$('[data-mp-view]').addEventListener('click', async (e) => {
  const m = myPacks().find((x) => curHash().endsWith('/' + x.id)); if (!m) return;
  const o = e.target.closest('[data-mp-open]'); if (o) { openPackPost(m, m.posts.find((p) => p.id === o.dataset.mpOpen)); return; }
  if (e.target.closest('[data-mp-delete]')) { if (await ask(`Delete “${m.name}”?`, `Your edits to its ${m.posts.length} posts go with it. The pack itself stays in Packs.`, { yes: 'Delete pack' })) { state.myPacks = myPacks().filter((x) => x !== m); saveNow(); go('/mypacks'); } }
});
// while a saved pack's post is open, every change is copied back into that post
const packEdit = () => { const ed = state?.editing; if (!ed?.mp) return null; const m = myPacks().find((x) => x.id === ed.mp), p = m?.posts.find((x) => x.id === ed.postId); return p ? { m, p } : null; };
function syncPackEdit() { const pe = packEdit(); if (!pe || pe.p.tpl !== state.tpl || !curHash().startsWith('#/editor')) return; const keep = pe.p.id; Object.assign(pe.p, snapshot(), { id: keep }); }
/* ---------------- Brands ---------------- */
function drawBrands() {
  const none = !state.brands.length, wrap = $('#brands .brands'), empty = $('[data-brand-empty]');
  wrap.hidden = none; empty.hidden = !none;
  if (none) { $('[data-brand-list]').innerHTML = ''; drawBrandStart(); return; }
  delete empty.dataset.drawn;
  const b = brand();
  $('[data-brand-list]').innerHTML = state.brands.map((x) => `<li><button type="button" class="brand-card" data-bid="${x.id}" aria-pressed="${x.id === b.id}"><i style="background:linear-gradient(135deg,${x.colors.bg} 50%,${x.colors.accent} 50%)">${x.useLogo ? (x.logo ? logoView(x.logo, '') : `<span class="bmark">${DEFAULT_MARK}</span>`) : esc(x.short)}</i><span>${esc(x.name)}</span></button></li>`).join('') + '<li><button type="button" class="brand-card add" data-bid="+"><i>+</i><span>New brand</span></button></li>';
  const form = $('[data-kit]');
  for (const k of ['name', 'short', 'handle', 'url', 'place']) form.elements[k].value = b[k] || '';
  $('[data-kit-title]').textContent = b.name || 'Brand';
  $('[data-bcols]').innerHTML = [['bg', 'Background'], ['ink', 'Text'], ['accent', 'Accent'], ['g1', 'Gradient 1'], ['g2', 'Gradient 2']].map(([k, l]) => { const v = b.colors[k] || '#000000'; return `<button type="button" class="cbtn" data-bcol="${k}" data-v="${esc(v)}"><i style="--c:${esc(v)}"></i><span>${l}</span><em>${esc(String(v).toUpperCase())}</em></button>`; }).join('');
  $('[data-logo-remove]').hidden = !b.logo; $('[data-logo-prev]').innerHTML = b.logo ? logoView(b.logo, 'Logo') : `<span class="bmark" title="Studio mark, used until you import your own logo">${DEFAULT_MARK}</span>`;
  $('[data-use-logo]') && ($('[data-use-logo]').checked = !!b.useLogo);
  for (const [k, kk] of [['bfd', 'd'], ['bft', 't']]) dd(k, fontItems('Each template’s own'), b.fonts[kk] || '', (v) => { b.fonts[kk] = v; save(); drawBrands(); });
  drawKitPreview(); kitBar();
}
/* Brand edits show live, and are kept or undone with Save changes / Reset (each asks first). */
let kitBase = null, kitFor = null;
const kitSnap = () => JSON.stringify(brand());
function kitBar() {
  const b = brand(); if (!state.brands.length) return;
  if (kitFor !== b.id || kitBase == null) { kitFor = b.id; kitBase = kitSnap(); }
  const dirty = kitSnap() !== kitBase;
  $('[data-kit-reset]').disabled = !dirty; $('[data-kit-commit]').disabled = !dirty;
  $('[data-kit-state]').textContent = dirty ? 'Unsaved changes' : 'All changes saved';
  $('[data-kit-save]').classList.toggle('is-dirty', dirty);
}
const kitDirty = () => state.brands.length && kitFor === brand().id && kitBase != null && kitSnap() !== kitBase;
function kitRevert() { const b = brand(), old = JSON.parse(kitBase); Object.keys(b).forEach((k) => delete b[k]); Object.assign(b, old); save(); }
async function kitSave() {
  kitBase = kitSnap(); saveNow(); click('ok'); kitBar(); bubble('Brand saved.');
}
async function kitReset() {
  const b = brand(); if (!(await ask(`Reset “${b.name}”?`, 'Everything you changed since the last save is undone.', { yes: 'Reset' }))) return;
  kitRevert(); drawTop(); drawBrands(); bubble('Changes undone.');
}
// before leaving a brand with unsaved edits, ask whether to keep them
async function kitLeave() {
  if (!kitDirty()) return; const b = brand();
  if (await ask(`Save changes to “${b.name}”?`, 'You changed this brand. Keep the changes, or undo them.', { yes: 'Save changes', no: 'Undo changes', danger: false })) { kitBase = kitSnap(); saveNow(); bubble('Brand saved.'); }
  else { kitRevert(); drawTop(); }
  kitBase = null;
}
$('[data-kit-commit]').onclick = kitSave; $('[data-kit-reset]').onclick = kitReset;
addEventListener('routechange', (e) => { if (String(e.oldURL).includes('#/brands') && !curHash().startsWith('#/brands')) kitLeave(); });
const randMark = () => BRAND_STARTERS[Math.floor(Math.random() * BRAND_STARTERS.length)].logo;
function drawBrandStart() {
  const box = $('[data-brand-empty]'); if (box.dataset.drawn) return; box.dataset.drawn = '1';
  const pick = BRAND_STARTERS.slice().sort(() => Math.random() - .5).slice(0, 3);
  box.innerHTML = `<div class="bs-text"><p class="ps-t">No brands yet.</p><p class="ps-s">Start from one of these and change anything later, or make your own from scratch.</p></div>
    <ul class="bs-grid">${pick.map((x, i) => `<li style="--i:${i}"><button type="button" class="bs-card" data-bstart="${BRAND_STARTERS.indexOf(x)}" style="--sbg:${x.colors.bg};--sink:${x.colors.ink};--ac:${x.colors.accent}">
      <span class="bs-art"><b>${esc(x.name)}</b><em>${esc(x.handle)}</em><span class="bs-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>
      <span class="bs-meta"><span class="bs-name">${esc(x.name)}</span><span class="bs-dots">${[x.colors.bg, x.colors.ink, x.colors.accent].map((c) => `<i style="--c:${c}"></i>`).join('')}</span></span></button></li>`).join('')}</ul>
    <button type="button" class="btn" data-bstart="new">Create a new brand from scratch</button>`;
}
$('[data-brand-empty]').addEventListener('click', (e) => {
  const t = e.target.closest('[data-bstart]'); if (!t) return;
  const k = t.dataset.bstart, pre = k === 'new' ? { name: 'My brand', short: 'MB', logo: randMark(), useLogo: true } : JSON.parse(JSON.stringify(BRAND_STARTERS[+k]));
  const nb = newBrand(pre); state.brands.push(nb); state.brand = nb.id; save(); click('ok'); drawTop(); drawBrands();
  const wrap = $('#brands .brands'); if (fxOn()) wrap.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' });
  if (k === 'new') setTimeout(() => { const n = $('[data-kit] [name=name]'); n.focus(); n.select(); }, 60);
});
function contrast(a, c) {
  const lum = (h) => { const x = h.match(/\w\w/g).map((v) => parseInt(v, 16) / 255).map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)); return .2126 * x[0] + .7152 * x[1] + .0722 * x[2]; };
  const [x, y] = [lum(a.slice(1)), lum(c.slice(1))].sort((p, q) => q - p); return (x + .05) / (y + .05);
}
// only on the Brands page: Club cover gets a gradient made of the brand's Gradient 1 and Gradient 2, to test them
const KIT_GRAD = { type: 'linear', angle: 165, op: 1, stops: [{ c: 'color-mix(in srgb, var(--g1) 88%, transparent)', p: 0 }, { c: 'color-mix(in srgb, var(--g1) 25%, transparent)', p: 45 }, { c: 'color-mix(in srgb, var(--g2) 92%, transparent)', p: 100 }] };
function drawKitPreview() {
  const b = brand();
  $('[data-kit-preview]').innerHTML = ['book-call', 'mo-cover', 's-create-step', 'y-letter-window'].map((id) => ad(id, { format: 'square', palette: 'brand', ...(id === 'mo-cover' ? { style: { ...styleFor(id), grad: 'custom', gradC: KIT_GRAD } } : {}) })).join('');
  $$('[data-kit-preview] .bi-ad').forEach(fitAd); // fit right away, so a colour or font change never shows text on top of text
  const r = contrast(toHex(b.colors.bg), toHex(b.colors.ink));
  $('[data-contrast]').textContent = `${r.toFixed(1)} : 1 text on background, ${r >= 4.5 ? 'passes AA' : 'too low for small text'}`;
}
$('[data-brand-list]').addEventListener('click', async (e) => {
  const c = e.target.closest('[data-bid]'); if (!c) return;
  if (c.dataset.bid !== state.brand) await kitLeave();
  if (c.dataset.bid === '+') { const nb = newBrand({ name: `Brand ${state.brands.length + 1}`, short: 'BR', logo: randMark(), useLogo: true }); state.brands.push(nb); state.brand = nb.id; }
  else state.brand = c.dataset.bid;
  save(); click('ok'); drawTop(); drawBrands();
});
$('[data-kit]').addEventListener('input', (e) => {
  const { name, value, type, checked } = e.target, b = brand();
  if (!name) return;
  if (name.startsWith('c-')) b.colors[name.slice(2)] = value;
  else if (name === 'useLogo') b.useLogo = checked;
  else b[name] = value;
  save(); drawKitPreview(); kitBar(); if (name === 'name') drawTop();
  if (name === 'useLogo' || name === 'short') drawBrands();
});
$('[data-kit-logo]').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; const b = brand(); b.logo = await readFile(f); b.useLogo = true; save(); click('ok'); drawTop(); drawBrands(); };
$('[data-logo-remove]').onclick = async () => { const b = brand(); if (!b.logo) return; if (!(await ask('Remove the logo?', `The logo of “${b.name}” is deleted from this brand. This cannot be undone.`))) return; b.logo = ''; b.useLogo = false; save(); drawTop(); drawBrands(); };
/* brand settings: duplicate, share, download, delete (always asked twice) */
const closeBrandMenu = () => { $('[data-brand-menu]').hidden = true; $('[data-brand-set]').setAttribute('aria-expanded', 'false'); };
$('[data-brand-set]').onclick = () => { const m = $('[data-brand-menu]'); m.hidden = !m.hidden; $('[data-brand-set]').setAttribute('aria-expanded', String(!m.hidden)); };
document.addEventListener('pointerdown', (e) => { if (!$('[data-brand-menu]').hidden && !e.target.closest('.kit-head .proj-set')) closeBrandMenu(); });
$('[data-brand-dup]').onclick = () => { closeBrandMenu(); const b = brand(), c = { ...JSON.parse(JSON.stringify(b)), id: uid(), name: (b.name + ' copy').slice(0, 24) }; state.brands.push(c); state.brand = c.id; save(); click('ok'); drawTop(); drawBrands(); toast(`Made a copy: “${c.name}”.`); };
const brandCode = (b) => JSON.stringify({ name: b.name, short: b.short, handle: b.handle || '', website: b.url || '', city: b.place || '', colours: { background: b.colors.bg, text: b.colors.ink, accent: b.colors.accent, gradient1: b.colors.g1, gradient2: b.colors.g2 }, fonts: { headline: b.fonts?.d || 'template default', text: b.fonts?.t || 'template default' }, logo: b.logo ? (b.useLogo ? 'own logo, shown' : 'own logo, hidden') : 'studio mark' }, null, 2);
const closeBd = () => { const m = $('[data-bd]'); m.classList.remove('open'); setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 260); };
$('[data-brand-share]').onclick = () => {
  closeBrandMenu(); $('[data-bd-code]').textContent = brandCode(brand()); $('[data-bd-copy]').textContent = 'Copy';
  const m = $('[data-bd]'); m.hidden = false; m.getBoundingClientRect(); m.classList.add('open'); $('[data-bd-copy]').focus({ preventScroll: true });
};
$('[data-bd]').addEventListener('click', async (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-bd-close]')) return closeBd();
  const c = e.target.closest('[data-bd-copy]'); if (!c) return;
  try { await navigator.clipboard.writeText($('[data-bd-code]').textContent); c.textContent = 'Copied'; click('ok'); setTimeout(() => { c.textContent = 'Copy'; }, 1600); }
  catch { const r = document.createRange(); r.selectNodeContents($('[data-bd-code]')); getSelection().removeAllRanges(); getSelection().addRange(r); toast('Copying is blocked here. The code is selected, press Ctrl+C.'); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-bd]').hidden) closeBd(); });
$('[data-brand-export]').onclick = () => { closeBrandMenu(); const b = brand(), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ brandit: 'brand', v: 1, brand: b }, null, 2)], { type: 'application/json' })); a.download = `${(b.name || 'brand').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.brand.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
$('[data-brand-delete]').onclick = async () => {
  closeBrandMenu(); const b = brand(); if (b === NO_BRAND) return;
  const last = state.brands.length < 2;
  if (!(await ask(`Delete “${b.name}”?`, last ? 'Its name, logo, colours and fonts are removed. It is your last brand, so templates fall back to a neutral look until you add one. This cannot be undone.' : 'Its name, logo, colours and fonts are removed. Templates switch to another brand. This cannot be undone.'))) return;
  const li = $(`[data-brand-list] [data-bid="${b.id}"]`)?.closest('li');
  if (last && fxOn()) { const wrap = $('#brands .brands'); await wrap.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).finished; }
  else await flipOut(li);
  state.brands = state.brands.filter((x) => x.id !== b.id); state.brand = state.brands[0]?.id || ''; save(); drawTop(); drawBrands();
  $('#brands .brands').getAnimations().forEach((a) => a.cancel()); bubble(`“${b.name}” deleted.`);
};


/* ---------------- click ripple, button press, theme ---------------- */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const fxOn = () => (state ? state.fx !== false : true) && !reduced();
document.addEventListener('pointerdown', (e) => {
  if (!fxOn() || e.button > 0) return;
  const r = document.createElement('span'); r.className = 'ripple'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
  document.body.appendChild(r); setTimeout(() => r.remove(), 700);
});
// switching between light and dark crossfades the whole page instead of flipping at once
// přihlášení je vždy tmavé, po přihlášení se vrátí vybrané téma
const authDark = () => { document.documentElement.dataset.theme = 'dark'; };
function applyTheme(t) {
  try { localStorage.setItem('brandit.theme', t); } catch { /* blocked */ }
  const root = document.documentElement, next = t === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : t;
  const swap = () => { root.dataset.theme = next; };
  if (root.dataset.theme && root.dataset.theme !== next && fxOn()) {
    if (document.startViewTransition) { root.classList.add('theme-vt'); const vt = document.startViewTransition(swap); vt.finished.finally(() => root.classList.remove('theme-vt')); }
    else { root.classList.add('theme-fade'); swap(); clearTimeout(applyTheme.t); applyTheme.t = setTimeout(() => root.classList.remove('theme-fade'), 560); }
  } else swap();
  $$('[data-theme-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeV === t)));
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!$('#auth').hidden) return; if ((localStorage.getItem('brandit.theme') || 'dark') === 'system') applyTheme('system'); });
document.documentElement.classList.toggle('no-fx', false);

/* ---------------- settings sheet ---------------- */
function openSettings() {
  const sh = $('[data-settings]'), bg = $('[data-sheet-bg]');
  $('[data-account]').textContent = `${state.name} · ${user}`;
  $('[data-toggle="sound"]').setAttribute('aria-checked', String(!state.muted));
  $('[data-toggle="fx"]').setAttribute('aria-checked', String(state.fx !== false));
  applyTheme(localStorage.getItem('brandit.theme') || 'dark');
  sh.hidden = false; bg.hidden = false; requestAnimationFrame(() => { sh.classList.add('open'); bg.classList.add('open'); });
  $('[data-close]').focus(); click('tap');
}
function closeSettings() {
  const sh = $('[data-settings]'), bg = $('[data-sheet-bg]');
  sh.classList.remove('open'); bg.classList.remove('open');
  setTimeout(() => { sh.hidden = true; bg.hidden = true; }, 380);
}
$('[data-close]').onclick = closeSettings; $('[data-sheet-bg]').onclick = closeSettings;
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-settings]').hidden) closeSettings(); });
$('[data-settings]').addEventListener('click', (e) => {
  const t = e.target.closest('[data-toggle]'), th = e.target.closest('[data-theme-v]');
  if (t) {
    if (t.dataset.toggle === 'sound') state.muted = !state.muted;
    if (t.dataset.toggle === 'fx') { state.fx = state.fx === false; document.documentElement.classList.toggle('no-fx', state.fx === false); }
    t.setAttribute('aria-checked', String(t.dataset.toggle === 'sound' ? !state.muted : state.fx !== false));
    save(); click('tap');
  }
  if (th) { applyTheme(th.dataset.themeV); click('tap'); }
});
$('[data-signout]').onclick = signOut;
/* ---------------- delete account: typed confirmation, then everything of this account leaves the browser ---------------- */
const DEL_PHRASE = 'Remove this account';
function openDelete() {
  const d = $('[data-del]'), inp = $('[data-del-in]'), yes = $('[data-del-yes]');
  inp.value = ''; yes.disabled = true; $('[data-del-err]').textContent = ''; inp.removeAttribute('aria-invalid');
  clearTimeout(d._t); d.hidden = false; d.getBoundingClientRect(); d.classList.add('open'); setTimeout(() => inp.focus(), 60); click('tap');
}
function closeDelete() { const d = $('[data-del]'); d.classList.remove('open'); clearTimeout(d._t); d._t = setTimeout(() => { if (!d.classList.contains('open')) d.hidden = true; }, 250); }
$('[data-del-open]').onclick = openDelete;
$('[data-del-no]').onclick = closeDelete;
$('[data-del]').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeDelete(); });
$('[data-del]').addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeDelete(); } });
$('[data-del-in]').addEventListener('input', (e) => { const ok = e.target.value.trim() === DEL_PHRASE; $('[data-del-yes]').disabled = !ok; if (ok) { $('[data-del-err]').textContent = ''; e.target.removeAttribute('aria-invalid'); } });
$('[data-del-form]').addEventListener('submit', async (e) => {
  e.preventDefault();
  const inp = $('[data-del-in]'), card = e.currentTarget;
  if (inp.value.trim() !== DEL_PHRASE) { $('[data-del-err]').textContent = `Type “${DEL_PHRASE}” exactly as shown.`; inp.setAttribute('aria-invalid', 'true'); card.animate?.([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 280 }); return; }
  await deleteAccount();
});
async function deleteAccount() {
  clearTimeout(saveTimer); saveTimer = 0;
  const who = user; user = null; // nothing is saved for this account from here on
  const users = load(LS.users, {}); delete users[who]; store(LS.users, users);
  localStorage.removeItem(LS.session);
  const drop = (open, storeName) => new Promise((res) => { try { open().then((db) => { const t = db.transaction(storeName, 'readwrite'); t.objectStore(storeName).delete(who); t.oncomplete = res; t.onerror = res; }).catch(res); } catch { res(); } });
  await Promise.all([drop(idb, 'photos'), drop(hdb, 'h')]);
  // calm exit: the dialog and the sheet close, the studio fades, and the sign-in page comes back
  closeDelete(); closeSettings();
  document.documentElement.classList.add('app-leaving');
  setTimeout(() => { history.replaceState(null, '', location.pathname); location.reload(); }, fxOn() ? 650 : 0);
}
function signOut() { if (saveTimer) saveNow(); localStorage.removeItem(LS.session); location.reload(); }

/* ---------------- backup and restore ---------------- */
function backup() {
  if (saveTimer) saveNow();
  const data = { app: 'BrandIt Studio', version: 1, exported: new Date().toISOString(), account: { email: user, name: state.name }, theme: localStorage.getItem('brandit.theme') || 'dark', data: state, photo: image };
  const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `brandit-backup-${(state.name || 'account').replace(/\W+/g, '-')}-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  const n = $('[data-backup-note]'); if (n) n.textContent = `Saved: ${state.brands.length} brands, ${Object.keys(state.fields).length} edited templates, ${state.userFonts.length} fonts${image ? ', the current photo' : ''}.`;
  click('ok');
}
$('[data-backup]').onclick = backup;
$('[data-restore]').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return; const note = $('[data-backup-note]');
  try {
    const j = JSON.parse(await f.text());
    if (j.app !== 'BrandIt Studio' || !j.data || !Array.isArray(j.data.brands)) throw new Error('not a BrandIt backup');
    const users = load(LS.users, {}); users[user].data = { ...freshState(state.name), ...j.data, name: state.name };
    if (!store(LS.users, users)) throw new Error('this browser has no room left for it');
    if (j.theme) applyTheme(j.theme);
    image = j.photo || image;
    note.textContent = `Restored ${j.data.brands.length} brands from ${new Date(j.exported).toLocaleDateString()}.`;
    click('ok'); start(user, true);
  } catch (err) { note.textContent = 'Could not restore: ' + err.message + '.'; }
};

/* ---------------- 3D: sign-in orbit and the loading deck ---------------- */
const DECK = ['stat-poster', 'year-mark', 'wordmark-photo', 'book-call', 'mo-bracket'];
const SHOW = ['mo-crosshair', 'x-lime-statement', 'mo-haze', 'y-focus-window', 'x-big-stat', 'z-colour-cards', 'mo-giant-word', 'y-stacked-accent'];
const thumb = (id, im) => `<div class="ad" style="--ar:4/5">${render(id, { palette: 'own', image: im })}</div>`;
const rnd = (a) => (a && a.length ? a[Math.floor(Math.random() * a.length)] : undefined);
// sign-in backdrop: a tilted wall of real templates, each column drifting slowly up or down (endless: every column holds its cards twice)
function drawOrbit() {
  const o = $('[data-orbit]'); if (!o || o.childElementCount) return;
  const pick = templates.filter((t) => t.photo !== false).map((t) => t.id).sort(() => Math.random() - .5);
  const cols = innerWidth < 720 ? 3 : 5, per = 6;
  builtinPool().then((ph) => {
    // six identical copies per column; the loop moves by exactly one copy measured in pixels, so the seam is never seen
    o.innerHTML = Array.from({ length: cols }, (_, c) => {
      const cards = pick.slice(c * per, c * per + per).map((id) => `<div class="am-card">${thumb(id, rnd(ph))}</div>`).join('');
      return `<div class="am-col" style="--d:${44 + c * 7}s;--dir:${c % 2 ? 'reverse' : 'normal'}"><div class="am-track">${cards.repeat(6)}</div></div>`;
    }).join('');
    const measure = () => $$('.am-track', o).forEach((t) => {
      const k = t.children, a = k[0], b = k[per];
      if (a && b) t.style.setProperty('--copy', `${b.offsetTop - a.offsetTop}px`);
    });
    const imgs = $$('img', o);
    Promise.race([Promise.all(imgs.map((i) => (i.complete ? null : i.decode().catch(() => {})))), new Promise((r) => setTimeout(r, 1500))]).then(() => {
      measure();
      requestAnimationFrame(() => o.classList.add('in'));
    });
  });
}
function playLoader(done) {
  if (!fxOn()) return done();
  const l = $('[data-loader]');
  // a train of designs from the shuffle: it rolls in from the right, waits a moment, and rolls out to the left as the studio opens
  const ids = templates.filter((t) => shuf.photo[t.id] && usesPhoto(t)).map((t) => t.id);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  const cars = (ids.length ? ids : DECK).slice(0, 11);
  $('[data-deck]').innerHTML = `<div class="train-track">${cars.map((id) => { const t = getTemplate(id); return `<div class="train-car"><div class="train-pic"><div class="ad" style="--ar:4/5">${render(id, { palette: shuf.pal[id] || 'own', image: shuf.photo[id], images: shuf.slots[id] })}</div><i class="train-dim"></i></div><p class="train-cap"><b>${esc(t?.name || '')}</b><span>${esc(t?.cat || '')}</span></p></div>`; }).join('')}</div>`;
  document.documentElement.classList.add('is-loading'); l.hidden = false;
  // Smoothness: the train itself moves on the compositor (a CSS animation of translate), the photos are decoded before it
  // starts, and the size and shade of each car are worked out from the clock, with no layout reads, as plain transform
  // and opacity changes. The studio is drawn while the train stands still, so that work never shows as a stutter.
  const track = $('.train-track', l), carEls = $$('.train-car', l), dims = $$('.train-dim', l);
  const imgs = $$('img', l);
  Promise.race([Promise.all(imgs.map((i) => (i.complete ? i.decode?.().catch(() => {}) : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 700))]).then(() => {
    // measured once, and again if the window is resized while the train runs
    let vw, mid, tw, pitch, offs, X0;
    const measure = () => { vw = innerWidth; mid = vw / 2; tw = track.scrollWidth; pitch = carEls.length > 1 ? carEls[1].offsetLeft - carEls[0].offsetLeft : (carEls[0]?.offsetWidth || 1); offs = carEls.map((c) => c.offsetLeft + c.offsetWidth / 2 - tw / 2); X0 = tw / 2 + vw / 2; };
    measure(); addEventListener('resize', measure);
    const bez = (x1, y1, x2, y2) => (t) => { let u = t; for (let k = 0; k < 6; k++) { const xu = 3 * (1 - u) ** 2 * u * x1 + 3 * (1 - u) * u * u * x2 + u ** 3 - t, d = 3 * (1 - u) ** 2 * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2); if (Math.abs(d) < 1e-6) break; u = Math.min(1, Math.max(0, u - xu / d)); } return 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u * u * y2 + u ** 3; };
    const inE = bez(.22, .61, .36, 1), outE = bez(.6, 0, .8, .45), T = 3700;
    const xAt = (ms) => { const p = ms / T; if (p < .35) return X0 * (1 - inE(p / .35)); if (p < .51) return 0; return -X0 * outE(Math.min(1, (p - .51) / .49)); };
    const t0 = performance.now(); let alive = true;
    l.classList.add('run');
    // sizes step down from the middle car, and so does the light; the first cars to arrive change size gently
    const tick = (now) => { if (!alive) return; const ms = now - t0, x = xAt(ms), f = Math.min(1, .3 + .7 * Math.max(0, ms / 1250));
      for (let i = 0; i < carEls.length; i++) { const d = Math.abs(mid + x + offs[i] - mid) / pitch, base = .8 + .44 * Math.exp(-.79 * d * d);
        carEls[i].style.transform = `scale(${(1 + (base - 1) * f).toFixed(4)})`; dims[i].style.opacity = (.7 - .7 * Math.exp(-.8 * d * d)).toFixed(3); }
      requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    setTimeout(done, 1450);
    setTimeout(() => l.classList.add('leave'), 2800);
    setTimeout(() => l.classList.add('out'), 3500);
    setTimeout(() => { alive = false; removeEventListener('resize', measure); l.hidden = true; l.classList.remove('run', 'out', 'leave'); document.documentElement.classList.remove('is-loading'); }, 4100);
  });
}

/* ---------------- sign in ---------------- */
let mode = 'in';
const authErr = (t) => { const w = $('[data-auth-errw]'); if (t) $('[data-auth-err]').textContent = t; w.classList.toggle('on', !!t); };
const AUTH_TXT = {
  in: { t: 'Sign in', s: 'Welcome back. Your templates, brands and projects are waiting.', b: 'Sign in', l: 'No account yet? Register here' },
  up: { t: 'Create an account', s: 'Make your own posts and ads in a minute. It all stays in this browser.', b: 'Create account', l: 'Have an account? Sign in' },
};
let authBusy = false;
// switching between sign in and create account: the words cross-fade, the Name field glides open or shut and the card eases to its new height
async function authMode(m, animate) {
  mode = m;
  const T = AUTH_TXT[m === 'in' ? 'in' : 'up'], row = $('[data-name-row]'), inp = $('input', row), card = $('.auth-card');
  const words = [$('[data-auth-title]'), $('[data-auth-sub]'), $('[data-auth-label]'), $('[data-auth-switch]')];
  const setWords = () => { words[0].textContent = T.t; words[1].textContent = T.s; words[2].textContent = T.b; words[3].textContent = T.l; };
  authErr(''); $$('.auth-card input').forEach((i) => i.removeAttribute('aria-invalid'));
  inp.tabIndex = m === 'in' ? -1 : 0;
  if (!animate || !fxOn()) { setWords(); row.hidden = m === 'in'; row.classList.toggle('on', m !== 'in'); return; }
  if (authBusy) { setWords(); row.hidden = m === 'in'; row.classList.toggle('on', m !== 'in'); return; }
  authBusy = true;
  const ease = 'cubic-bezier(.22,1,.36,1)';
  card.getAnimations().forEach((x) => x.cancel());
  const h0 = card.offsetHeight;
  await Promise.all(words.map((w) => w.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-4px)' }], { duration: 140, easing: 'ease-in', fill: 'forwards' }).finished));
  setWords();
  const opening = m !== 'in';
  if (opening) { row.hidden = false; row.classList.add('on'); }
  const rh = row.scrollHeight;
  if (!opening) { row.classList.remove('on'); }
  // the card itself glides between the two heights while the row grows or shrinks inside it
  const h1 = opening ? card.offsetHeight : h0 - rh - 12;
  card.style.overflow = 'hidden'; row.style.overflow = 'hidden';
  const ca = card.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 380, easing: ease });
  const ra = row.animate(opening
    ? [{ height: '0px', opacity: 0, marginBottom: '-12px', transform: 'translateY(-6px)' }, { height: rh + 'px', opacity: 1, marginBottom: '0px', transform: 'none' }]
    : [{ height: rh + 'px', opacity: 1, marginBottom: '0px', transform: 'none' }, { height: '0px', opacity: 0, marginBottom: '-12px', transform: 'translateY(-6px)' }], { duration: 380, easing: ease });
  words.forEach((w, i) => { w.getAnimations().forEach((x) => x.cancel()); w.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 40 + i * 30, easing: ease, fill: 'backwards' }); });
  await Promise.all([ca.finished, ra.finished]).catch(() => {});
  if (!opening) row.hidden = true;
  card.style.overflow = ''; row.style.overflow = '';
  if (opening) inp.focus({ preventScroll: true });
  authBusy = false;
}
$('[data-auth-switch]').onclick = () => { authMode(mode === 'in' ? 'up' : 'in', true); click('tap'); };
$('[data-auth-form]').addEventListener('input', (e) => { e.target.removeAttribute?.('aria-invalid'); if ($('[data-auth-errw]').classList.contains('on')) authErr(''); });
$('[data-auth-form]').onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target, btn = $('[data-auth-submit]'), card = $('.auth-card');
  if (btn.classList.contains('busy')) return;
  const fd = new FormData(form), email = String(fd.get('email')).trim().toLowerCase(), pass = String(fd.get('password')), name = String(fd.get('name') || '').trim();
  const fail = (t, field) => {
    btn.classList.remove('busy'); authErr(t);
    if (field) { const i = form.elements[field]; i.setAttribute('aria-invalid', 'true'); i.focus({ preventScroll: true }); }
    if (fxOn()) card.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.36,.07,.19,.97)' });
  };
  btn.classList.add('busy');
  await new Promise((r) => setTimeout(r, fxOn() ? 420 : 0)); // a short beat so the press reads as "working"
  if (!/^\S+@\S+\.\S+$/.test(email)) return fail('Enter an email address like name@studio.cz.', 'email');
  if (pass.length < 4) return fail('Use at least 4 characters for the password.', 'password');
  const users = load(LS.users, {}), h = await hash(pass);
  if (mode === 'up') {
    if (users[email]) return fail('This email already has an account here. Sign in instead.', 'email');
    users[email] = { name: name || email.split('@')[0], pass: h, data: freshState(name || email.split('@')[0]) };
    if (!store(LS.users, users)) return fail('This browser blocks storage, so the account cannot be saved.');
  } else if (!users[email] || users[email].pass !== h) return fail('Email or password does not match an account in this browser.', 'password');
  store(LS.session, email); click('ok');
  $('#auth').classList.add('auth-out');
  setTimeout(() => { btn.classList.remove('busy'); $('#auth').classList.remove('auth-out'); start(email); }, fxOn() ? 380 : 0);
};
async function start(email, quiet) {
  const users = load(LS.users, {});
  if (!users[email]) { authDark(); $('#auth').hidden = false; authMode('in'); drawOrbit(); return; }
  user = email;
  state = { ...freshState(users[email].name), ...users[email].data };
  state.brands = (Array.isArray(state.brands) ? state.brands : [newBrand()]).map((b) => ({ ...newBrand(), ...b, colors: { ...newBrand().colors, ...(b.colors || {}) }, fonts: { ...newBrand().fonts, ...(b.fonts || {}) } }));
  state.brand ||= state.brands[0]?.id || "";
  // designs that moved to InvoBrand: a saved session or pack set pointing at one falls back to the default
  if (!templates.some((t) => t.id === state.tpl)) state.tpl = freshState('').tpl;
  if (!PACKS.some((p) => p.name === state.set)) state.set = freshState('').set;
  if (state.cat && state.cat !== 'All' && !categories.includes(state.cat)) state.cat = 'All';
  (state.projects || []).forEach((pr) => { pr.posts = (pr.posts || []).filter((po) => templates.some((t) => t.id === po.tpl)); });
  // brands without an uploaded logo start with the studio mark (once)
  if (!state.fontsV2) { Object.values(state.styles || {}).forEach((st) => { if (st && st.sf === 1) { delete st.fd; delete st.ft; delete st.fm; delete st.sf; } }); state.fontsV2 = true; }
  if (!state.markV1) { state.brands.forEach((b) => { if (!b.logo) b.useLogo = true; }); state.markV1 = true; }
  if (!Array.isArray(state.projects)) state.projects = [];
  installFonts();
  histLoad();
  state.userFonts.forEach((f) => { fetch(f.data).then((r) => r.arrayBuffer()).then((buf) => document.fonts.add(new FontFace(f.name, buf))).catch(() => {}); });
  document.documentElement.classList.toggle('no-fx', state.fx === false);
  pool = await poolLoad(); ownPool = pool.length > 0; if (!ownPool) pool = await builtinPool(); await Promise.all([loadMine(), loadSport(), loadSafe()]); reshuffle();
  const go = () => { if (!$('#auth').hidden) applyTheme(localStorage.getItem('brandit.theme') || 'dark'); $('#auth').hidden = true; $('#app').hidden = false; $('[data-dock]').hidden = false; drawTop(); show(); };
  if (quiet) go(); else playLoader(go);
}
const session = load(LS.session, null);
if (session) start(session); else { authDark(); $('#auth').hidden = false; authMode('in'); drawOrbit(); }

/* guide checklist: round checks you can tick */
document.addEventListener('click', (e) => { const li = e.target.closest('[data-checks] li'); if (!li) return; li.setAttribute('aria-checked', String(li.getAttribute('aria-checked') !== 'true')); click('tap'); const all = $$('[data-checks] li').every((x) => x.getAttribute('aria-checked') === 'true'); $('[data-checks-done]').classList.toggle('is-open', all); });
document.addEventListener('keydown', (e) => { const li = e.target.closest?.('[data-checks] li'); if (li && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); li.click(); } });

/* export menu */
const xbtn = $('[data-xbtn]'), xlist = $('[data-xlist]');
const xopen = (v) => { xlist.hidden = !v; xbtn.setAttribute('aria-expanded', String(v)); if (v) { const f = fmt(state.format); $('[data-xs="png"]').textContent = `${f.w} × ${f.h}`; $('[data-xs="png2"]').textContent = `${f.w * 2} × ${f.h * 2}`; xlist.querySelector('button')?.focus({ preventScroll: true }); click('key'); } };
xbtn.addEventListener('click', () => xopen(xlist.hidden));
xlist.addEventListener('click', (e) => { if (e.target.closest('[data-export]')) xopen(false); });
document.addEventListener('pointerdown', (e) => { if (!xlist.hidden && !e.target.closest('.xmenu')) xopen(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !xlist.hidden) { xopen(false); xbtn.focus(); } });
// the save and export bar sits above the variants on wide screens and under the preview on narrow ones
const edMq = matchMedia('(max-width: 1100px)');
const placeBar = () => { const bar = $('.ed-bar'); (edMq.matches ? $('.stage') : $('.variants')).insertAdjacentElement(edMq.matches ? 'beforeend' : 'afterbegin', bar); };
edMq.addEventListener('change', placeBar); placeBar();
/* phones: saving and downloading sit behind one round button in the top-right corner of the canvas */
{
  const phone = matchMedia('(max-width: 720px)'), bar = $('.ed-bar'), stage = $('#editor .stage');
  const fab = document.createElement('button'); fab.type = 'button'; fab.className = 'ed-fab'; fab.setAttribute('aria-haspopup', 'menu'); fab.setAttribute('aria-expanded', 'false'); fab.setAttribute('aria-label', 'Save and download'); fab.title = 'Save and download';
  fab.innerHTML = '<svg class="ic-d" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg><svg class="ic-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
  const setOpen = (v) => {
    if (!phone.matches) v = false;
    bar.classList.toggle('open', v); fab.setAttribute('aria-expanded', String(v)); fab.classList.toggle('on', v);
    if (v) { const f = fmt(state.format); $('[data-xs="png"]').textContent = `${f.w} × ${f.h}`; $('[data-xs="png2"]').textContent = `${f.w * 2} × ${f.h * 2}`; }
  };
  const mode = () => { const on = phone.matches; bar.classList.toggle('ed-pop', on); if (on) stage.append(fab); else { fab.remove(); setOpen(false); } };
  fab.addEventListener('click', () => { setOpen(!bar.classList.contains('open')); click('tap'); });
  document.addEventListener('pointerdown', (e) => { if (bar.classList.contains('open') && !e.target.closest('.ed-bar, .ed-fab, .dd-list')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && bar.classList.contains('open')) { setOpen(false); fab.focus(); } });
  bar.addEventListener('click', (e) => { if (bar.classList.contains('ed-pop') && e.target.closest('[data-export], [data-publish]')) setTimeout(() => setOpen(false), 120); });
  addEventListener('routechange', () => setOpen(false));
  phone.addEventListener('change', mode); mode();
  new ResizeObserver(() => document.documentElement.style.setProperty('--stageh', stage.offsetHeight + 'px')).observe(stage);
}

/* loader cards: CSS alone slides the hovered card out like a cigarette from a pack */

document.addEventListener('pointerdown', (e) => { const m = $('[data-proj-menu]'); if (m && !m.hidden && !e.target.closest('.proj-set')) { m.hidden = true; $('[data-proj-set]').setAttribute('aria-expanded', 'false'); } });
/* hold a post and drag it to a new place; the others slide aside.
   The slots never move during a drag (same number of equal cells), so the target is simply the slot under the pointer.
   A copy follows the pointer while the original stays in the grid as the empty place it will drop into. */
let dndDone = null, dndRedraw = 0;
$('[data-proj-grid]').addEventListener('pointerdown', (e) => {
  if (dndDone) dndDone(); clearTimeout(dndRedraw);
  const li = e.target.closest('[data-post]'); if (!li || e.button !== 0 || e.target.closest('button')) return;
  const grid = li.parentElement, pr = projectOf(state.project); if (!pr || pr.posts.length < 2) return;
  e.preventDefault();
  const sx = e.clientX, sy = e.clientY; let ghost = null, raf = 0, last = e, slots = null, gx = 0, gy = 0;
  const items = () => [...grid.children].filter((x) => x.dataset.post);
  const docRect = (el) => { const r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, w: r.width, h: r.height }; };
  const start = () => {
    items().forEach((x) => x.getAnimations().forEach((a) => a.cancel()));
    slots = items().map(docRect);
    const r = li.getBoundingClientRect(); gx = sx - r.left; gy = sy - r.top;
    ghost = li.cloneNode(true); ghost.removeAttribute('data-post'); ghost.className = 'post post-ghost';
    Object.assign(ghost.style, { width: r.width + 'px', height: r.height + 'px', left: '0px', top: '0px', transform: `translate(${r.left}px, ${r.top}px)` });
    document.body.appendChild(ghost); li.classList.add('is-placeholder'); grid.classList.add('sorting'); document.body.classList.add('is-sorting');
  };
  const place = () => {
    raf = 0; if (!ghost) return;
    const x = last.clientX, y = last.clientY;
    ghost.style.transform = `translate(${x - gx}px, ${y - gy}px) rotate(1.5deg) scale(1.03)`;
    // the slot nearest to the pointer, measured in page coordinates
    const px = x + scrollX, py = y + scrollY;
    let best = -1, bd = Infinity;
    slots.forEach((s, i) => { const inside = px >= s.l && px <= s.l + s.w && py >= s.t && py <= s.t + s.h; const d = inside ? -1 : Math.hypot(px - (s.l + s.w / 2), py - (s.t + s.h / 2)); if (d < bd) { bd = d; best = i; } });
    const list = items(), from = list.indexOf(li);
    if (best < 0 || best === from) return;
    const before = new Map(list.map((n) => [n, n.getBoundingClientRect()]));
    const ref = list[best]; grid.insertBefore(li, best > from ? ref.nextSibling : ref);
    items().forEach((n) => {
      if (n === li) return;
      const a = before.get(n), b = n.getBoundingClientRect(); const dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      n.getAnimations().forEach((an) => an.cancel());
      const b2 = n.getBoundingClientRect();
      n.animate([{ transform: `translate(${a.left - b2.left}px, ${a.top - b2.top}px)` }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    // keep the page moving when the pointer is near the top or bottom
  };
  let scrollTimer = 0;
  const edgeScroll = () => { if (!ghost) return; const y = last.clientY, m = 48; const v = y < m ? -(m - y) / 4 : y > innerHeight - m ? (y - (innerHeight - m)) / 4 : 0; if (v) { scrollBy(0, v); if (!raf) raf = requestAnimationFrame(place); } scrollTimer = requestAnimationFrame(edgeScroll); };
  const move = (ev) => {
    last = ev;
    if (!ghost) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return; start(); scrollTimer = requestAnimationFrame(edgeScroll); }
    if (!raf) raf = requestAnimationFrame(place);
  };
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointercancel', up); cancelAnimationFrame(scrollTimer);
    if (!ghost) return;
    cancelAnimationFrame(raf);
    const r = li.getBoundingClientRect(), g = ghost; ghost = null;
    g.style.transition = 'transform .28s cubic-bezier(.2,.8,.2,1)'; g.style.transform = `translate(${r.left}px, ${r.top}px)`;
    // the copy settles into the outlined place, then the real card shows again; a new drag finishes this at once
    let t = 0; const done = () => { clearTimeout(t); g.remove(); li.classList.remove('is-placeholder'); grid.classList.remove('sorting'); document.body.classList.remove('is-sorting'); li.animate([{ opacity: .6 }, { opacity: 1 }], { duration: 180 }); dndDone = null; };
    dndDone = done; t = setTimeout(done, 280);
    const order = items().map((x) => x.dataset.post);
    const changed = order.some((id, i) => pr.posts[i]?.id !== id);
    pr.posts.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); save();
    if (changed) { click('ok'); if (pr.posts.some((p) => p.style?.pager?.kind && p.style.pager.kind !== 'none')) dndRedraw = setTimeout(() => { if (!dndDone && !document.querySelector('.post-ghost')) drawProjects(); }, 700); }
  };
  addEventListener('pointermove', move); addEventListener('pointerup', up, { once: true }); addEventListener('pointercancel', up, { once: true });
});

$('[data-bcols]').addEventListener('click', (e) => {
  const cb = e.target.closest('[data-bcol]'); if (!cb) return; const k = cb.dataset.bcol;
  openPicker(cb, cb.dataset.v, (v) => { const b = brand(); b.colors[k] = v; queueMicrotask(kitBar); cb.dataset.v = v; cb.querySelector('i').style.setProperty('--c', v); cb.querySelector('em').textContent = v.toUpperCase(); save(); drawKitPreview(); });
});

/* two fingers on the artboard pinch to zoom around their midpoint */
{
  const pts = new Map(); let pinch = null;
  const cv = $('[data-canvas]');
  cv.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' || !e.target.closest('.cv-scroll')) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: zoom }; } }, true);
  addEventListener('pointermove', (e) => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); setZoom(pinch.z * d / pinch.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } });
  const end = (e) => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
}

/* ---------------- layers ---------------- */
let layerSel = null, photoSel = null;
const selKey = () => (layerSel === 'photo' && photoSel?.startsWith('photo:') ? photoSel.slice(6) : null);
const canvasSrcs = () => { const adEl = $('[data-canvas] .bi-ad'); return adEl ? [...new Set($$('.bi-media', adEl).map((n) => n.getAttribute('src')))] : []; };
function markPhoto() { const art = $('[data-canvas] .cv-art'); if (!art) return; syncPhotoSliders(); if (markPhoto.k !== selKey()) { markPhoto.k = selKey(); drawPhotoFx(); } art.classList.toggle('photo-picked', layerSel === 'photo' && photoSel === 'photo'); $$('[data-canvas] .bi-media.media-picked').forEach((n) => n.classList.remove('media-picked')); if (layerSel === 'photo' && photoSel?.startsWith('photo:')) $$('[data-canvas] .bi-media').filter((n) => srcKey(n.getAttribute('src')) === photoSel.slice(6)).forEach((n) => n.classList.add('media-picked')); }
// one text field is one layer, even when the template sets its lines as separate blocks
const textGroups = () => { const g = {}; for (const ns of Object.values(fieldMap(state.tpl) || {})) { if (ns.length < 2) continue; const head = 't' + ns[0]; ns.forEach((n) => { g['t' + n] = head; }); } return g; };
const membersOf = (k) => { const g = textGroups(), head = g[k] || k; const m = Object.keys(g).filter((x) => g[x] === head); return m.length ? m : [k]; };
const layerKeys = () => { const g = textGroups(); return layerKeysFull().filter((k) => !g[k] || g[k] === k); };
const layerKeysFull = () => {
  const tpl = getTemplate(state.tpl), st = styleOf(state.tpl), hide = st.layers?.hide || {};
  // a layer has to be something you can see: empty, zero-sized or template-hidden blocks are layout, not layers
  const seen = (n) => { if (hide['t' + n.dataset.n]) return true; const r = n.getBoundingClientRect(), c = getComputedStyle(n); const userHid = /visibility:\s*hidden/.test(n.getAttribute('style') || ''); return r.width > 0 && r.height > 0 && c.display !== 'none' && (userHid || c.visibility !== 'hidden') && +c.opacity > 0.02; };
  const texts = $$('[data-canvas] .bi-ad [data-n]').filter((n) => (n.textContent.trim() || n.querySelector('img,svg')) && seen(n)).map((n) => 't' + n.dataset.n);
  const srcs = canvasSrcs(), photos = !hasPhoto(tpl) ? [] : srcs.length > 1 ? srcs.map((u) => 'p:' + srcKey(u)) : ['photo'];
  const covers = (st.extra || []).filter((x) => x.cover).map((x) => 'x:' + x.id);
  const keys = [...photos, ...texts, ...(st.extra || []).map((x) => 'x:' + x.id)];
  const ord = (st.layers?.order || []).filter((k) => keys.includes(k));
  // photos and background pictures that are new to the list start at the back, everything else at the front
  [...photos, ...covers].slice().reverse().forEach((k) => { if (!ord.includes(k)) ord.unshift(k); });
  keys.forEach((k) => { if (!ord.includes(k)) ord.push(k); });
  return ord; // back to front
};
const IC = {
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  off: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.4-1"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  text: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
  photo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5L5 20"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
};
function layerName(k) {
  if (k === 'photo') return 'Photo';
  if (k.startsWith('p:')) { const tpl = getTemplate(state.tpl), key = k.slice(2), si = (tpl.slots || []).length ? slotsFor(tpl.id).findIndex((u) => u && srcKey(u) === key) : -1; if (si >= 0) return tpl.slots[si]; const i = canvasSrcs().findIndex((u) => srcKey(u) === key); return `Photo ${i + 1}`; }
  if (k.startsWith('x:') && (styleOf(state.tpl).extra || []).find((x) => 'x:' + x.id === k)?.cover) return 'Background photo';
  if (k.startsWith('x:')) { const i = (styleOf(state.tpl).extra || []).findIndex((x) => 'x:' + x.id === k); return `Image ${i + 1}`; }
  const el = $(`[data-canvas] .bi-ad [data-n="${k.slice(1)}"]`); const t = (el ? el.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '') : '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  return t ? (t.length > 22 ? t.slice(0, 21).trimEnd() + '…' : t) : `Text ${+k.slice(1) + 1}`;
}
function drawLayers() {
  const box = $('[data-layers]'); if (!box || !state?.tpl) return;
  const st = styleOf(state.tpl), keys = layerKeys(), hide = st.layers?.hide || {};
  if (layerSel && layerSel !== 'photo' && !keys.includes(layerSel)) layerSel = null;
  const lsel = selKey() ? 'p:' + selKey() : layerSel;
  // the same layers as before: only move the highlight, so it can glide instead of the list being rebuilt
  const fp = (u) => u ? u.length + u.slice(-32) : ''; // a replaced picture must refresh its thumbnail
  const sig = keys.join('|') + '#' + Object.keys(hide).join('|') + '#' + keys.map(layerName).join('|') + '#' + (st.extra || []).map((q) => fp(q.src)).join('|') + '#' + canvasSrcs().map(fp).join('|');
  if (box.dataset.sig === sig) { $$('.layer', box).forEach((li) => li.classList.toggle('on', li.dataset.layer === lsel)); drawLayerProps(); return; }
  box.dataset.sig = sig;
  const was = layerNoFlip ? null : new Map([...box.children].map((li) => [li.dataset.layer, li.getBoundingClientRect().top])); layerNoFlip = false;
  box.innerHTML = keys.slice().reverse().map((k, i, a) => {
    const x = k.startsWith('x:') && (st.extra || []).find((q) => 'x:' + q.id === k);
    const pu = k.startsWith('p:') ? canvasSrcs().find((u) => srcKey(u) === k.slice(2)) : null;
    const ic = x ? `<img src="${esc(x.src)}" alt="">` : pu ? `<img src="${esc(pu)}" alt="">` : k === 'photo' ? IC.photo : IC.text;
    return `<li class="layer${k === lsel ? ' on' : ''}${hide[k] ? ' off' : ''}" data-layer="${k}"><span class="lnum">${i + 1}</span><span class="lic">${ic}</span><span class="ln">${esc(layerName(k))}</span>
      <button type="button" class="lb" data-lvis="${k}" aria-label="${hide[k] ? 'Show' : 'Hide'} layer" title="${hide[k] ? 'Show' : 'Hide'}">${hide[k] ? IC.off : IC.eye}</button>
      <button type="button" class="lb" data-lmove="${k},1" aria-label="Bring forward" title="Bring forward"${i === 0 ? ' disabled' : ''}>${IC.up}</button>
      <button type="button" class="lb" data-lmove="${k},-1" aria-label="Send backward" title="Send backward"${i === a.length - 1 ? ' disabled' : ''}>${IC.down}</button></li>`;
  }).join('');
  // reordered with the arrows or buttons: rows glide to their new place
  // numbers that changed roll to their new value
  { const prev = box._nums || {}; [...box.children].forEach((li) => { const n = li.querySelector('.lnum'), p = prev[li.dataset.layer]; if (n && p != null && String(p) !== n.textContent && fxOn()) n.animate([{ opacity: 0, transform: `translateY(${+n.textContent < p ? 6 : -6}px)` }, { opacity: 1, transform: 'none' }], { duration: 320, delay: 120, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); });
    box._nums = Object.fromEntries([...box.children].map((li) => [li.dataset.layer, +li.querySelector('.lnum').textContent])); }
  if (was?.size && fxOn()) [...box.children].forEach((li) => { const y = was.get(li.dataset.layer); if (y == null) return; const d = y - li.getBoundingClientRect().top; if (Math.abs(d) > 1) li.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' }); });
  drawLayerProps();
}
let layerNoFlip = false;
/* drag & drop the layer rows with the mouse: the row follows the pointer, the others slide aside, the new order is saved on release */
{
  let d = null, swallow = false;
  const box = () => $('[data-layers]');
  document.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('[data-layers] .layer'); if (!li || e.button !== 0 || e.pointerType === 'touch' || e.target.closest('button, input, label')) return;
    d = { li, y0: e.clientY, s0: box().scrollTop, id: e.pointerId, on: false };
  });
  document.addEventListener('pointermove', (e) => {
    if (!d || e.pointerId !== d.id) return;
    const b = box(); let dy = e.clientY - d.y0 + (b.scrollTop - d.s0);
    if (!d.on) {
      if (Math.abs(dy) < 5) return;
      d.on = true; d.items = [...b.children]; d.idx = d.items.indexOf(d.li); d.tops = d.items.map((n) => n.offsetTop);
      d.step = d.items.length > 1 ? d.tops[1] - d.tops[0] : d.li.offsetHeight; d.to = d.idx;
      b.classList.add('dragging'); d.li.classList.add('drag'); document.body.classList.add('no-select');
      try { d.li.setPointerCapture(e.pointerId); } catch {}
    }
    e.preventDefault();
    const min = d.tops[0] - d.tops[d.idx], max = d.tops.at(-1) - d.tops[d.idx];
    dy = Math.max(min, Math.min(max, dy));
    d.li.style.transform = `translateY(${dy}px) scale(1.02)`;
    const to = Math.max(0, Math.min(d.items.length - 1, Math.round(d.idx + dy / d.step)));
    if (to !== d.to) { d.to = to; click('tap'); }
    d.items.forEach((n, j) => { if (n === d.li) return; const sh = j > d.idx && j <= to ? -d.step : j < d.idx && j >= to ? d.step : 0; n.style.transform = sh ? `translateY(${sh}px)` : ''; });
    // near the top or bottom edge of a scrolling list, scroll it
    const R = b.getBoundingClientRect(); if (e.clientY < R.top + 24) b.scrollTop -= 8; else if (e.clientY > R.bottom - 24) b.scrollTop += 8;
    d.dy = dy;
  }, { passive: false });
  const end = (e) => {
    if (!d || (e && e.pointerId !== d.id)) return; const g = d; d = null;
    if (!g.on) return;
    swallow = true; setTimeout(() => { swallow = false; }, 0);
    const b = box(); b.classList.remove('dragging'); g.li.classList.remove('drag'); document.body.classList.remove('no-select');
    g.items.forEach((n) => { n.style.transform = ''; });
    if (g.to !== g.idx) {
      const ref = g.items.filter((n) => n !== g.li)[g.to] || null; b.insertBefore(g.li, ref);
    }
    // settle the dropped row from where it was let go into its slot
    const off = (g.dy || 0) - (g.to - g.idx) * g.step;
    if (fxOn() && Math.abs(off) > 1) g.li.animate([{ transform: `translateY(${off}px) scale(1.02)` }, { transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.22,1,.36,1)' });
    if (g.to !== g.idx) { const disp = [...b.children].map((n) => n.dataset.layer); layerNoFlip = true; setOrder((o) => { o.splice(0, o.length, ...disp.reverse()); }); click('ok'); }
  };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  document.addEventListener('click', (e) => { if (swallow && e.target.closest('[data-layers]')) { e.stopPropagation(); e.preventDefault(); swallow = false; } }, true);
}
// Swap the content of a panel and animate its height, so opening, closing and switching between
// layers grows and shrinks smoothly instead of jumping.
function morph(box, html) {
  if (box.dataset.html === html) return;
  const from = box.offsetHeight;
  if (!html && from && fxOn()) { box.dataset.html = ''; box.getAnimations().forEach((a) => a.cancel()); box.style.overflow = 'hidden'; box.animate([{ height: from + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 280, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { if (box.dataset.html === '') box.innerHTML = ''; box.style.overflow = ''; }; return; }
  const shape = (h) => (h || '').replace(/"[^"]*"/g, '""').replace(/>[^<]*</g, '><');
  if (html && box.dataset.html && box.innerHTML && shape(html) === shape(box.dataset.html)) { box.dataset.html = html; box.innerHTML = html; return; }
  box.dataset.html = html; box.innerHTML = html;
  if (!fxOn()) return;
  const to = box.offsetHeight;
  box.getAnimations().forEach((a) => a.cancel());
  if (from !== to) box.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
  if (html) [...box.children].forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300, delay: 40 + i * 35, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
}
function drawLayerProps() {
  const box = $('[data-layer-props]'); if (!box) return;
  const st = styleOf(state.tpl), k = selKey() ? 'p:' + selKey() : layerSel, op = st.layers?.op || {};
  if (!k) { morph(box, ''); return; }
  const order = `<div class="row2"><button type="button" class="btn btn--line" data-lto="${k},front">Bring to front</button><button type="button" class="btn btn--line" data-lto="${k},back">Send to back</button></div>`;
  if (k === 'photo' || k.startsWith('p:')) { morph(box, order); return; }
  const cx = (st.extra || []).find((q) => 'x:' + q.id === k && q.cover);
  if (cx) { morph(box, `<div class="group">${rng('data-xf', 'px', 'Left – right', 0, 100, 1, cx.px ?? 50)}${rng('data-xf', 'py', 'Up – down', 0, 100, 1, cx.py ?? 50)}${rng('data-xf', 'op', 'Opacity', 0, 1, .01, cx.op ?? 1)}</div>${order}
    <div class="row2"><label class="btn btn--line file-btn">Replace<input type="file" accept="image/*" data-xrep="${cx.id}" hidden></label><button type="button" class="btn btn--danger lb-del" data-xdel="${cx.id}">${IC.trash}Delete</button></div>`); return; }
  if (k.startsWith('t')) { morph(box, `<div class="group">${rng('data-lop', k, 'Opacity', 0, 1, .01, op[k] ?? 1)}</div>${order}`); return; }
  const x = (st.extra || []).find((q) => 'x:' + q.id === k); if (!x) { morph(box, ''); return; }
  morph(box, `<div class="group">${rng('data-xf', 'w', 'Size', 5, 150, 1, x.w ?? 40)}${rng('data-xf', 'r', 'Rotation', -180, 180, 1, x.r || 0)}${rng('data-xf', 'rad', 'Corners', 0, 50, 1, x.rad || 0)}${rng('data-xf', 'op', 'Opacity', 0, 1, .01, x.op ?? 1)}${rng('data-xf', 'br', 'Brightness', .2, 2, .01, x.br ?? 1)}${rng('data-xf', 'ct', 'Contrast', .2, 2, .01, x.ct ?? 1)}${rng('data-xf', 'sat', 'Saturation', 0, 2, .01, x.sat ?? 1)}${rng('data-xf', 'bl', 'Blur', 0, 6, .1, x.bl ?? 0)}</div>${order}
    <div class="row2"><label class="btn btn--line file-btn">Replace<input type="file" accept="image/*" data-xrep="${x.id}" hidden></label><button type="button" class="btn btn--danger lb-del" data-xdel="${x.id}">${IC.trash}Delete</button></div>`);
}
const setOrder = (fn) => { const st = styleOf(state.tpl), o = layerKeys(); fn(o); st.layers = { ...(st.layers || {}), order: o.flatMap((k) => membersOf(k)) }; save(); drawLayers(); soon(); };
$('[data-pane="layers"]').addEventListener('click', async (e) => {
  const st = styleOf(state.tpl);
  const vis = e.target.closest('[data-lvis]'); if (vis) { const k = vis.dataset.lvis; st.layers ||= {}; st.layers.hide ||= {}; const off = !st.layers.hide[k]; membersOf(k).forEach((m) => { if (off) st.layers.hide[m] = true; else delete st.layers.hide[m]; }); save(); drawLayers(); soon(); return; }
  const mv = e.target.closest('[data-lmove]'); if (mv) { const [k, d] = mv.dataset.lmove.split(','); setOrder((o) => { const i = o.indexOf(k), j = i + +d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; }); click('tap'); return; }
  const to = e.target.closest('[data-lto]'); if (to) { const [k, w] = to.dataset.lto.split(','); setOrder((o) => { o.splice(o.indexOf(k), 1); if (w === 'front') o.push(k); else o.unshift(k); }); click('tap'); return; }
  const del = e.target.closest('[data-xdel]'); if (del) { if (!(await ask('Delete this image?', 'It is removed from this post. This cannot be undone.'))) return; st.extra = (st.extra || []).filter((x) => x.id !== del.dataset.xdel); if (st.layers?.order) st.layers.order = st.layers.order.filter((k) => k !== 'x:' + del.dataset.xdel); layerSel = null; save(); soon(); { const row = $(`[data-layers] [data-layer="x:${del.dataset.xdel}"]`); scrollBackTo($('[data-layers]')); drawLayerProps(); popOut(row, () => drawLayers(), true); } return; }
  const rs = e.target.closest('[data-lreset]'); if (rs) { delete st.photoFx; if (st.layers?.op) delete st.layers.op.photo; save(); drawLayers(); soon(); return; }
  const li = e.target.closest('[data-layer]'); if (li) { const lk = li.dataset.layer; if (lk.startsWith('p:')) { layerSel = 'photo'; photoSel = 'photo:' + lk.slice(2); } else { layerSel = lk; photoSel = lk === 'photo' ? 'photo' : null; } picked = layerSel.startsWith('t') ? layerSel.slice(1) : null; drawLayers(); drawCanvas(); }
});
$('[data-pane="layers"]').addEventListener('input', (e) => {
  const t = e.target, st = styleOf(state.tpl), v = +t.value;
  const em = t.parentElement.querySelector('em'); if (em) em.textContent = Math.round(((v - +t.min) / (+t.max - +t.min)) * 100);
  if (t.dataset.lfx) { if (t.dataset.lfx === 'op') { st.layers ||= {}; st.layers.op ||= {}; st.layers.op.photo = v; } else (st.photoFx ||= {})[t.dataset.lfx] = v; save(); soon(); }
  if (t.dataset.lop) { st.layers ||= {}; st.layers.op ||= {}; membersOf(t.dataset.lop).forEach((m) => { st.layers.op[m] = v; }); save(); soon(); }
  if (t.dataset.xf) { const x = (st.extra || []).find((q) => 'x:' + q.id === layerSel); if (x) { x[t.dataset.xf] = v; save(); soon(); } }
});
$('[data-pane="layers"]').addEventListener('change', async (e) => {
  const t = e.target; if (!t.dataset.xrep || !t.files[0]) return;
  const x = (styleOf(state.tpl).extra || []).find((q) => q.id === t.dataset.xrep); if (!x) return;
  x.src = await shrink(await readFile(t.files[0]), 1600); save(); drawLayers(); soon(); toast('Image replaced.');
});
// add a picture on top of any template, from the Layers tab or the Photo tab
document.addEventListener('change', async (e) => {
  const t = e.target; if (!t.matches('[data-add-img]') || !t.files[0]) return;
  const src = await shrink(await readFile(t.files[0]), 1600); t.value = '';
  const st = styleOf(state.tpl), id = uid(); (st.extra ||= []).push({ id, src, x: 50, y: 50, w: 40 });
  layerSel = 'x:' + id; picked = null; save(); click('ok');
  { $$('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === 'layers'))); $$('[data-pane]').forEach((pn) => { pn.hidden = pn.dataset.pane !== 'layers'; }); }
  { const box = $('[data-layers]'); box ? smoothHeight(box, () => drawEditor(), 380) : drawEditor(); popIn($(`[data-layers] [data-layer="x:${id}"]`)); } toast('Image added. Drag it in the preview to place it.');
});

// a box that grows or shrinks to its new content instead of jumping
function reduceMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
function smoothHeight(box, change, ms = 320) {
  box.getAnimations().forEach((x) => x.cancel());
  const h0 = box.offsetHeight; change(); const h1 = box.offsetHeight; if (h0 === h1 || reduceMotion()) { box.style.overflow = ''; return; }
  // clip with a margin, so the rings and shadows of the buttons are never cut while the box resizes
  box.style.overflow = 'clip'; box.style.overflowClipMargin = '8px';
  const an = box.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: ms, easing: 'cubic-bezier(.22,1,.36,1)' });
  const done = () => { box.style.overflow = ''; box.style.overflowClipMargin = ''; };
  an.onfinish = done; an.oncancel = done;
}
// when a section is about to shrink, glide back up to it, so the page never jumps when the bottom falls away
function scrollBackTo(box, gap = 120) {
  let sc = box.parentElement;
  while (sc && sc !== document.body) { const o = getComputedStyle(sc).overflowY; if ((o === 'auto' || o === 'scroll') && sc.scrollHeight > sc.clientHeight) break; sc = sc.parentElement; }
  const win = !sc || sc === document.body, top = win ? 0 : sc.getBoundingClientRect().top, cur = win ? scrollY : sc.scrollTop;
  const target = Math.max(0, cur + box.getBoundingClientRect().top - top - gap);
  if (target >= cur) return;
  (win ? window : sc).scrollTo({ top: target, behavior: reduceMotion() ? 'auto' : 'smooth' });
}
// a new row fades and settles into place
function popIn(el) { if (!el || reduceMotion()) return; el.animate([{ opacity: 0, transform: 'translateY(6px) scale(.97)', filter: 'blur(3px)' }, { opacity: 1, transform: 'none', filter: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', delay: 60, fill: 'backwards' }); }
// a row fades and folds away, then the rest is redrawn
function popOut(el, then, fold = false) {
  if (!el || reduceMotion()) return then();
  const h = el.offsetHeight, fr = [{ opacity: 1, transform: 'none', filter: 'none' }, { opacity: 0, transform: 'scale(.97)', filter: 'blur(3px)' }];
  const an = el.animate(fr, { duration: 200, easing: 'ease-in', fill: 'forwards' });
  an.onfinish = () => {
    if (!fold) return then();
    el.style.overflow = 'hidden';
    const cs = getComputedStyle(el), f = el.animate([{ height: h + 'px', minHeight: h + 'px', marginTop: cs.marginTop, marginBottom: cs.marginBottom, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom }, { height: '0px', minHeight: '0px', marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
    f.onfinish = then;
  };
}
// content that fades out, then the box closes around what is left
function fadeThen(box, change, ms = 360) {
  if (reduceMotion()) return change();
  const kids = [...box.children]; kids.forEach((k) => k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-in', fill: 'forwards' }));
  setTimeout(() => { smoothHeight(box, change, ms); kids.forEach((k) => k.getAnimations().forEach((x) => x.cancel())); [...box.children].forEach((k) => k.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' })); }, 170);
}
document.addEventListener('click', (e) => {
  const m = e.target.closest('[data-pals-more]'); if (!m) return; const box = m.parentElement; const open = !box.classList.contains('open');
  m.setAttribute('aria-expanded', String(open)); click('tap');
  if (open) return smoothHeight(box, () => box.classList.add('open'));
  // closing: the extra palettes fade out first, then the box shrinks
  const more = $$('.sw.more', box); more.forEach((x) => x.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .6 }], { duration: 160, easing: 'ease-in', fill: 'forwards' }));
  setTimeout(() => { smoothHeight(box, () => box.classList.remove('open')); more.forEach((x) => x.getAnimations().forEach((a) => a.cancel())); }, reduceMotion() ? 0 : 150);
});

/* library cards lean towards the pointer; only the card turns, the design inside stays as it is */
document.addEventListener('pointermove', (e) => {
  const card = e.target.closest?.('.grid a.card'); if (!card || document.documentElement.classList.contains('no-fx') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ad = card.querySelector('.ad'); if (!ad) return; const r = ad.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  ad.style.setProperty('--tx', (-y * 10).toFixed(2) + 'deg'); ad.style.setProperty('--ty', (x * 12).toFixed(2) + 'deg'); card.classList.add('tilt');
}, { passive: true });
document.addEventListener('pointerout', (e) => { const card = e.target.closest?.('.grid a.card'); if (card && !card.contains(e.relatedTarget)) { card.classList.remove('tilt'); const ad = card.querySelector('.ad'); ad?.style.removeProperty('--tx'); ad?.style.removeProperty('--ty'); } });

/* layers live in the right column on wide screens (switch with the variants), in the left tabs on narrow ones */
function placeLayers() {}
matchMedia('(max-width: 1100px)').addEventListener('change', placeLayers); placeLayers();
function setRTab() { return; $$('[data-rtab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.rtab === k))); $$('[data-rpane]').forEach((p) => { p.hidden = p.dataset.rpane !== k; }); }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-rtab]'); if (!b) return; state.rtab = b.dataset.rtab; save(); setRTab(state.rtab); click('tap'); });

/* ---------------- undo and redo, kept for good in this browser (IndexedDB) ---------------- */
var hist = { undo: [], redo: [] };
var lastSnap = null, histTimer = 0, restoring = false, histDb = null;
function hdb() { return (histDb ||= new Promise((res, rej) => { const r = indexedDB.open('brandit-history', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); })); }
async function hput() { try { const db = await hdb(); db.transaction('h', 'readwrite').objectStore('h').put({ undo: hist.undo, redo: hist.redo }, user); } catch { /* private mode */ } }
async function histLoad() { try { const db = await hdb(); const v = await new Promise((res) => { const q = db.transaction('h').objectStore('h').get(user); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); hist = v && Array.isArray(v.undo) ? { undo: v.undo, redo: v.redo || [] } : { undo: [], redo: [] }; } catch { hist = { undo: [], redo: [] }; } histButtons(); }
function snapOf(id) { return JSON.stringify({ tpl: id, style: state.styles[id] || {}, fields: state.fields[id] || {}, pal: state.pal[id] ?? null, format: state.format, custom: state.custom }); }
function histMark() { if (state?.tpl) lastSnap = snapOf(state.tpl); }
function histFlush() {
  clearTimeout(histTimer); histTimer = 0;
  if (restoring || !state?.tpl || $('#editor').hidden) return;
  const cur = snapOf(state.tpl);
  if (lastSnap && cur !== lastSnap) { const was = (state.tplHist || [])[0]; recTpl(); if ((state.tplHist || [])[0] !== was) saveNow(); hist.undo.push(lastSnap); if (hist.undo.length > 150) hist.undo.shift(); hist.redo = []; hput(); histButtons(); }
  lastSnap = cur;
}
function histTrack() { if (restoring) return; clearTimeout(histTimer); histTimer = setTimeout(histFlush, 350); }
function histButtons() { const u = $('[data-undo]'), r = $('[data-redo]'); if (u) u.disabled = !hist.undo.length; if (r) r.disabled = !hist.redo.length; }
function histApply(raw) {
  const p = JSON.parse(raw); restoring = true;
  state.styles[p.tpl] = p.style; state.fields[p.tpl] = p.fields; if (p.pal == null) delete state.pal[p.tpl]; else state.pal[p.tpl] = p.pal;
  if (p.format) state.format = p.format; if (p.custom) state.custom = p.custom;
  save(); restoring = false; lastSnap = snapOf(p.tpl); hput();
  if (state.tpl !== p.tpl) go('#/editor/' + p.tpl); else drawEditor();
  histButtons();
}
function undo() { histFlush(); const prev = hist.undo.pop(); if (!prev) return; hist.redo.push(snapOf(JSON.parse(prev).tpl)); histApply(prev); click('tap'); }
function redo() { histFlush(); const nxt = hist.redo.pop(); if (!nxt) return; hist.undo.push(snapOf(JSON.parse(nxt).tpl)); histApply(nxt); click('tap'); }
document.addEventListener('click', (e) => { if (e.target.closest('[data-undo]')) undo(); if (e.target.closest('[data-redo]')) redo(); });
addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey) || $('#editor').hidden || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;
  const k = e.key.toLowerCase();
  if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); } else if ((k === 'z' && e.shiftKey) || k === 'y') { e.preventDefault(); redo(); }
});

/* ---------------- template history ---------------- */
function openTplHist() {
  { const m0 = $('[data-th]'); m0._closing = false; [m0, $('.confirm-card', m0)].forEach((x) => x.getAnimations().forEach((a) => a.cancel())); }
  const m = $('[data-th]'), ids = (state.tplHist || []).filter((id) => getTemplate(id));
  $('[data-th-body]').innerHTML = ids.length
    ? `<ol class="pm-grid th-grid">${ids.map((id, i) => `<li style="--i:${i}"><button type="button" data-th-open="${id}"${id === state.tpl ? ' aria-current="true"' : ''}>${ad(id, { format: 'portrait' })}<span class="pb-name">${esc(getTemplate(id).name)}<em class="tcat">${esc(getTemplate(id).cat)}</em></span></button></li>`).join('')}</ol>`
    : '<p class="pm-more">Nothing here yet. Change something in a template and it shows up here.</p>';
  m.hidden = false; m.getBoundingClientRect(); m.classList.add('open');
}
// closes with a short fade and a gentle shrink; a picked template opens only once the window is gone, so the redraw never cuts the animation
function closeTplHist(then) {
  const m = $('[data-th]'), card = $('.confirm-card', m), calm = !fxOn();
  if (m.hidden || m._closing) return then?.();
  m._closing = true;
  const done = () => { m.classList.remove('open'); m.hidden = true; m._closing = false; card.getAnimations().forEach((a) => a.cancel()); m.getAnimations().forEach((a) => a.cancel()); then?.(); };
  if (calm) return done();
  const ease = 'cubic-bezier(.4,0,.2,1)';
  card.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px) scale(.97)' }], { duration: 220, easing: ease, fill: 'forwards' });
  m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: ease, fill: 'forwards' }).onfinish = done;
}
$('[data-th]').addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-th-close]')) return closeTplHist();
  const b = e.target.closest('[data-th-open]'); if (b) { const id = b.dataset.thOpen; click('tap'); closeTplHist(() => { if (id !== state.tpl) go('/editor/' + id); }); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-th]').hidden) closeTplHist(); });

/* ---------------- shade arrow ----------------
   Fade: an arrow with two ends you can drag anywhere over the design, even right across it. The tail is where the
   colour starts, the head is where it is full. Arch and vignette keep the single knob that turns them. */
const isLineShade = (d) => d && (d.kind || 'fade') === 'fade';
// an older fade (angle and reach) becomes two points the first time it is shown
function shadePoints(d, W, H) {
  if (d.x0 != null) return;
  const a = ((d.a ?? 135) * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), len = Math.abs(W * dx) + Math.abs(H * dy);
  const k = Math.max(.05, Math.min(1, d.s ?? .6)), t0 = (1 - k) * .75, t1 = 1;
  const pt = (t) => [(W / 2 + dx * (t - .5) * len) / W, (H / 2 + dy * (t - .5) * len) / H];
  [d.x0, d.y0] = pt(t0).map((v) => +v.toFixed(3)); [d.x1, d.y1] = pt(t1).map((v) => +v.toFixed(3));
}
function liveShade(art, d) { const ov = art.querySelector('.bi-dg'); if (ov) ov.outerHTML = shadeHtml(d); else art.querySelector('.bi-ad')?.insertAdjacentHTML('beforeend', shadeHtml(d)); }
function drawShadeHandle() {
  const art = $('[data-canvas] .cv-art'); if (!art) return; art.querySelector('.dg-handle')?.remove();
  const st = styleOf(state.tpl), d = st.dg; if (!d) return;
  const W = art.clientWidth, H = art.clientHeight;
  if (isLineShade(d)) {
    shadePoints(d, W, H);
    const tx = d.x0 * W, ty = d.y0 * H, hx = d.x1 * W, hy = d.y1 * H, ang = (Math.atan2(hx - tx, -(hy - ty)) * 180) / Math.PI;
    art.insertAdjacentHTML('beforeend', `<svg class="dg-handle line" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="${tx}" y1="${ty}" x2="${hx}" y2="${hy}"/><g class="dg-tail" transform="translate(${tx} ${ty})"><circle r="11"/><circle class="in" r="4"/></g><g class="dg-knob" transform="translate(${hx} ${hy}) rotate(${ang})"><circle r="15"/><path d="M0 6V-6M-5 -1 0 -6 5 -1"/></g></svg>`);
    return;
  }
  const cx = W / 2, cy = H / 2, R = Math.min(W, H) * .42;
  const a = ((d.a ?? 135) * Math.PI) / 180, L = 24 + (1 - (d.s ?? .6)) * R, px = cx + Math.sin(a) * L, py = cy - Math.cos(a) * L;
  art.insertAdjacentHTML('beforeend', `<svg class="dg-handle" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}"/><circle class="dg-c" cx="${cx}" cy="${cy}" r="4"/><g class="dg-knob" transform="translate(${px} ${py}) rotate(${d.a ?? 135})"><circle r="15"/><path d="M0 6V-6M-5 -1 0 -6 5 -1"/></g></svg>`);
}
$('[data-canvas]').addEventListener('pointerdown', (e) => {
  const knob = e.target.closest('.dg-knob'), tail = e.target.closest('.dg-tail'); if (!knob && !tail) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const art = $('[data-canvas] .cv-art'), r = art.getBoundingClientRect(), st = styleOf(state.tpl);
  if (isLineShade(st.dg)) {
    const cl = (v) => Math.max(-.25, Math.min(1.25, v));
    const move = (ev) => {
      let x = cl((ev.clientX - r.left) / r.width), y = cl((ev.clientY - r.top) / r.height);
      // a hint of magnet on the edges and the middle, Alt moves freely
      if (!ev.altKey) for (const g of [0, .5, 1]) { if (Math.abs(x - g) < .015) x = g; if (Math.abs(y - g) < .015) y = g; }
      if (tail) { st.dg.x0 = +x.toFixed(3); st.dg.y0 = +y.toFixed(3); } else { st.dg.x1 = +x.toFixed(3); st.dg.y1 = +y.toFixed(3); }
      st.dg.s = +Math.min(1, Math.hypot((st.dg.x1 - st.dg.x0) * r.width, (st.dg.y1 - st.dg.y0) * r.height) / Math.hypot(r.width, r.height)).toFixed(2);
      liveShade(art, st.dg); drawShadeHandle();
    };
    addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); save(); drawEditor(); }, { once: true });
    return;
  }
  const R = Math.min(r.width, r.height) * .42, cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const move = (ev) => {
    const dx = ev.clientX - cx, dy = ev.clientY - cy; let a = (Math.atan2(dx, -dy) * 180) / Math.PI; if (a < 0) a += 360;
    if (!ev.altKey) { const sn = Math.round(a / 45) * 45; if (Math.abs(sn - a) < 4) a = sn % 360; }
    const s = Math.max(.05, Math.min(1, 1 - (Math.hypot(dx, dy) - 24) / R));
    st.dg = { ...st.dg, a: Math.round(a), s: +s.toFixed(2) };
    liveShade(art, st.dg); drawShadeHandle();
  };
  addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); save(); drawEditor(); }, { once: true });
}, true);
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-shade]')) return; const st = styleOf(state.tpl);
  const box = $('[data-shade]');
  if (e.target.closest('[data-dg-on]')) { st.dg = { a: 135, s: .6, c: '#000000' }; save(); click('tap'); fadeThen(box, () => drawEditor(), 420); requestAnimationFrame(() => { $('[data-canvas]').classList.add('dg-sel'); box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }); return; }
  if (e.target.closest('[data-dg-off]')) { delete st.dg; save(); click('tap'); $('[data-canvas]').classList.remove('dg-sel'); scrollBackTo(box); fadeThen(box, () => drawEditor(), 420); return; }
  const c = e.target.closest('[data-dgc]'); if (c) { st.dg.c = c.dataset.dgc; save(); drawEditor(); }
  const k = e.target.closest('[data-dgk]'); if (k) { st.dg.kind = k.dataset.dgk; if (k.dataset.dgk === 'arch' && st.dg.a == null) st.dg.a = 180; save(); click('tap'); drawEditor(); }
  const pk = e.target.closest('[data-dg-pick]'); if (pk) openPicker(pk, st.dg.c || '#000000', (v) => { st.dg.c = v; pk.querySelector('i').style.setProperty('--c', v); $$('[data-shade] [aria-pressed]').forEach((b) => b.matches('.dg-col') && b.setAttribute('aria-pressed', String(b === pk))); save(); soon(); });
});
document.addEventListener('input', (e) => {
  const t = e.target; if (!t.matches('[data-dgr]')) return; const st = styleOf(state.tpl); if (!st.dg) return;
  st.dg[t.dataset.dgr] = +t.value;
  if (t.dataset.dgr === 's' && isLineShade(st.dg) && st.dg.x0 != null) { const art = $('[data-canvas] .cv-art'), W = art?.clientWidth || 1, H = art?.clientHeight || 1, vx = (st.dg.x1 - st.dg.x0) * W, vy = (st.dg.y1 - st.dg.y0) * H, l = Math.hypot(vx, vy) || 1, L = +t.value * Math.hypot(W, H); st.dg.x0 = +(st.dg.x1 - (vx / l) * L / W).toFixed(3); st.dg.y0 = +(st.dg.y1 - (vy / l) * L / H).toFixed(3); requestAnimationFrame(drawShadeHandle); }
  const em = t.parentElement.querySelector('em'); if (em) em.textContent = Math.round(((+t.value - +t.min) / (+t.max - +t.min)) * 100);
  save(); soon();
});
document.addEventListener('change', (e) => { if (!e.target.matches('[data-dg-blend]')) return; const st = styleOf(state.tpl); if (st.dg) { st.dg.blend = e.target.value; save(); soon(); } });

/* ---------------- Profile: a small simulated social network ----------------
   Your profile lives in this browser. The other people are made up, so the feed has something in it:
   you can follow them, like and save their designs, and open any of them in the editor as your own copy. */
const PEOPLE = [
  ['Mara Klein', 'mara.studio', 'Art director. Posters, type and too much coffee.', ['#ff5a1f', '#1a1a1a'], 2841],
  ['Jonas Weber', 'jonas.makes', 'Brand identity for small companies with big plans.', ['#1f3fe6', '#9fb3ff'], 1290],
  ['Lea Novak', 'lea.grid', 'Editorial layouts and slow mornings.', ['#efe7da', '#b5653f'], 3577],
  ['Theo Lambert', 'theo.motion', 'Sport and motion. Fast lines, loud colours.', ['#c9f04b', '#111111'], 912],
  ['Ines Duarte', 'ines.d', 'Soft gradients for skincare and wellness brands.', ['#ffd9e4', '#ff3d7f'], 4410],
  ['Kai Moreno', 'kai.builds', 'Product launches for apps and tools.', ['#0b0b0b', '#3b82f6'], 760],
  ['Nora Lind', 'nora.lind', 'Shapes, flowers and one strong photo.', ['#e8401c', '#ffd2c2'], 2105],
  ['Sami Haddad', 'sami.type', 'Big words, small budgets.', ['#f4f4f2', '#111111'], 1688],
];
const hashStr = (t) => { let h = 2166136261; for (const c of t) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 13; h = Math.imul(h, 2246822507) >>> 0; return (h ^ (h >>> 16)) >>> 0; };
const community = (() => {
  const pals = ['own'];
  const fmts = ['portrait', 'square', 'portrait', 'story', 'portrait', 'square', 'landscape'];
  const pool = templates.filter((t) => !/^(x-|ad-)/.test(t.id) && !Object.values(t.fields || {}).some((v) => /\[|\]/.test(String(v)))), used = new Set();
  return PEOPLE.map(([name, handle, bio, colors, followers], pi) => {
    const posts = Array.from({ length: 6 + (pi % 3) }, (_, k) => {
      const h = hashStr(handle + k); let n = h % pool.length; while (used.has(pool[n].id)) n = (n + 1) % pool.length; const t = pool[n]; used.add(t.id);
      return { id: handle + '-' + k, tpl: t.id, palette: pals[(h >>> 4) % pals.length], format: fmts[(h >>> 8) % fmts.length], fields: {}, style: {}, photo: 1 + ((h >>> 12) % 40), likes: 12 + ((h >>> 6) % 380), by: handle };
    });
    return { name, handle, bio, colors, followers, brand: handle.split('.')[0] + '.', used: 18 + (hashStr(handle) % 90), projects: 3 + (hashStr(handle) % 14), posts };
  });
})();
const pPhoto = (n) => `photos/photo-${String(n).padStart(2, '0')}.jpg`;
const prof = () => (state.profile ||= { cover: null, avatar: null, bio: '', published: [], saved: [], liked: [], following: [] });
const myHandle = () => (state.name || user || 'me').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/@.*/, '').replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '') || 'me';
const initialsOf = (n) => n.split(/[\s.@]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
const avatarHtml = (pp, size = '') => pp.avatar ? `<img src="${pp.avatar}" alt="" class="${size}">` : `<i class="pf-ini ${size}" style="background:linear-gradient(135deg,${pp.colors[0]},${pp.colors[1]})">${esc(initialsOf(pp.name))}</i>`;
const findPost = (id) => { const mine = prof().published.find((p) => p.id === id); if (mine) return mine; for (const u of community) { const p = u.posts.find((x) => x.id === id); if (p) return p; } return null; };
const ICON = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.4 8.6 3 5 6.6 5c2 0 3.4 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5 19 5 20.6 8.6 19.2 11.4 17 15.6 12 20 12 20Z"/></svg>',
  save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4Z"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>',
  trash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
};
let pfTab = 'published';
const postPhoto = (p) => p.image || shuf.photo[p.tpl] || pPhoto(p.photo || 1);
const postSlots = (p) => (p.images?.length ? p.images : shuf.slots[p.tpl] || [2, 5, 9].map((k) => pPhoto(((p.photo || 1) + k) % 39 + 1)));
function postAd(p) {
  const f = p.format === 'custom' && p.custom ? p.custom : formats[p.format] || formats.portrait, who = p.by && community.find((u) => u.handle === p.by);
  const style = p.style && Object.keys(p.style).length ? p.style : baseFonts(p.tpl), brand = who ? { ...brandForRender(), name: who.brand, logo: '' } : brandForRender();
  return `<div class="ad" style="--ar:${f.w}/${f.h}">${render(p.tpl, { palette: palObj(p.palette || 'own'), style, fields: p.fields || {}, brand, image: thumbOf(postPhoto(p)), images: postSlots(p).map(thumbOf) })}</div>`;
}
function postCard(p, i, mine) {
  const pf = prof(), who = mine ? null : community.find((u) => u.handle === p.by);
  const liked = pf.liked.includes(p.id), saved = pf.saved.includes(p.id);
  const by = mine ? `<span class="pf-by pb-name">${esc(getTemplate(p.tpl)?.name || '')}<em class="tcat">${esc(getTemplate(p.tpl)?.cat || '')}</em></span>` : `<a class="pf-by" href="#/profile/${who.handle}">${avatarHtml(who, 'sm')}<span>${esc(who.name)}</span></a>`;
  const tools = mine
    ? `<button type="button" class="pf-ic" data-pf-share="${p.id}" aria-label="Copy link" title="Copy link">${ICON.share}</button><button type="button" class="pf-ic" data-pf-unpub="${p.id}" aria-label="Remove from profile" title="Remove from profile">${ICON.trash}</button>`
    : `<button type="button" class="pf-ic pf-like" data-pf-like="${p.id}" aria-pressed="${liked}" aria-label="Like" title="Like">${ICON.heart}<em>${p.likes + (liked ? 1 : 0)}</em></button><button type="button" class="pf-ic" data-pf-save="${p.id}" aria-pressed="${saved}" aria-label="Save" title="Save">${ICON.save}</button>`;
  return `<li class="pf-post" style="--i:${i}"><button type="button" class="pf-open" data-pf-use="${p.id}" aria-label="Open “${esc(getTemplate(p.tpl)?.name || 'this design')}” in the editor">${postAd(p)}</button><div class="post-bar">${by}${tools}<button type="button" class="p-edit" data-pf-use="${p.id}">${mine ? 'Edit' : 'Use'}</button></div></li>`;
}
// tab counters update in place (no redraw, no scroll jump); the number ticks over
function pfCounts() {
  const pf = prof(); if (!pf) return;
  const n = { saved: pf.saved.length, following: community.filter((u) => pf.following.includes(u.handle)).reduce((a, u) => a + u.posts.length, 0), published: pf.published.length };
  for (const [k, v] of Object.entries(n)) {
    const sp = $(`[data-pf-tab="${k}"] span`); if (!sp || sp.textContent === String(v)) continue;
    const up = v > +sp.textContent; sp.textContent = v;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) sp.animate([{ transform: `translateY(${up ? 6 : -6}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
}
// removing a design from Saved: the card shrinks away, the rest glide into its place
function unsaveOut(li) {
  pfCounts();
  if (!li || matchMedia('(prefers-reduced-motion: reduce)').matches) return drawProfile();
  const grid = li.closest('[data-pf-grid]') || li.parentElement, sibs = [...grid.querySelectorAll('.pf-post')].filter((x) => x !== li), before = new Map(sibs.map((x) => [x, x.getBoundingClientRect()]));
  li.style.pointerEvents = 'none';
  li.animate([{ opacity: 1, transform: 'scale(1)', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(.9)', filter: 'blur(4px)' }], { duration: 260, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }).onfinish = () => {
    li.remove();
    if (!grid.querySelector('.pf-post')) return drawProfile();
    sibs.forEach((x) => { const a = before.get(x), b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (dx || dy) x.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
  };
}
/* ---------------- profile grids: masonry columns filled ten posts at a time ---------------- */
// the first ten posts are built at once; near the end, wireframes the size of the next posts appear, then turn into them.
// Columns are filled by hand (shortest first), so adding posts never reshuffles the ones already on screen.
const PF_FIRST = 10, PF_STEP = 10, PF_GAP = 18;
const pfCols = (grid) => { const w = grid.clientWidth || grid.parentElement?.clientWidth || innerWidth; return Math.max(1, Math.min(5, Math.floor((w + PF_GAP) / (220 + PF_GAP)))); };
const pfRatio = (p) => { const f = p.format === 'custom' && p.custom ? p.custom : formats[p.format] || formats.portrait; return [f.w, f.h]; };
const pfSig = (list, n, mine) => list.slice(0, n).map((p) => postCard(p, 0, mine)).join('');
function pfFill(grid, list, mine, need = 0) {
  grid._io?.disconnect();
  const tok = (grid._tok = (grid._tok || 0) + 1), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const n = pfCols(grid), w = grid.clientWidth || innerWidth, colW = (w - PF_GAP * (n - 1)) / n, hs = Array(n).fill(0), colOf = [];
  grid.dataset.cols = n; grid._list = list; grid._mine = mine;
  grid.innerHTML = Array.from({ length: n }, () => '<li class="pf-col"><ol class="pf-colin"></ol></li>').join('');
  const cols = [...grid.querySelectorAll('.pf-colin')];
  const place = (i) => { if (colOf[i] == null) { const c = hs.indexOf(Math.min(...hs)), [fw, fh] = pfRatio(list[i]); hs[c] += colW * fh / fw + 64; colOf[i] = c; } return colOf[i]; };
  const card = (i, pop) => postCard(list[i], i % 10, mine).replace('<li class="pf-post"', `<li class="pf-post${pop ? ' is-pop' : ''}" data-pf-i="${i}"`);
  const sk = (i) => { const [fw, fh] = pfRatio(list[i]); return `<li class="sk pf-sk" data-pf-sk="${i}" style="--i:${i % 10}" aria-hidden="true"><div class="ad sk-ad" style="--ar:${fw}/${fh}"><i></i><i></i><i></i></div><i class="sk-l"></i></li>`; };
  const put = (from, to, html) => { for (let i = from; i < to; i++) cols[place(i)].insertAdjacentHTML('beforeend', html(i)); };
  let at = Math.min(list.length, Math.max(PF_FIRST, need));
  put(0, at, (i) => card(i, false));
  grid._sig = pfSig(list, at, mine);
  let sent = grid.nextElementSibling?.matches?.('.pf-sentinel') ? grid.nextElementSibling : null;
  if (!sent) { sent = document.createElement('div'); sent.className = 'pf-sentinel'; sent.setAttribute('aria-hidden', 'true'); grid.after(sent); }
  if (at >= list.length) return;
  let busy = false;
  const near = () => !grid.hidden && grid.offsetParent && sent.getBoundingClientRect().top < innerHeight + 320;
  const batch = () => {
    if (busy || tok !== grid._tok || at >= list.length) return;
    busy = true;
    const from = at, to = Math.min(list.length, at + PF_STEP); at = to;
    put(from, to, sk);
    const fill = () => {
      if (tok !== grid._tok) return;
      for (let i = from; i < to; i++) { const el = grid.querySelector(`[data-pf-sk="${i}"]`); if (el) el.outerHTML = card(i, !calm); }
      grid._sig = pfSig(list, at, mine);
      if (at >= list.length) io.disconnect();
      busy = false;
      if (near()) requestAnimationFrame(batch);
    };
    calm ? fill() : setTimeout(() => idle(fill), 420);
  };
  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) batch(); }, { rootMargin: '0px 0px 320px 0px' });
  io.observe(sent); grid._io = io;
}
// a new column count (window resized) rebuilds the columns with the posts already shown
addEventListener('resize', () => {
  { const lock = lastScreen === 'editor' && matchMedia('(min-width: 1101px)').matches; if (lock !== document.documentElement.classList.contains('ed-lock')) { document.documentElement.classList.toggle('ed-lock', lock); try { lock ? lenis?.stop() : lenis?.start(); } catch {} } } clearTimeout(pfFill._r); pfFill._r = setTimeout(() => { const g = $('[data-pf-grid]'); if (!g || !g._list || !g.offsetParent || +g.dataset.cols === pfCols(g)) return; pfFill(g, g._list, g._mine, g.querySelectorAll('.pf-post').length); }, 150); });
function drawProfile(handle) {
  const pf = prof(), mineH = myHandle(), other = handle && handle !== mineH ? community.find((u) => u.handle === handle) : null;
  const me = { name: state.name || user, handle: mineH, bio: pf.bio, colors: ['#e8401c', '#720004'], avatar: pf.avatar };
  const who = other || me, own = !other;
  const cover = $('[data-pf-cover]'), cimg = $('[data-pf-cover-img]'), hasCover = !!(own && pf.cover);
  cover.style.backgroundImage = hasCover ? 'none' : `linear-gradient(135deg, ${who.colors[0]}, ${who.colors[1]})`;
  cover.classList.toggle('has-img', hasCover);
  cimg.hidden = !hasCover; if (hasCover) { if (cimg.getAttribute('src') !== pf.cover) cimg.src = pf.cover; placeCover(cimg, pf.coverPos); }
  $('[data-pf-cover-btn]').hidden = !own; $('[data-pf-cover-adjust]').hidden = !hasCover;
  const av = $('[data-pf-avatar]'); av.innerHTML = avatarHtml(who) + (own ? '<span class="pf-av-btn">Change image</span>' : ''); av.disabled = !own;
  $('[data-pf-name]').textContent = who.name; $('[data-pf-handle]').textContent = '@' + who.handle;
  const bio = $('[data-pf-bio]'); bio.classList.toggle('is-empty', own && !who.bio); bio.classList.remove('bio-on');
  bio.innerHTML = `<span class="pf-bio-t" data-pf-bio-t>${esc(who.bio || (own ? 'No bio yet' : ''))}</span>${own ? `<button type="button" class="pf-bio-edit" data-pf-bio-edit aria-label="Edit the line about you" title="Edit">${PENCIL}</button>` : ''}`;
  const following = pf.following.includes(who.handle);
  const used = own ? new Set([...state.projects.flatMap((p) => p.posts.map((x) => x.tpl)), ...pf.published.map((x) => x.tpl)]).size : who.used;
  const followers = own ? 24 + pf.published.length * 7 + pf.published.reduce((n, p) => n + (p.likes || 0), 0) : who.followers + (following ? 1 : 0);
  $('[data-pf-stats]').innerHTML = [['Followers', followers], [own ? 'Following' : 'Templates used', own ? pf.following.length : used], [own ? 'Templates used' : 'Projects', own ? used : who.projects], ...(own ? [['Projects', state.projects.length]] : [])].map(([k, v]) => `<button type="button" class="pf-stat" data-pf-list="${k}"><dd>${Number(v).toLocaleString('en')}</dd><dt>${k}</dt></button>`).join('');
  const links = own ? SOCIALS.filter(([k]) => pf.links?.[k]) : [], ul = $('[data-pf-links]');
  ul.hidden = true; const cl = $('[data-pf-cover-links]'); cl.hidden = !links.length; cl.innerHTML = links.map(([k, label]) => `<li><a href="${esc(pf.links[k])}" target="_blank" rel="noopener noreferrer me" aria-label="${label}" title="${label}">${SOC_IC[k]}</a></li>`).join('');
  pfWho = who; pfOwn = own;
  $('[data-pf-actions]').innerHTML = own
    ? `<button type="button" class="btn btn--line" data-pf-sharep>Share profile</button><button type="button" class="btn btn--line ic pf-gear" data-pf-settings aria-label="Profile settings" title="Profile settings">${GEAR}</button>`
    : `<button type="button" class="btn ${following ? 'btn--line' : 'btn--save'}" data-pf-follow="${who.handle}">${following ? 'Following' : 'Follow'}</button><button type="button" class="btn btn--line" data-pf-sharep>Share profile</button>`;
  const tabs = own ? [['published', 'Published', pf.published.length], ['explore', 'Explore', community.reduce((n, u) => n + u.posts.length, 0)], ['following', 'Following', community.filter((u) => pf.following.includes(u.handle)).reduce((n, u) => n + u.posts.length, 0)], ['saved', 'Saved', pf.saved.length]] : [['posts', 'Posts', who.posts.length]];
  if (own && !tabs.some((t) => t[0] === pfTab)) pfTab = 'published';
  const tab = own ? pfTab : 'posts';
  $('[data-pf-tabs]').innerHTML = tabs.map(([k, l, n]) => `<button type="button" class="chip" data-pf-tab="${k}" aria-pressed="${k === tab}">${l}<span>${n}</span></button>`).join('');
  $('[data-pf-tools]').innerHTML = own && tab === 'published' ? `<button type="button" class="btn" data-pf-publish>Publish a design</button>` : '';
  let list = [], mine = false, empty = '';
  if (!own) list = who.posts;
  else if (tab === 'published') { list = [...pf.published].reverse(); mine = true; empty = 'Nothing published yet. Publish a post from one of your projects, or use “Publish to my profile” in the editor’s export menu.'; }
  else if (tab === 'explore') { const n = Math.max(...community.map((u) => u.posts.length)); for (let k = 0; k < n; k++) community.forEach((u, j) => { const q = u.posts[(k + j) % u.posts.length]; if (k < u.posts.length) list.push(q); }); }
  else if (tab === 'following') { list = community.filter((u) => pf.following.includes(u.handle)).flatMap((u) => u.posts); empty = 'Follow people from Explore and their designs show up here.'; }
  else if (tab === 'saved') { list = [...pf.saved].reverse().map(findPost).filter(Boolean); empty = 'Designs you save with the bookmark show up here.'; }
  const grid = $('[data-pf-grid]'), key = (who.handle) + ':' + tab;
  const em = $('[data-pf-empty]');
  const show = () => { em.hidden = list.length > 0; em.textContent = empty; };
  if (grid.dataset.key === key) { const need = grid.querySelectorAll('.pf-post').length; if (pfSig(list, need, mine) !== grid._sig || +grid.dataset.cols !== pfCols(grid)) pfFill(grid, list, mine, need); show(); return; }
  const had = grid.dataset.key && grid.children.length; grid.dataset.key = key;
  // exactly the Library's filter: cards fade down and out, the new ones come up one after another
  if (!fxOn()) { pfFill(grid, list, mine); show(); return; }
  // an empty-state line fades out in place first, so nothing jumps when the cards come in
  const emOut = !em.hidden; if (emOut) em.classList.add('em-out');
  grid.classList.add('is-swapping'); clearTimeout(grid._o);
  grid._o = setTimeout(() => { em.classList.remove('em-out'); pfFill(grid, list, mine); show(); requestAnimationFrame(() => requestAnimationFrame(() => grid.classList.remove('is-swapping'))); }, had || emOut ? 220 : 0);
}
let pfWho = null, pfOwn = true;
let pfFileFor = null;
$('#profile').addEventListener('click', async (e) => {
  const pf = prof();
  if (e.target.closest('[data-pf-cover-btn]')) { pfFileFor = 'cover'; $('[data-pf-file]').click(); return; }
  if (e.target.closest('[data-pf-avatar]') && !$('[data-pf-avatar]').disabled) { pfFileFor = 'avatar'; $('[data-pf-file]').click(); return; }
  const tb = e.target.closest('[data-pf-tab]'); if (tb) {
    pfTab = tb.dataset.pfTab; click('tap');
    // scrolled down into a long list: glide back to the tabs first, so a short or empty tab never makes the page jump
    const bar = $('.pf-bar'), y = bar.getBoundingClientRect().top + scrollY - 90, grid = $('[data-pf-grid]');
    if (scrollY > y + 4) {
      grid.style.minHeight = grid.offsetHeight + 'px';
      const go = () => { removeEventListener('scrollend', go); clearTimeout(t); drawProfile(); setTimeout(() => { grid.style.minHeight = ''; }, 300); };
      let fired = false; const once = () => { if (!fired) { fired = true; go(); } };
      const t = setTimeout(once, 900);
      pageTo(y, fxOn(), once);
    } else drawProfile();
    return;
  }
  const fo = e.target.closest('[data-pf-follow]'); if (fo) { const h = fo.dataset.pfFollow, i = pf.following.indexOf(h); if (i < 0) pf.following.push(h); else pf.following.splice(i, 1); save(); click('ok'); drawProfile(h); return; }
  const lk = e.target.closest('[data-pf-like]'); if (lk) { const id = lk.dataset.pfLike, i = pf.liked.indexOf(id); if (i < 0) pf.liked.push(id); else pf.liked.splice(i, 1); save(); const p = findPost(id); lk.setAttribute('aria-pressed', String(i < 0)); lk.querySelector('em').textContent = p.likes + (i < 0 ? 1 : 0); if (i < 0) { likeBurst(lk); likeSound(); } return; }
  const sv = e.target.closest('[data-pf-save]'); if (sv) { const id = sv.dataset.pfSave, i = pf.saved.indexOf(id); if (i < 0) pf.saved.push(id); else pf.saved.splice(i, 1); save(); sv.setAttribute('aria-pressed', String(i < 0)); pfCounts();
    if (i < 0 && !(pfTab === 'saved' && !curHash().split('/')[2])) toast('Saved to your Saved designs.', { ok: true, goLabel: 'Open Saved', go: () => { pfTab = 'saved'; const at = () => $(`[data-pf-grid] [data-pf-use="${id}"]`)?.closest('.pf-post'); if (/^#\/profile\/?$/.test(curHash())) { drawProfile(); setTimeout(() => goTo('/profile', at), fxOn() ? 320 : 0); } else goTo('/profile', at); } }); if (pfTab === 'saved' && !curHash().split('/')[2] && i >= 0) unsaveOut(sv.closest('.pf-post')); return; }
  const sh = e.target.closest('[data-pf-share]'); if (sh) { copyLink(`#/profile/${myHandle()}`); return; }
  if (e.target.closest('[data-pf-sharep]')) { const h = curHash().split('/')[2] || myHandle(); openShare(`#/profile/${h}`, h); return; }
  const un = e.target.closest('[data-pf-unpub]'); if (un) { if (await ask('Remove from your profile?', 'The post stays in its project. Only the published copy goes away.')) { pf.published = pf.published.filter((p) => p.id !== un.dataset.pfUnpub); save(); drawProfile(); } return; }
  if (e.target.closest('[data-pf-publish]')) { openPublish(); return; }
  const ls = e.target.closest('[data-pf-list]'); if (ls) { openPfList(ls.dataset.pfList); return; }
  const us = e.target.closest('[data-pf-use]'); if (us) { const p = findPost(us.dataset.pfUse); if (p) useDesign(p); }
});
function copyLink(hash) {
  const url = location.origin + appUrl(hash);
  (navigator.clipboard?.writeText(url) || Promise.reject()).then(() => toast('Link copied. Anyone with BrandIt open in this browser can view it.'), () => toast(url));
}
function useDesign(p) {
  state.tpl = p.tpl; state.format = formats[p.format] || p.format === 'custom' ? p.format : 'portrait'; if (p.custom) state.custom = { ...p.custom };
  state.pal[p.tpl] = p.palette || 'own'; state.styles[p.tpl] = JSON.parse(JSON.stringify(p.style || {})); state.fields[p.tpl] = { ...(p.fields || {}) };
  tplImg[p.tpl] = p.image || pPhoto(p.photo || 1); slotImgs[p.tpl] = p.images?.length ? [...p.images] : [2, 5, 9].map((k) => pPhoto(((p.photo || 1) + k) % 40 + 1));
  state.editing = null; save(); go('/editor/' + p.tpl);
  toast(p.by ? 'This is your own copy now. Change anything, then press Save.' : 'Editing your design.');
}
$('[data-pf-file]').onchange = async (e) => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const url = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
  if (pfFileFor === 'cover') { openCrop(await shrink(url, 2200), { x: 50, y: 50, z: 1 }, true); return; }
  const pf = prof(); pf[pfFileFor] = await shrink(url, 480);
  if (!saveNow()) { pf[pfFileFor] = null; toast('This picture is too large for the browser storage. Try a smaller one.'); }
  drawProfile();
};
/* social links, set in Profile settings (gear) */
const GEAR = $('[data-brand-set] svg').outerHTML;
const SOCIALS = [['instagram', 'Instagram', 'instagram.com/'], ['x', 'X', 'x.com/'], ['linkedin', 'LinkedIn', 'linkedin.com/in/'], ['behance', 'Behance', 'behance.net/']];
const SOC_HOST = { instagram: /(^|\.)instagram\.com$/, x: /(^|\.)(x|twitter)\.com$/, linkedin: /(^|\.)linkedin\.com$/, behance: /(^|\.)behance\.net$/ };
const SOC_IC = {
  instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.5h4l11 15h-4zM19.5 4.5l-6.2 6.8M4.5 19.5l6.2-6.8"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.5v.01M12 16.5v-6M12 13.2c0-1.6 1-2.7 2.4-2.7s2.1 1 2.1 2.6v3.4"/></svg>',
  behance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6.5h4.6a2.6 2.6 0 0 1 0 5.2H3zM3 11.7h5.3a2.9 2.9 0 0 1 0 5.8H3zM14.2 7.5h5M13.8 14h6.7a3.3 3.3 0 1 0-.9 2.6"/></svg>',
};
function normSocial(k, v) {
  v = v.trim(); if (!v) return '';
  const base = SOCIALS.find((x) => x[0] === k)[2];
  if (!/^[a-z]+:\/\//i.test(v) && !/\.(com|net)\b/i.test(v)) { const h = v.replace(/^@/, '').replace(/[^\w.\-]/g, ''); return h ? 'https://' + base + h : null; }
  try { const u = new URL(/^[a-z]+:\/\//i.test(v) ? v : 'https://' + v); if (!/^https?:$/.test(u.protocol) || !SOC_HOST[k].test(u.hostname.replace(/^www\./, ''))) return null; u.protocol = 'https:'; return u.href; } catch { return null; }
}
$$('[data-pf-setm] .pfs-ic').forEach((el) => { el.innerHTML = SOC_IC[el.dataset.ic]; });
function openPfSettings() {
  const m = $('[data-pf-setm]'), f = $('[data-pfs-form]'), l = prof().links || {};
  SOCIALS.forEach(([k]) => { f.elements[k].value = l[k] || ''; f.elements[k].removeAttribute('aria-invalid'); }); $('[data-pfs-err]').textContent = '';
  m.hidden = false; m.getBoundingClientRect(); m.classList.add('open'); setTimeout(() => f.elements.instagram.focus({ preventScroll: true }), 60);
}
function closePfSettings() { const m = $('[data-pf-setm]'); m.classList.remove('open'); setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 260); }
$('[data-pf-setm]').addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-pfs-close]')) return closePfSettings();
  if (!e.target.closest('[data-pfs-save]')) return;
  const f = $('[data-pfs-form]'), out = {}, bad = [];
  SOCIALS.forEach(([k, label]) => { const v = normSocial(k, f.elements[k].value); f.elements[k].toggleAttribute('aria-invalid', v === null); if (v === null) bad.push(label); else if (v) out[k] = v; });
  if (bad.length) { $('[data-pfs-err]').textContent = `This does not look like a ${bad.join(' or ')} link. Paste the address of your profile or just the username.`; return; }
  prof().links = out; save(); click('ok'); closePfSettings(); drawProfile(); toast(Object.keys(out).length ? 'Links saved. They show under your name.' : 'Links removed.');
});
$('[data-pfs-form]').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('[data-pfs-save]').click(); } });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-pf-setm]').hidden) closePfSettings(); });
document.addEventListener('click', (e) => { if (e.target.closest('[data-pf-settings]')) openPfSettings(); });

/* the line about you: edited only after pressing the pencil */
const PENCIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/></svg>';
const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
// The line about you: the pencil turns into a check (save) and a cross (discard); the text becomes a field of the same size.
// The field keeps its focused look until one of them is pressed: clicking elsewhere does not close it. Ctrl+Enter saves, Escape discards.
const BIO_EASE = 'cubic-bezier(.22,1,.36,1)';
// pictures never get picked up and dragged around like files (cover, avatar, posts)
document.addEventListener('dragstart', (e) => { const t = e.target; if (t.tagName === 'IMG' || t.closest?.('.pf-cover, [data-pf-avatar], .pf-head, .ad')) e.preventDefault(); });
function editBio() {
  const bio = $('[data-pf-bio]'), t = $('[data-pf-bio-t]'), btn = $('[data-pf-bio-edit]'); if (!t || bio.classList.contains('bio-on')) return;
  const h = t.getBoundingClientRect().height;
  const ta = document.createElement('textarea'); ta.className = 'pf-bio-t pf-bio-in'; ta.dataset.pfBioT = ''; ta.maxLength = 250; ta.rows = 1;
  ta.value = prof().bio || ''; ta.placeholder = 'Add a line about you'; ta.setAttribute('aria-label', 'A line about you');
  ta.style.minHeight = h + 'px';
  bio.classList.add('bio-on'); bio.dataset.before = prof().bio || ''; t.replaceWith(ta);
  btn.innerHTML = CHECK; btn.setAttribute('aria-label', 'Save the line about you'); btn.title = 'Save'; btn.classList.add('is-check');
  const x = document.createElement('button'); x.type = 'button'; x.className = 'pf-bio-x'; x.dataset.pfBioX = ''; x.innerHTML = CROSS;
  x.setAttribute('aria-label', 'Discard changes'); x.title = 'Discard changes'; btn.after(x);
  const cnt = document.createElement('span'); cnt.className = 'pf-bio-count'; cnt.setAttribute('aria-live', 'polite'); bio.append(cnt);
  const grow = () => { ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; cnt.textContent = `${ta.value.length} / 250`; cnt.classList.toggle('near', ta.value.length > 230); }; grow(); ta.addEventListener('input', grow);
  ta._grow = grow;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ta.animate([{ backgroundColor: 'transparent', boxShadow: '0 0 0 0 var(--ink)' }, {}], { duration: 320, easing: BIO_EASE });
    btn.animate([{ transform: 'scale(.55) rotate(-25deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.22,1.3,.36,1)' });
    x.animate([{ transform: 'scale(.55) rotate(25deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, delay: 60, fill: 'backwards', easing: 'cubic-bezier(.22,1.3,.36,1)' });
    cnt.animate([{ opacity: 0, translate: '0 -4px' }, { opacity: 1, translate: '0 0' }], { duration: 260, delay: 100, fill: 'backwards', easing: BIO_EASE });
  }
  const sy = scrollY; ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); if (scrollY !== sy) pageTo(sy);
}
let bioBusy = false;
async function endBio(keep) {
  const bio = $('[data-pf-bio]'), ta = $('.pf-bio-in'); if (!ta || !bio.classList.contains('bio-on') || bioBusy) return;
  bioBusy = true;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = $('[data-pf-bio-edit]'), x = $('[data-pf-bio-x]'), cnt = $('.pf-bio-count'), before = bio.dataset.before || '';
  let v = before;
  if (keep) v = ta.value.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').split('\n').map((l) => l.trim()).join('\n').trim().slice(0, 250);
  else if (ta.value !== before && !calm) {
    // discard: the edited text fades out and the previous text slides back in, the field eases to its old height
    await ta.animate([{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: 'blur(3px)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }).finished;
    const h0 = ta.offsetHeight; ta.value = before; ta._grow?.(); const h1 = ta.offsetHeight;
    ta.getAnimations().forEach((a) => a.cancel());
    const a1 = ta.animate([{ opacity: 0, filter: 'blur(3px)', transform: 'translateY(4px)', height: h0 + 'px' }, { opacity: 1, filter: 'blur(0)', transform: 'none', height: h1 + 'px' }], { duration: 300, easing: BIO_EASE });
    await a1.finished; await new Promise((r) => setTimeout(r, 140));
  }
  // close: the field's ring and fill fade away, the buttons shrink out, then the plain text takes its place without moving
  if (!calm) {
    const out = { duration: 220, easing: 'ease-in', fill: 'forwards' };
    const anims = [
      ta.animate([{}, { backgroundColor: 'transparent', boxShadow: '0 0 0 0 var(--ink)' }], { duration: 260, easing: BIO_EASE, fill: 'forwards' }),
      btn?.animate([{}, { transform: 'scale(.55)', opacity: 0 }], out),
      x?.animate([{}, { transform: 'scale(.55)', opacity: 0 }], out),
      cnt?.animate([{}, { opacity: 0, translate: '0 -4px' }], { duration: 180, fill: 'forwards' }),
    ].filter(Boolean);
    await Promise.all(anims.map((a) => a.finished));
  }
  // the box eases from the field's size (and the room the counter used) to the plain line's size, so nothing below jumps
  const cs0 = getComputedStyle(bio), h0 = bio.offsetHeight, m0 = parseFloat(cs0.marginBottom) || 0;
  bio.style.transition = 'none';
  bio.classList.remove('bio-on');
  prof().bio = v;
  if (keep && v !== before) { save(); click('ok'); bubble('Your changes were saved.'); }
  drawProfile();
  const nb = $('[data-pf-bio-edit]'), nt = $('[data-pf-bio-t]');
  if (!calm) {
    const h1 = bio.offsetHeight, m1 = parseFloat(getComputedStyle(bio).marginBottom) || 0;
    if (h0 !== h1 || m0 !== m1) bio.animate([{ height: h0 + 'px', marginBottom: m0 + 'px', overflow: 'visible' }, { height: h1 + 'px', marginBottom: m1 + 'px', overflow: 'visible' }], { duration: 340, easing: BIO_EASE });
    nt?.animate([{ opacity: 0, filter: 'blur(2px)' }, { opacity: 1, filter: 'blur(0)' }], { duration: 300, easing: BIO_EASE });
    nb?.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, delay: 80, fill: 'backwards', easing: 'cubic-bezier(.22,1.3,.36,1)' });
  }
  requestAnimationFrame(() => { bio.style.transition = ''; });
  bioBusy = false;
}
document.addEventListener('pointerdown', (e) => { if (e.target.closest('[data-pf-bio-edit].is-check, [data-pf-bio-x]')) e.preventDefault(); }); // keep focus in the field
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-pf-bio-x]')) { e.preventDefault(); endBio(false); return; }
  const b = e.target.closest('[data-pf-bio-edit]'); if (!b) return; e.preventDefault(); if (b.classList.contains('is-check')) endBio(true); else editBio();
});
document.addEventListener('keydown', (e) => {
  if (!e.target.matches?.('.pf-bio-in')) return;
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); endBio(true); }
  if (e.key === 'Escape') { e.preventDefault(); endBio(false); }
});

/* saved moments use the same notice, with a check */
function bubble(msg) { toast(msg, { ok: true, time: 3000 }); }

/* cover: choose a picture, then place it (drag, arrow keys, sliders) before it is saved */
function placeCover(img, pos = {}) {
  const x = pos.x ?? 50, y = pos.y ?? 50, z = pos.z ?? 1;
  img.style.objectPosition = `${x}% ${y}%`; img.style.transformOrigin = `${x}% ${y}%`; img.style.transform = `scale(${z})`;
}
let crop = null;
function openCrop(src, pos, fresh) {
  const m = $('[data-crop]'), img = $('[data-crop-img]'), frame = $('[data-crop-frame]'), cover = $('[data-pf-cover]');
  crop = { src, fresh, ...pos };
  frame.style.aspectRatio = `${cover.clientWidth || 16} / ${cover.clientHeight || 5}`;
  img.src = src;
  const sync = () => {
    placeCover(img, crop);
    $('[data-crop-z]').value = crop.z; $('.crop-ranges em', m).textContent = Math.round((crop.z - 1) / 2 * 100);
  };
  crop.sync = sync; sync();
  m.hidden = false; m.getBoundingClientRect(); m.classList.add('open'); frame.focus({ preventScroll: true });
}
function closeCrop(saveIt) {
  const m = $('[data-crop]'); if (!crop) return;
  if (saveIt) {
    const pf = prof(), prev = { cover: pf.cover, coverPos: pf.coverPos };
    pf.cover = crop.src; pf.coverPos = { x: +crop.x.toFixed(1), y: +crop.y.toFixed(1), z: +crop.z.toFixed(2) };
    if (!saveNow()) { Object.assign(pf, prev); toast('This picture is too large for the browser storage. Try a smaller one.'); } else click('ok');
    drawProfile();
  }
  crop = null; m.classList.remove('open'); setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 260);
}
$('[data-crop]').addEventListener('click', (e) => {
  if (e.target === e.currentTarget || e.target.closest('[data-crop-cancel]')) closeCrop(false);
  if (e.target.closest('[data-crop-save]')) closeCrop(true);
});
$('[data-crop]').addEventListener('input', (e) => {
  if (!crop) return; const t = e.target;
  if (t.matches('[data-crop-z]')) crop.z = +t.value;
  crop.sync();
});
$('[data-crop-frame]').addEventListener('pointerdown', (e) => {
  if (!crop) return; const frame = e.currentTarget, r = frame.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, x0 = crop.x, y0 = crop.y;
  frame.setPointerCapture(e.pointerId); frame.classList.add('dragging');
  const move = (ev) => { // dragging right shows more of the left side, like moving the photo itself
    crop.x = Math.max(0, Math.min(100, x0 - (ev.clientX - sx) / r.width * 100 / crop.z));
    crop.y = Math.max(0, Math.min(100, y0 - (ev.clientY - sy) / r.height * 100 / crop.z));
    crop.sync();
  };
  const up = () => { frame.removeEventListener('pointermove', move); frame.classList.remove('dragging'); };
  frame.addEventListener('pointermove', move); frame.addEventListener('pointerup', up, { once: true }); frame.addEventListener('pointercancel', up, { once: true });
});
$('[data-crop-frame]').addEventListener('wheel', (e) => { if (!crop) return; e.preventDefault(); crop.z = Math.max(1, Math.min(3, crop.z * (e.deltaY < 0 ? 1.06 : 1 / 1.06))); crop.sync(); }, { passive: false });
$('[data-crop-frame]').addEventListener('keydown', (e) => {
  if (!crop) return; const k = e.key, s = e.shiftKey ? 10 : 2;
  if (k === 'ArrowLeft') crop.x = Math.min(100, crop.x + s); else if (k === 'ArrowRight') crop.x = Math.max(0, crop.x - s);
  else if (k === 'ArrowUp') crop.y = Math.min(100, crop.y + s); else if (k === 'ArrowDown') crop.y = Math.max(0, crop.y - s);
  else if (k === '+' || k === '=') crop.z = Math.min(3, crop.z + .1); else if (k === '-') crop.z = Math.max(1, crop.z - .1);
  else if (k === 'Enter') { closeCrop(true); return; } else return;
  e.preventDefault(); crop.sync();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && crop) closeCrop(false); });
document.addEventListener('click', (e) => { if (e.target.closest('[data-pf-cover-adjust]')) { const pf = prof(); if (pf.cover) openCrop(pf.cover, pf.coverPos || { x: 50, y: 50, z: 1 }, false); } });

function publishSnap(snap) {
  const pf = prof(), p = { id: 'me-' + uid(), ...JSON.parse(JSON.stringify(snap)), likes: 0, at: Date.now() };
  delete p.postId; pf.published.push(p);
  if (!saveNow()) { pf.published.pop(); toast('Your browser storage is full. Remove a few posts and try again.'); return false; }
  return true;
}
function openPublish() {
  const d = $('[data-pf-pick]'), posts = state.projects.flatMap((pr) => pr.posts.map((p) => ({ pr, p })));
  $('[data-pp-grid]').innerHTML = posts.length ? posts.map(({ pr, p }, i) => `<li style="--i:${i}"><button type="button" data-ppick="${pr.id}:${p.id}" title="${esc(pr.name)}">${postAd(p)}<span>${esc(pr.name)}</span></button></li>`).join('') : '<li class="pp-none">Your projects are empty. Save a design in the editor first.</li>';
  d.hidden = false; d.getBoundingClientRect(); d.classList.add('open');
  const end = () => { d.classList.remove('open'); setTimeout(() => { d.hidden = true; }, 250); d.onclick = null; };
  d.onclick = (e) => {
    if (e.target === d || e.target.closest('[data-pp-close]')) return end();
    const b = e.target.closest("[data-ppick]"); if (!b) return; const [pid, id] = b.dataset.ppick.split(':'), p = projectOf(pid)?.posts.find((x) => x.id === id);
    if (p && publishSnap(p)) { end(); click('ok'); pfTab = 'published'; drawProfile(); toast('Published. It is on your profile now.', { ok: true, go: '/profile', at: '[data-pf-grid] .pf-post', goLabel: 'See it' }); }
  };
}
document.addEventListener('click', (e) => { if (!e.target.closest('[data-publish]')) return; xopen(false); if (publishSnap(snapshot())) { click('ok'); toast('Published to your profile.', { ok: true, go: () => { pfTab = 'published'; goTo('/profile', '[data-pf-grid] .pf-post'); }, goLabel: 'See it' }); } });

/* photo selection lives in the Photo tab: one button per different picture in the template */
function drawPhotoSel() {
  const box = $('[data-psel]'); if (!box) return; const adEl = $('[data-canvas] .bi-ad');
  const srcs = adEl ? [...new Set($$('.bi-media', adEl).map((n) => n.getAttribute('src')))] : [];
  if (!srcs.length) { box.innerHTML = ''; return; }
  const items = srcs.length > 1 ? srcs.map((u, i) => ['photo:' + srcKey(u), `Photo ${i + 1}`, u]) : [['photo', 'Select photo', srcs[0]]];
  if ((getTemplate(state.tpl)?.slots || []).length || srcs.length === 1) { box.innerHTML = ''; return; }
  box.innerHTML = items.map(([k, l, u]) => { const on = layerSel === 'photo' && (photoSel === k || (srcs.length === 1 && photoSel)); return `<button type="button" class="chip psel" data-psel-k="${esc(k)}" aria-pressed="${on}"><img src="${esc(u)}" alt="">${l}</button>`; }).join('');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-psel-k]'); if (!b) return; const k = b.dataset.pselK, on = b.getAttribute('aria-pressed') === 'true';
  picked = null; layerSel = on ? null : 'photo'; photoSel = on ? null : k; click('tap'); drawCanvas(); drawLayers();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || $('#editor').hidden || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;
  if (picked == null && !layerSel) return; picked = null; layerSel = null; photoSel = null; drawCanvas(); drawLayers();
});

/* ---------------- gradient editor: build your own overlay, like Photoshop's gradient editor ---------------- */
const GSTART = {
  fade: { type: 'linear', angle: 180, stops: [{ c: '#00000000', p: 35 }, { c: '#000000d9', p: 100 }] },
  top: { type: 'linear', angle: 0, stops: [{ c: '#00000000', p: 45 }, { c: '#000000cc', p: 100 }] },
  vignette: { type: 'radial', cx: 50, cy: 45, size: 75, stops: [{ c: '#00000000', p: 0 }, { c: '#000000cc', p: 100 }] },
  sunset: { type: 'linear', angle: 170, blend: 'multiply', op: .85, stops: [{ c: '#ff5f6d', p: 0 }, { c: '#ffc371', p: 100 }] },
  ocean: { type: 'linear', angle: 170, blend: 'multiply', op: .85, stops: [{ c: '#0a2a8a', p: 0 }, { c: '#2ab5ff', p: 100 }] },
  violet: { type: 'linear', angle: 200, blend: 'soft-light', stops: [{ c: '#5b3df5', p: 0 }, { c: '#ff6ad5', p: 100 }] },
  acid: { type: 'linear', angle: 180, stops: [{ c: '#c6f43200', p: 40 }, { c: '#c6f432bf', p: 100 }] },
  light: { type: 'linear', angle: 180, stops: [{ c: '#ffffff00', p: 30 }, { c: '#ffffffbf', p: 100 }] },
};
const gradStart = (from) => JSON.parse(JSON.stringify(GSTART[from] || GSTART.fade));
let gStop = 0;
function drawGradEditor() {
  const box = $('[data-gradc]'); if (!box || !state?.tpl) return;
  const tpl = getTemplate(state.tpl), st = styleOf(state.tpl), g = st.gradC;
  if (!hasPhoto(tpl) || st.grad !== 'custom' || !g) { morph(box, ''); return; }
  gStop = Math.min(gStop, g.stops.length - 1);
  const bar = `linear-gradient(90deg,${g.stops.slice().sort((a, b) => a.p - b.p).map((s) => `${s.c} ${s.p}%`).join(',')}), repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0/10px 10px`;
  const s0 = g.stops[gStop];
  const html = `<div class="gc-type chips"><button type="button" class="chip" data-gc-type="linear" aria-pressed="${g.type !== 'radial'}">Linear</button><button type="button" class="chip" data-gc-type="radial" aria-pressed="${g.type === 'radial'}">Radial</button>
      <div class="dd gc-from" data-dd="gc-from" data-label="Start from"></div></div>
    <div class="gc-bar" data-gc-bar style="--bar:${bar}" title="Click to add a colour stop, drag a stop to move it">${g.stops.map((s, i) => `<button type="button" class="gc-stop${i === gStop ? ' on' : ''}" data-gc-stop="${i}" style="left:${s.p}%;--c:${s.c}" aria-label="Colour stop ${i + 1} at ${Math.round(s.p)} %"></button>`).join('')}</div>
    <div class="gc-row"><button type="button" class="cbtn gc-col" data-gc-col data-v="${esc(s0.c)}"><i style="--c:${esc(s0.c)}"></i><em>${esc(s0.c.toUpperCase())}</em></button>
      <div class="group gc-ranges">${rng('data-gc', 'p', 'Position', 0, 100, 1, s0.p)}
      ${g.type === 'radial' ? rng('data-gc', 'cx', 'Centre X', 0, 100, 1, g.cx ?? 50) + rng('data-gc', 'cy', 'Centre Y', 0, 100, 1, g.cy ?? 50) + rng('data-gc', 'size', 'Size', 20, 150, 1, g.size ?? 75) : rng('data-gc', 'angle', 'Angle', 0, 360, 1, g.angle ?? 180)}
      ${rng('data-gc', 'op', 'Opacity', 0, 1, .01, g.op ?? 1)}</div></div>
    <div class="dd full gc-blend" data-dd="gc-blend" data-label="Blend"></div>`;
  const dds = () => {
    dd('gc-from', [{ value: '', label: 'Preset' }, ...Object.keys(GSTART).map((k) => ({ value: k, label: gradients[k]?.label || k }))], '', (v) => { if (!v) return; styleOf(state.tpl).gradC = gradStart(v); gStop = 0; gTouch(); drawGradEditor(); });
    dd('gc-blend', BLENDS.map(([k, l]) => ({ value: k, label: l })), g.blend || 'normal', (v) => { g.blend = v; gTouch(); drawGradEditor(); });
  };
  if (box.dataset.html && box.innerHTML && box.querySelector('[data-gc-bar]') && box.dataset.shape === g.type + g.stops.length) { box.innerHTML = html; box.dataset.html = html; dds(); return; }
  // switching Linear and Radial only swaps a few sliders: a quick height change, no staggered entrance
  if (box.dataset.html && box.querySelector('[data-gc-bar]') && box.dataset.shape?.replace(/\D/g, '') === String(g.stops.length)) { box.dataset.shape = g.type + g.stops.length; smoothHeight(box, () => { box.innerHTML = html; box.dataset.html = html; dds(); }, 200); return; }
  box.dataset.shape = g.type + g.stops.length; morph(box, html); dds();
}
// a selected colour stop goes with Delete or Backspace (two always stay)
$('[data-gradc]').addEventListener('keydown', (e) => {
  if (!['Delete', 'Backspace'].includes(e.key) || !e.target.closest('[data-gc-stop]')) return; const g = styleOf(state.tpl).gradC;
  if (g && g.stops.length > 2) { e.preventDefault(); g.stops.splice(gStop, 1); gStop = 0; click('tap'); gTouch(); drawGradEditor(); $('[data-gc-stop="0"]')?.focus(); }
});
const gTouch = () => { const st = styleOf(state.tpl); delete st.gradFrom; save(); soon(); };
$('[data-gradc]').addEventListener('input', (e) => {
  const t = e.target, st = styleOf(state.tpl), g = st.gradC; if (!g || !t.dataset.gc) return; const v = +t.value;
  const em = t.parentElement.querySelector('em'); if (em) em.textContent = Math.round(((v - +t.min) / (+t.max - +t.min)) * 100);
  if (t.dataset.gc === 'p') { g.stops[gStop].p = v; const h = $(`[data-gc-stop="${gStop}"]`); if (h) h.style.left = v + '%'; $('[data-gc-bar]').style.setProperty('--bar', `linear-gradient(90deg,${g.stops.slice().sort((a, b) => a.p - b.p).map((s) => `${s.c} ${s.p}%`).join(',')}), repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0/10px 10px`); }
  else g[t.dataset.gc] = v;
  gTouch();
});
$('[data-gradc]').addEventListener('change', (e) => {
  const st = styleOf(state.tpl), g = st.gradC; if (!g) return;
  if (e.target.matches('[data-gc-blend]')) { g.blend = e.target.value; gTouch(); }
  if (e.target.matches('[data-gc-from]') && e.target.value) { st.gradC = gradStart(e.target.value); gStop = 0; gTouch(); drawGradEditor(); }
});
$('[data-gradc]').addEventListener('click', async (e) => {
  const st = styleOf(state.tpl), g = st.gradC; if (!g) return;
  const ty = e.target.closest('[data-gc-type]'); if (ty) { g.type = ty.dataset.gcType; click('tap'); gTouch(); drawGradEditor(); return; }
  const sp = e.target.closest('[data-gc-stop]'); if (sp) { gStop = +sp.dataset.gcStop; drawGradEditor(); return; }
  const col = e.target.closest('[data-gc-col]'); if (col) { openPicker(col, g.stops[gStop].c, (v) => { g.stops[gStop].c = v; col.dataset.v = v; col.querySelector('i').style.setProperty('--c', v); col.querySelector('em').textContent = v.toUpperCase(); const h = $(`[data-gc-stop="${gStop}"]`); if (h) h.style.setProperty('--c', v); $('[data-gc-bar]').style.setProperty('--bar', `linear-gradient(90deg,${g.stops.slice().sort((a, b) => a.p - b.p).map((s) => `${s.c} ${s.p}%`).join(',')}), repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0/10px 10px`); gTouch(); }); return; }
  if (e.target.closest('[data-gc-del]')) { if (g.stops.length > 2) { g.stops.splice(gStop, 1); gStop = 0; click('tap'); gTouch(); drawGradEditor(); } return; }
  if (e.target.closest('[data-gc-save]')) { const n = (state.myGrads || []).length + 1; (state.myGrads ||= []).push({ id: uid(), label: `My gradient ${n}`, g: JSON.parse(JSON.stringify(g)) }); st.gradFrom = 'my:' + state.myGrads.at(-1).id; save(); click('ok'); toast(`Saved as “My gradient ${n}”.`); drawEditor(); return; }
  const bar = e.target.closest('[data-gc-bar]'); if (bar && e.target === bar) { // add a stop where the bar was clicked, in the colour the gradient has there
    const r = bar.getBoundingClientRect(), p = Math.round(Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100)));
    const sorted = g.stops.slice().sort((a, b) => a.p - b.p), nb = sorted.find((s) => s.p >= p) || sorted.at(-1);
    g.stops.push({ c: nb.c, p }); gStop = g.stops.length - 1; click('tap'); gTouch(); drawGradEditor();
  }
});
$('[data-gradc]').addEventListener('pointerdown', (e) => {
  const sp = e.target.closest('[data-gc-stop]'); if (!sp) return; const g = styleOf(state.tpl).gradC, bar = $('[data-gc-bar]'), r = bar.getBoundingClientRect(), i = +sp.dataset.gcStop;
  gStop = i; $$('.gc-stop').forEach((b) => b.classList.toggle('on', b === sp)); sp.setPointerCapture(e.pointerId);
  const move = (ev) => { const p = Math.round(Math.max(0, Math.min(100, (ev.clientX - r.left) / r.width * 100))); g.stops[i].p = p; sp.style.left = p + '%'; bar.style.setProperty('--bar', `linear-gradient(90deg,${g.stops.slice().sort((a, b) => a.p - b.p).map((s) => `${s.c} ${s.p}%`).join(',')}), repeating-conic-gradient(#ccc 0 25%, #fff 0 50%) 0 0/10px 10px`); const pr = $('[data-gc="p"]'); if (pr) { pr.value = p; pr.parentElement.querySelector('em').textContent = p; } soon(); };
  const up = () => { sp.removeEventListener('pointermove', move); gTouch(); };
  sp.addEventListener('pointermove', move); sp.addEventListener('pointerup', up, { once: true });
});

// arrow designs: a row of fifty under every text with an arrow, and one row for the arrows a design draws itself
const arwBar = (k, cur) => `<div class="arw-bar" role="group" aria-label="Arrow design"><button type="button" class="arw-b txt${cur == null ? ' on' : ''}" data-arw="${k},-1" aria-pressed="${cur == null}" title="As typed">Aa</button>${ARROWS.map((_, i) => `<button type="button" class="arw-b${cur === i ? ' on' : ''}" data-arw="${k},${i}" aria-pressed="${cur === i}" aria-label="Arrow ${i + 1}">${arrowSvg(i, k === '*' ? -45 : 0, 'arw-i')}</button>`).join('')}</div>`;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-arw]'); if (!b) return;
  const [k, iv] = b.dataset.arw.split(','), i = +iv, st = styleOf(state.tpl);
  if (k === '*') { if (i < 0) delete st.arrow; else st.arrow = i; }
  else { st.arw ||= {}; if (i < 0) delete st.arw[k]; else st.arw[k] = i; }
  // only the buttons change state; the panel stays where it is and the preview redraws
  $$('.arw-b', b.closest('.arw-bar')).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  save(); click('tap'); soon();
  requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-canvas] .bi-arw, [data-canvas] svg.bi-arr').forEach((a) => a.animate?.([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' }))));
});
// the route dice: a new seed each roll, saved with the design; undo works like any other change
document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-route-dice]'), r = e.target.closest('[data-route-reset]'); if (!d && !r) return;
  const st = styleOf(state.tpl), had = !!st.rseed; if (d) st.rseed = 1 + Math.floor(Math.random() * 2 ** 31); else delete st.rseed;
  save(); click('tap');
  if (had !== !!st.rseed) drawEditor(); else soon();
  // the new route draws itself in, like a line being run
  requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-canvas] .bi-rt').forEach((p) => {
    const L = p.getTotalLength?.() || 0; if (!L) return;
    p.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)' });
  })));
});
/* ---------------- photo look: black and white, brightness, contrast, saturation, blur ---------------- */
const greyByDefault = (id) => /img\([^)]*'(grey|soft)'/.test(String(getTemplate(id)?.html || ''));
function syncPhotoSliders() {
  if (!state?.tpl) return; const st = styleOf(state.tpl), sk = selKey(), p = sk && st.mpos?.[sk];
  { const t = $('[data-photo-pos-t]'), n = canvasSrcs().length; if (t) t.textContent = n > 1 ? (sk ? 'Selected photo' : 'All photos · pick one above to adjust it alone') : 'Photo'; }
  const val = { ix: p ? p[0] : st.ix ?? 50, iy: p ? p[1] : st.iy ?? 50, iz: p ? p[2] ?? 1 : st.iz ?? 1, ov: st.ov ?? 0.6, ls: st.ls ?? 1, lx: st.lx ?? 0, ly: st.ly ?? 0 };
  $$('[data-st]').forEach((r) => { if (document.activeElement !== r) r.value = val[r.dataset.st]; });
  { const m = $('[data-main-sel]'); if (m) { const on = layerSel === 'photo' && photoSel === 'photo'; m.classList.toggle('on', on); m.setAttribute('aria-pressed', String(on)); const th = $('[data-main-thumb]'), u = canvasSrcs()[0]; if (th && u && th.getAttribute('src') !== u) th.src = u; } }
  $$('[data-slot-sel]').forEach((d) => { const src = slotsFor(state.tpl)[+d.dataset.slotSel], on = !!src && sk === srcKey(src); d.classList.toggle('on', on); d.setAttribute('aria-pressed', String(on)); });
}
function drawPhotoFx() {
  const box = $('[data-photo-fx]'); if (!box || !state?.tpl) return; const tpl = getTemplate(state.tpl);
  if (!hasPhoto(tpl)) { box.hidden = true; return; } box.hidden = false;
  const st = styleOf(state.tpl), sk = selKey(), f0 = st.photoFx || shufFx(state.tpl) || {}, f = sk ? { ...f0, ...(st.mfx?.[sk] || {}) } : f0, sat = f.sat ?? (greyByDefault(state.tpl) ? 0 : 1), op = (sk ? st.layers?.op?.['p:' + sk] : null) ?? st.layers?.op?.photo ?? f.op ?? 1;
  box.innerHTML = `${rng('data-pfx', 'sat', 'Saturation', 0, 2, .01, sat)}${rng('data-pfx', 'br', 'Brightness', .2, 2, .01, f.br ?? 1)}${rng('data-pfx', 'ct', 'Contrast', .2, 2, .01, f.ct ?? 1)}${rng('data-pfx', 'bl', 'Blur', 0, 6, .1, f.bl ?? 0)}${rng('data-pfx', 'op', 'Opacity', 0, 1, .01, op)}`;
}
$('[data-pane="photo"]').addEventListener('input', (e) => {
  const t = e.target; if (!t.dataset.pfx) return; const st = styleOf(state.tpl), v = +t.value;
  const em = t.parentElement.querySelector('em'); if (em) em.textContent = Math.round(((v - +t.min) / (+t.max - +t.min)) * 100);
  const sk = selKey(); if (t.dataset.pfx === 'op') { st.layers ||= {}; st.layers.op ||= {}; st.layers.op[sk ? 'p:' + sk : 'photo'] = v; } else if (sk) { st.mfx ||= {}; (st.mfx[sk] ||= {})[t.dataset.pfx] = v; } else (st.photoFx ||= {})[t.dataset.pfx] = v;
  if (t.dataset.pfx === 'sat') { const bw = $('[data-bw]'); if (bw) bw.checked = v === 0; }
  save(); soon();
});
$('[data-pane="photo"]').addEventListener('change', (e) => {
  if (!e.target.matches('[data-bw]')) return; const st = styleOf(state.tpl); (st.photoFx ||= {}).sat = e.target.checked ? 0 : 1;
  save(); click('tap'); drawPhotoFx(); soon();
});

/* a like: the heart fills orange, small stars fly out, and one of three short sounds plays */
function likeBurst(btn) {
  const svg = btn.querySelector('svg'); svg.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.38)' }, { transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
  const r = svg.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.random() * .4, d = 20 + Math.random() * 12, st = document.createElement('i');
    st.className = 'like-star'; st.style.left = cx + 'px'; st.style.top = cy + 'px'; if (k % 3 === 1) st.style.background = '#ffd166';
    document.body.appendChild(st);
    st.animate([{ transform: 'translate(-50%,-50%) scale(.2) rotate(0deg)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(1) rotate(90deg)`, opacity: 1, offset: .6 }, { transform: `translate(calc(-50% + ${Math.cos(a) * (d + 8)}px), calc(-50% + ${Math.sin(a) * (d + 8)}px)) scale(.3) rotate(140deg)`, opacity: 0 }], { duration: 520 + Math.random() * 120, easing: 'cubic-bezier(.15,.8,.3,1)' }).onfinish = () => st.remove();
  }
}
function likeSound() {
  if (state?.muted) return;
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    const t = actx.currentTime, out = actx.createGain(); out.gain.value = .16; out.connect(sfxOut());
    const note = (f0, f1, at, len, type = 'sine', vol = 1) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + at); o.frequency.exponentialRampToValueAtTime(f1, t + at + len * .7); g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + .008); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len + .02); };
    const v = Math.floor(Math.random() * 3);
    if (v === 0) { note(740, 760, 0, .09); note(1110, 1140, .07, .14); }                     // two quick rising notes
    else if (v === 1) { note(520, 1480, 0, .12, 'sine', .9); note(2200, 2000, .05, .06, 'triangle', .3); } // a bubbly pop
    else { note(988, 980, 0, .07, 'triangle'); note(1319, 1310, .05, .08, 'triangle'); note(1760, 1750, .1, .16, 'sine', .7); } // a tiny chime
  } catch { /* audio blocked */ }
}
/* lists behind the numbers: followers, following, templates used and projects, in a window on the page */
const FIRST = ['Ana', 'Ben', 'Clara', 'David', 'Eva', 'Filip', 'Greta', 'Hugo', 'Iris', 'Jakub', 'Klara', 'Leo', 'Mila', 'Nico', 'Olga', 'Pavel', 'Rosa', 'Simon', 'Tereza', 'Viktor', 'Yara', 'Zoe', 'Adam', 'Bea', 'Ema', 'Ivo', 'Lina', 'Marek', 'Nela', 'Ota'];
const LAST = ['Novak', 'Berg', 'Moreau', 'Kral', 'Silva', 'Horak', 'Lund', 'Costa', 'Weiss', 'Dvorak', 'Rossi', 'Hale', 'Varga', 'Kim', 'Fischer', 'Blanco', 'Sato', 'Holm'];
const COLS = [['#ff5a1f', '#1a1a1a'], ['#1f3fe6', '#9fb3ff'], ['#2f7a4f', '#c9f04b'], ['#ff3d7f', '#ffd9e4'], ['#111111', '#8a8a8a'], ['#b5653f', '#efe7da'], ['#6b3cff', '#ffb3f0']];
const demoPeople = (seed, n) => Array.from({ length: n }, (_, i) => { const h = hashStr(seed + ':' + i), f = FIRST[h % FIRST.length], l = LAST[(h >>> 7) % LAST.length]; return { name: `${f} ${l}`, handle: `${f}.${l}`.toLowerCase() + ((h >>> 3) % 7 === 0 ? (h % 90) : ''), colors: COLS[(h >>> 11) % COLS.length] }; });
function personRow(u) {
  const pf = prof(), on = pf.following.includes(u.handle), real = community.some((c) => c.handle === u.handle) || u.handle === myHandle();
  const name = real && u.handle !== myHandle() ? `<a href="#/profile/${u.handle}" data-pm-go>${esc(u.name)}</a>` : esc(u.name);
  return `<li class="pm-row">${avatarHtml(u, 'md')}<span class="pm-n"><b>${name}</b><em>@${esc(u.handle)}</em></span>${u.handle === myHandle() ? '' : `<button type="button" class="btn ${on ? 'btn--line' : ''} pm-follow" data-pm-follow="${esc(u.handle)}">${on ? 'Following' : 'Follow'}</button>`}</li>`;
}
function openPfList(kind) {
  const who = pfWho, own = pfOwn, pf = prof(), modal = $('[data-pf-modal]'), body = $('[data-pm-body]');
  let title = kind, html = '';
  if (kind === 'Followers') {
    const n = Math.min(40, own ? 24 + pf.published.length * 7 : who.followers), people = [...community.filter((c) => c.handle !== who.handle).slice(0, own ? 3 : 2), ...demoPeople(who.handle, n)];
    html = `<ul class="pm-list">${people.map((u, i) => personRow(u).replace('<li', `<li style="--i:${i}"`)).join('')}</ul>${(own ? 24 : who.followers) > n ? `<p class="pm-more">and ${((own ? 24 + pf.published.length * 7 : who.followers) - people.length).toLocaleString('en')} more</p>` : ''}`;
  } else if (kind === 'Following') {
    const people = pf.following.map((h) => community.find((c) => c.handle === h) || { name: h.split(/[.\d]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(' '), handle: h, colors: COLS[hashStr(h) % COLS.length] });
    html = people.length ? `<ul class="pm-list">${people.map((u, i) => personRow(u).replace('<li', `<li style="--i:${i}"`)).join('')}</ul>` : '<p class="pm-more">Nobody yet. Follow people from Explore or from your followers.</p>';
  } else if (kind === 'Templates used') {
    const ids = own ? [...new Set([...state.projects.flatMap((p) => p.posts.map((x) => x.tpl)), ...pf.published.map((x) => x.tpl)])] : [...new Set([...who.posts.map((p) => p.tpl), ...templates.filter((t, i) => hashStr(who.handle + t.id) % 9 === 0).map((t) => t.id)])].slice(0, 24);
    html = ids.length ? `<ol class="pm-grid pm-tpl">${ids.map((id, i) => `<li style="--i:${i}"${i > 5 ? ' class="pm-extra"' : ''}><button type="button" data-pm-tpl="${id}">${postAd({ tpl: id, by: own ? null : who.handle })}<span class="pb-name">${esc(getTemplate(id)?.name || id)}<em class="tcat">${esc(getTemplate(id)?.cat || '')}</em></span></button></li>`).join('')}</ol>${ids.length > 6 ? `<button type="button" class="btn btn--line pm-viewmore" data-pm-more-tpl>See more (${ids.length - 6})</button>` : ''}` : '<p class="pm-more">Save a design to a project and it shows up here.</p>';
  } else if (kind === 'Projects') {
    const list = own ? state.projects.map((p) => ({ id: p.id, name: p.name, n: p.posts.length, first: p.posts[0], pic: p.pic })) : Array.from({ length: who.projects }, (_, i) => { const t = who.posts[i % who.posts.length]; return { name: ['Spring drop', 'Launch week', 'Studio diary', 'Client work', 'Type tests', 'Run club', 'Summer series', 'Open day', 'Workshop', 'Catalogue', 'Behind the scenes', 'New season', 'Talks', 'Archive'][(hashStr(who.handle) + i) % 14], n: 3 + (hashStr(who.handle + i) % 9), first: t }; });
    // the project's own picture first, then its first post, then its initial
    const cov = (p) => p.pic ? `<div class="ad pm-cover"><img src="${esc(p.pic)}" alt=""></div>` : p.first ? postAd(p.first) : `<div class="ad pm-empty"><b>${esc((p.name || 'P').trim().charAt(0).toUpperCase())}</b></div>`;
    html = list.length ? `<ol class="pm-grid pm-proj${list.length > 3 ? ' is-capped' : ''}">${list.map((p, i) => `<li style="--i:${i}"${i > 2 ? ' class="pm-extra"' : ''}><button type="button" ${own ? `data-pm-proj="${p.id}"` : 'disabled'}>${cov(p)}<i class="pm-count" title="${p.n} ${p.n === 1 ? 'post' : 'posts'}" aria-label="${p.n} ${p.n === 1 ? 'post' : 'posts'}">${p.n > 99 ? '99+' : p.n}</i><span class="pm-name">${esc(p.name)}</span></button></li>`).join('')}</ol>${list.length > 3 ? `<button type="button" class="btn btn--line pm-viewmore" data-pm-more>View more (${list.length - 3})</button>` : ''}` : '<p class="pm-more">No projects yet.</p>';
  }
  $('[data-pm-title]').textContent = title; body.innerHTML = html; body.scrollTop = 0; body.classList.remove('is-more'); body.classList.toggle('is-capped', !!body.querySelector('.pm-viewmore')); body.style.height = '';
  modal.hidden = false; modal.getBoundingClientRect(); modal.classList.add('open');
}
function closePfList() { const m = $('[data-pf-modal]'); m.classList.remove('open'); setTimeout(() => { if (!m.classList.contains('open')) m.hidden = true; }, 240); }
$('[data-pf-modal]').addEventListener('click', (e) => {
  const m = $('[data-pf-modal]');
  if (e.target === m || e.target.closest('[data-pm-close]')) return closePfList();
  if (e.target.closest('[data-pm-go]')) { closePfList(); return; }
  // more templates open inside the same height: the list scrolls, the window does not grow
  const vt = e.target.closest('[data-pm-more-tpl]'); if (vt) { const body = $('[data-pm-body]'); body.style.height = body.offsetHeight + 'px'; click('tap');
    const go = () => { vt.remove(); body.classList.remove('is-capped'); body.classList.add('is-more-tpl'); body.querySelectorAll('.pm-extra').forEach((li, i) => { li.style.setProperty('--i', i); li.classList.add('pm-show'); });
      const first = body.querySelector('.pm-extra'); if (first) body.scrollTo({ top: Math.max(0, first.offsetTop - body.offsetTop - 40), behavior: reduceMotion() ? 'auto' : 'smooth' }); };
    if (reduceMotion()) go(); else vt.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' }).onfinish = go; return; }
  const vm = e.target.closest('[data-pm-more]'); if (vm) { const body = $('[data-pm-body]'); body.classList.remove('is-capped'); body.classList.add('is-more'); body.querySelectorAll('.pm-extra').forEach((li, i) => { li.style.setProperty('--i', i); li.classList.add('pm-show'); }); vm.remove(); return; }
  const fo = e.target.closest('[data-pm-follow]'); if (fo) { const pf = prof(), h = fo.dataset.pmFollow, i = pf.following.indexOf(h); if (i < 0) pf.following.push(h); else pf.following.splice(i, 1); save(); fo.textContent = i < 0 ? 'Following' : 'Follow'; fo.classList.toggle('btn--line', i < 0); drawProfileStats(); return; }
  const tp = e.target.closest('[data-pm-tpl]'); if (tp) { closePfList(); go('/editor/' + tp.dataset.pmTpl); return; }
  const pr = e.target.closest('[data-pm-proj]'); if (pr) { closePfList(); state.project = pr.dataset.pmProj; save(); go('/projects'); }
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('[data-pf-modal]').hidden) closePfList(); });
function drawProfileStats() { const h = curHash().split('/')[2]; const key = $('[data-pf-grid]').dataset.key; drawProfile(h); $('[data-pf-grid]').dataset.key = key; }

/* ---------------- scrollbars: one thin line, no arrows, in every browser ----------------
   The native bars are hidden (Firefox on Windows draws arrows we cannot style away). A single line
   follows whatever box is under the pointer or being scrolled, and it can be dragged. */
(() => {
  const bar = document.createElement('i'); bar.className = 'tbar'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  let cur = null, hideT = 0, drag = null;
  const page = document.scrollingElement || document.documentElement;
  const scrollable = (el) => {
    for (let e = el; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
      if (e.scrollHeight > e.clientHeight + 2) { const o = getComputedStyle(e).overflowY; if (o === 'auto' || o === 'scroll') return e; }
    }
    return page.scrollHeight > innerHeight + 2 && getComputedStyle(document.documentElement).overflowY !== 'hidden' ? page : null;
  };
  const place = () => {
    if (!cur || !cur.isConnected) { bar.classList.remove('on'); return; }
    const isPage = cur === page, r = isPage ? { top: 0, right: innerWidth, height: innerHeight } : cur.getBoundingClientRect();
    const sh = cur.scrollHeight, ch = isPage ? innerHeight : cur.clientHeight; if (sh <= ch + 2) { bar.classList.remove('on'); return; }
    const pad = 6, track = r.height - pad * 2, th = Math.max(32, track * ch / sh), top = r.top + pad + (track - th) * (cur.scrollTop / (sh - ch));
    bar.style.cssText = `top:${top}px;left:${r.right - (isPage ? 7 : 6)}px;height:${th}px`;
    bar.classList.add('on');
  };
  // the editor's side panels keep their thin line in view; everywhere else it fades after a moment
  const keep = (el) => el && el.matches?.('#editor .panel, #editor .variants') && !$('#editor').hidden;
  const show = (el) => { if (el !== cur) cur = el; place(); clearTimeout(hideT); if (!drag && !keep(cur)) hideT = setTimeout(() => { if (!bar.matches(':hover')) bar.classList.remove('on'); }, 1200); };
  addEventListener('scroll', (e) => { const t = e.target === document ? page : e.target; if (t === cur || !drag) show(t.scrollHeight > t.clientHeight + 2 ? t : scrollable(t)); }, true);
  document.addEventListener('pointermove', (e) => { if (drag || e.pointerType === 'touch' || e.target === bar) return; const el = scrollable(e.target); if (el) show(el); }, { passive: true });
  addEventListener('resize', place);
  bar.addEventListener('pointerdown', (e) => {
    if (!cur) return; e.preventDefault(); bar.setPointerCapture(e.pointerId); bar.classList.add('drag');
    const ch = cur === page ? innerHeight : cur.clientHeight, ratio = (cur.scrollHeight - ch) / Math.max(1, (cur === page ? innerHeight : cur.getBoundingClientRect().height) - 12 - bar.offsetHeight);
    drag = { y: e.clientY, st: cur.scrollTop, ratio };
  });
  bar.addEventListener('pointermove', (e) => { if (!drag) return; cur.scrollTop = drag.st + (e.clientY - drag.y) * drag.ratio; place(); });
  const end = () => { if (!drag) return; drag = null; bar.classList.remove('drag'); show(cur); };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
})();

/* ---------------- text that never collides ----------------
   A brand or a chosen font can be much wider than the one a template was drawn for. After an ad is
   on screen (and before export) text blocks that now overlap each other, or run off the edge, are made
   smaller step by step until they fit. Overlaps the template already has by design are left alone:
   they are measured first with the template's own fonts. */
// last line of defence for legibility: a colour choice must never make a text vanish into a plain panel behind it
const _lum = (c) => { const m = String(c).match(/[\d.]+/g); if (!m || m.length < 3) return null; const k = String(c).startsWith('color(') ? 1 : 255; const [r, g, b] = m.slice(0, 3).map((v) => { v /= k; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return { L: .2126 * r + .7152 * g + .0722 * b, a: m[3] == null ? 1 : +m[3] }; };
function paintUnder(p, adEl) {
  const r = p.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 24);
  // off screen we cannot see what is drawn under the text, so we do not guess (a guess turned dark text on a white square white)
  if (x < 0 || y < 0 || x > innerWidth || y > innerHeight || !document.elementsFromPoint) return 'unknown';
  for (const e of document.elementsFromPoint(x, y)) {
    if (e === p || p.contains(e)) continue;
    if (!adEl.contains(e)) return null;
    if (e.matches('img, video, canvas, svg') || e.closest('svg')) return 'photo';
    const c = getComputedStyle(e); if (c.backgroundImage && c.backgroundImage !== 'none') return 'photo';
    const b = _lum(c.backgroundColor); if (b && b.a > .5) return b;
  }
  return null;
}
// contrast check for text that sits straight on a photo: the photo is read once as a small grid of brightness,
// the part under the text is looked up, and text that would drown (dark on dark, light on light) turns black or white.
// Text with its own colour, or with a band, card or shade between it and the photo, is left as the design has it.
const lumGrids = new Map();
function lumGrid(src) {
  if (lumGrids.has(src)) return lumGrids.get(src);
  const pr = new Promise((res) => { const im = new Image(); im.decoding = 'async';
    im.onload = () => { try { const W = 24, H = Math.max(4, Math.round(W * im.naturalHeight / im.naturalWidth)), c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(W * H);
      const lin = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
      for (let i = 0; i < W * H; i++) g[i] = .2126 * lin(d[i * 4]) + .7152 * lin(d[i * 4 + 1]) + .0722 * lin(d[i * 4 + 2]);
      const out = { W, H, g }; lumGrids.set(src, out); res(out); } catch { lumGrids.set(src, null); res(null); } };
    im.onerror = () => { lumGrids.set(src, null); res(null); }; im.src = src; });
  lumGrids.set(src, pr); return pr;
}
function photoInk(p, fc, adEl) {
  if (p.style.color || p.querySelector('[style*="color"]')) return;
  const r = p.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 24);
  let img = null; const veil = [];
  for (const e of document.elementsFromPoint(x, y)) {
    if (e === p || p.contains(e) || e.contains(p)) continue;
    if (e.matches('img')) { img = e; break; }
    if (e.matches('svg, svg *, canvas, video')) return;
    const c = getComputedStyle(e), op = +c.opacity || 0; const b = _lum(c.backgroundColor);
    if (b && b.a * op > .85) return; // a solid band or card lies between: the panel check above covers it
    if (b && b.a > .02) veil.push([b.L, b.a * op]);
    // a shade between the photo and the text: count its strongest colour stop
    if (c.backgroundImage && c.backgroundImage !== 'none') { if (/url\(/.test(c.backgroundImage)) return;
      const stops = [...c.backgroundImage.matchAll(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g)].map((m) => { if (m[0].startsWith('color')) { const v = m[0].match(/[\d.]+/g).map(Number); return _lum(`rgba(${v[0] * 255},${v[1] * 255},${v[2] * 255},${v[3] ?? 1})`); } return _lum(m[0]); }).filter(Boolean);
      if (stops.length) { const top = stops.reduce((a, q) => (q.a > a.a ? q : a)); veil.push([top.L, Math.min(1, top.a * op)]); } }
  }
  if (!img || !img.currentSrc && !img.src) return;
  const src = img.currentSrc || img.src, grid = lumGrids.get(src);
  if (!grid || grid instanceof Promise) { lumGrid(src).then((g) => { if (g && adEl.isConnected) inkGuard(adEl); }); return; }
  const ir = img.getBoundingClientRect(), cs = getComputedStyle(img), nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
  const fit = cs.objectFit, sc = fit === 'contain' ? Math.min(ir.width / nw, ir.height / nh) : fit === 'fill' ? null : Math.max(ir.width / nw, ir.height / nh);
  const pos = (cs.objectPosition || '50% 50%').split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : .5));
  const dw = sc ? nw * sc : ir.width, dh = sc ? nh * sc : ir.height, ox = ir.left + (ir.width - dw) * pos[0], oy = ir.top + (ir.height - dh) * (pos[1] ?? .5);
  const tr = (() => { const rg = document.createRange(); rg.selectNodeContents(p); const b = rg.getBoundingClientRect(); return b.width ? b : r; })();
  const u0 = Math.max(0, (tr.left - ox) / dw), u1 = Math.min(1, (tr.right - ox) / dw), v0 = Math.max(0, (tr.top - oy) / dh), v1 = Math.min(1, (tr.bottom - oy) / dh);
  if (u1 <= u0 || v1 <= v0) return;
  const { W, H, g } = grid, vals = [];
  for (let j = Math.floor(v0 * H); j < Math.min(H, Math.ceil(v1 * H)); j++) for (let i = Math.floor(u0 * W); i < Math.min(W, Math.ceil(u1 * W)); i++) vals.push(g[j * W + i]);
  if (!vals.length) return;
  for (const [L, a] of veil.reverse()) for (let k = 0; k < vals.length; k++) vals[k] = vals[k] * (1 - a) + L * a;
  const cr = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05), q = (L) => { const c = vals.map((v) => cr(L, v)).sort((a, b) => a - b); return c[Math.floor(c.length * .3)]; };
  const now = q(fc.L); if (now >= 2.2) return;
  const blk = q(0), wht = q(1), best = blk >= wht ? 0 : 1;
  if ((best ? wht : blk) <= now * 1.15) return;
  p.style.color = best ? '#ffffff' : '#0b0b0b'; p.dataset.inkFix = '1';
}
function inkGuard(adEl) {
  for (const p of adEl.querySelectorAll('[data-n]')) {
    if (!p.textContent.trim() || p.dataset.inkFix) continue; const cs = getComputedStyle(p), fc = _lum(cs.color); if (!fc || fc.a < .3) continue;
    const pr = p.getBoundingClientRect(); if (pr.width < 1) continue;
    let e = p, bg = null, photo = false;
    // first ask the page what is really drawn under the middle of the text (a square, a card or a band is often a sibling, not a parent)
    // a pill or label that paints its own background is judged against that, not against what lies under it
    const own = _lum(cs.backgroundColor);
    const under = own && own.a > .5 ? own : paintUnder(p, adEl);
    if (under === 'unknown') continue;
    if (under === 'photo') { photoInk(p, fc, adEl); continue; }
    if (under) { bg = under; e = null; }
    while (e) {
      const c = getComputedStyle(e); if (c.backgroundImage && c.backgroundImage !== 'none') { photo = true; break; }
      const b = _lum(c.backgroundColor); if (b && b.a > .5) { bg = b; break; }
      if ([...e.children].some((ch) => ch !== p && !ch.contains(p) && (ch.matches('img,svg,video,.bi-media') || ch.querySelector?.('img,svg')) && (() => { const r = ch.getBoundingClientRect(); return r.left < pr.right && r.right > pr.left && r.top < pr.bottom && r.bottom > pr.top; })())) { photo = true; break; }
      if (e === adEl) break; e = e.parentElement;
    }
    if (photo || !bg) continue;
    const cr = (x, y) => (Math.max(x, y) + .05) / (Math.min(x, y) + .05);
    if (cr(fc.L, bg.L) >= 1.6) continue;
    p.style.color = cr(0, bg.L) > cr(1, bg.L) ? '#0b0b0b' : '#ffffff'; p.dataset.inkFix = '1';
  }
}
function fitAd(adEl) {
  const box = adEl.getBoundingClientRect(); if (box.width < 40 || box.height < 40) return;
  try { inkGuard(adEl); } catch {}
  const custom = /--f[dt]:/.test(adEl.getAttribute('style') || ''); if (!custom) return; // the template's own fonts fit by design
  const els = [...adEl.querySelectorAll('[data-n]')].filter((e) => e.textContent.trim() && (!e.checkVisibility || e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) && !e.closest('[aria-hidden="true"]'));
  if (els.length < 1) return;
  const ink = (e) => { const r = document.createRange(); r.selectNodeContents(e); const b = r.getBoundingClientRect(); return b.width ? b : e.getBoundingClientRect(); };
  const hit = (a, b) => { const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 2 && h > 2 ? (w * h) / Math.max(1, Math.min(a.width * a.height, b.width * b.height)) : 0; };
  // overlaps that are part of the design: measure with the template's own fonts
  const st = adEl.style, fd = st.getPropertyValue('--fd'), ft = st.getPropertyValue('--ft'), fdx = st.getPropertyValue('--fdx');
  st.removeProperty('--fd'); st.removeProperty('--ft'); st.removeProperty('--fdx');
  let r0 = els.map(ink); const designed = new Set();
  els.forEach((a, i) => els.forEach((b, j) => { if (j > i && hit(r0[i], r0[j]) > 0) designed.add(i + ',' + j); }));
  const out0 = r0.map((r) => r.right > box.right + 2 || r.left < box.left - 2);
  if (fd) st.setProperty('--fd', fd); if (ft) st.setProperty('--ft', ft); if (fdx) st.setProperty('--fdx', fdx);
  const u = Math.min(box.width, box.height) / 100;
  for (let pass = 0; pass < 14; pass++) {
    const r = els.map(ink); let worst = -1;
    for (let i = 0; i < els.length && worst < 0; i++) {
      if (!out0[i] && (r[i].right > box.right + 2 || r[i].left < box.left - 2)) worst = i;
      for (let j = 0; j < els.length && worst < 0; j++) if (j !== i && !designed.has(Math.min(i, j) + ',' + Math.max(i, j)) && hit(r[i], r[j]) > 0) {
        worst = parseFloat(getComputedStyle(els[i]).fontSize) >= parseFloat(getComputedStyle(els[j]).fontSize) ? i : j;
      }
    }
    if (worst < 0) break;
    const e = els[worst], px = parseFloat(getComputedStyle(e).fontSize), base = +(e.dataset.fit0 ||= px);
    if (px < base * .5) break; // never smaller than half; better a small overlap than unreadable text
    e.style.fontSize = `calc(var(--u) * ${((px * .92) / u).toFixed(3)})`; e.classList.add('is-fitted');
  }
}
const fitQueue = new Set(); let fitRaf = 0;
const fitIO = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { fitIO.unobserve(en.target); fitQueue.add(en.target); if (!fitRaf) fitRaf = requestAnimationFrame(runFits); } }), { rootMargin: '200px' });
function runFits() { fitRaf = 0; const t0 = performance.now(); for (const a of fitQueue) { fitQueue.delete(a); if (a.isConnected) fitAd(a); if (performance.now() - t0 > 12) { fitRaf = requestAnimationFrame(runFits); break; } } }
const watchAds = (root) => { if (root.nodeType !== 1) return; if (root.matches('.bi-ad')) fitIO.observe(root); root.querySelectorAll?.('.bi-ad').forEach((a) => fitIO.observe(a)); };
new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(watchAds))).observe(document.body, { childList: true, subtree: true });
watchAds(document.body);
document.fonts?.addEventListener?.('loadingdone', () => document.querySelectorAll('.bi-ad').forEach((a) => { a.querySelectorAll('.is-fitted').forEach((e) => { e.style.fontSize = ''; e.classList.remove('is-fitted'); delete e.dataset.fit0; }); fitIO.unobserve(a); fitIO.observe(a); }));
// the same fitting for exports: lay the ad out off screen at its real size, fit, then use that markup
async function fitMarkup(markup, w, h) {
  const host = document.createElement('div'); host.style.cssText = `position:fixed;left:-100000px;top:0;width:${w}px;height:${h}px;pointer-events:none;contain:strict`;
  host.innerHTML = markup; document.body.append(host); fitIO.unobserve(host.firstElementChild);
  try { await document.fonts?.ready; fitAd(host.firstElementChild); return host.innerHTML; } finally { host.remove(); }
}

/* coming soon card: the Solar Bloom gradient plays only inside a soft circle that follows the pointer */
(() => {
  let raf = 0;
  document.addEventListener('pointerover', (e) => {
    const box = e.target.closest?.('[data-soon]'); if (!box || box.dataset.live || matchMedia('(hover: none)').matches) return;
    box.dataset.live = '1'; const v = box.querySelector('video');
    if (fxOn()) { v.preload = 'auto'; v.play().catch(() => {}); }
    const move = (ev) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const r = box.getBoundingClientRect(); box.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); box.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }); };
    move(e); box.addEventListener('pointermove', move);
    box.addEventListener('pointerleave', () => { box.removeEventListener('pointermove', move); delete box.dataset.live; setTimeout(() => { if (!box.dataset.live) v.pause(); }, 450); }, { once: true });
  });
})();

/* small screens: the top bar is fixed; it slides away after a clear scroll down and comes back after a clear scroll up (not in the editor).
   Small jitters of the finger never move it, and nothing else on the page moves with it. */
(() => {
  const top = document.querySelector('.top'); if (!top) return; let lastY = scrollY, acc = 0, raf = 0;
  const mq = matchMedia('(max-width: 720px)');
  const set = (hide) => { if (top.classList.contains('top-hide') !== hide) top.classList.toggle('top-hide', hide); };
  addEventListener('scroll', () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const y = Math.max(0, scrollY), d = y - lastY; lastY = y;
      if (!mq.matches || curHash().startsWith('#/editor') || document.documentElement.classList.contains('lf-lock')) { set(false); acc = 0; return; }
      if (y < 80) { set(false); acc = 0; return; }
      acc = Math.sign(d) === Math.sign(acc) ? acc + d : d;
      if (acc > 40) set(true); else if (acc < -60) set(false);
    });
  }, { passive: true });
  addEventListener('routechange', () => { set(false); acc = 0; });
  // leaving the phone layout (a rotated tablet, a resized window): drop every phone-only state so nothing stays cut off
  mq.addEventListener('change', () => { set(false); acc = 0; requestAnimationFrame(() => { topH(); if (curHash().startsWith('#/editor')) pageTo(0); }); });
})();

/* phones: one short note, two seconds after the library first opens, that the studio is made for desktop */
let mnoteDone = false;
function mobileNote() {
  if (mnoteDone || !matchMedia('(max-width: 720px)').matches) return; mnoteDone = true;
  try { if (localStorage.getItem('brandit-mnote')) return; } catch {}
  const show = () => {
    if (document.documentElement.classList.contains('is-loading')) { setTimeout(show, 400); return; }
    setTimeout(() => {
      if (!(curHash() === '' || curHash().startsWith('#/library'))) { mnoteDone = false; return; }
      const d = $('[data-mnote]'); if (!d) return; d.hidden = false; d.getBoundingClientRect(); d.classList.add('open'); $('[data-mn-ok]', d).focus({ preventScroll: true });
      // nothing behind the notice can scroll or move while it is open
      const stop = (e) => { if (e.cancelable) e.preventDefault(); };
      document.documentElement.classList.add('mn-lock'); addEventListener('touchmove', stop, { passive: false }); addEventListener('wheel', stop, { passive: false });
      const end = () => { d.classList.remove('open'); setTimeout(() => { d.hidden = true; }, 300); d.onclick = null; removeEventListener('keydown', key); removeEventListener('touchmove', stop); removeEventListener('wheel', stop); document.documentElement.classList.remove('mn-lock'); try { localStorage.setItem('brandit-mnote', '1'); } catch {} };
      const key = (e) => { if (e.key === 'Escape') end(); };
      addEventListener('keydown', key);
      d.onclick = (e) => { if (e.target.closest('[data-mn-ok]') || e.target === d) end(); };
    }, 2000);
  };
  show();
}

/* zoomed in: press and drag on the design itself to look around, as long as nothing is being moved */
$('[data-canvas]').addEventListener('pointerdown', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.pointerType === 'touch' || zoom <= 1) return;
  const sc = e.target.closest('.cv-scroll'); if (!sc || !e.target.closest('.cv-art')) return;
  e.preventDefault(); const w = sc.querySelector('.cv-wrap'), m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(w.style.transform) || [0, 0, 0];
  const x0 = +m[1], y0 = +m[2], sx = e.clientX, sy = e.clientY; sc.classList.add('panning');
  const move = (ev) => { pan = { x: x0 + ev.clientX - sx, y: y0 + ev.clientY - sy }; placeWrap(); };
  addEventListener('pointermove', move); addEventListener('pointerup', () => { removeEventListener('pointermove', move); sc.classList.remove('panning'); }, { once: true });
});
/* Alt is used for free moves in the editor; keep the browser from jumping to its menu bar when it is let go */
let altArmed = false;
addEventListener('keydown', (e) => { if (e.key === 'Alt') { altArmed = curHash().startsWith('#/editor'); if (altArmed) e.preventDefault(); } else altArmed = false; });
addEventListener('keyup', (e) => { if (e.key === 'Alt' && altArmed) { e.preventDefault(); altArmed = false; } });

/* Share profile: the link with a Copy button, and real share links for the networks that have them.
   Instagram, YouTube and Dribbble have no web share link, so their button copies the message with the link and opens the site.
   Facebook ignores prefilled text, so its button also copies the message to paste into the post. */
const SHARE_IC = {
  facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z"/><path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.3-2.3l.9-1-1-2Z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 4 3 11l6 2 2 6 3-4 5 4Z"/><path d="m9 13 8-6"/></svg>',
  reddit: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="14" rx="7.5" ry="5"/><path d="M9.5 15.6c1.4 1 3.6 1 5 0M12 9l1.2-4.5 3.3.8"/><circle cx="17.5" cy="5.5" r="1.2"/><circle cx="9.3" cy="13" r=".5" fill="currentColor"/><circle cx="14.7" cy="13" r=".5" fill="currentColor"/></svg>',
  pinterest: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M11 9.5 8.5 20M10.4 12.2c.8 2 4.6 1.6 4.6-1.6 0-2.4-2-3.6-4-3.2-2.2.4-3 2.6-2.2 4"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10.5 9.5 4 2.5-4 2.5Z" fill="currentColor"/></svg>',
  dribbble: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M5 7.5c4 2.5 10 2 14-.8M3.8 13.5c5-2 11-1.2 15 3M9 4.3c3.5 4 5.5 9.5 6 15.5"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>',
  more: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18" cy="12" r="1.4" fill="currentColor"/></svg>',
};
function openShare(hash, handle) {
  const d = $('[data-pshare]'); if (!d) return copyLink(hash);
  const url = location.origin + appUrl(hash), u = encodeURIComponent(url), t = encodeURIComponent(`@${handle} on BrandIt Studio`);
  // a ready message goes with every share, so the post is written before it opens
  const mine = handle === myHandle();
  const msg = mine
    ? 'Hi everyone! I have a new project out and I would love for you to take a look. I made it in BrandIt Studio and I am sharing it here.'
    : `Hi everyone! I came across @${handle} on BrandIt Studio and their work is worth a look. Sharing it here.`;
  const m = encodeURIComponent(msg), mu = encodeURIComponent(`${msg}\n\n${url}`);
  const subj = encodeURIComponent(mine ? 'Take a look at my new project' : `Take a look at @${handle} on BrandIt Studio`);
  const nets = [
    ['facebook', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}&quote=${m}`, true],
    ['x', 'X', `https://x.com/intent/post?url=${u}&text=${m}`],
    ['linkedin', 'LinkedIn', `https://www.linkedin.com/feed/?shareActive=true&text=${mu}`],
    ['whatsapp', 'WhatsApp', `https://wa.me/?text=${mu}`],
    ['telegram', 'Telegram', `https://t.me/share/url?url=${u}&text=${m}`],
    ['reddit', 'Reddit', `https://www.reddit.com/submit?url=${u}&title=${encodeURIComponent(mine ? 'I have a new project out, made in BrandIt Studio' : `@${handle} on BrandIt Studio is worth a look`)}`],
    ['pinterest', 'Pinterest', `https://pinterest.com/pin/create/button/?url=${u}&description=${m}`],
    ['instagram', 'Instagram', 'https://www.instagram.com/', true],
    ['youtube', 'YouTube', 'https://studio.youtube.com/', true],
    ['dribbble', 'Dribbble', 'https://dribbble.com/', true],
    ['email', 'Email', `mailto:?subject=${subj}&body=${mu}`],
  ];
  if (navigator.share) nets.push(['more', 'More', '']);
  $('[data-ps-url]', d).value = url;
  $('[data-ps-grid]', d).innerHTML = nets.map(([k, l, href, paste]) => `<li><a class="ps-net" ${k === 'more' ? 'href="#" data-ps-native' : `href="${esc(href)}" target="_blank" rel="noopener noreferrer"${paste ? ' data-ps-paste' : ''}`}><i>${SOC_IC[k] || SHARE_IC[k]}</i><span>${l}</span></a></li>`).join('');
  d.hidden = false; d.getBoundingClientRect(); d.classList.add('open'); $('[data-ps-copy]', d).focus({ preventScroll: true });
  const end = () => { d.classList.remove('open'); setTimeout(() => { d.hidden = true; }, 250); d.onclick = null; removeEventListener('keydown', key); };
  const key = (e) => { if (e.key === 'Escape') end(); };
  addEventListener('keydown', key);
  const copy = () => (navigator.clipboard?.writeText(url) || Promise.reject()).catch(() => { const i = $('[data-ps-url]', d); i.select(); document.execCommand?.('copy'); });
  const copyMsg = () => (navigator.clipboard?.writeText(`${msg}\n\n${url}`) || Promise.reject()).catch(() => copy());
  d.onclick = (e) => {
    if (e.target === d || e.target.closest('[data-ps-close]')) return end();
    if (e.target.closest('[data-ps-copy]')) { copy().then(() => { const b = $('[data-ps-copy]', d); b.textContent = 'Copied'; click('ok'); setTimeout(() => { b.textContent = 'Copy'; }, 1600); }); return; }
    if (e.target.closest('[data-ps-url]')) { e.target.select(); return; }
    if (e.target.closest('[data-ps-native]')) { e.preventDefault(); navigator.share({ title: 'BrandIt Studio', text: msg, url }).catch(() => {}); return; }
    if (e.target.closest('[data-ps-paste]')) { copyMsg(); toast('Message and link copied. Paste them into your post.'); }
  };
}

/* reset one template to how it ships: its texts, colours, fonts, photo settings and layout. Asked twice; undo still brings it back */
async function resetTpl() {
  const id = state.tpl, t = getTemplate(id); if (!t) return;
  // only what the user changed is reset: an untouched template has nothing to undo, and the look it opened with stays
  const full = (o) => !!o && Object.keys(o).some((k) => { const v = o[k]; return v != null && !(typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length) && !(Array.isArray(v) && !v.length); });
  // fonts the library set when the template was opened are part of its starting look, not a change
  const bf = baseFonts(id), mine = Object.fromEntries(Object.entries(state.styles[id] || {}).filter(([k, v]) => !(k === 'sf' && v === 2) && !(['fd', 'ft', 'fm'].includes(k) && v === bf[k])));
  if (!full(mine) && !full(state.fields[id]) && !state.palMine?.[id] && !tplImg[id] && !slotImgs[id]) { click('tap'); toast('Nothing to reset. This template has no changes of yours.'); return; }
  if (!(await ask(`Reset “${t.name}”?`, 'All your texts, colours, fonts, photo settings and moved layers in this template go back to the original.', { yes: 'Reset template' }))) return;
  if (!(await ask('Are you sure?', 'This is the last check. You can still bring your changes back with Undo.', { yes: 'Yes, reset it' }))) return;
  histFlush(); delete state.styles[id]; delete state.fields[id]; if (state.styles) state.styles[id] = { ...baseFonts(id), sf: 2 }; if (state.palMine?.[id]) { if (shuf.pal[id]) state.pal[id] = shuf.pal[id]; else delete state.pal[id]; } delete tplImg[id]; delete slotImgs[id]; layerSel = null; photoSel = null; if (state.palMine) delete state.palMine[id]; picked = null;
  save(); histFlush(); drawEditor(); click('ok'); toast('Template reset to the original.');
}

/* add a text: a new layer with placeholder words that can be typed over, moved, sized and coloured like the template's own */
document.addEventListener('click', async (e) => {
  if (e.target.closest('[data-add-text]')) {
    const id = state.tpl, st = styleOf(id); fieldMap(id); const addt = (st.addt ||= []);
    let n = 1; while (addt.includes('added-' + n)) n++;
    const k = 'added-' + n; addt.push(k); (state.fields[id] ||= {})[k] = 'Lorem ipsum';
    picked = (fmCount[id] ?? 0) + addt.length - 1; save(); histTrack(); drawEditor(); click('ok');
    requestAnimationFrame(() => { const i = $(`[data-k="${k}"]`); if (i) { i.focus({ preventScroll: false }); i.select(); } });
    return;
  }
  const del = e.target.closest('[data-addt-del]'); if (!del) return;
  if (!(await ask('Delete this text?', 'The added text is removed from this template.', { yes: 'Delete' }))) return;
  const id = state.tpl, st = styleOf(id), k = del.dataset.addtDel, j = (st.addt || []).indexOf(k); if (j < 0) return;
  const gone = (fmCount[id] ?? 0) + j, last = (fmCount[id] ?? 0) + st.addt.length - 1;
  // texts after it move down one number, so their size, colour, font, place and layer settings go with them
  const shift = (obj, pre = '') => { if (!obj) return; for (let i = gone; i <= last; i++) { const from = pre + (i + 1), to = pre + i; if (from in obj && i < last) obj[to] = obj[from]; else delete obj[to]; } };
  shift(st.el); shift(st.nudge); const L = st.layers; if (L) { shift(L.hide, 't'); shift(L.op, 't'); if (L.order) L.order = L.order.filter((x) => x !== 't' + gone).map((x) => (/^t\d+$/.test(x) && +x.slice(1) > gone ? 't' + (+x.slice(1) - 1) : x)); }
  const fld = del.closest('.field'), cvP = $(`[data-canvas] [data-n="${gone}"]`);
  if (fxOn()) { if (fld) { fld.style.height = fld.offsetHeight + 'px'; fld.classList.add('f-out'); } cvP?.animate([{ opacity: 1 }, { opacity: 0, transform: 'scale(.96)' }], { duration: 260, fill: 'forwards' }); await new Promise((r) => setTimeout(r, 320)); }
  st.addt.splice(j, 1); if (!st.addt.length) delete st.addt; delete (state.fields[id] || {})[k]; picked = null;
  save(); histTrack(); drawEditor(); click('tap');
});

/* library custom size: width and height typed in pixels, applied as you type (kept between 200 and 4000) */
document.addEventListener('input', (e) => {
  const i = e.target.closest?.('[data-lsize]'); if (!i) return; const v = Math.round(+i.value);
  if (!(v >= 200 && v <= 4000)) return; state.custom[i.dataset.lsize] = v; save();
  clearTimeout(i._t); i._t = setTimeout(() => drawLibrary(true), 250);
});
document.addEventListener('change', (e) => { const i = e.target.closest?.('[data-lsize]'); if (!i) return; const v = Math.max(200, Math.min(4000, Math.round(+i.value) || state.custom[i.dataset.lsize])); i.value = v; state.custom[i.dataset.lsize] = v; save(); drawLibrary(true); });
{ const setTopH = () => { const t = document.querySelector('.top'); if (t) document.documentElement.style.setProperty('--top-h', t.offsetHeight + 'px'); }; setTopH(); addEventListener('resize', setTopH); }

// ?audit only: hands the renderer to the readability check that builds photos/safe.json (never used by the studio itself)
if (/[?&]audit\b/.test(location.search)) window.__bi = { templates, shuf, palettes, getTemplate, ad: (...a) => ad(...a), fitAd: (e) => fitAd(e), usesPhoto: (t) => usesPhoto(t), lum: (c) => lum(c), pools: () => ({ pool, minePool, sportPool, ownPool }) };

/* ---------------- little info bubbles ----------------
   An (i) button carries its text in data-info. Hover or focus shows a bubble on the top layer, above everything,
   placed under the button (or above it when there is no room) and kept inside the window; it fades in and out. */
(() => {
  const tip = document.createElement('div'); tip.className = 'tipb'; tip.setAttribute('role', 'tooltip'); tip.hidden = true; document.body.append(tip);
  let cur = null, hideT = 0;
  const show = (b) => {
    clearTimeout(hideT); if (cur === b && !tip.hidden) return; cur = b;
    tip.textContent = b.dataset.info; tip.hidden = false; tip.classList.remove('on');
    const r = b.getBoundingClientRect(), w = Math.min(280, innerWidth - 24); tip.style.width = w + 'px';
    const h = tip.offsetHeight, below = r.bottom + 10 + h < innerHeight - 8;
    tip.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px';
    tip.style.top = (below ? r.bottom + 10 : r.top - h - 10) + 'px'; tip.dataset.side = below ? 'b' : 't';
    b.setAttribute('aria-describedby', 'tipb'); tip.id = 'tipb';
    requestAnimationFrame(() => tip.classList.add('on'));
  };
  const hide = () => { tip.classList.remove('on'); cur?.removeAttribute('aria-describedby'); cur = null; hideT = setTimeout(() => { tip.hidden = true; }, 200); };
  document.addEventListener('pointerover', (e) => { const b = e.target.closest?.('[data-info]'); if (b && e.pointerType !== 'touch') show(b); });
  document.addEventListener('pointerout', (e) => { const b = e.target.closest?.('[data-info]'); if (b && !b.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', (e) => { const b = e.target.closest?.('[data-info]'); if (b) show(b); });
  document.addEventListener('focusout', (e) => { if (e.target.closest?.('[data-info]')) hide(); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-info]'); if (b) { e.preventDefault(); if (cur === b && !tip.hidden) hide(); else show(b); } else if (cur) hide(); });
  addEventListener('scroll', () => { if (cur) hide(); }, true);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && cur) hide(); });
})();

/* ---------------- double-click in the preview picks what is under the pointer ----------------
   A single click never picks (so dragging the page or the canvas stays safe); a double click picks the text, picture
   or photo under it, highlights it in Layers and, for a text, shows its field. */
$('[data-canvas]').addEventListener('dblclick', (e) => {
  const adEl = e.target.closest('.bi-ad'); if (!adEl) return;
  e.preventDefault(); getSelection()?.removeAllRanges();
  const x = e.clientX, y = e.clientY, under = document.elementsFromPoint(x, y);
  const hide = styleOf(state.tpl).layers?.hide || {};
  const hits = $$('[data-n]', adEl).filter((n) => { if (hide['t' + n.dataset.n] || !n.textContent.trim()) return false; const r = inkRect(n); return x >= r.left - 4 && x <= r.right + 4 && y >= r.top - 4 && y <= r.bottom + 4; })
    .sort((a, b) => { const ra = inkRect(a), rb = inkRect(b); return ra.width * ra.height - rb.width * rb.height; });
  const xi = under.find((n) => n.matches?.('.bi-extra') && adEl.contains(n) && !n.matches('.bi-cover'));
  const ph = under.find((n) => n.matches?.('.bi-media') && adEl.contains(n));
  const cov = under.find((n) => n.matches?.('.bi-extra') && adEl.contains(n));
  if (hits.length) {
    const n = hits[0].dataset.n, head = textGroups()['t' + n] || 't' + n;
    picked = head.slice(1); layerSel = head; photoSel = null;
    const fk = Object.entries(fieldMap(state.tpl)).find(([, ns]) => ns.map(String).includes(String(n)))?.[0];
    if (fk && !$('[data-pane="text"]').hidden) { const fe = $(`#f-${CSS.escape(fk)}`)?.closest('.field'); fe?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); fe?.animate([{ boxShadow: '0 0 0 2px var(--accent)' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 900, easing: 'ease-out' }); }
  } else if (xi || cov) { layerSel = 'x:' + (xi || cov).dataset.x; picked = null; photoSel = null; }
  else if (ph) { picked = null; layerSel = 'photo'; photoSel = canvasSrcs().length > 1 ? 'photo:' + srcKey(ph.getAttribute('src')) : 'photo'; }
  else return;
  click('tap'); drawCanvas(); drawLayers(); syncPhotoSliders?.();
});

/* a post's picture opens it in the editor, like its Edit button; a drag to reorder does not count as a click */
{ let down = null;
  $('[data-proj-grid]').addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; }, true);
  $('[data-proj-grid]').addEventListener('click', (e) => {
    const ad = e.target.closest('.post > .ad'); if (!ad || (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6)) return;
    ad.parentElement.querySelector('[data-popen]')?.click();
  }); }
