// BrandIt: "From my templates", fourth set, part 3 (designs 43–63).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const ARR = (c = '', d = 'M2 10h34M28 3l8 7-8 7') => `<svg class="k-sym ${c}" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const ICO = (d) => `<svg class="k-sym nc-ic" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const CAL = ICO('M3 5h14v12H3zM3 9h14M7 3v4M13 3v4'), CLK = ICO('M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM10 6v4l3 2');

export const more14cTemplates = [
  // 43 · a pale blue sky: a small label, a quiet centred quote and two round buttons
  { id: 'k-soft-quote', name: 'Soft blue quote', cat: 'Minimal', look: lk('#bcd3ec', '#ffffff', '#ffffff', 'tight', 'tight'),
    fields: { top: 'Morning note · 11:28', quote: 'Come to me, all you who are weary and burdened, and I will give you rest.', foot: 'Daily calm' },
    html: (f) => `<i class="n43-bg"></i><div class="k n43">${P(f.top, 't0 cn mu')}<div class="k-g"></div>${P(f.quote, 'cn n43-q')}<div class="k-g"></div><div class="n43-btn"><i>‹</i><i>›</i></div>${P(f.foot, 't0 cn mu')}</div>` },

  // 44 · a frosted card over a blue photo: a small tag, a few lines of text and two small round icons
  { id: 'k-frosted-calm', name: 'Frosted calm', cat: 'Gradient', look: lk('#6f9bd1', '#ffffff', '#ffffff', 'tight', 'tight'), art: OB,
    fields: { tag: 'Psalm 26:3', text: 'You keep him in perfect peace whose mind is stayed on you, because he trusts in you.', foot: 'Christian meditation' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(120,160,215,.35),rgba(60,100,170,.45))"></div><div class="k n44"><div class="k-g"></div><div class="n44-c">${P(f.tag, 't0 n44-tag')}${P(f.text, 'n44-t')}<div class="n44-i"><i>▶</i><i>♡</i></div></div><div class="k-g"></div>${P(f.foot, 't1 b')}</div>` },

  // 45 · a cream card on a rock: a stepped title broken across lines, a small photo and a turned year
  { id: 'k-beauty-stone', name: 'Card on stone', cat: 'Fashion', look: lk('#5b534a', '#141414', '#141414', 'tight', 'grotesk'), art: OB, slots: ['Small photo'],
    fields: { a: 'THE', b: 'BEAUTY', c: 'OF', d: 'IM /', e: 'PERFECT', g: 'ION', n: '07', brand: 'NORTH\nJEWELRY', tag: 'HANDCRAFTED\nWITH LOVE', year: '2027 | 2026' },
    html: (f, im, b, c, ims = []) => `${img(im, '')}<div class="k n45"><div class="n45-c"><div class="k-r">${P(f.a, 'n45-w')}${P(f.n, 't0')}</div>${P(f.b, 'n45-w rt')}<div class="k-r m">${P(f.c, 'n45-w')}${P(f.brand, 't0 b')}${P(f.tag, 't0')}${P(f.d, 'n45-w')}</div>${P(f.e, 'n45-w rt')}${P(f.g, 'n45-w rt')}<div class="k-g"></div><div class="k-r e"><span></span>${ph(ims[0] || im, 'n45-p')}${P(f.year, 't0 n45-y')}</div></div></div>` },

  // 46 · an app tile on white: two small pills, a photo card with a name, a status and an Add member button
  { id: 'k-app-profile', name: 'App profile tile', cat: 'Professional', look: lk('#f7f7f7', '#111111', '#111111', 'grotesk', 'grotesk'), art: OB,
    fields: { a: 'Daily Design Challenge', b: 'Day 6 / 23', name: 'Marline Bettye', status: 'Connecting', user: '@user291057\n23m ago', cta: '+ Add Member', author: '@north_design\nProduct designer' },
    html: (f, im) => `<div class="k n46"><div class="k-r">${P(f.a, 't0 n46-pill')}${P(f.b, 't0 n46-pill')}</div><div class="k-g"></div><div class="n46-c">${img(im, '')}<div class="n46-in">${P(f.name, 'n46-n cn')}${P(f.status, 't0 cn')}<div class="k-g"></div><div class="k-r m">${P(f.user, 't0 b')}${P(f.cta, 't0 b n46-btn')}</div></div></div><div class="k-g"></div>${P(f.author, 't0 cn')}</div>` },

  // 47 · an event card over a blurred landscape: the photo with a sticker, tags, the date and time, a title and an arrow
  { id: 'k-event-blur', name: 'Event card on blur', cat: 'Event', look: lk('#6d8a5a', '#1a1a1a', '#1a1a1a', 'grotesk', 'grotesk', 'mono'), art: OB,
    fields: { sticker: 'Complet', tags: 'INTERNATIONAL\nVIRTUAL\nFREE', date: '20 SEPT. 2026', time: '16:00', title: 'Information session\nabout the camp\nand its support', },
    html: (f, im) => `${img(im, 'n47-bl')}<div class="k n47"><div class="k-g"></div><div class="n47-c"><div class="n47-ph">${img(im, '')}${P(f.sticker, 'n47-st')}<p class="n47-tg">${list(f.tags).map((t) => `<span>${esc(t)}</span>`).join('')}</p></div><div class="n47-d"><div class="k-r m n47-dt">${CAL}${P(f.date, 't0 mono')}${CLK}${P(f.time, 't0 mono')}</div><div class="k-r e">${P(f.title, 'n47-t')}${ARR('n47-ar')}</div></div></div><div class="k-g"></div></div>` },

  // 48 · a white sheet: a title turned on its side, an arch photo, a small mark and notes
  { id: 'k-vertical-impact', name: 'Focus to impact', cat: 'Swiss', look: lk('#ffffff', '#111111', '#111111', 'tight', 'grotesk'), art: LT,
    fields: { head: 'Focus to\nImpact.', note: 'Strategy defines\nthe path.', a: 'Scale your\nimpact', b: 'Built for\nresults' },
    html: (f, im, b) => `<div class="k n48"><div class="n48-v">${P(f.head, 'n48-h')}</div><div class="n48-r">${P(f.a, 't0 rt')}<div class="k-g"></div>${ph(im, 'n48-p', 'grey')}<div class="k-g"></div><div class="k-r e">${mk(b, 'n48-mk')}${P(f.note, 't0 rt')}</div></div></div>` },

  // 49 · stairs into the light: the mark on top, a two-line purpose at the foot and a small line on the right
  { id: 'k-purpose-stairs', name: 'Every move', cat: 'Bold photo', look: lk('#0c0c0c', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { head: 'Every move\nhas a purpose', note: 'Performance starts\nwith clarity', top: 'Strategy · 2026' },
    html: (f, im, b) => `${img(im, 'grey')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,0) 40%,rgba(0,0,0,.65))"></div><div class="k n49"><div class="k-r m">${mk(b, 'n49-mk')}${P(f.top, 't0 rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.head, 'n49-h')}${P(f.note, 't0 rt')}</div></div>` },

  // 50 · a pale card in the middle of the dark, two cards peeking at the sides: a statement, a photo and Learn more
  { id: 'k-statement-card', name: 'Statement card', cat: 'Professional', look: lk('#060606', '#111111', '#111111', 'tight', 'grotesk'), art: OB, slots: ['Left card', 'Right card'],
    fields: { head: 'Pure, whole-form microalgae that preserves the complete nutritional spectrum.', cta: 'Learn More', l: 'the blueprint\nof renewal.', r: 'sea' },
    html: (f, im, b, c, ims = []) => `<div class="k n50"><div class="n50-s n50-l">${img(ims[0] || im, '')}${P(f.l, 't0 n50-st')}</div><div class="n50-c">${P(f.head, 'n50-h')}<div class="n50-p">${img(im, '')}${P(f.cta, 't0 n50-btn')}</div></div><div class="n50-s n50-r">${img(ims[1] || im, '')}${P(f.r, 'n50-sw')}</div></div>` },

  // 51 · a white poster in a black frame: a photo, a big two-word title, a dated rule and a second title on the right
  { id: 'k-solar-term', name: 'Solar term', cat: 'Editorial', look: lk('#0b0b0b', '#111111', '#111111', 'tight', 'grotesk', 'mono'), art: OB,
    fields: { top: 'NORTH\nDESIGN', note: 'Twenty-four solar terms\nspring rain brings the grain', a: 'Grain\nRain', date: '04.19.2026', b: 'The 6th\nSolar Term', side: 'THE 6TH\nSOLAR TERM\n( 谷 · 雨 )', m1: 'The continuous spring rain is in the main', m2: 'Grain rain is the sixth solar term of the year', foot: 'Copyright © North Design' },
    html: (f, im) => `<div class="k n51">${P(f.top, 't0 rt n51-top')}<div class="n51-p">${ph(im, 'n51-ph')}<div class="n51-b">${P(f.note, 't0 n51-it')}<div class="k-r e">${P(f.a, 'n51-t')}${P(f.side, 't0 b rt')}</div><div class="n51-rule">${P(f.date, 't0 mono')}</div><div class="k-g"></div>${P(f.b, 'n51-t rt')}<div class="k-r e">${P(f.m1, 't0 n51-m')}${P(f.m2, 't0 n51-m rt')}</div></div></div>${P(f.foot, 't0 n51-ft')}</div>` },

  // 52 · a hooded figure in the dark with small frosted widgets floating around: time, a number, sessions and a photo
  { id: 'k-floating-widgets', name: 'Floating widgets', cat: 'Sport', look: lk('#0a0a0a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK, slots: ['Widget photo'],
    fields: { time: '09:52\nPM', a: 'Season\nprogress 64%', n: '55.6', nb: 'km this week', s: '15 sessions', sb: 'completed this month', c: 'Morning run' },
    html: (f, im, b, c, ims = []) => `${img(im, '')}<div class="k n52"><div class="n52-w n52-a">${P(f.a, 't0')}</div><div class="n52-w n52-b">${P(f.time, 't1 b')}</div><div class="n52-w n52-ph">${img(ims[0] || im, '')}</div><div class="n52-w n52-c">${P(f.n, 'n52-n')}${P(f.nb, 't0')}</div><div class="n52-w n52-d">${P(f.s, 't1 b')}${P(f.sb, 't0')}<i class="n52-dots"></i></div><div class="n52-w n52-e">${P(f.c, 't0')}</div></div>` },

  // 53 · a staff badge on a lanyard: a white card with a portrait and name in front of a black card with the brand
  { id: 'k-lanyard-badge', name: 'Lanyard badge', cat: 'Brand identity', look: lk('#c9c9c9', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { word: 'Lifemark', name: 'Constance\nKelly', role: 'Data Analyst', id: 'ID #000761' },
    html: (f, im) => `<div class="k n53"><i class="n53-strap"></i><div class="n53-back">${P(f.word, 'n53-w')}</div><div class="n53-f"><i class="n53-hole"></i>${ph(im, 'n53-p')}${P(f.name, 't3')}<div class="k-g"></div><div class="k-r e">${P(f.role, 't0')}${P(f.id, 't0 rt')}</div></div></div>` },

  // 54 · a case study cover over a blue action photo: labels on top, a headline, a paragraph and small side labels
  { id: 'k-case-cover', name: 'Case study cover', cat: 'Professional', look: lk('#1f4fc9', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { a: 'Case\nStudy', b: 'Performance\nWellness Brand', c: '2026', head: 'Performance is not pressure. It is a rhythm', body: 'Rion is a performance wellness brand created for people who move with intention, balancing training, recovery and everyday rituals.', l: 'Case Study', l2: 'Research\nBrand Identity\nLogo Design\nVisual System', r: 'Project Time\n2026', loc: 'Location\nUSA' },
    html: (f, im, b) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(20,60,200,.45),rgba(20,60,200,.15) 50%,rgba(10,30,120,.5))"></div><div class="k n54"><div class="k-r">${P(f.a, 't0')}${P(f.b, 't0')}${P(f.c, 't0')}${mk(b, 'n54-mk')}</div><div class="k-r">${P(f.head, 'n54-h')}${P(f.body, 't0 n54-b')}</div><div class="k-g"></div><div class="k-r">${P(f.l, 't0')}${P(f.r, 't0 rt')}</div><div class="k-g"></div><div class="k-r e"><div class="k-c">${P(f.l2, 't0')}${P(f.loc, 't0')}</div><p class="n54-ic"><i>↗</i><i>✦</i><i>◎</i></p></div></div>` },

  // 55 · a portfolio wall on black: a title and a subtitle over a grid of photo tiles and small statements
  { id: 'k-portfolio-wall', name: 'Portfolio wall', cat: 'Brand identity', look: lk('#000000', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK, slots: ['Tile 2', 'Tile 3', 'Tile 4', 'Tile 5'],
    fields: { head: 'RED MARKETING SPACE', sub: 'INJECTING BOLD VISIONS INTO REALITY', t1: 'Positive and negative\nspace in architecture', t2: 'Sustainable investment\ntrends for 2026', t3: 'From project\nmanagement to\nimpactful results', t4: 'Market analysis\nfor smart decisions', foot: 'All Rights Reserved © 2026' },
    html: (f, im, b, c, ims = []) => { const p = (i) => ims[i] || im; const T = (t) => `<div class="n55-t n55-w">${P(t, 't0')}</div>`; return `<div class="k n55">${P(f.head, 'n55-h cn')}${P(f.sub, 't0 cn')}<div class="n55-g"><div class="n55-t">${img(p(0), 'grey')}</div><div class="n55-t">${img(im, 'grey')}</div>${T(f.t1)}${T(f.t2)}<div class="n55-t">${img(p(1), 'grey')}</div><div class="n55-t">${img(p(2), 'grey')}</div><div class="n55-t">${img(p(3), 'grey')}</div>${T(f.t3)}<div class="n55-t n55-w n55-mk">${mk(b, '')}</div>${T(f.t4)}<div class="n55-t">${img(p(0), 'grey')}</div><div class="n55-t">${img(p(2), 'grey')}</div></div>${P(f.foot, 't0 cn mu')}</div>`; } },

  // 56 · a black invoice card under a glowing wave: the mark, a big INVOICE title, the details and the brand
  { id: 'k-wave-invoice', name: 'Wave invoice', cat: 'Documents', look: lk('#0e0e0e', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'mono'),
    fields: { no: 'INV-0032', head: 'INVOICE', from: 'FROM\nSofi Wagner\nRiver St. 22\nPrague', to: 'BILL TO\nAnna Morales\nGarden St. 4\nBerlin', dates: 'ISSUED · Apr 2, 2026\nDUE · May 2, 2026', items: 'Logo · 1 · $1,000 · $1,000\nWebsite design · 1 · $2,500 · $2,500\nDevelopment · 1 · $4,500 · $4,500', tot: 'Subtotal · $8,000\nTax 10% · $800\nTotal · $8,800', brand: 'north' },
    html: (f, im, b) => `<i class="n56-bg"></i><div class="k n56"><div class="n56-c"><i class="n56-wave"></i><div class="n56-in"><div class="k-r e">${mk(b, 'n56-mk')}${P(f.no, 't0')}</div>${P(f.head, 'n56-h')}<div class="k-r">${P(f.from, 't0')}${P(f.to, 't0')}${rows(f.dates, 2, 't0')}</div>${rows(f.items, 4, 't0 ln')}${rows(f.tot, 2, 't0 n56-tot')}</div></div>${P(f.brand, 'n56-br cn')}</div>` },

  // 57 · a black quotation sheet on grey: the studio, QUOTE and a number on top, columns, the table and the terms
  { id: 'k-quote-sheet', name: 'Quote sheet', cat: 'Documents', look: lk('#b0b0b0', '#ffffff', '#ffffff', 'tight', 'tight', 'mono'),
    fields: { a: 'LAYOUTS©', b: 'QUOTE', c: '0001', meta: 'Quote Date · [01.01.2026]\nAccount No. · [Client Account No.]\nClient · [Client Name]\nProject · [Project Name]', addr: 'Address · [Address Line 1]\n · [Address Line 2]\n · [City]', items: 'Line Item 01 · 000.00 · 1 · 0,000.00\nLine Item 02 · 000.00 · 1 · 0,000.00', tot: 'Subtotal · 0,000.00\nTax (20%) · 000.00\nTotal · 0,000.00', terms: 'Valid for 30 days upon acceptance of quote. For questions concerning this quote please get in touch using the details below.' },
    html: (f) => `<div class="k n57"><div class="n57-s"><div class="k-r">${P(f.a, 'n57-h')}${P(f.b, 'n57-h')}${P(f.c, 'n57-h')}</div><i class="k-hr"></i><div class="k-r">${rows(f.meta, 2, 't0 l')}${rows(f.addr, 2, 't0 l')}</div><i class="k-hr"></i>${rows(f.items, 4, 't0')}<div class="k-g"></div>${rows(f.tot, 2, 't0 n57-tot')}<i class="k-hr"></i>${P(f.terms, 't0 n57-t')}</div></div>` },

  // 58 · a white poster in a blue frame: tiny notes, a title split to both sides on two lines and a photo below
  { id: 'k-split-frame', name: 'Split title frame', cat: 'Editorial', look: lk('#0a1cff', '#111111', '#111111', 'black', 'grotesk'), art: OB,
    fields: { notes: 'Art 1/50\nPoster Series\nThe Scream Of The Sheep', a: 'The', b: 'Scream', c: 'Of', d: 'The', e: 'Sheep', date: '/ date\n2026', by: '/ design\nNorth Studio' },
    html: (f, im) => `<div class="k n58"><div class="n58-s"><i class="n58-dot"></i><div class="k-g"></div><div class="k-r">${P(f.notes, 't0')}${P(f.date, 't0')}${P(f.by, 't0 rt')}</div><div class="k-r e">${P(f.a, 'n58-w')}${P(f.b, 'n58-w rt')}</div><div class="k-r">${P(f.c + '  ' + f.d, 'n58-w')}${P(f.e, 'n58-w rt')}</div>${ph(im, 'n58-p')}</div></div>` },

  // 59 · a landing tile: the mark and a name, a photo, a lime block with a big percentage and a short line
  { id: 'k-lime-stat', name: 'Lime stat tile', cat: 'Data & stats', look: lk('#f2f2f0', '#111111', '#d8ff1f', 'grotesk', 'grotesk'), art: OB,
    fields: { name: 'Dronex', n: '85%', nl: 'Client Satisfaction', nb: 'Trusted by agronomists and land owners who track every field from the air.', foot: 'Smarter spreading.\nBetter yields.' },
    html: (f, im, b) => `<div class="k n59"><div class="n59-st">${P(f.n, 'n59-n')}${P(f.nl, 't0 b')}<div class="k-g"></div>${P(f.nb, 't0')}</div>${ph(im, 'n59-p')}<div class="k-r e"><div class="k-r m">${mk(b, 'n59-mk')}${P(f.name, 'n59-nm')}</div>${P(f.foot, 't0 rt')}</div></div>` },

  // 60 · an athlete in cool blue light: the mark, a three-line promise at the foot and a row of small icons
  { id: 'k-athlete-brand', name: 'Disciplined athletes', cat: 'Sport', look: lk('#3a4f73', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { head: 'Built For\nDisciplined\nAthletes', note: 'Training accessories for athletes who value discipline.' },
    html: (f, im, b) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(40,60,100,.35),rgba(30,45,80,.1) 45%,rgba(20,30,60,.7))"></div><div class="k n60">${mk(b, 'n60-mk')}<div class="k-g"></div>${P(f.head, 'n60-h')}${P(f.note, 't0 n60-n')}<p class="n60-ic"><i>♡</i><i>◯</i><i>➤</i><i class="r">❒</i></p></div>` },

  // 61 · one huge number on cool blue: a short line under it and a brand note on the right
  { id: 'k-big-30k', name: 'Big 30K', cat: 'Data & stats', look: lk('#3c557f', '#ffffff', '#ffffff', 'tight', 'grotesk'),
    fields: { n: '30K', a: 'Of athletes\ntrust AERO', b: 'AERO for\ntheir training' },
    html: (f, im, b) => `<i class="n61-bg"></i><div class="k n61">${P(f.n, 'n61-n')}<div class="k-r">${P(f.a, 't1')}${P(f.b, 't1 rt')}</div><div class="k-g"></div><div class="k-r e">${mk(b, 'n61-mk')}<p class="n60-ic"><i>♡</i><i>◯</i><i>➤</i></p></div></div>` },

  // 62 · a black-and-white film card: a label, THANK YOU FOR WATCHING in the middle, a photo and small credits
  { id: 'k-film-thanks', name: 'Thank you for watching', cat: 'Editorial', look: lk('#0f0f0f', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { top: 'NORTH CINEMA CLUB', head: 'THANK YOU\nFOR WATCHING', a: 'Screened 12.11.2026', b: 'See you next Friday' },
    html: (f, im) => `<div class="k n62">${P(f.top, 't0 cn')}<div class="k-g"></div>${P(f.head, 'n62-h cn')}<div class="k-g"></div>${ph(im, 'n62-p', 'grey')}<div class="k-r">${P(f.a, 't0')}${P(f.b, 't0 rt')}</div></div>` },

  // 63 · a dark portrait: a thin big title low on the right and a few small credits
  { id: 'k-off-grid', name: 'Off-grid portrait', cat: 'Bold photo', look: lk('#111111', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { top: 'Visual story\nby North Studio', word: 'Off-Grid', cr: 'Design Studio\nCurated by North' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.6))"></div><div class="k n63">${P(f.top, 't0 rt')}<div class="k-g"></div>${P(f.word, 'n63-w rt')}${P(f.cr, 't0 rt')}</div>` },
];

export const more14cCss = css(`
& .nc-ic{width:min(3cqw,2.2cqh);height:auto}
& .n43-bg{position:absolute;inset:0;z-index:1;background:radial-gradient(60% 30% at 30% 85%,rgba(255,255,255,.75),transparent 70%),radial-gradient(50% 25% at 80% 90%,rgba(255,255,255,.6),transparent 70%),linear-gradient(180deg,#8fb3dd,#c9dcf1 70%,#e9f1fa)}
& .n43-q{font-size:min(5cqw,3.7cqh);line-height:1.25;max-width:72%;align-self:center;font-weight:500}
& .n43-btn{display:flex;justify-content:center;gap:calc(var(--u)*1.4)}
& .n43-btn i{width:min(6cqw,4.4cqh);aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.35);display:grid;place-items:center;font-style:normal;font-size:min(3cqw,2.2cqh)}
& .n44{align-items:center}
& .n44-c{width:min(74cqw,56cqh);padding:calc(var(--u)*3);border-radius:calc(var(--u)*3);background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);display:flex;flex-direction:column;gap:calc(var(--u)*1.8)}
& .n44-tag{align-self:flex-start;padding:.3em .8em;border-radius:99px;background:rgba(255,255,255,.35)}
& .n44-t{font-size:min(4.6cqw,3.4cqh);line-height:1.2;font-weight:500}
& .n44-i{display:flex;gap:calc(var(--u)*1.2)}
& .n44-i i{width:min(6cqw,4.4cqh);aspect-ratio:1;border-radius:50%;background:rgba(20,40,80,.55);display:grid;place-items:center;font-style:normal;font-size:min(2.4cqw,1.8cqh)}
& .n44 > .t1{align-self:flex-start}
& .n45{justify-content:center;padding:6% 8% 6% 24%}
& .n45-c{flex:1;max-height:78%;background:#f6f2ea;color:#141414;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:0;box-shadow:0 calc(var(--u)*3) calc(var(--u)*6) rgba(0,0,0,.3)}
& .n45-w{font-size:min(8.6cqw,6.2cqh);font-weight:500;letter-spacing:-.04em;line-height:.9}
& .n45-p{width:34%;aspect-ratio:1;flex:none}
& .n45-y{writing-mode:vertical-rl}
& .n46-pill{padding:.45em 1em;border-radius:99px;border:1px solid rgba(0,0,0,.15);background:#fff}
& .n46-c{position:relative;align-self:center;width:min(62cqw,46cqh);aspect-ratio:3/4;border-radius:calc(var(--u)*3.4);overflow:hidden;box-shadow:0 calc(var(--u)*3) calc(var(--u)*6) rgba(0,0,0,.18)}
& .n46-in{position:absolute;inset:0;z-index:3;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;color:#fff;background:linear-gradient(180deg,rgba(0,0,0,.25),transparent 35%,transparent 70%,rgba(0,0,0,.35))}
& .n46-n{font-size:min(5cqw,3.7cqh);font-weight:500;letter-spacing:-.02em}
& .n46-btn{padding:.5em 1em;border-radius:99px;background:#fff;color:#111}
& .n47-bl{filter:blur(calc(var(--u)*2.2)) saturate(1.1);scale:1.15}
& .n47{align-items:center}
& .n47-c{width:min(66cqw,48cqh);border-radius:calc(var(--u)*2.6);overflow:hidden;background:#f5f2ea;box-shadow:0 calc(var(--u)*4) calc(var(--u)*8) rgba(0,0,0,.3)}
& .n47-ph{position:relative;height:min(34cqw,25cqh);overflow:hidden}
& .n47-st{position:absolute;z-index:3;right:8%;top:14%;rotate:-8deg;padding:.25em .8em;border-radius:99px;background:#dfe6ff;border:max(2px,calc(var(--u)*.35)) solid #111;font-weight:700;font-size:min(3.2cqw,2.4cqh)}
& .n47-tg{position:absolute;z-index:3;left:6%;bottom:6%;display:flex;gap:calc(var(--u)*.8)}
& .n47-tg span{background:#fff;padding:.25em .6em;font-family:var(--fmv);font-size:min(1.6cqw,1.2cqh);border-radius:calc(var(--u)*.4)}
& .n47-d{padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
& .n47-dt{justify-content:flex-start;gap:calc(var(--u)*1)}
& .n47-t{font-size:min(3.8cqw,2.8cqh);line-height:1.15}
& .n47-ar{width:min(5cqw,3.6cqh);height:auto;flex:none}
& .n48{flex-direction:row;gap:calc(var(--u)*2)}
& .n48-v{display:flex;align-items:flex-end;flex:0 0 auto}
& .n48-h{writing-mode:vertical-rl;rotate:180deg;font-size:min(15cqw,11cqh);font-weight:500;letter-spacing:-.05em;line-height:.88}
& .n48-r{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.6);min-width:0}
& .n48-p{flex:0 0 52%;border-radius:999px 999px 0 0}
& .n48-mk{font-size:min(4.4cqw,3.2cqh)}
& .n49-mk{font-size:min(4.4cqw,3.2cqh)}
& .n49-h{font-size:min(8.4cqw,6.2cqh);font-weight:500;letter-spacing:-.04em;line-height:.96}
& .n50{flex-direction:row;align-items:center;justify-content:center;gap:calc(var(--u)*2.4);padding:0}
& .n50-s{position:relative;flex:0 0 18%;height:72%;border-radius:calc(var(--u)*2.4);overflow:hidden;opacity:.85}
& .n50-st{position:absolute;z-index:3;left:8%;top:8%;color:#fff;padding:.4em .6em;border-radius:calc(var(--u)*.8);background:rgba(255,255,255,.2)}
& .n50-sw{position:absolute;z-index:3;left:12%;top:40%;color:rgba(255,255,255,.8);font-size:min(6cqw,4.4cqh)}
& .n50-c{flex:0 0 54%;height:82%;border-radius:calc(var(--u)*2.4);overflow:hidden;background:#eef5f8;display:flex;flex-direction:column}
& .n50-h{padding:calc(var(--u)*3) calc(var(--u)*2.6);font-size:min(5.4cqw,4cqh);font-weight:500;letter-spacing:-.03em;line-height:1}
& .n50-p{position:relative;flex:1;min-height:0;overflow:hidden}
& .n50-btn{position:absolute;z-index:3;left:50%;bottom:10%;translate:-50% 0;padding:.5em 1.4em;border-radius:99px;background:rgba(255,255,255,.35);color:#fff;border:1px solid rgba(255,255,255,.6);white-space:nowrap}
& .n51{padding:min(7cqw,5cqh);gap:calc(var(--u)*1.2);color:#fff}
& .n51-top{opacity:.7}
& .n51-p{flex:1;min-height:0;background:#fff;color:#111;display:flex;flex-direction:column}
& .n51-ph{flex:0 0 36%}
& .n51-b{flex:1;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);min-height:0}
& .n51-it{font-style:italic}
& .n51-t{font-size:min(10cqw,7.4cqh);font-weight:500;letter-spacing:-.04em;line-height:.9}
& .n51-rule{border-top:max(1px,calc(var(--u)*.2)) solid #111;padding-top:calc(var(--u)*.8);text-align:right;font-style:italic}
& .n51-m{max-width:44%}
& .n51-ft{opacity:.6}
& .n52-w{position:absolute;z-index:6;padding:calc(var(--u)*1.6);border-radius:calc(var(--u)*2);background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;display:flex;flex-direction:column;gap:calc(var(--u)*.6);overflow:hidden}
& .n52-a{left:12%;top:16%;width:18%}
& .n52-b{left:34%;top:18%;width:12%}
& .n52-ph{right:12%;top:30%;width:18%;height:14%;padding:0}
& .n52-c{right:8%;top:52%;width:16%}
& .n52-d{left:52%;top:68%;width:20%}
& .n52-e{left:10%;top:56%;width:16%}
& .n52-n{font-size:min(5.4cqw,4cqh);font-weight:600}
& .n52-dots{display:block;height:calc(var(--u)*3);background:radial-gradient(circle,#fff 0 30%,transparent 35%) 0 0/calc(var(--u)*1.4) calc(var(--u)*1.4);opacity:.8}
& .n53{align-items:center;justify-content:flex-start;padding-top:0}
& .n53-strap{display:block;width:min(5cqw,3.6cqh);height:22%;background:#111;flex:none}
& .n53-back{position:absolute;left:12%;top:30%;width:46%;height:50%;background:#111;color:#fff;rotate:12deg;border-radius:calc(var(--u)*1.6);display:flex;align-items:center;justify-content:flex-start;padding-left:calc(var(--u)*1.4);z-index:1}
& .n53-w{writing-mode:vertical-rl;rotate:180deg;font-size:min(9cqw,6.6cqh);font-weight:700;letter-spacing:-.03em}
& .n53-f{position:relative;z-index:2;width:min(48cqw,36cqh);aspect-ratio:2/3;background:#f6f6f6;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*3) calc(var(--u)*6) rgba(0,0,0,.25);margin-top:calc(var(--u)*-1)}
& .n53-hole{display:block;align-self:center;width:24%;height:calc(var(--u)*1.2);border-radius:99px;background:#bbb}
& .n53-p{flex:0 0 52%;border-radius:calc(var(--u)*.8)}
& .n54-mk{font-size:min(3.8cqw,2.8cqh)}
& .n54-h{font-size:min(6.4cqw,4.8cqh);letter-spacing:-.04em;line-height:1;max-width:58%}
& .n54-b{max-width:34%}
& .n54-ic{display:flex;flex-direction:column;gap:calc(var(--u)*.8)}
& .n54-ic i{width:min(5cqw,3.6cqh);aspect-ratio:1;border-radius:50%;background:#fff;color:#1f4fc9;display:grid;place-items:center;font-style:normal;font-size:min(2.4cqw,1.8cqh)}
& .n55{gap:calc(var(--u)*1.2)}
& .n55-h{font-size:min(5cqw,3.6cqh);font-weight:700;letter-spacing:-.02em;margin-top:calc(var(--u)*2)}
& .n55-g{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:1fr;gap:calc(var(--u)*1);margin:calc(var(--u)*2) 6%}
& .n55-t{position:relative;overflow:hidden;background:#1a1a1a}
& .n55-w{background:#f2f2f2;color:#111;padding:calc(var(--u)*1.2);display:flex;align-items:flex-end}
& .n55-mk{justify-content:center;align-items:center;font-size:min(6cqw,4.4cqh)}
& .n56-bg{position:absolute;inset:0;z-index:1;background:#191919}
& .n56{align-items:center;justify-content:center;gap:calc(var(--u)*3)}
& .n56-c{position:relative;width:min(76cqw,56cqh);border-radius:calc(var(--u)*2);overflow:hidden;background:#000;flex:0 1 auto}
& .n56-wave{display:block;height:min(14cqw,10cqh);background:radial-gradient(120% 140% at 70% 140%,transparent 55%,#ff5a3a 60%,#3a5cff 70%,transparent 80%)}
& .n56-in{padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.8)}
& .n56-mk{font-size:min(4cqw,3cqh)}
& .n56-h{font-size:min(8cqw,6cqh);font-weight:800;letter-spacing:-.03em;line-height:.9}
& .n56-tot{max-width:50%;align-self:flex-end}
& .n56-br{font-size:min(5cqw,3.6cqh);font-weight:700;letter-spacing:-.03em}
& .n57{align-items:center;justify-content:center}
& .n57-s{width:min(78cqw,62cqh);height:78%;background:#0b0b0b;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .n57-h{font-size:min(4.4cqw,3.2cqh);font-weight:500}
& .n57-tot{max-width:48%;align-self:flex-end}
& .n57-t{max-width:70%}
& .n58{padding:min(6cqw,4.4cqh)}
& .n58-s{flex:1;background:#fff;color:#111;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);min-height:0}
& .n58-dot{display:block;align-self:center;width:calc(var(--u)*.8);height:calc(var(--u)*.8);background:#111}
& .n58-w{font-size:min(8cqw,6cqh);font-weight:800;letter-spacing:-.03em;line-height:.86;white-space:pre}
& .n58-p{flex:0 0 40%}
& .n59{gap:calc(var(--u)*1.6)}
& .n59-st{background:var(--accent);padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*.8);flex:0 0 30%}
& .n59-n{font-size:min(14cqw,10cqh);font-weight:600;letter-spacing:-.05em;line-height:.9}
& .n59-p{flex:1;min-height:0}
& .n59-mk{font-size:min(5cqw,3.6cqh)}
& .n59-nm{font-size:min(6cqw,4.4cqh);font-weight:500;letter-spacing:-.03em}
& .n60-mk{font-size:min(6cqw,4.4cqh);align-self:flex-start}
& .n60-h{font-size:min(10cqw,7.4cqh);font-weight:500;letter-spacing:-.04em;line-height:.92}
& .n60-n{max-width:56%;opacity:.85}
& .n60-ic{display:flex;gap:calc(var(--u)*2);font-size:min(3cqw,2.2cqh)}
& .n60-ic i{font-style:normal}.bi-ad[class*=" bi-k-"] .n60-ic .r{margin-left:auto}
& .n61-bg{position:absolute;inset:0;z-index:1;background:radial-gradient(80% 60% at 70% 20%,#6d87b8,transparent 70%),linear-gradient(180deg,#4a6491,#2c3f63)}
& .n61-n{font-size:min(36cqw,26cqh);font-weight:500;letter-spacing:-.07em;line-height:.8}
& .n61-mk{font-size:min(5cqw,3.6cqh)}
& .n62-h{font-size:min(8.6cqw,6.4cqh);font-weight:500;letter-spacing:-.03em;line-height:.94}
& .n62-p{flex:0 0 44%;margin:0 calc(var(--m)*-.4)}
& .n63-w{font-size:min(15cqw,11cqh);font-weight:300;letter-spacing:-.05em;line-height:.9}
`);
