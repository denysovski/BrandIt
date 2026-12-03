// BrandIt: "From my templates", fourth set, part 1 (designs 1–21). Flow layouts like the other kit sets,
// so portrait, square, story and landscape all hold. Each text is one layer; photos are their own layers.
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const ARR = (c = '', d = 'M2 10h34M28 3l8 7-8 7') => `<svg class="k-sym ${c}" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const DIAG = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4l12 12M16 6v10H6"/></svg>`;
const pills = (s, c = '') => `<p class="n-pills ${c}">${list(s).map((w) => `<span>${esc(w)}</span>`).join('')}</p>`;

export const more14aTemplates = [
  // 1 · a book cover: a small stacked wordmark, the author and the title low on the page, a photo band at the foot
  { id: 'k-book-cover', name: 'Book cover', cat: 'Editorial', look: lk('#ffffff', '#111111', '#111111', 'black', 'grotesk'), art: LT,
    fields: { word: 'north\npress', author: 'Theresa Möller', title: 'Far out there' },
    html: (f, im) => `<div class="k n01">${P(f.word, 'dsp n01-w')}<div class="k-g"></div>${P(f.author, 'n01-a')}${P(f.title, 'n01-a')}${ph(im, 'n01-p')}</div>` },

  // 2 · a jewellery poster: four big words stepping left and right, a small number, a line of copy and a small photo
  { id: 'k-day-night', name: 'Day to night', cat: 'Fashion', look: lk('#f3efe7', '#141414', '#141414', 'tight', 'grotesk'), art: OB,
    fields: { a: 'FROM', n: '05', b: 'DAY', c: 'TO', tag: 'HANDCRAFTED\nWITH LOVE', d: 'NIGHT', body: 'You need more than a collection to keep your style alive from morning to night. Pieces made to be worn every day.', brand: 'NORTH JEWELRY' },
    html: (f, im) => `<div class="k n02"><div class="k-r">${P(f.a, 'dsp n02-h')}${P(f.n, 't0 n02-n')}</div>${P(f.b, 'dsp n02-h rt')}<div class="k-r e">${P(f.c, 'dsp n02-h')}${P(f.tag, 't0 up n02-tag')}</div>${P(f.d, 'dsp n02-h')}<div class="k-g"></div><div class="k-r e"><div class="k-c n02-l">${P(f.body, 't0')}${P(f.brand, 't0 b up')}</div>${ph(im, 'n02-p')}</div></div>` },

  // 3 · an athlete in hard light under a grid of cyan dots, small serif notes in the corners and a caption box
  { id: 'k-signal-grid', name: 'Signal grid', cat: 'Sport', look: lk('#071017', '#7ff2e4', '#7ff2e4', 'serif', 'grotesk', 'mono'), art: DK,
    fields: { top: 'Age / Club\n23 YRS\n(North Union)', rate: 'Rating\n★★★★★ (5.0)', label: 'Contract window', date: 'Jun 2027', cap: 'Signal — a concept identity for an AI sports intelligence platform built for clubs, teams and performance departments.', foot: 'North Studio: Branding 2026' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,8,14,.55),rgba(0,8,14,.15) 40%,rgba(0,8,14,.6))"></div><i class="n03-dots"></i><div class="k n03">${P(f.top, 'n03-s')}<div class="k-g"></div>${P(f.rate, 't1 n03-m rt')}<div class="k-g"></div>${P(f.label, 't0 n03-m')}${P(f.date, 'n03-d')}<div class="k-r e">${P(f.foot, 't1 n03-s')}${P(f.cap, 't0 n03-box')}</div></div>` },

  // 4 · a calm house: a mark and a line of labels, a big photo, an uppercase statement on black
  { id: 'k-slow-living', name: 'Slow living', cat: 'Professional', look: lk('#0d0d0d', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { meta: 'North Studio · Architecture · 2026', head: 'Spaces created\nfor a slower and\nmore intentional\nlifestyle.', body: 'Where architecture meets calm,\nspace and nature.', cta: 'north.studio' },
    html: (f, im, b) => `<div class="k n04"><div class="k-r m">${mk(b, 'n04-mk')}${P(f.meta, 't0 rt mu')}</div>${ph(im, 'n04-p')}${P(f.head, 'up md n04-h')}<div class="k-r e">${P(f.body, 't0 mu')}${P(f.cta, 't0 rt')}</div></div>` },

  // 5 · a white poster: a justified block of uppercase words on top, a small column and a big starred number at the foot
  { id: 'k-journey-number', name: 'Journey number', cat: 'Swiss', look: lk('#f5f5f3', '#111111', '#111111', 'tight', 'tight'),
    fields: { head: 'A journey across cultures and innovations', small: 'Exhibition 2026\nHall 4, North Pavilion\nOpen daily 10–18', num: '*72' },
    html: (f) => `<div class="k n05">${P(f.head, 'up n05-h')}<div class="k-g"></div><div class="k-r e">${P(f.small, 't0')}${P(f.num, 'n05-n')}</div></div>` },

  // 6 · a leaf in close-up: a statement, three quoted words in outlined pills, and an answer in the corner
  { id: 'k-pill-words', name: 'Words in pills', cat: 'Bold photo', look: lk('#2b3a22', '#ffffff', '#ffffff', 'tight', 'tight'), art: OB,
    fields: { head: 'And yes,\nbrands can market\nclothing as:', words: '“SUSTAINABLE”\n“CONSCIOUS”\n“NATURAL”', tail: 'while still using\nsynthetic materials.' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.05) 55%,rgba(0,0,0,.35))"></div><div class="k n06">${P(f.head, 'n06-h')}${pills(f.words, 'n06-pl')}<div class="k-g"></div>${P(f.tail, 'n06-h rt')}</div>` },

  // 7 · an olive card: APPLY, a word, a photo pill and two more words, a site in big type and a short note
  { id: 'k-apply-card', name: 'Apply card', cat: 'Professional', look: lk('#5e6340', '#f2efe2', '#f2efe2', 'tight', 'tight'), art: LT,
    fields: { top: 'Open call · Autumn 2026', a: 'APPLY', b: 'GROW', c: 'WITH US', site: 'NORTH.XYZ', body: 'A twelve week programme for young studios that want to grow with care.' },
    html: (f, im) => `<div class="k n07">${P(f.top, 't0 cn mu')}<div class="k-g"></div>${P(f.a, 'dsp cn n07-a')}<div class="n07-r">${P(f.b, 'dsp n07-s')}${ph(im, 'n07-p')}${P(f.c, 'dsp n07-s')}</div>${P(f.site, 'dsp cn n07-a')}<div class="k-g"></div>${P(f.body, 't0 cn n07-b')}</div>` },

  // 8 · a club night on deep green: a stacked line-up, a giant day number and small columns at the foot
  { id: 'k-club-eleven', name: 'Club eleven', cat: 'Music', look: lk('#25352a', '#f1eedf', '#f1eedf', 'tight', 'tight'),
    fields: { top: 'Digital Afterhours Agency', head: '11 JUN 26\nGLOW\nDREAMPOP\nCLUB NORTH', n: '11', dj: 'DJ NIGHTROW', a: 'Doors 22:00\nUntil late', b: 'North Hall\nRiver St. 4', c: 'SU12.06.26' },
    html: (f) => `<div class="k n08">${P(f.top, 't0 rt mu')}<div class="k-g"></div><div class="k-r e">${P(f.head, 'md up n08-h')}${P(f.n, 'dsp n08-n')}</div><div class="k-g"></div>${P(f.dj, 't1 b')}<div class="k-r e">${P(f.a, 't0')}${P(f.b, 't0')}${P(f.c, 't0 rt')}</div></div>` },

  // 9 · a quiet poster: a black-and-white photo on top, small labels, a big two-word title at the foot
  { id: 'k-blue-sea', name: 'On blue sea', cat: 'Editorial', look: lk('#ecebe6', '#111111', '#111111', 'tight', 'tight'), art: LT,
    fields: { a: 'Soul Speak\nVol. 04', b: '20.11.26\n09:04', small: 'morning', word: 'ON BLUE SEA' },
    html: (f, im) => `<div class="k n09">${ph(im, 'n09-p', 'grey')}<div class="k-r">${P(f.a, 't0')}${P(f.b, 't0 rt')}</div><div class="k-g"></div>${P(f.small, 't1 rt')}${P(f.word, 'dsp up n09-w')}</div>` },

  // 10 · a festival poster: a stacked red title on grey, the date, a line-up on the right, a red field below
  { id: 'k-red-lineup', name: 'Red line-up', cat: 'Music', look: lk('#cfcfcd', '#e3231b', '#e3231b', 'condensed', 'grotesk'),
    fields: { head: 'VISION EKSTASE\nDEEP MOTION\nVILLAGE\nUNDERGROUND\nNORTH', date: '07 10 2026', times: 'DAY SESSION\n17:00 PM\nNIGHT SESSION\n06:00 AM', lineup: 'DAVID LÖHLEIN\nROVE RANGER\nAHURA\nSYMON\nFABIAN WEGMETH\nKETARINA\nTURBOERA', addr: 'North Hall, 22 River St.' },
    html: (f) => `<div class="k n10"><div class="n10-t">${P(f.head, 'dsp up n10-h')}<div class="k-r e">${P(f.times, 't0 b up')}${P(f.date, 'dsp n10-d')}</div><div class="k-r">${P(f.addr, 't0 b up')}${P(f.lineup, 't1 b up rt')}</div></div><i class="n10-red"></i></div>` },

  // 11 · a calm identity sheet: a light title, a paragraph, three tags and a wide landscape below
  { id: 'k-quiet-energy', name: 'Quiet energy', cat: 'Minimal', look: lk('#f3f3f1', '#141414', '#141414', 'tight', 'tight'), art: OB,
    fields: { co: 'North Consulting', year: '2035', head: 'Quiet\nEnergy', body: 'A refined aesthetic that captures movement and emotion without overwhelming the viewer. Minimal layouts, expressive imagery and thoughtful spacing.', line: 'Stay calm. Stay inspired', tags: 'Minimalist · Modern · Aesthetic' },
    html: (f, im) => `<div class="k n11"><div class="k-r">${P(f.co, 't1')}${P(f.year, 't1 rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.head, 'lt n11-h')}${P(f.body, 't0 n11-b')}</div><div class="k-r e">${P(f.line, 't0')}${P(f.tags, 't0 rt')}</div>${ph(im, 'n11-p')}</div>` },

  // 12 · a black invoice: tiny columns on top, the number in the middle of the page, the totals and the contact
  { id: 'k-invoice-mid', name: 'Invoice mid sheet', cat: 'Documents', look: lk('#0e0e0e', '#f2f2f2', '#f2f2f2', 'tight', 'tight', 'mono'),
    fields: { logo: 'Your Logo Here', from: 'From\nNorth Studio s.r.o.\nRiver St. 22, Prague', to: 'Billed to\nClient Company Inc.\nAddress line 2', meta: 'Invoice no. · 2026-547\nIssued · 03.12.2026\nDue · 17.12.2026\nTerms · 14 days', title: 'Invoice 2026-547', items: 'Brand identity · 1 · 4 200 €\nWebsite design · 1 · 3 600 €\nMotion kit · 1 · 900 €', total: 'Subtotal · 8 700 €\nVAT 21% · 1 827 €\nTotal · 10 527 €', mail: 'E: hello@north.studio\nP: +420 777 123 456', bank: 'IBAN · CZ65 0800 0000 1920 0014 5399\nSWIFT · GIBACZPX' },
    html: (f) => `<div class="k n12"><div class="k-r">${P(f.logo, 't0 b')}${P(f.from, 't0')}${P(f.to, 't0')}</div>${rows(f.meta, 2, 't0 n12-meta')}<div class="k-g"></div>${P(f.title, 'n12-t')}${rows(f.items, 3, 't0 ln')}${rows(f.total, 2, 't0 n12-tot')}<div class="k-g"></div><div class="k-r e">${rows(f.bank, 2, 't0 l')}${P(f.mail, 't0 rt')}</div></div>` },

  // 13 · a lime card: three faces in circles, a wide uppercase promise, a short line and a round arrow
  { id: 'k-lime-vision', name: 'Lime vision', cat: 'Professional', look: lk('#dcff7a', '#111111', '#111111', 'unbounded', 'grotesk'), art: LT, slots: ['Face 2', 'Face 3'],
    fields: { handle: '@your_socialmedia', head: 'Bring your\nvision to\nlife', body: 'Shaping ideas into bold experiences' },
    html: (f, im, b, c, ims = []) => `<div class="k n13">${P(f.handle, 't0')}<div class="k-g"></div><div class="n13-av">${ph(im, 'n13-f', 'grey')}${ph(ims[0] || im, 'n13-f', 'grey')}${ph(ims[1] || im, 'n13-f', 'grey')}<i class="n13-plus">+</i></div>${P(f.head, 'dsp up n13-h')}<div class="k-r e">${P(f.body, 't0 n13-b')}<i class="n13-arr">${ARR()}</i></div></div>` },

  // 14 · a light lime card: WORK WITH US and three numbered services with short notes
  { id: 'k-lime-services', name: 'Work with us', cat: 'Professional', look: lk('#f2ffd6', '#111111', '#79d400', 'unbounded', 'grotesk'),
    fields: { head: 'Work\nwith us', items: 'Branding · Build strong brand identities\nDesign · Creative visuals stand out\nMarketing · Smart strategies for growth', handle: '@your_socialmedia' },
    html: (f) => `<div class="k n14"><div class="k-r m">${P(f.head, 'dsp up n14-h')}<i class="n14-plus">+</i></div><div class="k-g"></div><p class="n14-l">${list(f.items).map((r, i) => { const [a, d] = r.split(/\s*·\s*/); return `<span><b>0${i + 1}</b><em>${esc(a || '')}</em><small>${esc(d || '')}</small></span>`; }).join('')}</p><div class="k-g"></div>${P(f.handle, 't0 cn')}</div>` },

  // 15 · a month in bars: THIS MONTH, a big count, a black bar chart and a small total
  { id: 'k-lime-month', name: 'Month in bars', cat: 'Data & stats', look: lk('#f4ffd9', '#111111', '#111111', 'unbounded', 'grotesk'),
    fields: { handle: '@your_socialmedia', head: 'This month\n48 new clients', bars: '4, 6, 5, 8, 9, 7, 10', unit: 'Avg', foot: '125 projects completed\n(refreshed today)' },
    html: (f) => { const v = String(f.bars).split(/[,\s]+/).map(Number).filter((n) => n >= 0); const m = Math.max(1, ...v); return `<div class="k n15">${P(f.handle, 't0')}${P(f.head, 'dsp up n15-h')}<div class="n15-ch">${v.map((n) => `<i style="height:${Math.round((n / m) * 100)}%"></i>`).join('')}${P(f.unit, 't0 n15-u')}</div><div class="k-r e">${P(f.foot, 't0')}<i class="n13-arr">${ARR()}</i></div></div>`; } },

  // 16 · frosted glass panels over a soft chrome photo: a product card, a big percentage and a small stat
  { id: 'k-glass-panels', name: 'Glass panels', cat: 'Professional', look: lk('#8f8a84', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: OB,
    fields: { a: 'SAFE·CORE©\nSET 02 ↗', ab: 'Defend against viruses, malware and online threats with real-time scanning.', b: 'Test our protection', bb: 'Witness real-time demonstrations of our ability to stop viruses and keep your devices safe.', n: '57%', c: 'Customer satisfaction\nSafety and security', cn: '99.8%' },
    html: (f, im) => `${img(im, '')}<div class="k n16"><div class="n16-g"><div class="n16-c n16-a">${P(f.a, 'n16-t')}${P(f.ab, 't0')}<i class="n16-ln"></i><i class="n16-ln"></i><i class="n16-btn"></i></div><div class="n16-c n16-b">${P(f.b, 't0 b')}${P(f.bb, 't0')}<div class="k-g"></div><i class="n16-bar"></i><div class="k-r e">${P(f.n, 'n16-n')}${DIAG('n16-ar')}</div></div><div class="n16-c n16-s">${P(f.c, 't0')}${P(f.cn, 'n16-sn')}</div></div></div>` },

  // 17 · a face in blue light: a big two-line title, a caption pill, a frosted label and a credit line
  { id: 'k-glow-diffusion', name: 'Glow diffusion', cat: 'Bold photo', look: lk('#06121f', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { head: 'Glow\nDiffusion', pill: 'Diffusion glow, glass effect, soft light', glass: 'Glass\neffect', credit: 'design made by @north', date: '12/21/2026' },
    html: (f, im) => `${img(im, '')}<div class="k n17">${P(f.head, 'n17-h')}<p class="n17-pill">${esc(f.pill)}</p><div class="k-g"></div>${P(f.glass, 'n17-gl')}<div class="k-r e">${P(f.credit, 't0')}${P(f.date, 't0')}<i class="n17-sq"></i></div></div>` },

  // 18 · a photo inside a huge rounded zero with a dark hole, a statement and an outlined wordmark
  { id: 'k-zero-window', name: 'Zero window', cat: 'Shapes', look: lk('#efece6', '#111111', '#111111', 'grotesk', 'grotesk'), art: OB,
    fields: { small: 'An award winning food museum in the heart of the old town. Open every day from ten.', head: 'We share our\nexperiences by\nobserving the\nrelationship\nbetween food\nand climate.', word: 'spore', foot: 'One Spoon\nRiver St. 4, Prague' },
    html: (f, im) => `<div class="k n18"><div class="n18-z">${img(im, '')}<i class="n18-hole"></i>${P(f.head, 'n18-h')}</div><div class="n18-r">${P(f.small, 't0')}<div class="k-g"></div>${P(f.foot, 't0')}</div>${P(f.word, 'n18-w')}</div>` },

  // 19 · three perforated stamp cards side by side, each with a number, a short line and a landscape
  { id: 'k-stamp-cards', name: 'Stamp cards', cat: 'Carousel', look: lk('#1a1a1a', '#1e1e1e', '#1e1e1e', 'grotesk', 'grotesk'), art: OB, slots: ['Card 2', 'Card 3'],
    fields: { a: 'Your calm,\npersonal co-pilot.', ab: 'Helping you stay on track without the mental load.', b: 'Making everyday\nplanning feel easier.', bb: 'Organise your day so nothing slips through.', c: 'Taking care of the\nlittle things you forget.', cb: 'Keeps track of tasks and reminders so you do not have to.' },
    html: (f, im, b, c, ims = []) => { const card = (n, t, d, p, low) => `<div class="n19-c"><div class="n19-in">${low ? ph(p, 'n19-p') : ''}<div class="k-r m"><i class="n19-ic">${ARR('', 'M6 14l8-8 8 8')}</i><span class="t0">0${n}</span></div>${P(t, 't1 b')}${P(d, 't0 mu')}<div class="k-g"></div>${low ? '' : ph(p, 'n19-p')}</div></div>`; return `<div class="k n19"><div class="n19-row">${card(1, f.a, f.ab, im, false)}${card(2, f.b, f.bb, ims[0] || im, true)}${card(3, f.c, f.cb, ims[1] || im, false)}</div></div>`; } },

  // 20 · a mission poster on grey: a condensed title, a photo window, labels, dates and the title again upside down
  { id: 'k-mission-log', name: 'Mission log', cat: 'Event', look: lk('#a8a8a5', '#111111', '#111111', 'condensed', 'grotesk'), art: DK,
    fields: { head: 'NORTH CLIMATE\nMISSION LOGS', l: 'Satellite + drone photography', r: 'Thermal precision climate footage\nfrom various orbit assets', a: 'NORTH × GLOBUS\nART GALLERY', b: 'INTERNATIONAL\nSPACE STATION', d: 'AUG. 13 / SEP. 13\nMMXXVI', t: '11 AM — 04 PM\nGMT +3', web: 'WWW.NORTHART.COM\nVR — READY ONLINE' },
    html: (f, im) => `<div class="k n20">${P(f.head, 'dsp up cn n20-h')}<div class="k-r">${P(f.l, 't0 up')}${P(f.r, 't0 up rt')}</div>${ph(im, 'n20-p')}<div class="k-r">${P(f.a, 'n20-m up')}${P(f.b, 'n20-m up rt')}</div><div class="k-r">${P(f.d, 'n20-m up')}${P(f.t, 'n20-m up rt')}</div><div class="k-g"></div>${P(f.web, 't0 up')}${P(f.head, 'dsp up cn n20-h n20-flip')}</div>` },

  // 21 · a field from the air in green: a light title, labels on both sides and the same title mirrored below
  { id: 'k-green-fields', name: 'Green fields', cat: 'Event', look: lk('#2e5a22', '#c9f2a6', '#c9f2a6', 'tight', 'grotesk'), art: OB,
    fields: { head: 'BEYOND\nGREEN FIELDS', l: 'Air glider flights from\nplanet earth', r: 'Flight to the highlands\nreported by the crew', a: 'NORTH VERSE\nPRESENTS', b: 'BALI\nFLIGHT D47B', d: 'JUNE. 10 / 23\nMMXXVI', t: '11 AM — 04 PM\nGMT +3' },
    html: (f, im) => `${img(im, 'grey')}<i class="n21-tint"></i><div class="k n21">${P(f.head, 'dsp up cn n21-h')}<div class="k-r">${P(f.l, 't0 up')}${P(f.r, 't0 up rt')}</div><div class="k-g"></div><div class="k-r">${P(f.a, 'n20-m up')}${P(f.b, 'n20-m up rt')}</div><div class="k-r">${P(f.d, 'n20-m up')}${P(f.t, 'n20-m up rt')}</div><div class="k-g"></div>${P(f.head, 'dsp up cn n21-h n20-flip')}</div>` },
];

export const more14aCss = css(`
& .n-pills{display:flex;flex-wrap:wrap;gap:calc(var(--u)*1.2)}
& .n-pills span{display:inline-block;padding:.3em .9em;border:max(1px,calc(var(--u)*.22)) solid currentColor;border-radius:99px;white-space:nowrap}
& .n01{gap:calc(var(--u)*.6)}
& .n01-w{font-size:min(7cqw,5.4cqh);line-height:.8;letter-spacing:-.06em}
& .n01-a{font-size:min(3.4cqw,2.6cqh);line-height:1.08;letter-spacing:-.01em}
& .n01-p{flex:0 0 24%;margin:calc(var(--u)*2.4) calc(var(--m)*-1) calc(var(--m)*-1)}
& .n02{gap:0}
& .n02-h{font-size:min(19cqw,13cqh);font-weight:500;letter-spacing:-.06em;line-height:.84}
& .n02-n{margin-top:.6em}
& .n02-tag{margin:0 0 1.4em;max-width:30%}
& .n02-l{max-width:46%;gap:calc(var(--u)*2)}
& .n02-p{width:min(32cqw,26cqh);aspect-ratio:3/4;flex:none}
& .n03-dots{position:absolute;inset:0;z-index:2;background:radial-gradient(circle,var(--accent) 0 calc(var(--u)*.38),transparent calc(var(--u)*.45)) 0 0/calc(100%/9) calc(100%/11);opacity:.9;pointer-events:none}
& .n03{color:var(--accent)}
& .n03-s{font-family:var(--fdv);font-size:min(3.8cqw,2.8cqh);line-height:1.05}
& .n03-m{font-family:var(--fmv)}
& .n03-d{font-family:var(--fdv);font-size:min(7cqw,5cqh);line-height:1}
& .n03-box{max-width:52%;padding:calc(var(--u)*1.6);background:rgba(0,0,0,.72);color:#fff}
& .n04{gap:calc(var(--u)*1.6)}
& .n04-p{flex:1 1 0;min-height:0;margin:0 calc(var(--m)*-1)}
& .n04-h{font-size:min(5.6cqw,4.2cqh);line-height:1.02;letter-spacing:-.02em}
& .n05-h{font-size:min(9.6cqw,7cqh);font-weight:500;line-height:.9;letter-spacing:-.035em;text-align:justify;text-align-last:justify}
& .n05-n{font-size:min(27cqw,19cqh);font-weight:400;letter-spacing:-.06em;line-height:.8}
& .n06-h{font-size:min(6.4cqw,4.8cqh);font-weight:400;letter-spacing:-.04em;line-height:1.02;color:#fff}
& .n06-pl{font-size:min(3.4cqw,2.5cqh);color:#fff;margin-top:calc(var(--u)*3);max-width:80%}
& .n07{text-align:center;align-items:center}
& .n07-a{font-size:min(10cqw,7.4cqh);font-weight:500;letter-spacing:-.04em;line-height:.9}
& .n07-r{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1.6);margin:calc(var(--u)*.6) 0}
& .n07-s{font-size:min(5.4cqw,4cqh);font-weight:500;letter-spacing:-.03em;line-height:1}
& .n07-p{width:min(18cqw,14cqh);height:min(7cqw,5.4cqh);border-radius:99px;flex:none}
& .n07-b{max-width:56%}
& .n08-h{font-size:min(5cqw,3.8cqh);line-height:1.02}
& .n08-n{font-size:min(30cqw,22cqh);font-weight:500;letter-spacing:-.07em;line-height:.78}
& .n09-p{flex:0 0 52%;margin:calc(var(--m)*-1) calc(var(--m)*-1) 0}
& .n09-w{font-size:min(11.5cqw,8.4cqh);font-weight:500;letter-spacing:-.05em;line-height:.86;white-space:nowrap}
& .n10{padding:0;gap:0}
& .n10-t{flex:0 0 auto;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .n10-h{font-size:min(11cqw,7.6cqh);line-height:.84;letter-spacing:-.01em}
& .n10-d{font-size:min(10cqw,7cqh);line-height:.84}
& .n10-red{display:block;flex:1;background:var(--accent);min-height:18%}
& .n11-h{font-size:min(10cqw,7.4cqh);letter-spacing:-.04em;line-height:.92}
& .n11-b{max-width:44%}
& .n11-p{flex:0 0 40%}
& .n12{gap:calc(var(--u)*1.6)}
& .n12-meta{max-width:46%;align-self:flex-end}
& .n12-t{font-size:min(6.4cqw,4.8cqh);letter-spacing:-.03em;line-height:1}
& .n12-tot{max-width:44%;align-self:flex-end}
& .n13{background:radial-gradient(120% 90% at 20% 0%,#f3ffd0,transparent 60%),radial-gradient(90% 80% at 90% 100%,#b8f52a,transparent 70%)}
& .n13-av{display:flex;align-items:center}
& .n13-f{width:min(9cqw,6.8cqh);aspect-ratio:1;border-radius:50%;margin-right:calc(var(--u)*-1.6);border:max(2px,calc(var(--u)*.35)) solid #eaffb0;flex:none}
& .n13-plus{width:min(9cqw,6.8cqh);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:#111;color:#dcff7a;font-style:normal;font-size:min(5cqw,3.6cqh);margin-left:calc(var(--u)*2.2)}
& .n13-h{font-size:min(9.4cqw,6.8cqh);font-weight:700;line-height:.98;letter-spacing:-.01em;margin-top:calc(var(--u)*2)}
& .n13-b{max-width:52%}
& .n13-arr{width:min(9cqw,6.8cqh);aspect-ratio:1;border-radius:50%;border:max(1px,calc(var(--u)*.3)) solid currentColor;display:grid;place-items:center;flex:none}
& .n13-arr svg{width:48%}
& .n14-h{font-size:min(9cqw,6.6cqh);font-weight:700;line-height:.98}
& .n14-plus{width:min(7cqw,5.4cqh);aspect-ratio:1;border-radius:50%;border:max(1px,calc(var(--u)*.3)) solid currentColor;display:grid;place-items:center;font-style:normal;font-size:min(4.6cqw,3.4cqh)}
& .n14-l{display:grid;gap:calc(var(--u)*2.6)}
& .n14-l span{display:grid;grid-template-columns:auto 1fr;column-gap:calc(var(--u)*2);align-items:center}
& .n14-l b{grid-row:span 2;width:min(8cqw,6cqh);aspect-ratio:1;border-radius:50%;background:#111;color:#fff;display:grid;place-items:center;font-size:min(2.8cqw,2.1cqh)}
& .n14-l em{font-style:normal;font-weight:700;font-size:min(4.2cqw,3.1cqh)}
& .n14-l small{font-size:min(2.8cqw,2.1cqh);opacity:.75}
& .n15{background:radial-gradient(100% 70% at 100% 0%,#d4ff5c,transparent 70%)}
& .n15-h{font-size:min(7.4cqw,5.4cqh);font-weight:700;line-height:1;margin-top:calc(var(--u)*2)}
& .n15-ch{flex:1;min-height:0;display:flex;align-items:flex-end;gap:calc(var(--u)*1.6);padding:calc(var(--u)*3) 0 calc(var(--u)*1);border-bottom:max(1px,calc(var(--u)*.3)) solid currentColor;position:relative}
& .n15-ch i{flex:1;background:#111;border-radius:calc(var(--u)*.6) calc(var(--u)*.6) 0 0}
& .n15-u{position:absolute;right:0;top:calc(var(--u)*1)}
& .n16-g{flex:1;display:grid;grid-template-columns:1.05fr 1fr;grid-template-rows:1fr auto;gap:calc(var(--u)*2);min-height:0;margin:6% 0}
& .n16-c{border-radius:calc(var(--u)*3.4);padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.4);background:linear-gradient(160deg,rgba(255,255,255,.34),rgba(255,255,255,.12));border:1px solid rgba(255,255,255,.45);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 calc(var(--u)*3) calc(var(--u)*6) rgba(0,0,0,.18)}
& .n16-b{background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(255,255,255,.7));color:#222}
& .n16-s{grid-column:1;background:rgba(20,20,20,.62);color:#fff}
& .n16-t{font-size:min(4.2cqw,3.1cqh);letter-spacing:.02em;line-height:1.1}
& .n16-ln{display:block;height:1px;background:currentColor;opacity:.4;margin-top:calc(var(--u)*2)}
& .n16-btn{display:block;width:40%;height:calc(var(--u)*2.6);border-radius:99px;border:1px solid currentColor;margin-top:calc(var(--u)*1.6);opacity:.7}
& .n16-bar{display:block;height:calc(var(--u)*.6);border-radius:99px;background:linear-gradient(90deg,#222 57%,rgba(0,0,0,.15) 0)}
& .n16-n{font-size:min(12cqw,9cqh);font-weight:400;letter-spacing:-.05em;line-height:.85}
& .n16-ar{width:min(7cqw,5cqh);height:auto}
& .n16-sn{font-size:min(5cqw,3.7cqh);letter-spacing:-.02em}
& .n17-h{font-size:min(13cqw,9.4cqh);font-weight:500;letter-spacing:-.04em;line-height:.92;color:#fff}
& .n17-pill{align-self:flex-start;font-size:min(2.2cqw,1.6cqh);padding:.4em 1em;border-radius:99px;border:1px solid rgba(255,255,255,.8);color:#fff}
& .n17-gl{align-self:flex-end;font-size:min(7cqw,5.2cqh);line-height:.92;letter-spacing:-.03em;color:#fff;padding:.25em .4em;border-radius:calc(var(--u)*2.4);background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
& .n17-sq{display:block;width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);background:#fff}
& .n18{flex-direction:row;gap:calc(var(--u)*2)}
& .n18-z{position:relative;flex:0 0 62%;border-radius:999px;overflow:hidden;background:var(--g2)}
& .n18-hole{position:absolute;left:28%;right:28%;top:22%;bottom:22%;border-radius:999px;background:#0c0c0c}
& .n18-h{position:absolute;left:8%;right:6%;bottom:9%;font-size:min(3.8cqw,2.8cqh);line-height:1.06;color:#fff;z-index:2}
& .n18-r{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*2);min-width:0}
& .n18-w{position:absolute;left:var(--m);bottom:var(--m);font-size:min(9cqw,6.6cqh);font-weight:500;letter-spacing:-.04em;line-height:.8;color:transparent;-webkit-text-stroke:max(1px,calc(var(--u)*.22)) #fff;z-index:3}
& .n19{justify-content:center}
& .n19-row{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2.2);height:min(80%,120cqw)}
& .n19-c{padding:calc(var(--u)*1.1);background:#f2efe6;color:#1e1e1e;min-width:0;display:flex;-webkit-mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle,transparent calc(var(--u)*.55),#000 calc(var(--u)*.62)) calc(var(--u)*-1.1) calc(var(--u)*-1.1)/calc(var(--u)*2.2) calc(var(--u)*2.2);mask:linear-gradient(#000 0 0) content-box,radial-gradient(circle,transparent calc(var(--u)*.55),#000 calc(var(--u)*.62)) calc(var(--u)*-1.1) calc(var(--u)*-1.1)/calc(var(--u)*2.2) calc(var(--u)*2.2)}
& .n19-in{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.2);padding:calc(var(--u)*1.6);min-width:0;overflow:hidden}
& .n19-ic svg{width:calc(var(--u)*3.4)}
& .n19-p{flex:0 0 40%;margin:0 calc(var(--u)*-1)}
& .n20{gap:calc(var(--u)*1.2)}
& .n20-h{font-size:min(14cqw,9.4cqh);line-height:.82;letter-spacing:-.01em}
& .n20-flip{rotate:180deg}
& .n20-p{flex:0 0 34%;min-height:0;border-radius:calc(var(--u)*3)}
& .n20-m{font-size:min(4cqw,3cqh);font-weight:500;line-height:.94;letter-spacing:-.02em}
& .n21-tint{position:absolute;inset:0;z-index:2;background:#3f7a26;mix-blend-mode:multiply;opacity:.85;pointer-events:none}
& .n21-h{font-size:min(13.6cqw,9.2cqh);font-weight:500;line-height:.82;letter-spacing:-.04em}
`);
