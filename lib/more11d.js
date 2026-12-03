// BrandIt: "From my templates", part 4 of 4 (designs 67–86).
import { esc, lines, img, list, R, P, rows, mk, ph, bgp, hr, bar, sym, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const WORDS7 = (s) => `<p class="t0 k-w7">${list(s.replace(/\s*·\s*/g, '\n')).map((x) => `<span>${esc(x)}</span>`).join('')}</p>`;

export const more11dTemplates = [
  // 67 · an exhibition: one huge word, two languages of details, a photo strip and the dates
  { id: 'k-escapism', name: 'Escapism', cat: 'Event', look: lk('#ffffff', '#0b0b0b', '#0b0b0b', 'tight', 'tight'), art: DK,
    fields: { word: 'ESCAPISM', a: 'Izložba\n/ Exhibition', b: 'Otvaranje izložbe\nu 19:00 h', c: 'Ognjen\nGligorijević', d: 'Exhibition opening\n19:00 h', dates: '15.03. –\n26.03.2026.', venue: 'Umetnička galerija\nStara Kapetanija', addr: 'Kej oslobođenja 8\nZemun' },
    html: (f, im) => `<div class="k es">${P(f.word, 'dsp es-w')}<div class="es-i">${P(f.a, 't3')}<div class="es-l"><sup>SRB</sup>${P(f.b, 't3')}</div>${P(f.c, 't3')}<div class="es-l"><sup>ENG</sup>${P(f.d, 't3')}</div></div><div class="k-g es-g"><div class="es-ph">${img(im)}</div></div>${P(f.dates, 'dsp es-d')}<div class="k-r e"><div class="es-v">${sym('wave', 'es-s')}${P(f.venue, 't2')}</div>${P(f.addr, 't2')}</div></div>` },

  // 68 · a nature poster: a big photo, a row of small words, a number, a date and one big word
  { id: 'k-summer-photo', name: 'Summer sheet', cat: 'Nature', look: lk('#c9cfc4', '#12280f', '#12280f', 'grotesk', 'grotesk'), art: OB,
    fields: { words: 'Silence · Lightness · Warmth · Freedom · Rustle · Serenity · Solstice', n: '04', date: '01.06 ——\n2026', word: 'SUMMER' },
    html: (f, im) => `<div class="k sm"><div class="sm-s"><div class="sm-ph">${img(im)}</div>${WORDS7(f.words)}<div class="k-g"></div><div class="k-r e">${P(f.n, 't4')}${P(f.date, 't3 rt')}</div>${P(f.word, 'dsp sm-w')}</div></div>` },

  // 69 · a report cover: a frosted card over leaves with a progress line
  { id: 'k-report-card', name: 'Impact report', cat: 'Professional', look: lk('#cfdbe6', '#111111', '#25a45c', 'grotesk', 'grotesk'), art: OB,
    fields: { label: 'Impact', year: '2026', title: 'Our Studio’s\n2026 Impact\nReport', sub: 'A look back at the difference\nwe’ve made together this year.' },
    html: (f, im) => `${img(im)}<div class="k rp"><div class="rp-c"><div class="k-r m">${`<div class="rp-l">${sym('cross', 'ac rp-i')}${P(f.label, 't2')}</div>`}${P(f.year, 't1 rp-pill')}</div>${P(f.title, 'dsp lt rp-t')}<div class="k-g"></div>${P(f.sub, 't1')}<div class="rp-bar">${R(6, (i) => `<i${i ? '' : ' class="on"'}></i>`)}</div></div></div>` },

  // 70 · a magazine cover: a heavy title, issue number, barcode and one line
  { id: 'k-magazine', name: 'Magazine cover', cat: 'Editorial', look: lk('#eeeeec', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'),
    fields: { title: 'RIVISTASTUDIO', issue: 'N66', sub: 'Attualità. Cultura. Stili di Vita. Trimestrale – Primavera 2026', code: '9 771234 567003 · 60066', side: 'Dentro che si contrappone, i sistemi che si inceppano, comunità che si auto-organizzano, relazioni che si riconfigurano.', line: 'ABITARE LA PERMACRISI' },
    html: (f) => `<div class="k mg"><p class="dsp mg-t">${esc(f.title)}</p><div class="k-r mg-r">${P(f.issue, 'dsp mg-n')}${P(f.sub, 't0 b')}</div><div class="mg-code">${bar('mg-bar')}${P(f.code, 't0')}</div><div class="k-g mg-g">${P(f.side, 't0 b mg-side')}${P(f.line, 't3 b mg-line')}</div></div>` },

  // 71 · a journal cover: a photo above, a colour field below and one quoted word
  { id: 'k-bloom', name: 'Bloom journal', cat: 'Editorial', look: lk('#c6ec5a', '#111111', '#c6ec5a', 'black', 'grotesk'), art: DK,
    fields: { a: 'BEAUTY CAN BE\nA FORM OF HIDING.', b: 'MONO ——\nJOURNAL', word: '“Bloom”', vol: 'Vol. 013', arch: '*Archive: MJ/2026', by: 'By A. Nikoo' },
    html: (f, im) => `<div class="k bl"><div class="bl-ph">${img(im)}<i class="bl-sq"></i></div><div class="bl-b"><div class="k-r">${P(f.a, 't0 b')}${P(f.b, 't0 b rt')}</div><div class="k-g bl-g">${P(f.word, 'dsp bl-w')}</div><div class="k-r e">${P(f.vol, 't0')}${P(f.arch, 't0')}${P(f.by, 't0')}</div></div></div>` },

  // 72 · botanical: a dark green photo, a light serif title and small notes
  { id: 'k-free-growth', name: 'Free growth', cat: 'Nature', look: lk('#22341c', '#eef0e6', '#eef0e6', 'garamond', 'grotesk'), art: OB,
    fields: { title: 'Free Growth', sub: 'Each species has a brilliant shape — free growth', date: '06/07 · 06/12', note: 'I am free and romantic by nature, and I do not like to be restrained. I have a bold dream, that is, to live a free life of my own.', foot: 'GROW · FREE · 2026' },
    html: (f, im) => `${img(im)}<div class="k-sh fg-sh"></div><div class="k fg"><div class="k-r m">${sym('ring', 'fg-i')}${P(f.foot, 't0 b')}${sym('cross', 'fg-i')}</div>${P(f.sub, 't1 cn fg-pill')}<div class="k-g"></div>${P(f.title, 'dsp fg-t')}${P(f.date, 't2 cn')}<div class="k-g"></div>${P(f.note, 't0 cn fg-n')}</div>` },

  // 73 · a paper card over a rock photo: a serif word with ™ and a framed picture
  { id: 'k-wander', name: 'Wander card', cat: 'Nature', look: lk('#b9b9b7', '#111111', '#111111', 'dmserif', 'grotesk'), art: OB,
    fields: { a: 'RC / DESIGN', b: 'FEB — 02052026', c: 'FEBRUARY\n©2026', word: 'wander', f1: 'FEBRUARY\n©2026', f2: 'VISUAL — DESIGN\nEXPLORATION' },
    html: (f, im) => `${img(im, 'grey')}<div class="k wd"><div class="wd-c"><div class="k-r">${P(f.a, 't0 b')}${P(f.b, 't0 b')}${P(f.c, 't0 b')}</div><p class="dsp wd-w">${esc(f.word)}<sup>™</sup></p><div class="k-g wd-ph">${img(im, 'grey')}</div><div class="k-r">${P(f.f1, 't0 b wd-f1')}${P(f.f2, 't0 b')}</div></div></div>` },

  // 74 · a photo on top, a paper half with a wide headline and a big serif title
  { id: 'k-routine', name: 'Break the routine', cat: 'Editorial', look: lk('#f2f0ea', '#111111', '#111111', 'dmserif', 'wide'), art: OB,
    fields: { head: 'BREAK FREE FROM', l: 'SET', m: 'YOURSELF', r: 'FREE', title: 'The\nRoutine', body: 'THERE’S COMFORT IN CONSISTENCY. OVER TIME, ALWAYS KNOWING WHAT COMES NEXT CAN WEIGH YOU DOWN.\n\nCOMPLETELY SWITCH IT UP — WHETHER THEY ARE SMALL OR MORE IMPACTFUL CHANGES.' },
    html: (f, im) => `<div class="k ro"><div class="ro-ph">${img(im)}</div><div class="ro-b">${P(f.head, 'ro-h')}<div class="k-r m">${P(f.l, 't0 b ro-pl')}${P(f.m + '\n••', 't0 b cn')}${P(f.r, 't0 b ro-pl')}</div><div class="k-r">${P('→', 't3')}${P('↓', 't3')}</div><div class="k-g ro-g">${P(f.title, 'dsp ro-t')}</div>${P(f.body, 't0 cn ro-body')}</div></div>` },

  // 75 · a place: a big two-line name, the address, a photo with the year breaking out of it
  { id: 'k-place-name', name: 'Place name', cat: 'Nature', look: lk('#ffffff', '#0b0b0b', '#ffffff', 'black', 'grotesk'), art: OB,
    fields: { a: '326/365', b: 'PHOTO BY NORTH', c: 'DESIGN BY NORTH', name: 'LEINEPERIN\nRUUKKI', addr: 'PITKÄJÄRVENTIE 7\n29320 LEINEPERI\nFINLAND', year: '*2026', body: 'One of the country’s best-preserved and most complete iron-works areas. It offers both relaxation and active experiences: museums, exhibitions, crafts workshops and a café-restaurant.' },
    html: (f, im) => `<div class="k pn"><div class="k-r">${P(f.a, 't0 b')}${P(f.b, 't0 b')}${P(f.c, 't0 b')}</div>${P(f.name, 'dsp pn-n')}${P(f.addr, 't2 md')}<div class="k-g pn-ph">${img(im)}${P(f.year, 'dsp ac pn-y')}${P(f.body, 't0 ac pn-b')}<div class="pn-ic">${sym('globe', 'ac')}${sym('bolt', 'ac')}${sym('squares', 'ac')}</div></div></div>` },

  // 76 · a portrait under a mosaic of acid pixel blocks, one huge word
  { id: 'k-pixel-mosaic', name: 'Pixel pieces', cat: 'Swiss', look: lk('#bfbab0', '#e6ff3a', '#e6ff3a', 'black', 'grotesk'), art: LT,
    fields: { word: 'PIECES', a: 'CHICAGO\nILLINOIS', b: 'POSTER DESIGN\nSERIES', vol: 'VOL. 116' },
    html: (f, im) => { const on = [1, 3, 5, 8, 9, 10, 12, 14, 15, 16, 17, 20, 22, 23, 25, 27, 28, 29, 31, 33, 35, 36, 38, 41, 42, 44, 47, 49, 50, 52, 54]; return `${img(im, 'grey')}<div class="kpm-grid">${R(56, (i) => `<i${on.includes(i) ? ' class="on"' : ''}></i>`)}</div><div class="k pm"><div class="k-g"><span class="pm-ast">✱</span></div>${P(f.word, 'dsp pm-w')}<div class="k-r e">${P('®', 't4 b ac')}${P(f.a, 't0 b ac')}${P(f.b, 't0 b ac')}<div class="k-g"></div>${P(f.vol, 't4 b ac')}</div></div>`; } },

  // 77 · two staff badges on lanyards: a dot grid with one lit dot, and a colour card with a sphere
  { id: 'k-id-badge', name: 'Staff badges', cat: 'Brand identity', look: lk('#f1f0ec', '#111111', '#b4ef2e', 'grotesk', 'grotesk'),
    fields: { name: 'Theis Jensen', role: 'Co-Founder & CMO', brand: 'Telgea' },
    html: (f) => `<div class="k ib"><div class="ib-b"><i class="ib-strap"></i><i class="ib-clip"></i><div class="ib-c l"><div class="ib-dots">${R(48, (i) => `<i${i === 33 ? ' class="on"' : ''}></i>`)}</div>${P(f.name, 't4 md')}${P(f.role, 't0 mu')}${P('● ' + f.brand, 't1 md ib-br')}</div></div><div class="ib-b"><i class="ib-strap"></i><i class="ib-clip"></i><div class="ib-c g"><i class="ib-sph"></i>${P(f.brand + '®', 't4 md rt')}</div></div></div>` },

  // 78 · the summer sheet turned over: the word first, quotes in a grid, the photo below
  { id: 'k-summer-quotes', name: 'Summer quotes', cat: 'Nature', look: lk('#c9cfc4', '#12280f', '#12280f', 'grotesk', 'grotesk'), art: OB,
    fields: { word: 'SUMMER', words: 'Silence · Lightness · Warmth · Freedom · Rustle · Serenity · Solstice', q1: '“I want to catch the sun, the freshness and the light. Summer air full of colour.”\n— Claude M.', q2: '— Ray B.\n“Summer is a small life.”', q3: '“The June night spoke to every tree what no poet could say.”\n— Oleg M.', n: '04', date: '01.06 ——\n2026' },
    html: (f, im) => `<div class="k sm"><div class="sm-s">${P(f.word, 'dsp sm-w')}${WORDS7(f.words)}<div class="sm-q">${P(f.q1, 't0')}${P(f.q2, 't0')}${P(f.q3, 't0')}</div><div class="k-r e">${P(f.n, 't4')}${P(f.date, 't3 rt')}</div><div class="sm-ph k-g">${img(im)}</div></div></div>` },

  // 79 · a fashion campaign: a full photo, the house name and two small blocks
  { id: 'k-campaign', name: 'Campaign', cat: 'Fashion', look: lk('#6b6e72', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { name: 'NORTH MAISON', a: 'WHERE THE SILVER WIND BLOWS\nWOMEN’S WINTER 26\nBY ANNA VACCARI', b: 'TODAY\nPARIS 2PM CEST\nWATCH THE SHOW', url: 'MORE ON NORTH.STUDIO' },
    html: (f, im) => `${img(im)}<div class="k-sh cp-sh"></div><div class="k cp"><div class="k-g"></div><div class="cp-m">${P(f.name, 'dsp b cp-n')}<div class="k-r">${P(f.a, 't1 b')}${P(f.b, 't1 b rt')}</div></div><div class="k-g"></div>${P(f.url, 't1 b cn')}</div>` },

  // 80 · a calm studio poster: a dark landscape, three lines, est. and a handle
  { id: 'k-est', name: 'Established', cat: 'Professional', look: lk('#2a2a2a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { line: 'CREATIVE DESIGN STUDIO RUN BY\nCONSCIOUS CREATIVES FOR THE CONSCIOUS\nECO-CONSCIOUS AND CONSCIENTIOUS', est: 'EST.', yr: '.22', handle: '@MONDAYTOFRIDAY' },
    html: (f, im) => `${img(im, 'grey dim')}<div class="k et"><div class="et-c">${P(f.line, 't1 b cn')}<div class="et-r">${P(f.est, 't4 b')}${P(f.yr, 't4 b')}</div>${P(f.handle, 't1 b cn')}</div></div>` },

  // 81 · a pitch slide: a short intro, one wide word, a numbered point and two photos
  { id: 'k-show-slide', name: 'Show slide', cat: 'Professional', slots: ['Photo 1', 'Photo 2'], look: lk('#151515', '#ffffff', '#ffffff', 'unbounded', 'grotesk'), art: DK,
    fields: { intro: 'If your brand doesn’t have\na 50-year history', word: 'SHOW', point: '1/ Your team three years ago versus\ntoday. People connect with people', cta: 'Message NORTH and we’ll create an\nemotionally driven strategy for your\nbusiness', page: '[ 04 ]' },
    html: (f, im, b, c, ims = []) => `<div class="k ss"><div class="ss-t"><div class="ss-a">${P(f.intro, 't2')}</div><div class="k-c ss-b">${P(f.word, 'dsp ss-w')}${P(f.point, 't2')}<div class="k-g"></div>${P(f.cta, 't2')}${P(f.page, 't0 rt')}</div></div><div class="ss-p">${ph(ims[0] || im, '', 'grey')}${ph(ims[1] || im, '', 'grey')}</div></div>` },

  // 82 · now booking: a blurred photo, the services and the contact
  { id: 'k-now-booking', name: 'Now booking', cat: 'Professional', look: lk('#8a8a8a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { head: 'NOW\nBOOKING', list: 'ART DIRECTION.\nBRANDING. CAMPAIGNS.\nDIGITAL & PRINT DESIGN.\nEVENT GRAPHIC DESIGN.\nSOCIAL DESIGN.', avail: 'OCT 24 & BEYOND\nAVAILABILITY', hello: 'SAY HELLO\nHELLO@NORTH.STUDIO', name: 'HAUS OF NORTH' },
    html: (f, im, b) => `${img(im, 'grey blurred')}<div class="k-sh nb-sh"></div><div class="k nbk"><div class="k-g"></div><div class="nb-r">${P(f.head, 't5 md')}${P(f.list, 't0 b')}<div class="k-c">${P(f.avail, 't0 b')}${P(f.hello, 't0 b')}</div></div><div class="k-g"></div><div class="k-r e">${P(f.name, 't0 b')}${mk(b)}</div></div>` },

  // 83 · a photography show: dates top right, staggered photos, a quoted title and the partners
  { id: 'k-life-water', name: 'Life on water', cat: 'Event', slots: ['Large', 'Small'], look: lk('#f4f4f2', '#111111', '#111111', 'grotesk', 'grotesk'), art: OB,
    fields: { dates: '06.06 –\n13.06.2026', info: '6th - 13th June 2026\nPrivate view 5th June\n7pm onwards\n\nRoseberry Road Studios,\n28 Roseberry Rd, Bath', side: '‘A life on water’', title: '‘Life\non Water’', about: 'A photography exhibition celebrating the ecology, community and heritage of the river line.\n\nCreated and curated by BA Photography students.', partners: 'NORTH · RIVER LINE · WEST' },
    html: (f, im, b, c, ims = []) => `<div class="k lw"><div class="lw-side">${R(5, () => `<span>${esc(f.side)}</span>`)}</div><div class="lw-m">${P(f.dates, 'dsp lw-d')}<div class="lw-g">${P(f.info, 't0 b lw-i')}<div class="lw-p1">${img(ims[0] || im, 'grey')}</div>${P(f.title, 'dsp md lw-t')}<div class="lw-p2">${img(ims[1] || im, 'grey')}</div>${P(f.about, 't0 lw-ab')}</div><div class="k-r e">${rows(f.partners, 3, 't1 b l lw-pt')}${qr(4)}</div></div></div>` },

  // 84 · a quiet text poster on a dark photo: a small title, a centred verse and three words
  { id: 'k-verse-dark', name: 'Dark verse', cat: 'Editorial', look: lk('#2a201c', '#f1e9e1', '#f1e9e1', 'garamond', 'grotesk'), art: DK,
    fields: { title: 'Machete', verse: 'But how good it is that I found you.\nAnd I look at the world\nas if it were a show.\nWe were lucky with each other —\nand that is what love means.', punch: 'What matters in life\nis that there is love in it!', f1: 'Dive', f2: 'without', f3: 'holding back' },
    html: (f, im) => `${img(im)}<div class="k-sh vd-sh"></div><div class="k vd">${P(f.title, 't3 cn vd-ti')}<div class="k-g vd-g">${P(f.verse, 't3 cn')}${P(f.punch, 't3 b cn vd-p')}</div><div class="k-r e">${P(f.f1, 't4 vd-f')}${P(f.f2, 't4 vd-f')}${P(f.f3, 't4 vd-f')}</div></div>` },

  // 85 · agency services on a warm photo: numbered services, an inset frame and a timeline
  { id: 'k-agency-services', name: 'Video services', cat: 'Professional', slots: ['Background', 'Inset'], look: lk('#2b2118', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { l: 'NORTH AGENCY', r: 'PREMIUM VISUALS', list: '01 · SHORT VIDEOS · (15–60 seconds) for advertising campaigns\n02 · MINI-FILMS AND PRESENTATION VIDEOS · with storytelling and strong selling accents\n03 · LONG-TERM CONTENT · (15–30 videos per month) to promote your brand', t: 'Timelines:', a: 'One video —\n10 business days', b: 'Nine videos —\n30 business days', fl: 'AI CONTENT', fr: 'CREATIVE AGENCY' },
    html: (f, im, b, c, ims = []) => `${img(ims[0] || im)}<div class="k-sh as-sh"></div><div class="k asv"><div class="k-r">${P(f.l, 't0 b')}${P(f.r, 't0 b')}</div><div class="as-l">${list(f.list).map((x) => { const [n, h, s] = x.split(/\s*·\s*/); return `<p class="t1"><b>${esc(n)}</b><br><b>${esc(h || '')}</b><br><span class="mu">${esc(s || '')}</span></p>`; }).join('')}</div><div class="k-g as-g"><div class="as-in">${img(ims[1] || im)}</div></div>${P(f.t, 't1 b cn')}<div class="k-r e as-tl">${P(f.a, 't1')}<i class="as-ar"></i>${P(f.b, 't1 rt')}</div><div class="k-r">${P(f.fl, 't0 b')}${P(f.fr, 't0 b')}</div></div>` },

  // 86 · a photo poster: three small columns on top, a verse in the middle and a two-line punch
  { id: 'k-verse-photo', name: 'Photo verse', cat: 'Editorial', look: lk('#3e4a36', '#ffffff', '#ffffff', 'garamond', 'grotesk'), art: DK,
    fields: { c1: 'The world is a wide field, and we are small in it. We keep walking anyway.', c2: 'The grass remembers every step, and the wind forgets them all by evening.', c3: 'Someone close keeps the light on, and that is enough to find the way.', verse: 'And if beside you is the one\nwho keeps faith with you,\nand her clarity gives you certainty —\nthat is love. Congratulations, friend!', punch: 'Dive in!\nDive in without holding back', l: 'North', r: 'Poster series 2026' },
    html: (f, im) => `${img(im)}<div class="k-sh vp-sh"></div><div class="k vp"><div class="vp-cols">${P(f.c1, 't0')}${P(f.c2, 't0')}${P(f.c3, 't0')}</div><div class="k-g"></div>${P(f.verse, 't4 cn vp-v')}${P(f.punch, 't4 b cn vp-p')}<div class="k-g"></div><div class="k-r">${P(f.l, 't0')}${P(f.r, 't0')}</div></div>` },
];

export const more11dCss = `
.bi-ad[class*=" bi-k-"] .k-w7{display:flex;justify-content:space-between;gap:calc(var(--u)*.8);flex-wrap:wrap}
/* 67 escapism */
.bi-ad[class*=" bi-k-"] .es{gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .es-w{font-size:min(17cqw,13cqh);letter-spacing:-.05em;line-height:.8;font-weight:500;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .es-i{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.6) calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .es-l{display:flex;gap:calc(var(--u)*1)}.bi-ad[class*=" bi-k-"] .es-l sup{font-size:calc(var(--u)*1.3);font-weight:700}
.bi-ad[class*=" bi-k-"] .es-g{display:flex;align-items:center}
.bi-ad[class*=" bi-k-"] .es-ph{position:relative;width:100%;height:min(100%,calc(var(--u)*22));overflow:hidden;background:#123}
.bi-ad[class*=" bi-k-"] .es-d{font-size:min(15cqw,11cqh);letter-spacing:-.06em;line-height:.84;font-weight:500}
.bi-ad[class*=" bi-k-"] .es-v{display:flex;align-items:center;gap:calc(var(--u)*1)}.bi-ad[class*=" bi-k-"] .es-s{width:calc(var(--u)*5)}
/* 68 / 78 summer */
.bi-ad[class*=" bi-k-"] .k.sm{padding:calc(var(--m)*1.3)}
.bi-ad[class*=" bi-k-"] .sm-s{flex:1;background:#f6f4ee;display:flex;flex-direction:column;gap:calc(var(--u)*1.2);padding:calc(var(--u)*1.6);box-shadow:0 calc(var(--u)*1.4) calc(var(--u)*3) rgba(0,0,0,.15);overflow:hidden}
.bi-ad[class*=" bi-k-"] .sm-ph{position:relative;flex:1.6;overflow:hidden;margin:calc(-1*var(--u)*1.6) calc(-1*var(--u)*1.6) 0;background:#4a7a2a}
.bi-ad[class*=" bi-k-"] .sm-ph.k-g{flex:1;margin:0 calc(-1*var(--u)*1.6) calc(-1*var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .sm-w{font-size:min(19cqw,14cqh);letter-spacing:-.04em;line-height:.8;font-weight:500;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .sm-q{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2)}
/* 69 report */
.bi-ad[class*=" bi-k-"] .rp{align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .rp-c{width:min(56%,62cqh);aspect-ratio:1/1.02;background:rgba(246,247,242,.9);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:calc(var(--u)*3);padding:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .rp-l{display:flex;align-items:center;gap:calc(var(--u)*1)}.bi-ad[class*=" bi-k-"] .rp-i{width:calc(var(--u)*2.6)}
.bi-ad[class*=" bi-k-"] .rp-pill{border:1px solid var(--accent);color:var(--accent);border-radius:99px;padding:calc(var(--u)*.3) calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .rp-t{font-size:calc(var(--u)*5.6);line-height:1.02;letter-spacing:-.03em;font-weight:300}
.bi-ad[class*=" bi-k-"] .rp-bar{display:flex;gap:calc(var(--u)*.8)}.bi-ad[class*=" bi-k-"] .rp-bar i{flex:1;height:calc(var(--u)*.5);border-radius:99px;background:color-mix(in srgb,var(--accent) 25%,transparent)}.bi-ad[class*=" bi-k-"] .rp-bar i.on{background:var(--accent)}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .rp-c{width:82%}}
/* 70 magazine */
.bi-ad[class*=" bi-k-"] .mg{gap:calc(var(--u)*1.2);margin:calc(var(--m)*1.2);background:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*4) rgba(0,0,0,.18)}
.bi-ad[class*=" bi-k-"] .mg-t{font-size:min(calc(var(--u)*9),11.2cqw);font-weight:900;letter-spacing:-.07em;line-height:.8;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .mg-r{justify-content:flex-start;align-items:flex-end}.bi-ad[class*=" bi-k-"] .mg-n{font-size:min(calc(var(--u)*9),11cqw);font-weight:900;letter-spacing:-.05em;line-height:.8}
.bi-ad[class*=" bi-k-"] .mg-code{display:flex;flex-direction:column;gap:calc(var(--u)*.4);align-items:flex-start}.bi-ad[class*=" bi-k-"] .mg-bar{width:calc(var(--u)*14);height:calc(var(--u)*3.6)}
.bi-ad[class*=" bi-k-"] .mg-g{display:flex;align-items:center;justify-content:space-between}
.bi-ad[class*=" bi-k-"] .mg-side{writing-mode:vertical-rl;rotate:180deg;max-height:90%}
.bi-ad[class*=" bi-k-"] .mg-line{align-self:center}
/* 71 bloom */
.bi-ad[class*=" bi-k-"] .k.bl{padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .bl-ph{flex:1;position:relative;overflow:hidden;background:#ddd}
.bi-ad[class*=" bi-k-"] .bl-sq{position:absolute;left:24%;top:42%;width:calc(var(--u)*6);aspect-ratio:1;background:var(--bg);z-index:2}
.bi-ad[class*=" bi-k-"] .bl-b{flex:1.3;padding:var(--m);display:flex;flex-direction:column}
.bi-ad[class*=" bi-k-"] .bl-g{display:flex;align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .bl-w{font-size:min(calc(var(--u)*9),13cqw);font-weight:800;letter-spacing:-.04em}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.bl{flex-direction:row}}
/* 72 free growth */
.bi-ad[class*=" bi-k-"] .fg-sh{background:linear-gradient(rgba(20,40,16,.55),rgba(20,40,16,.2) 40%,rgba(20,40,16,.6))}
.bi-ad[class*=" bi-k-"] .fg-i{width:calc(var(--u)*2.6)}
.bi-ad[class*=" bi-k-"] .fg-pill{align-self:center;border:1px solid currentColor;border-radius:99px;padding:calc(var(--u)*.4) calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .fg-t{font-size:min(calc(var(--u)*13),15cqw);text-align:center;font-weight:400;letter-spacing:-.01em;line-height:.9}
.bi-ad[class*=" bi-k-"] .fg-n{max-width:62%;align-self:center}
/* 73 wander */
.bi-ad[class*=" bi-k-"] .wd{padding:12% 10%}
.bi-ad[class*=" bi-k-"] .wd-c{flex:1;background:#e4e2dd;padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*1.4) calc(var(--u)*3) rgba(0,0,0,.25)}
.bi-ad[class*=" bi-k-"] .wd-w{font-size:min(calc(var(--u)*13),17cqw);font-weight:400;letter-spacing:-.05em;line-height:.8;text-align:center}
.bi-ad[class*=" bi-k-"] .wd-w sup{font-size:.2em;vertical-align:2.6em;margin-left:.1em}
.bi-ad[class*=" bi-k-"] .wd-ph{position:relative;overflow:hidden;background:#aaa}
.bi-ad[class*=" bi-k-"] .wd-f1{margin-left:24%}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .wd{padding:5% 26%}}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .wd{padding:16% 8%}}
/* 74 routine */
.bi-ad[class*=" bi-k-"] .ro{border:calc(var(--u)*1.8) solid #0b0b0b;padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .ro-ph{flex:1;position:relative;overflow:hidden;background:#7a8a6a}
.bi-ad[class*=" bi-k-"] .ro-b{flex:1.25;padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .ro-h{font-family:var(--ftv);font-size:min(calc(var(--u)*5.4),7cqw);letter-spacing:-.02em;line-height:1;text-align:center;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .ro-pl{border:1px solid currentColor;border-radius:99px;padding:calc(var(--u)*.3) calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .ro-g{display:flex;align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .ro-t{font-size:min(calc(var(--u)*13),17cqw);font-weight:400;letter-spacing:-.04em;line-height:.82;text-align:center}
.bi-ad[class*=" bi-k-"] .ro-body{max-width:80%;align-self:center}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .ro{flex-direction:row}}
/* 75 place name */
.bi-ad[class*=" bi-k-"] .pn{gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .pn-n{font-size:min(calc(var(--u)*11),12.4cqw);font-weight:800;letter-spacing:-.05em;line-height:.84;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .pn-ph{position:relative;overflow:hidden;margin:calc(var(--u)*2) calc(-1*var(--m)) calc(-1*var(--m));background:#4a5a3a}
.bi-ad[class*=" bi-k-"] p.pn-y{position:absolute;right:2%;left:auto;top:calc(var(--u)*1);z-index:2;font-size:min(calc(var(--u)*14),15cqw);font-weight:900;letter-spacing:-.05em;line-height:1}
.bi-ad[class*=" bi-k-"] p.pn-b{position:absolute;left:var(--m);bottom:22%;z-index:2;max-width:42%}
.bi-ad[class*=" bi-k-"] .pn-ic{position:absolute;left:50%;bottom:calc(var(--u)*2);translate:-50% 0;z-index:2;display:flex;gap:calc(var(--u)*2)}.bi-ad[class*=" bi-k-"] .pn-ic .k-sym{width:calc(var(--u)*3.4)}
/* 76 pixel pieces */
.bi-ad[class*=" bi-k-"] .kpm-grid{position:absolute;left:8%;right:8%;top:4%;height:62%;z-index:2;display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(7,1fr)}
.bi-ad[class*=" bi-k-"] .kpm-grid i.on{background:var(--accent)}
.bi-ad[class*=" bi-k-"] .pm-ast{position:absolute;left:56%;top:34%;font-size:calc(var(--u)*8);color:#111;font-weight:900}
.bi-ad[class*=" bi-k-"] .pm-w{font-size:min(19cqw,15cqh);letter-spacing:-.05em;line-height:.8;font-weight:900;white-space:nowrap;text-align:center}
.bi-ad[class*=" bi-k-"] .pm .k-r.e{justify-content:flex-start;gap:calc(var(--u)*2.4)}
/* 77 staff badges */
.bi-ad[class*=" bi-k-"] .k.ib{flex-direction:row;align-items:flex-start;gap:calc(var(--u)*5);padding:0 calc(var(--m)*1.2)}
.bi-ad[class*=" bi-k-"] .ib-b{flex:1;display:flex;flex-direction:column;align-items:center;height:96%}
.bi-ad[class*=" bi-k-"] .ib-strap{width:calc(var(--u)*4.4);height:30%;background:#1b1b1b;border-radius:0 0 calc(var(--u)*.6) calc(var(--u)*.6)}
.bi-ad[class*=" bi-k-"] .ib-clip{width:calc(var(--u)*3.2);height:calc(var(--u)*7);border:calc(var(--u)*.7) solid #2a2a2a;border-radius:calc(var(--u)*2);margin-top:calc(-1*var(--u)*1)}
.bi-ad[class*=" bi-k-"] .ib-c{flex:1;width:100%;border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*.8);margin-top:calc(-1*var(--u)*1.2);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.12)}
.bi-ad[class*=" bi-k-"] .ib-c.l{background:#e6e5e1}.bi-ad[class*=" bi-k-"] .ib-c.g{background:var(--accent);justify-content:flex-end}
.bi-ad[class*=" bi-k-"] .ib-dots{flex:1;display:grid;grid-template-columns:repeat(8,1fr);gap:calc(var(--u)*.7);align-content:start}
.bi-ad[class*=" bi-k-"] .ib-dots i{aspect-ratio:1;border-radius:50%;background:#d3d2cd}.bi-ad[class*=" bi-k-"] .ib-dots i.on{background:var(--accent)}
.bi-ad[class*=" bi-k-"] .ib-br{margin-top:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .ib-sph{flex:1;align-self:center;aspect-ratio:1;max-width:64%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#555,#111 60%);margin:auto}
/* 79 campaign */
.bi-ad[class*=" bi-k-"] .cp-sh{background:linear-gradient(transparent 40%,rgba(0,0,0,.35))}
.bi-ad[class*=" bi-k-"] .cp-m{display:flex;flex-direction:column;gap:calc(var(--u)*1);align-self:center;width:min(72%,90cqh)}
.bi-ad[class*=" bi-k-"] .cp-n{font-size:min(calc(var(--u)*9),9.6cqw);text-align:center;letter-spacing:-.03em;white-space:nowrap;font-weight:800}
/* 80 established */
.bi-ad[class*=" bi-k-"] .et{align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .et-c{width:min(66%,80cqh);display:flex;flex-direction:column;gap:calc(var(--u)*2.4)}
.bi-ad[class*=" bi-k-"] .et-r{display:flex;justify-content:space-between;padding:0 18%}
/* 81 show slide */
.bi-ad[class*=" bi-k-"] .k.ss{padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .ss-t{flex:1;display:grid;grid-template-columns:38% 1fr;gap:calc(var(--u)*2);padding:var(--m)}
.bi-ad[class*=" bi-k-"] .ss-w{font-size:min(calc(var(--u)*9),10cqw);letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .ss-p{flex:1;display:grid;grid-template-columns:38% 1fr;gap:calc(var(--u)*.6)}
.bi-ad[class*=" bi-k-"] .ss-p .k-ph{height:100%}
/* 82 now booking */
.bi-ad[class*=" bi-k-"] .nb-sh{background:rgba(0,0,0,.3)}
.bi-ad[class*=" bi-k-"] .nb-r{display:grid;grid-template-columns:1fr 1fr 1fr;gap:calc(var(--u)*2);align-items:start}
.bi-ad[class*=" bi-k-"] .nb-r .t5{line-height:.98;letter-spacing:-.01em}
/* 83 life on water */
.bi-ad[class*=" bi-k-"] .k.lw{flex-direction:row;gap:calc(var(--u)*1.4);margin:calc(var(--m)*.8);background:#fff}
.bi-ad[class*=" bi-k-"] .lw-side{display:flex;flex-direction:column;justify-content:space-between;writing-mode:vertical-rl;font-size:calc(var(--u)*1.2);opacity:.7}
.bi-ad[class*=" bi-k-"] .lw-side span{display:block}
.bi-ad[class*=" bi-k-"] .lw-m{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.2);min-width:0}
.bi-ad[class*=" bi-k-"] .lw-d{font-size:min(calc(var(--u)*6),8cqw);letter-spacing:.02em;line-height:1;text-align:right;font-weight:400}
.bi-ad[class*=" bi-k-"] .lw-g{flex:1;display:grid;grid-template-columns:30% 1fr;grid-template-rows:auto 1fr auto auto;gap:calc(var(--u)*1.2) calc(var(--u)*2);min-height:0}
.bi-ad[class*=" bi-k-"] .lw-p1{grid-column:2;grid-row:1 / 3;position:relative;overflow:hidden;background:#aaa}
.bi-ad[class*=" bi-k-"] .lw-i{grid-column:1;grid-row:1}
.bi-ad[class*=" bi-k-"] .lw-t{grid-column:1 / 3;grid-row:3;font-size:min(calc(var(--u)*7),9cqw);letter-spacing:-.04em;line-height:.9;padding-left:10%}
.bi-ad[class*=" bi-k-"] .lw-p2{grid-column:1;grid-row:2;position:relative;overflow:hidden;background:#aaa;align-self:end;height:70%}
.bi-ad[class*=" bi-k-"] .lw-ab{grid-column:2;grid-row:4}
.bi-ad[class*=" bi-k-"] .lw-pt{width:60%}
/* 84 dark verse */
.bi-ad[class*=" bi-k-"] .vd-sh{background:rgba(20,12,8,.45)}
.bi-ad[class*=" bi-k-"] .vd-ti{font-family:var(--fdv)}
.bi-ad[class*=" bi-k-"] .vd-g{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*2.4)}
.bi-ad[class*=" bi-k-"] .vd-g .t3{font-family:var(--fdv);line-height:1.1}.bi-ad[class*=" bi-k-"] .vd-p{font-family:var(--ftv)!important}
.bi-ad[class*=" bi-k-"] .vd-f{font-family:var(--fdv);opacity:.8}
/* 85 video services */
.bi-ad[class*=" bi-k-"] .as-sh{background:linear-gradient(90deg,rgba(0,0,0,.55),transparent 70%)}
.bi-ad[class*=" bi-k-"] .as-l{display:flex;flex-direction:column;gap:calc(var(--u)*1.8);max-width:46%;margin-top:calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .as-g{display:flex;align-items:flex-end;justify-content:flex-end}
.bi-ad[class*=" bi-k-"] .as-in{position:relative;width:34%;aspect-ratio:1.4;overflow:hidden;outline:1px solid rgba(255,255,255,.7);outline-offset:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .as-tl{align-items:center}.bi-ad[class*=" bi-k-"] .as-ar{flex:1;height:1px;background:currentColor;position:relative}
.bi-ad[class*=" bi-k-"] .as-ar::before,.bi-ad[class*=" bi-k-"] .as-ar::after{content:"";position:absolute;top:-4px;border:4px solid transparent}.bi-ad[class*=" bi-k-"] .as-ar::before{left:-2px;border-right-color:currentColor}.bi-ad[class*=" bi-k-"] .as-ar::after{right:-2px;border-left-color:currentColor}
/* 86 photo verse */
.bi-ad[class*=" bi-k-"] .vp-sh{background:linear-gradient(rgba(0,0,0,.35),transparent 30%,transparent 50%,rgba(0,0,0,.45))}
.bi-ad[class*=" bi-k-"] .vp-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .vp-v{font-family:var(--fdv);line-height:1.05;letter-spacing:-.01em}
.bi-ad[class*=" bi-k-"] .vp-p{line-height:1.02;letter-spacing:-.02em}
`;
