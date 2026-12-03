// BrandIt: "From my templates", third set, part 2 of 4 (designs 21–40).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const ARR = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 10h34M28 3l8 7-8 7"/></svg>`;
const DIAG = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 5l14 14M19 8v11H8"/></svg>`;
const DIAGL = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3"><path d="M19 5 5 19M5 8v11h11"/></svg>`;
const bars = (n, on = 0) => `<div class="m-bars">${R(n, (i) => `<i${i === on ? ' class="on"' : ''}></i>`)}</div>`;

export const more13bTemplates = [
  // 21 · a giant black cross, a few lines of white text running along one arm
  { id: 'k-cross-lines', name: 'Cross and lines', cat: 'Shapes', look: lk('#e9e9e7', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { lines: 'North Graphic Design Days 2026 · Talks · Workshops · Open studios\nAna Kovac, Leo Brandt, Mira Holt, Jan Sobota, Eva Lind\nPrinted matter, identity, type, motion and the city\nRiver Hall, 12–14 June, free entry for students\nnorth.studio/days' },
    html: (f) => `<div class="k m21"><i class="m21-b"></i><div class="m21-a"><div class="m21-t">${list(f.lines).map((l) => P(l, 't1 b m21-l')).join('')}</div></div></div>` },

  // 22 · a proposal cover: details in ruled columns, a plus and a bold word, a black panel at the bottom
  { id: 'k-proposal', name: 'Proposal cover', cat: 'Documents', look: lk('#f6f6f5', '#121212', '#121212', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'North Studio\nRiver Street 12\n11000 Prague\n+420 123 456 789', b: 'hello@north.studio\nwww.north.studio\nCompany representative\nMira Holt', title: 'Proposal', sub: 'Design proposal\nfor client Harbour Ltd.', lead: 'We are one of the most careful studios in the field. Below you find what we would do, and why it makes the difference.', prep: 'Prepared for:', who: 'Tom Hart', det: 'Harbour Ltd.\nRiver St. 12, Prague\nP +420 123 456 789\nE info@harbour.com', issued: 'Proposal issued:\n11.11.26', valid: 'Proposal valid to:\n01.12.26', small: 'This proposal and its materials contain confidential information of North Studio. They are not to be shared with other parties.' },
    html: (f) => `<div class="k m22"><div class="m22-top"><div class="m22-c">${P(f.a, 't0 b')}</div><div class="m22-c">${P(f.b, 't0')}</div><i class="m22-bar"></i></div><div class="k-g"></div><div class="m22-ti"><i class="m22-plus"></i>${P(f.title, 'dsp m22-t')}</div>${P(f.sub, 't2 b m22-s')}${P(f.lead, 't0 mu m22-ld')}<div class="k-g"></div><div class="m22-pn"><div class="m22-pg"><div class="k-c">${P(f.prep, 't0')}${P(f.who, 't3 b')}${P(f.det, 't0')}</div><div class="k-c">${P(f.issued, 't0')}${P(f.valid, 't0')}</div></div>${P(f.small, 't0 m22-sm')}</div></div>` },

  // 23 · a word broken across the page, two letters turned, a justified column filling the gap
  { id: 'k-find-balance', name: 'Find the balance', cat: 'Swiss', look: lk('#4a4a4a', '#111111', '#111111', 'black', 'grotesk'), art: LT,
    fields: { top: 'Find the', a: 'Bal', b: 'nc', c: 'a', d: 'e', text: 'Design lives in the space between chaos and control. Too much structure, and the work becomes rigid, predictable, lifeless. Too little, and it collapses into noise. Finding the balance is not about splitting the difference — it is about knowing when to hold and when to let go. When to add, and when to take away. The balance isn’t symmetry, it is rhythm.' },
    html: (f) => `<div class="k m23"><div class="m23-c">${P(f.top, 'm23-top cn')}<div class="m23-w">${P(f.a, 'dsp m23-l')}${P(f.c, 'dsp m23-l m23-rot')}${P(f.b, 'dsp m23-l')}<div class="m23-x">${P(f.text, 't0 m23-tx')}</div>${P(f.d, 'dsp m23-l m23-e')}</div></div></div>` },

  // 24 · black, a short name and years, a huge two-line statement and a bold answer
  { id: 'k-make-music', name: 'Make music', cat: 'Music', look: lk('#0b0b0b', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { who: 'Mira Holt\n1931–2014', title: 'Make\nMusic', sub: 'It’s the space you\nput between the\nnotes that make\nthe music.', a: 'Brought to you by North\n©2026 North Studio', b: 'Mira Holt\n@mirahold', c: '#NorthIsHere\nnorth.studio', logo: 'nor\nth' },
    html: (f) => `<div class="k m24">${P(f.who, 't1 b')}<div class="k-g"></div>${P(f.title, 'dsp m24-t')}${P(f.sub, 'm24-s')}<div class="k-g"></div><div class="m24-ft">${P(f.a, 't0 b')}${P(f.b, 't0 b')}${P(f.c, 't0 b')}${P(f.logo, 't0 b m24-lg')}</div></div>` },

  // 25 · a big shaded numeral on a red glow, a question, a short list line and a button
  { id: 'k-seven-signs', name: 'Seven signs', cat: 'Professional', look: lk('#0a0a0a', '#ffffff', '#e0102a', 'grotesk', 'grotesk'), art: DK,
    fields: { brand: '✳ North', q: 'Is off-the-shelf software\nholding you back?', here: 'Here\nare', n: '7', rest: 'signs custom\nsoftware might\nbe your\nnext move.', cta: 'Explore the blog', url: 'www.north.studio | info@north.studio' },
    html: (f) => `<i class="m25-gl"></i><div class="k m25">${P(f.brand, 't3 rt m25-br')}${P(f.q, 't3 b')}<div class="m25-m">${P(f.here, 'm25-h')}${P(f.n, 'dsp m25-n')}<div class="m25-r">${P(f.rest, 'm25-h')}${P(f.cta, 't1 m25-cta')}</div></div><div class="k-g"></div><div class="k-r e"><p class="t1 m25-so">● ● ● ● ●</p>${P(f.url, 't0 rt')}</div></div>` },

  // 26 · a blue fade into black, a centred headline with one word set in serif, a round arrow button
  { id: 'k-logo-cant-fix', name: 'Blue fade line', cat: 'Professional', look: lk('#000000', '#ffffff', '#3f9cf0', 'grotesk', 'grotesk'), art: DK,
    fields: { logo: 'n', a: 'A logo', b: 'can’t fix', c: 'a weak brand', note: '(but most people expect it to)', f1: 'MIRA HOLT', f2: 'BRAND DESIGNER & STRATEGIST' },
    html: (f) => `<i class="m26-bg"></i><div class="k m26">${P(f.logo, 'dsp cn m26-lg')}<div class="k-g"></div><p class="m26-t">${esc(f.a)} <span class="m26-sf">${esc(f.b)}</span><br>${esc(f.c)}</p>${P(f.note, 't1 mu cn')}<span class="m26-btn">${ARR()}</span><div class="k-g"></div><div class="k-r e">${P(f.f1, 't0 up')}${P(f.f2, 't0 up rt')}</div></div>` },

  // 27 · the same fade, two calm statements, a rule and a small author line with an arrow
  { id: 'k-changing-logo', name: 'Calm statements', cat: 'Professional', look: lk('#000000', '#ffffff', '#3f9cf0', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'Changing the logo won’t\nchange how people feel.', b: 'Most brands think\ndesign is the problem.', name: 'Mira Holt' },
    html: (f) => `<i class="m26-bg"></i><div class="k m27"><div class="k-g"></div>${P(f.a, 'm27-t')}${P(f.b, 'm27-t')}${hr('m27-hr')}<div class="k-r m"><div class="m27-who"><i class="m27-av">n</i>${P(f.name, 't2 md')}</div><span class="m27-btn">${ARR()}</span></div></div>` },

  // 28 · a soft light streak on black, a headline with one bold word, a big arrow and story bars
  { id: 'k-website-trust', name: 'Trust headline', cat: 'Professional', look: lk('#060606', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { url: 'NORTH.STUDIO', a: 'Your website\nneeds more', b: 'trust,', c: 'not\ntraffic' },
    html: (f, im, b) => `<i class="m28-st"></i><div class="k m28"><div class="k-r m">${mk(b, 'm28-mk')}${P(f.url, 't1 md')}</div><p class="m28-t">${lines(f.a)}<br><b>${esc(f.b)}</b> ${lines(f.c)}</p><div class="k-g"></div><div class="k-r e"><span></span>${ARR('m28-ar')}</div>${bars(5)}</div>` },

  // 29 · a blurred photo with a black card and a pale card: words in the corners, a wide wordmark
  { id: 'k-workflow-card', name: 'Studio cards', cat: 'Brand identity', look: lk('#1a1a1a', '#ffffff', '#ffffff', 'wide', 'grotesk'), art: DK,
    fields: { a: 'A CREATIVE', b: 'STUDIO', c: 'WHERE\nSTORY', d: 'THE\n©2026', e: 'BEGINS.', word: 'NORTHFLOW', y: '©2026', r: 'Northflow. All rights reserved.', name: 'Mira Holt', con: '+420 123 456 789\nmira@northflow.studio\nwww.northflow.studio' },
    html: (f, im) => `${img(im, 'grey blurred')}<div class="k m29"><div class="m29-w"><div class="m29-a"><div class="k-r">${P(f.a, 't3')}${P(f.b, 't3 rt')}</div><div class="k-g"></div><div class="m29-r">${P(f.c, 't3')}${P(f.e, 't3')}${P(f.d, 't3 rt')}</div></div><div class="m29-b">${P(f.word, 'dsp m29-wm')}<div class="k-r">${P(f.y, 't0')}${P(f.r, 't0 rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.name, 't0')}${P(f.con, 't0 rt')}</div></div></div></div>` },

  // 30 · a photo strip on the left, small notes standing on their side, one giant vertical word
  { id: 'k-union-vertical', name: 'Vertical word', cat: 'Swiss', look: lk('#ffffff', '#121212', '#121212', 'black', 'grotesk'), art: LT,
    fields: { word: 'NORTH', a: 'Prague\n7:29 PM (CET)\nSunny, 24°', b: 'Whenever you are in your search for a new workspace, we are here to guide you every step of the way.', c: 'White Collar Factory\nOld Street Yard\nPrague', d: 'Connect\nInstagram\nFacebook\nLinkedIn', e: 'Whether you are a high-growth scale-up or an established enterprise, we provide a managed office that understands what your business needs.', f2: '© North 2026', g: 'The Managed Office Experience' },
    html: (f, im) => `<div class="k m30">${ph(im, 'm30-p', 'grey')}<div class="m30-v">${P(f.a, 't0 m30-c')}${P(f.b, 't0 m30-c')}${P(f.c, 't0 m30-c')}${P(f.d, 't0 m30-c mu')}<span class="k-g"></span>${P(f.e, 't0 m30-c m30-e')}</div><div class="m30-sd">${P(f.f2, 't0 m30-c')}<span class="k-g"></span>${P(f.g, 't0 m30-c')}</div>${P(f.word, 'dsp m30-w')}</div>` },

  // 31 · a group show: credits, the dates and one word broken across two lines past the edge
  { id: 'k-disruption', name: 'Broken word', cat: 'Event', look: lk('#0c0c0c', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'A group show featuring:\nDaniel Moor\nAPFEL\nProud Creative,\nValue&Service,', b: 'North,\nBibliotheque,\nPractise,\nSpin,\nSara De Bont', date: '06 Sept – 29 Sept 2026', w1: 'DISRU', w2: 'PTION', venue: 'North Gallery', i1: '43 River Road\nShoreditch\nPrague\n110 00', i2: 'Mon – Sat 10:00 – 18:00\nAlways free\ninfo@northgallery.com\nwww.northgallery.com' },
    html: (f) => `<div class="k m31"><div class="m31-in"><div class="m31-cr">${P(f.a, 't0 b')}${P(f.b, 't0 b')}</div>${P(f.date, 't4 b m31-d')}</div>${P(f.w1, 'dsp up m31-w m31-w1')}${P(f.w2, 'dsp up m31-w m31-w2')}<div class="m31-in">${P(f.venue, 't4 b m31-d')}<div class="m31-cr">${P(f.i1, 't0 b')}${P(f.i2, 't0 b')}</div></div></div>` },

  // 32 · heavy slanted lines rising off the edge, an arrow and a short paragraph below
  { id: 'k-go-left', name: 'Slanted lines', cat: 'Minimal', look: lk('#0c0c0c', '#ffffff', '#ffffff', 'black', 'grotesk'), art: DK,
    fields: { t: 'WHEN NOTHING\nGOES RIGHT\nGO LEFT.', p: 'Sometimes everything in life\nfeels like it’s going wrong.\nYou need to take control.\nYou need to go left.' },
    html: (f) => `<div class="k m32">${P(f.t, 'dsp up m32-t')}<div class="k-g"></div><div class="m32-b">${DIAGL('m32-ar')}${P(f.p, 't1 b')}</div></div>` },

  // 33 · black, a row of small marks with one orange square, four huge words, a short note and an arrow
  { id: 'k-innovate', name: 'Innovate', cat: 'Professional', look: lk('#000000', '#ffffff', '#ff8a3d', 'wide', 'grotesk'), art: DK,
    fields: { t: 'INNOVATE\nMORE,\nWORRY\nLESS', p: 'Outsourced teams bring fresh\nperspectives and innovation,\ndriving your business towards\ncutting-edge solutions.' },
    html: (f) => `<div class="k m33"><div class="m33-mk"><p class="t1">× × ○ ○ ○ ● ●<br>○ ○ ○ ○ ● ●</p><i></i></div><div class="k-g"></div>${P(f.t, 'dsp up m33-t')}${P(f.p, 't2 rt m33-p')}<div class="k-g"></div><div class="k-r e"><span></span>${DIAG('m33-ar')}</div></div>` },

  // 34 · a numeral built from photo shapes, four small labels, two bold words
  { id: 'k-three-zero', name: 'Photo numeral', cat: 'Shapes', look: lk('#0c0c0c', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'DAY 10 POSTER\n30.06.26', b: 'MONDAY\nMOTIVATION', c: 'TYPOGRAPHY\nDESIGN', d: 'EXPRESSION\nOPTIMISM', w: 'three\nzero' },
    html: (f, im) => `<div class="k m34"><div class="m34-n m34-q1">${img(im, 'grey')}</div><div class="m34-n m34-q2">${img(im, 'grey')}</div><div class="m34-n m34-q3">${img(im, 'grey')}</div>${P(f.a, 't0 b m34-l', 'left:var(--m);top:36%')}${P(f.b, 't0 b m34-l', 'left:52%;top:36%')}${P(f.c, 't0 b m34-l', 'left:var(--m);top:66%')}${P(f.d, 't0 b m34-l', 'left:52%;top:66%')}${P(f.w, 'dsp m34-w')}</div>` },

  // 35 · an outlined numeral in the back, a three-line headline fading to grey, a pill and a handle
  { id: 'k-operations', name: 'Outline numeral', cat: 'Professional', look: lk('#000000', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { n: '7', t: 'What Makes\nOperations\nPredictable', cta: 'Swipe to learn now', h: '@north.studio' },
    html: (f) => `<div class="k m35">${P(f.n, 'dsp m35-n')}${DIAG('m35-ar')}<div class="k-g"></div>${P(f.t, 'm35-t')}<p class="t2 m35-cta">${esc(f.cta)} ${ARR('m35-sa')}</p><div class="k-g"></div>${hr('m35-hr')}${P(f.h, 't2 rt')}</div>` },

  // 36 · a red-lit portrait, a mark and a site, a headline with bold words and a pill
  { id: 'k-brand-ignore', name: 'Red light', cat: 'Bold photo', look: lk('#1a0505', '#ffffff', '#ff2a2a', 'wide', 'grotesk'), art: DK,
    fields: { url: 'north.studio', a: 'YOUR', b: 'BRAND.', c: 'IMPOSSIBLE TO', d: 'IGNORE.', sub: 'We turn attention into growth.', cta: 'Let’s build your digital presence →' },
    html: (f, im, b) => `${img(im, '')}<i class="m36-red"></i><div class="k m36"><div class="k-r m">${mk(b, 'm36-mk')}${P(f.url, 't1')}</div><div class="k-g"></div><p class="m36-t">${esc(f.a)} <b>${esc(f.b)}</b><br>${esc(f.c)} <b>${esc(f.d)}</b></p>${P(f.sub, 't2')}${P(f.cta, 't1 m36-cta')}</div>` },

  // 37 · a poster of a designer: two blurred photos, a large portrait, a name in the corner and a quote
  { id: 'k-portrait-quote', name: 'Portrait quote', cat: 'Editorial', look: lk('#f4f4f4', '#141414', '#141414', 'grotesk', 'grotesk'), art: LT, slots: ['Portrait'],
    fields: { name: 'HEN-\nRYK', sur: 'NOR-\nTHER', years: '1914–2005', quote: 'EVERY-\nTHING\nSTARTS\nWITH THE EYE', sub: 'It has to be\ntrained, free\nand abstract', who: 'Pia Bizon\nSecond year of studies', proj: 'Visual design\n2026/2027' },
    html: (f, im, b, c, ims = []) => `<div class="k m37"><div class="m37-l"><div class="m37-p1">${img(im, 'grey blurred')}<div class="m37-nm"><i class="m37-cn"></i>${P(f.name, 't3')}${P(f.sur, 't3 b')}${P(f.years, 't1')}</div></div><div class="m37-p1">${img(im, 'grey blurred')}<div class="m37-ft">${P(f.who, 't0')}${P(f.proj, 't0')}</div></div></div><div class="m37-r">${img(ims[0] || im, 'grey')}<div class="m37-q"><i class="m37-dash"></i>${P(f.quote, 't3 b up')}<i class="m37-dash"></i>${P(f.sub, 't1')}</div><i class="m37-cb"></i></div></div>` },

  // 38 · a checker of photos and black squares, a name in one, a role row, a giant cropped word
  { id: 'k-checker-name', name: 'Checker portrait', cat: 'Fashion', look: lk('#ffffff', '#0d0d0d', '#0d0d0d', 'black', 'grotesk'), art: LT, slots: ['Photo 2', 'Photo 3', 'Photo 4'],
    fields: { roles: 'Actress · Singer · Songwriter', name: 'Stefani', bio: 'Mira North, known for her flamboyant costumes, provocative lyrics and strong vocal talents. She achieved enormous success with songs such as “Night Dance”, “Bad Light” and “Born This Way”.', word: 'NORTH' },
    html: (f, im, b, c, ims = []) => `<div class="k m38"><div class="m38-g">${ph(im, 'm38-c', 'grey')}${ph(ims[0] || im, 'm38-c', 'grey')}<div class="m38-c">${rows(f.roles, 3, 't0')}</div><div class="m38-c m38-bk">${P(f.name, 't3')}</div><div class="m38-c"></div>${ph(ims[1] || im, 'm38-c', 'grey')}<div class="m38-c"></div>${ph(ims[2] || im, 'm38-c', 'grey')}<div class="m38-c">${P(f.bio, 't0 m38-bio')}</div></div>${P(f.word, 'dsp up m38-w')}</div>` },

  // 39 · an address set as a poster: a vertical city line, a stacked code, a photo and a page number
  { id: 'k-address-poster', name: 'Address poster', cat: 'Swiss', look: lk('#f3f2ee', '#121212', '#121212', 'grotesk', 'grotesk'), art: LT,
    fields: { t1: 'CEDEX is a postal sort code and is not geographical. It stands for Courrier d’Entreprise à Distribution Exceptionnelle.', t2: 'Intended for recipients of large amounts of post, like companies or government departments.', t3: 'It is therefore specific to the company you are writing to, within the postal area concerned.', n: '16', v: 'FRANCE\nPARIS.75003', code: '01\n75022\nCEDEX' },
    html: (f, im) => `<div class="k m39"><div class="m39-top">${P(f.t1, 't0')}${P(f.t2, 't0')}${P(f.t3, 't0')}${P(f.n, 'm39-n rt')}</div><div class="m39-b">${P(f.v, 'm39-v')}<div class="m39-r">${P(f.code, 'm39-c')}${ph(im, 'm39-p', 'grey')}</div></div></div>` },

  // 40 · a survey show: a name, a title crossed by a green photo block, years and dates huge
  { id: 'k-survey', name: 'Survey', cat: 'Event', look: lk('#121212', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Toshio\nNorth', t: 'SURVEY', y: '(1969–1987)', d: '31.07—\n11.09.2026', f1: 'Afterimage', f2: 'NORTH', f3: 'Spazio North' },
    html: (f, im) => `<div class="k m40">${P(f.name, 'm40-n')}<div class="m40-mid">${P(f.t, 'm40-t cn')}<div class="m40-p">${img(im, '')}</div>${P(f.y, 'm40-t cn')}</div>${P(f.d, 'm40-n')}<div class="m40-ft">${P(f.f1, 't1')}${P(f.f2, 't1 b up cn')}${P(f.f3, 't1 rt')}</div></div>` },
];

export const more13bCss = css(`
& .m-bars{display:flex;gap:calc(var(--u)*1)}
& .m-bars i{flex:1;height:max(2px,calc(var(--u)*.6));background:currentColor;opacity:.35}
& .m-bars i.on{opacity:1}
& .m21{display:block}
& .m21-a,.m21-b{position:absolute;left:50%;top:50%;width:118%;height:17%;background:currentColor;translate:-50% -50%}
& .m21-a{rotate:-42deg}
& .m21-b{rotate:42deg}
& .m21-a{display:flex;align-items:flex-end;justify-content:flex-start;padding:0 0 calc(var(--u)*1.6) 30%;z-index:2}
& .m21-t{display:flex;flex-direction:column;gap:calc(var(--u)*.3);color:var(--bg)}
& .m21-l{white-space:nowrap;font-size:calc(var(--u)*1.35);line-height:1.2}
& .m22{gap:calc(var(--u)*1.4)}
& .m22-top{display:grid;grid-template-columns:1fr 1fr 1fr;gap:calc(var(--u)*2);align-items:start}
& .m22-c{border-left:1px solid currentColor;padding-left:calc(var(--u)*1.2)}
& .m22-bar{height:max(2px,calc(var(--u)*.6));background:currentColor;align-self:start}
& .m22-ti{display:flex;align-items:flex-start;gap:0}
& .m22-plus{width:calc(var(--u)*5);height:calc(var(--u)*5);flex:none;margin-top:calc(var(--u)*-1.6);background:linear-gradient(currentColor,currentColor) 50% 0/22% 100% no-repeat,linear-gradient(currentColor,currentColor) 0 50%/100% 22% no-repeat}
& .m22-t{font-size:min(10cqw,8cqh);font-weight:800;letter-spacing:-.03em;line-height:1}
& .m22-s{margin-left:calc(var(--u)*5);line-height:1.15}
& .m22-ld{margin-left:calc(var(--u)*5);max-width:46%}
& .m22-pn{background:#111;color:#fff;padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .m22-pg{display:grid;grid-template-columns:1.6fr 1fr;gap:calc(var(--u)*2)}
& .m22-sm{opacity:.75}
& .m23{padding:min(8cqw,6cqh) min(12cqw,9cqh)}
& .m23-c{flex:1;background:#fff;display:flex;flex-direction:column;padding:var(--m);min-height:0;overflow:hidden}
& .m23-top{font-size:min(5cqw,4cqh);font-weight:300;letter-spacing:-.03em;margin-bottom:auto}
& .m23-w{display:grid;grid-template-columns:auto auto;grid-template-rows:auto auto auto;align-items:end;justify-content:end;column-gap:calc(var(--u)*1)}
& .m23-l{font-size:min(17cqw,13cqh);font-weight:800;letter-spacing:-.06em;line-height:.8}
& .m23-rot{rotate:90deg;transform-origin:center;align-self:center}
& .m23-x{grid-column:1;width:min(42cqw,30cqh);margin-top:calc(var(--u)*1)}
& .m23-tx{font-size:calc(var(--u)*1.05);line-height:1.25;text-align:justify}
& .m23-e{rotate:200deg;font-size:min(22cqw,16cqh);align-self:start}
& .m24{gap:calc(var(--u)*1.6)}
& .m24-t{font-size:min(20cqw,14cqh);font-weight:700;letter-spacing:-.05em;line-height:.88}
& .m24-s{font-size:min(4.6cqw,3.6cqh);font-weight:700;letter-spacing:-.02em;line-height:1.1;margin-top:calc(var(--u)*2.4)}
& .m24-ft{display:grid;grid-template-columns:1.4fr 1fr 1.2fr auto;gap:calc(var(--u)*2);align-items:end}
& .m24-lg{background:#fff;color:#000;padding:calc(var(--u)*.4);line-height:.9}
& .m25-gl{position:absolute;inset:0;background:radial-gradient(70% 45% at 50% 0,var(--accent),transparent 75%),#000}
& .m25{gap:calc(var(--u)*1.6)}
& .m25-br{font-family:var(--fdv);font-weight:400}
& .m25-m{position:relative;flex:1;min-height:0;display:flex}
& .m25-h{font-size:min(5.6cqw,4.4cqh);font-weight:300;letter-spacing:-.01em;line-height:1.05}
& .m25-n{position:absolute;left:14%;top:0;font-size:min(68cqh,56cqw);font-weight:800;line-height:.78;letter-spacing:-.05em;background:linear-gradient(180deg,#fff 10%,rgba(255,255,255,.04) 92%);-webkit-background-clip:text;background-clip:text;color:transparent}
& .m25-r{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;gap:calc(var(--u)*2);align-items:flex-start;z-index:2}
& .m25-cta{border:1px solid rgba(255,255,255,.4);border-radius:calc(var(--u)*.6);padding:calc(var(--u)*.8) calc(var(--u)*2)}
& .m25-so{letter-spacing:.15em}
& .m26-bg{position:absolute;inset:0;background:linear-gradient(180deg,var(--accent),#05101f 40%,#000 62%)}
& .m26{align-items:center;text-align:center;gap:calc(var(--u)*2)}
& .m26-lg{font-size:calc(var(--u)*5);font-weight:700}
& .m26-t{font-size:min(8cqw,6.4cqh);font-weight:400;letter-spacing:-.04em;line-height:1.08}
& .m26-sf{font-family:'BI DM Serif Display',serif;letter-spacing:-.02em}
& .m26-btn{display:grid;place-items:center;width:calc(var(--u)*11);height:calc(var(--u)*5.6);border:1px solid rgba(255,255,255,.6);border-radius:99px;margin-top:calc(var(--u)*1.4)}
& .m26-btn .k-sym{width:calc(var(--u)*5);height:calc(var(--u)*2.5)}
& .m26 > .k-r{width:100%}
& .m27{gap:calc(var(--u)*3)}
& .m27-t{font-size:min(5.6cqw,4.4cqh);font-weight:400;letter-spacing:-.03em;line-height:1.25}
& .m27-hr{opacity:.4}
& .m27-who{display:flex;align-items:center;gap:calc(var(--u)*1.2)}
& .m27-av{width:calc(var(--u)*3.4);height:calc(var(--u)*3.4);border-radius:50%;background:var(--accent);display:grid;place-items:center;font-style:normal;font-weight:700;font-size:calc(var(--u)*2)}
& .m27-btn{display:grid;place-items:center;width:calc(var(--u)*7);height:calc(var(--u)*3.4);border:1px solid rgba(255,255,255,.6);border-radius:99px}
& .m27-btn .k-sym{width:calc(var(--u)*3.4);height:calc(var(--u)*1.7)}
& .m28-st{position:absolute;inset:0;background:radial-gradient(30% 8% at 80% 70%,rgba(255,255,255,.55),transparent 70%),radial-gradient(60% 18% at 70% 62%,rgba(150,150,170,.28),transparent 70%),linear-gradient(170deg,#121214,#030303);filter:blur(2px)}
& .m28{gap:calc(var(--u)*3)}
& .m28-mk{font-size:calc(var(--u)*3.4)}
& .m28-t{font-size:min(10cqw,8cqh);font-weight:300;letter-spacing:-.06em;line-height:.98}
& .m28-t b{font-weight:800;display:inline}
& .m28-ar{width:calc(var(--u)*12);height:calc(var(--u)*6)}
& .m29{align-items:center;justify-content:center}
& .m29-w{width:min(72cqw,64cqh);display:flex;flex-direction:column}
& .m29-a{background:#0b0b0b;padding:calc(var(--u)*2);aspect-ratio:1.5;display:flex;flex-direction:column}
& .m29-r{display:grid;grid-template-columns:auto 1fr auto;gap:calc(var(--u)*1.6);align-items:end}
& .m29-b{background:#cfd6d2;color:#111;padding:calc(var(--u)*1.6) calc(var(--u)*2);aspect-ratio:1.9;display:flex;flex-direction:column;gap:calc(var(--u)*.6);margin-top:calc(var(--u)*1)}
& .m29-wm{font-size:min(7.4cqw,6.4cqh);font-weight:800;letter-spacing:.02em;line-height:1}
& .m30{flex-direction:row;padding:0;gap:0}
& .m30-p{flex:0 0 26%;height:100%}
& .m30-v{flex:1;display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:calc(var(--u)*1.6);padding:var(--m) calc(var(--u)*2);writing-mode:vertical-rl}
& .m30-c{font-size:calc(var(--u)*1.15);line-height:1.35}
& .m30-e{max-height:46%}
& .m30-sd{display:flex;flex-direction:column;writing-mode:vertical-rl;rotate:180deg;padding:var(--m) 0}
& .m30-w{writing-mode:vertical-rl;font-size:min(30cqw,24cqh);font-weight:800;letter-spacing:-.02em;line-height:.8;white-space:nowrap;align-self:center;margin-right:calc(var(--m)*.4)}
& .m31{gap:calc(var(--u)*1.4);padding-right:0}
& .m31-in{padding-left:18%;padding-right:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .m31-cr{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2)}
& .m31-d{letter-spacing:-.01em;margin-top:calc(var(--u)*1)}
& .m31-w{font-size:min(29cqw,19cqh);font-weight:700;letter-spacing:-.02em;line-height:.88;white-space:nowrap}
& .m31-w1{padding-left:18%;margin-top:calc(var(--u)*2)}
& .m31-w2{margin-left:-3%;margin-bottom:calc(var(--u)*2)}
& .m32{overflow:hidden}
& .m32-t{font-size:min(12cqw,9cqh);font-weight:900;letter-spacing:-.03em;line-height:.9;rotate:-10deg;transform-origin:0 0;margin-top:calc(var(--u)*14);white-space:nowrap}
& .m32-b{padding-left:30%;display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .m32-ar{width:calc(var(--u)*4);height:calc(var(--u)*4)}
& .m33-mk{display:flex;justify-content:flex-end;gap:calc(var(--u)*2);align-items:flex-start}
& .m33-mk p{color:var(--accent);letter-spacing:.3em;line-height:1.5;font-size:calc(var(--u)*1.1)}
& .m33-mk i{width:calc(var(--u)*3.6);height:calc(var(--u)*3.6);background:var(--accent)}
& .m33-t{font-size:min(13cqw,10cqh);font-weight:500;letter-spacing:-.04em;line-height:.92}
& .m33-p{align-self:flex-end;margin-top:calc(var(--u)*3);line-height:1.3}
& .m33-ar{width:calc(var(--u)*4);height:calc(var(--u)*4)}
& .m34{display:block}
& .m34-n{position:absolute;overflow:hidden}
& .m34-n .bi-media{filter:grayscale(1) brightness(1.1)}
& .m34-q1{left:14%;top:6%;width:56%;height:32%;border-radius:100% 0 0 0 / 100% 0 0 0;-webkit-mask:radial-gradient(circle at 100% 100%,transparent 38%,#000 38.5%);mask:radial-gradient(circle at 100% 100%,transparent 38%,#000 38.5%)}
& .m34-q2{left:42%;top:38%;width:52%;height:28%;border-radius:0 100% 0 0 / 0 100% 0 0}
& .m34-q3{left:14%;top:62%;width:56%;height:32%;border-radius:0 0 0 100% / 0 0 0 100%;-webkit-mask:radial-gradient(circle at 100% 0,transparent 38%,#000 38.5%);mask:radial-gradient(circle at 100% 0,transparent 38%,#000 38.5%)}
& .m34-l{position:absolute;z-index:2;mix-blend-mode:difference}
& .m34-w{position:absolute;right:var(--m);top:56%;font-size:min(9cqw,7cqh);font-weight:800;letter-spacing:-.03em;line-height:.95;z-index:3}
& .m35{gap:calc(var(--u)*2)}
& .m35-n{position:absolute;right:-4%;top:4%;font-size:min(78cqh,74cqw);font-weight:200;line-height:.8;color:transparent;-webkit-text-stroke:max(1px,calc(var(--u)*.15)) rgba(255,255,255,.35)}
& .m35-ar{width:calc(var(--u)*8);height:calc(var(--u)*8);opacity:.6}
& .m35-t{font-size:min(10cqw,8cqh);font-weight:500;letter-spacing:-.05em;line-height:1;background:linear-gradient(90deg,#9a9a9a,#ffffff 40%,#9a9a9a);-webkit-background-clip:text;background-clip:text;color:transparent;z-index:2}
& .m35-cta{display:inline-flex;align-items:center;gap:calc(var(--u)*1);align-self:flex-start;background:rgba(255,255,255,.14);border-radius:calc(var(--u)*.8);padding:calc(var(--u)*.8) calc(var(--u)*1.6)}
& .m35-sa{width:calc(var(--u)*3);height:calc(var(--u)*1.5)}
& .m35-hr{opacity:.6}
& .m36-red{position:absolute;inset:0;background:linear-gradient(90deg,transparent 30%,rgba(255,30,30,.5) 32% 46%,transparent 48%),linear-gradient(0deg,rgba(0,0,0,.7),transparent 50%),rgba(170,0,0,.3);mix-blend-mode:normal}
& .m36{gap:calc(var(--u)*1.2)}
& .m36-mk{font-size:calc(var(--u)*3.4)}
& .m36-t{font-size:min(6.6cqw,5.4cqh);font-weight:300;letter-spacing:-.04em;line-height:1.08}
& .m36-t b{font-weight:800;display:inline}
& .m36-cta{align-self:flex-start;border:1px solid rgba(255,255,255,.75);border-radius:99px;padding:calc(var(--u)*.6) calc(var(--u)*1.8);margin-top:calc(var(--u)*1)}
& .m37{flex-direction:row;gap:calc(var(--u)*2)}
& .m37-l{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.4)}
& .m37-p1{flex:1;position:relative;overflow:hidden;min-height:0}
& .m37-nm{position:absolute;left:calc(var(--u)*2);top:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*.6);z-index:2}
& .m37-cn{width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);border-left:max(2px,calc(var(--u)*.5)) solid currentColor;border-top:max(2px,calc(var(--u)*.5)) solid currentColor;margin-bottom:calc(var(--u)*.6)}
& .m37-ft{position:absolute;left:calc(var(--u)*2);bottom:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);z-index:2}
& .m37-r{flex:1.25;position:relative;overflow:hidden}
& .m37-q{position:absolute;left:calc(var(--u)*2);top:44%;z-index:2;color:#fff;display:flex;flex-direction:column;gap:calc(var(--u)*1);text-shadow:0 0 calc(var(--u)*2) rgba(0,0,0,.4)}
& .m37-dash{width:calc(var(--u)*2.4);height:max(2px,calc(var(--u)*.5));background:currentColor}
& .m37-cb{position:absolute;right:calc(var(--u)*2);bottom:calc(var(--u)*2);width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);border-right:max(2px,calc(var(--u)*.5)) solid #fff;border-bottom:max(2px,calc(var(--u)*.5)) solid #fff;z-index:2}
& .m38{gap:calc(var(--u)*1.4);padding-bottom:0}
& .m38-g{flex:1;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:calc(var(--u)*.4);min-height:0}
& .m38-c{min-height:0;position:relative}
& .m38-bk{background:#0d0d0d;color:#fff;display:grid;place-items:center}
& .m38-bio{text-align:justify;line-height:1.25;position:absolute;bottom:0}
& .m38-w{font-size:min(25cqw,22cqh);font-weight:900;letter-spacing:-.03em;line-height:.8;margin:0 calc(-1*var(--m)) calc(-.06*min(30cqw,22cqh));white-space:nowrap}
& .m39{gap:calc(var(--u)*2)}
& .m39-top{display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:calc(var(--u)*2);align-items:start}
& .m39-top .t0{font-size:calc(var(--u)*.95);line-height:1.2}
& .m39-n{font-size:min(8cqw,6.4cqh);font-weight:400;letter-spacing:-.04em;line-height:.9}
& .m39-b{flex:1;display:flex;gap:calc(var(--u)*3);min-height:0}
& .m39-v{writing-mode:vertical-rl;rotate:180deg;font-size:min(12cqw,6.6cqh);font-weight:400;letter-spacing:-.05em;line-height:.88;white-space:nowrap}
& .m39-r{flex:1;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end;gap:calc(var(--u)*2);min-height:0}
& .m39-c{font-size:min(8cqw,6.4cqh);font-weight:400;letter-spacing:-.05em;line-height:.88;align-self:flex-start;margin-left:28%;margin-top:18%}
& .m39-p{width:66%;flex:1;max-height:52%;min-height:0}
& .m40{gap:calc(var(--u)*1)}
& .m40-n{font-size:min(10cqw,8cqh);font-weight:400;letter-spacing:-.05em;line-height:.9}
& .m40-mid{flex:1;position:relative;display:flex;flex-direction:column;justify-content:center;min-height:0}
& .m40-t{font-size:min(13cqw,10cqh);font-weight:400;letter-spacing:-.04em;line-height:1;white-space:nowrap}
& .m40-mid > .m40-t:last-child{margin-top:min(13cqh,13cqw)}
& .m40-p{position:absolute;left:24%;right:18%;top:50%;translate:0 -50%;height:min(20cqh,calc(var(--u)*20));overflow:hidden;z-index:2}
& .m40-p .bi-media{filter:hue-rotate(40deg) saturate(1.4)}
& .m40-ft{display:grid;grid-template-columns:1fr 1fr 1fr}
`);
