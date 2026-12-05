// BrandIt: "From my templates", fourth set, part 4 (designs 64–85).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const ARR = (c = '', d = 'M2 10h34M28 3l8 7-8 7') => `<svg class="k-sym ${c}" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
// a line of text where words wrapped in *stars* get the accent colour
const hi = (s, c = 'ac') => lines(s).replace(/\*([^*]+)\*/g, `<span class="${c}">$1</span>`);

export const more14dTemplates = [
  // 64 · a black statement: the first sentence in white, the answer in lime, the mark at the foot
  { id: 'k-lime-highlight', name: 'Lime answer', cat: 'Professional', look: lk('#121212', '#ffffff', '#d4ff1e', 'tight', 'grotesk'),
    fields: { top: 'Marketing agency', head: 'It is not about\nposting more.\n*It is about having\na strategy.*', foot: 'north.agency' },
    html: (f, im, b) => `<div class="k n64">${P(f.top, 't0 mu')}<div class="k-g"></div><p class="n64-h">${hi(f.head)}</p><div class="k-g"></div><div class="k-r e">${mk(b, 'n64-mk')}${P(f.foot, 't0 rt')}</div></div>` },

  // 65 · a lime card: a statement and four numbered steps
  { id: 'k-lime-steps', name: 'Lime steps', cat: 'Professional', look: lk('#d4ff1e', '#111111', '#111111', 'tight', 'grotesk'),
    fields: { n: '11', head: 'Marketing that\nunderstands you,\nmeasures and turns\ninto results.', items: 'Discover · We get to know your business\nDesign · We build the strategy\nExecute · We launch the campaigns\nMeasure · We optimise every month' },
    html: (f, im, b) => `<div class="k n65"><div class="k-r">${P(f.n, 'n65-n')}${mk(b, 'n65-mk')}</div>${P(f.head, 'n65-h')}<div class="k-g"></div>${rows(f.items.split('\n').map((r, i) => `0${i + 1} · ${r}`).join('\n'), 3, 't0 ln n65-l')}</div>` },

  // 66 · a contractor post: a photo on top, a three-line warning and a short list on black
  { id: 'k-mistakes-list', name: 'Three mistakes', cat: 'Professional', look: lk('#101010', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { head: '3 contract mistakes\nthat cost contractors\nthousands', items: 'No written scope of work\nNo payment schedule\nNo clause for changes', cta: 'Save this post', handle: '@north_build' },
    html: (f, im) => `<div class="k n66">${ph(im, 'n66-p', 'grey')}${P(f.head, 'up b n66-h')}<p class="n66-l">${list(f.items).map((x, i) => `<span><b>0${i + 1}</b>${esc(x)}</span>`).join('')}</p><div class="k-g"></div><div class="k-r e">${P(f.cta, 't0 b')}${P(f.handle, 't0 rt mu')}</div></div>` },

  // 67 · a red-orange card with a growth figure and a strip of thin vertical lines
  { id: 'k-orange-stat', name: 'Orange growth', cat: 'Data & stats', look: lk('#ff3d14', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'mono', '#ff7a1a', '#e01a0e'),
    fields: { top: 'Your Q4 numbers', side: 'Annual report', n: '+245.4%', note: 'Revenue growth after twelve months of a clear brand and steady content.' },
    html: (f, im, b) => `<i class="n67-bg"></i><div class="k n67"><div class="k-r">${P(f.top, 't0')}${P(f.side, 't0 rt')}</div><div class="k-g"></div><i class="n67-lines"></i>${P(f.n, 'n67-n')}<div class="k-g"></div><div class="k-r e">${P(f.note, 't0 n67-b')}${mk(b, 'n67-mk')}</div></div>` },

  // 68 · a white card: a big pixel mark, a photo and a two-line claim
  { id: 'k-visual-scale', name: 'Visual scale', cat: 'Brand identity', look: lk('#ffffff', '#111111', '#ff3d14', 'tight', 'grotesk'), art: LT,
    fields: { head: 'VISUAL SCALE\nUNLOCKED.', note: 'Your products. Every angle.\nEvery mood.', foot: 'Studio for e-commerce' },
    html: (f, im) => `<div class="k n68"><div class="n68-top"><i class="n68-mark">${R(9, (i) => `<b class="${[0, 1, 2, 4, 6].includes(i) ? 'on' : ''}"></b>`)}</i>${ph(im, 'n68-p')}</div><div class="k-g"></div>${P(f.head, 'b n68-h')}<div class="k-r e">${P(f.note, 't0')}${P(f.foot, 't0 rt mu')}</div></div>` },

  // 69 · a calm landscape sheet: a statement and a paragraph on white, a mountain below with a justified uppercase line over it
  { id: 'k-alps-justify', name: 'Between silence and form', cat: 'Swiss', look: lk('#ffffff', '#141414', '#141414', 'tight', 'tight'), art: OB,
    fields: { labels: 'Alpine Structure. · Measured Silence. · Graphic Landscape. · Timeless Form.', head: 'A timeless landscape\nwhere nature, culture,\nand clarity meet.', body: 'The Swiss Alps are defined by clarity and structure. Their contours rise with purpose, shaped by time and elemental force. There is no excess in this landscape — every line, shadow and valley has reason.', over: 'THE SWISS ALPS: BETWEEN SILENCE AND FORM' },
    html: (f, im) => `<div class="k n69">${rows(f.labels, 4, 't0 l')}${P(f.head, 'n69-h')}<div class="k-r">${'<span></span>'}${P(f.body, 't0 n69-b')}</div><div class="n69-p">${img(im, '')}${P(f.over, 'up n69-o')}</div></div>` },

  // 70 · a grey fashion sheet: a tight stack of uppercase words, a photo, a big starred number and a justified column
  { id: 'k-fashion-boundaries', name: 'Fashion boundaries', cat: 'Fashion', look: lk('#5a5c5e', '#ffffff', '#ffffff', 'condensed', 'grotesk'), art: DK,
    fields: { head: 'BOUNDARIES\nBETWEEN\nFASHION\n& ART\nHAVE\nBECOME\nBLURRED', num: '*72', foot: '18–24*  MMA CHROMA & BLST02', body: 'The dawn of fusion marks a departure from traditional norms, embracing a captivating blend of cultural influences, modern aesthetics and individual expression.' },
    html: (f, im) => `<div class="k n70"><div class="n70-g">${P(f.head, 'dsp up n70-h')}<div class="n70-r">${ph(im, 'n70-p', 'grey')}${P(f.num, 'n70-n')}</div></div><div class="k-r e">${P(f.foot, 'dsp up n70-f')}${P(f.body, 't0 up n70-b')}</div></div>` },

  // 71 · a photo with a band of stretched pixels, a pixel wordmark with a small number and the dates, credits low on the left
  { id: 'k-pixel-smear', name: 'Pixel smear', cat: 'Event', look: lk('#5b6b4a', '#ffffff', '#ffffff', 'pixelify', 'grotesk'), art: OB,
    fields: { word: 'controluce', n: '26', date: '20–21 June', foot: 'North Woods\nTramonti di Sotto' },
    html: (f, im) => `${img(im, '')}<i class="n71-smear"></i><div class="k n71"><div class="k-g"></div><p class="n71-w">${esc(f.word)}<sup>${esc(f.n)}</sup></p>${P(f.date, 'n71-d rt')}<div class="k-g"></div>${P(f.foot, 't1 b')}</div>` },

  // 72 · a farming season card: a bold word, a framed photo, a paragraph and the brand with three icons
  { id: 'k-farm-season', name: 'Farm season', cat: 'Professional', look: lk('#557180', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: OB,
    fields: { word: 'Sow', body: 'Early, to the right depth and with the right seed. Every season starts with a well prepared field.', brand: 'Openfield', site: 'www.openfield.co.uk' },
    html: (f, im) => `<div class="k n72">${P(f.word, 'n72-w')}${ph(im, 'n72-p')}${P(f.body, 't0 n72-b')}<div class="k-r e">${P(f.brand, 't2 b')}<p class="n72-ic"><i>✦</i><i>❋</i><i>✿</i></p></div>${P(f.site, 't0 mu')}</div>` },

  // 73 · a beige booking card: a headline that fades out in its last lines, a red button and the brand
  { id: 'k-faded-head', name: 'Fading headline', cat: 'Minimal', look: lk('#f3ece1', '#2a2a2a', '#ff3a1e', 'tight', 'grotesk'),
    fields: { head: 'The booking\nsystem that works\nas hard as you do,\nwithout getting in\nthe way.', note: 'Bookings? Sorted.', cta: 'bouk.io', brand: 'bouk', foot: 'Try for free for 3 months' },
    html: (f) => `<div class="k n73">${P(f.head, 'n73-h')}<div class="k-g"></div><div class="k-r m">${P(f.note, 't0')}${P('→ ' + f.cta, 't0 n73-btn')}</div><div class="k-r e">${P(f.brand, 'n73-br')}${P(f.foot, 't0 rt')}</div></div>` },

  // 74 · a red card: a welcome, a place and a stack of white notification pills
  { id: 'k-notify-stack', name: 'Notifications', cat: 'Professional', look: lk('#ff2a14', '#ffffff', '#ffffff', 'tight', 'grotesk'),
    fields: { brand: 'bouk', cta: 'bouk.io', hi: 'Welcome back\nNikki!', place: 'Pura Vida Guest House', items: '3 Notifications\nStefan left you a review\n3 New Calendar Updates\n1 Cancellation' },
    html: (f) => `<div class="k n74"><div class="k-r m">${P(f.brand, 't2 b')}${P('→ ' + f.cta, 't0 n74-tag')}</div>${P(f.hi, 'n74-h')}${P('⌖ ' + f.place, 't1')}<div class="k-g"></div><p class="n74-l">${list(f.items).map((x) => `<span>◯ ${esc(x)}</span>`).join('')}</p></div>` },

  // 75 · a white stat card: a few lines with an italic serif twist and a big percentage
  { id: 'k-stat-italic', name: 'Italic stat', cat: 'Data & stats', look: lk('#ffffff', '#141414', '#1f4fff', 'tight', 'serif'),
    fields: { a: 'Move fast.\nValidate faster.', b: 'Growth is a system.', n: '89%', note: 'Meta ads with\nresearch systems,\nnot hacks.' },
    html: (f) => `<div class="k n75">${P(f.a, 'n75-a')}${P(f.b, 'n75-i')}<div class="k-g"></div><div class="k-r e">${P(f.n, 'n75-n')}<div class="k-c">${'<i class="n75-star">✸</i>'}${P(f.note, 't0')}</div></div></div>` },

  // 76 · a white card with a blue percentage, a small line and a donut chart
  { id: 'k-donut-45', name: 'Donut 45', cat: 'Data & stats', look: lk('#ffffff', '#141414', '#1f4fff', 'tight', 'serif'),
    fields: { top: 'Businesses using AI in social\ncustomers adds it', n: '45%', a: 'Higher efficiency.\nWork smarter. Scale faster.', p: '45' },
    html: (f) => { const v = Math.max(0, Math.min(100, parseFloat(f.p) || 0)); return `<div class="k n76">${P(f.top, 't0 cn')}<div class="k-r m n76-r">${P(f.n, 'n76-n')}<i class="n76-arr">⇐</i></div>${P(f.a, 't0 cn ac')}<div class="k-g"></div><i class="n76-d" style="--p:${v}"></i><div class="k-g"></div></div>`; } },

  // 77 · a portrait in black and white with a band of horizontal glitch lines, labels, a wide title and two pills
  { id: 'k-fractal-haze', name: 'Fractal haze', cat: 'Bold photo', look: lk('#1a1a1a', '#ffffff', '#ffffff', 'michroma', 'grotesk'), art: DK,
    fields: { labels: 'POSTER · DESIGN · TEXTURE', head: 'FRACTAL\nHAZE', a: 'Link in my bio', b: 'TUTORIAL', l: 'FREE TO DOWNLOAD', r: 'ARTSTOCK' },
    html: (f, im) => `${img(im, 'grey')}<i class="n77-band"></i><div class="k n77"><div class="k-g"></div>${rows(f.labels, 3, 't0 l n77-lb')}<div class="k-g"></div>${P(f.head, 'dsp n77-h')}<div class="k-r m n77-pl">${P(f.a, 't0 n77-p')}${P(f.b, 't0')}</div><div class="k-g"></div><div class="k-r">${P(f.l, 't0')}${P(f.r, 't0 rt')}</div></div>` },

  // 78 · an orange rounded card on black: a faint grid, a site on top and an uppercase claim at the foot
  { id: 'k-orange-rounded', name: 'Orange rounded card', cat: 'Brand identity', look: lk('#000000', '#ffffff', '#ff4d0a', 'tight', 'grotesk'),
    fields: { site: 'WWW.NORTHSPACE.COM', head: 'NORTH BRINGS\nEXCITEMENT TO\nSTORAGE.' },
    html: (f, im, b) => `<div class="k n78"><div class="n78-c"><i class="n78-grid"></i>${P(f.site, 't0')}<div class="k-g"></div>${mk(b, 'n78-mk')}${P(f.head, 'up n78-h')}</div></div>` },

  // 79 · a gallery line-up: lime dates, artist names in huge type, small credits and the gallery name
  { id: 'k-date-lineup', name: 'Date line-up', cat: 'Music', look: lk('#0f0f0f', '#ffffff', '#d4ff1e', 'condensed', 'grotesk'),
    fields: { a: '01.10', an: 'YAMAGUCCI', ac: 'GABSKI B2B SAM KARAM\nANTHONY P', b: '02.10', bn: 'KOKO(IT)', bc: 'JACKOPO\nSALO', c: '03.10', cn: 'MASON\nCOLLECTIVE', cc: 'MARIAN B2B VITO (UK)\nRAMOSS', tag: 'GALLERY\nX PARADOX', brand: 'GALLERY', addr: 'GALLERY CLUB NORTH\n24 RIVER ST, PRAGUE' },
    html: (f) => { const blk = (d, n, c) => `<div class="n79-b"><div class="k-r e">${P(d, 'dsp n79-d')}${P(f.tag, 't0 b n79-tg')}</div>${P(n, 'dsp n79-n')}<div class="k-r m n79-c"><i>+\\</i>${P(c, 't0 b')}</div></div>`; return `<div class="k n79">${blk(f.a, f.an, f.ac)}${blk(f.b, f.bn, f.bc)}${blk(f.c, f.cn, f.cc)}<div class="k-g"></div><div class="k-r e"><span></span><div class="k-c">${P(f.brand, 'dsp n79-g rt')}${P(f.addr, 't0 rt')}</div></div></div>`; } },

  // 80 · a frosted vertical panel over an athlete: a three-line launch line, a soft dark glow and a site
  { id: 'k-glass-supplement', name: 'Glass launch panel', cat: 'Sport', look: lk('#e8e8e8', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { head: 'New\nsupplement\nis here.', site: 'www.northpower.com' },
    html: (f, im) => `${img(im, '')}<div class="k n80"><div class="n80-p">${P(f.head, 'n80-h')}<i class="n80-glow"></i>${P(f.site, 't0 cn n80-s')}</div></div>` },

  // 81 · a paper sheet: one word split into three parts over a grid, with small photo tiles between them
  { id: 'k-scattered-word', name: 'Scattered word', cat: 'Editorial', look: lk('#f3f1e8', '#141414', '#141414', 'tight', 'grotesk'), art: OB, slots: ['Tile 2', 'Tile 3', 'Tile 4'],
    fields: { a: 'SU', b: 'MM', c: 'ER', date: '01.06 —\n2026', n: '04', top: 'Summer is the light inside. Nothing is promised, and yet everything is open.', foot: 'Summer is when mornings start earlier and evenings last longer.', by: 'North Journal' },
    html: (f, im, b, c, ims = []) => `<div class="k n81"><div class="k-r">${P(f.top, 't0 n81-t')}${P(f.date, 't1 rt')}</div><div class="n81-g">${P(f.a, 'n81-w n81-1')}${ph(im, 'n81-p n81-p1')}${ph(ims[0] || im, 'n81-p n81-p2')}${ph(ims[1] || im, 'n81-p n81-p3')}${P(f.b, 'n81-w n81-2')}${P(f.n, 't1 n81-n')}${P(f.c, 'n81-w n81-3')}${ph(ims[2] || im, 'n81-p n81-p4')}</div><div class="k-r e">${P(f.foot, 't0 n81-t')}${P(f.by, 't0 rt')}</div></div>` },

  // 82 · a navy wall: the mark and a short line on top, nine tiles of photos and light blue panels
  { id: 'k-navy-wall', name: 'Navy wall', cat: 'Brand identity', look: lk('#0e1f33', '#ffffff', '#8fc0ec', 'tight', 'grotesk'), art: DK, slots: ['Tile 2', 'Tile 3', 'Tile 4'],
    fields: { top: 'north world', side: 'We build\nwhat builds a business', t1: 'SYSTEM\nOF EVERYDAY\nOBJECTS', t2: 'RESEARCH\nUNIT', t3: 'OPERATIONAL\nIDENTITY AND\nSTRUCTURED\nFIELD SYSTEM' },
    html: (f, im, b, c, ims = []) => { const p = (i) => ims[i] || im; const T = (t, d) => `<div class="n82-t n82-b${d ? ' n82-d' : ''}">${P(t, 't0 b')}</div>`; return `<div class="k n82"><div class="k-r m">${mk(b, 'n82-mk')}${P(f.top, 't0')}${P(f.side, 't0 rt n82-s')}</div><div class="n82-g"><div class="n82-t">${img(im, '')}</div><div class="n82-t">${img(p(0), '')}</div>${T(f.t1)}${T(f.t2, 1)}<div class="n82-t">${img(p(1), '')}</div><div class="n82-t">${img(p(2), 'grey')}</div><div class="n82-t">${img(p(0), 'grey')}</div>${T(f.t3)}<div class="n82-t">${img(im, 'grey')}</div></div></div>`; } },

  // 83 · a dark training carousel: two pills on top and four rounded photo tiles with labels
  { id: 'k-training-tiles', name: 'Training tiles', cat: 'Sport', look: lk('#141414', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK, slots: ['Tile 2', 'Tile 3', 'Tile 4'],
    fields: { a: 'Carousel post', b: 'North Studio', t1: 'TRAINING', d1: 'Functional training\nPilates · Run club', t2: 'SCIENCE & HEALTH', t3: 'FEEL THE DIFFERENCE', t4: 'PILATES', foot: '2026', r: '© All Rights Reserved' },
    html: (f, im, b, c, ims = []) => { const p = (i) => ims[i] || im; const tile = (ph2, t, d) => `<div class="n83-t">${img(ph2, '')}<div class="n83-in">${P(t, 't0 b')}${d ? P(d, 't0 mu') : ''}</div></div>`; return `<div class="k n83"><div class="k-r">${P(f.a, 't0 n83-pl')}${P(f.b, 't0 n83-pl')}</div><div class="n83-g">${tile(im, f.t1, f.d1)}${tile(p(0), f.t2)}${tile(p(1), f.t3)}${tile(p(2), f.t4)}</div><div class="k-r">${P(f.foot, 't0 mu')}${P(f.r, 't0 mu rt')}</div></div>`; } },

  // 84 · a split poster: a photo with a bubbly wordmark on the left, a white sheet with a title and dates on the right
  { id: 'k-pond-split', name: 'Pond split', cat: 'Fashion', look: lk('#0a0a0a', '#111111', '#111111', 'tight', 'grotesk'), art: OB,
    fields: { word: 'POND', sub: 'FASHION, OBJECTS &\nACCESSORIES', l1: 'SHOP ONLINE', l2: 'POND.STORE', a: 'POND', b: 'PRESENTS:', head: 'ELEMENTS\nOF MODERN\nELEGANCE', small: 'A SEASONAL COLLECTION', date: 'DEC 17-19', body: 'An exploration of timeless elegance, featuring curated pieces in fashion, home decor and accessories inspired by the beauty of nature.', addr: '32 ANDREWS RD', city: 'LONDON' },
    html: (f, im) => `<div class="k n84"><div class="n84-l">${img(im, '')}<div class="n84-li"><div class="k-g"></div>${P(f.word, 'n84-w')}${P(f.sub, 't0 b')}<div class="k-g"></div><div class="k-r">${P(f.l1, 't0')}${P(f.l2, 't0 rt')}</div></div></div><div class="n84-r"><div class="k-r">${P(f.a, 't0')}${P(f.b, 't0 rt')}</div><div class="k-g"></div>${P(f.head, 'up n84-h')}${P(f.small, 't0')}<div class="k-g"></div>${P(f.date, 'n84-d rt')}<div class="k-g"></div>${P(f.body, 't0')}<div class="k-r">${P(f.addr, 't0')}${P(f.city, 't0 rt')}</div></div></div>` },

  // 85 · a chapter cover over a photo: small marks and meta on top, a big chapter title, four dot icons and a dated rule
  { id: 'k-chapter-title', name: 'Chapter title', cat: 'Fashion', look: lk('#33475a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { meta: '///\nFRAGILE BASE\nCHAPTER 03 // COLLECTION NAME :', c: '© 2026', spec: 'SPECIMEN NO. 003 - CONTAINMENT\nBREACH', head: '03 // OUTBREAK', foot: '09.13 — NEW YORK\nFRAGILEBASE.COM', tiny: 'APPLICATION RELEASE' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(20,35,50,.6),rgba(20,35,50,0) 50%)"></div><div class="k n85"><div class="k-r m"><i class="n85-rect"></i><i class="n85-dots"></i><span></span></div><div class="k-r">${P(f.meta, 't0 b')}${P(f.c, 't0 b')}${P(f.spec, 't0 b n85-sp')}</div>${P(f.head, 'n85-h')}<p class="n85-ic"><i>●●</i><i>○○</i><i>●○</i><i>◐◑</i></p><div class="k-g"></div>${P(f.foot, 't0 b')}<i class="n85-dash"></i>${P(f.tiny, 't0 mu')}</div>` },
];

export const more14dCss = css(`
& .n64-h{font-size:min(9cqw,6.6cqh);font-weight:500;letter-spacing:-.04em;line-height:1}
& .n64-mk{font-size:min(4.4cqw,3.2cqh)}
& .n65-n{font-size:min(8cqw,6cqh);font-weight:700;padding:.05em .25em;background:#111;color:var(--bg);line-height:1}
& .n65-mk{font-size:min(4.4cqw,3.2cqh)}
& .n65-h{font-size:min(7.6cqw,5.6cqh);font-weight:500;letter-spacing:-.04em;line-height:1;margin-top:calc(var(--u)*3)}
& .n65-l{font-size:min(2.6cqw,1.9cqh)}
& .n66-p{flex:0 0 42%;margin:calc(var(--m)*-1) calc(var(--m)*-1) calc(var(--u)*2)}
& .n66-h{font-size:min(6.2cqw,4.6cqh);line-height:1;letter-spacing:-.02em}
& .n66-l{display:grid;gap:calc(var(--u)*1.2);margin-top:calc(var(--u)*2.4);font-size:min(3.2cqw,2.4cqh)}
& .n66-l span{display:flex;gap:calc(var(--u)*1.6);padding-bottom:calc(var(--u)*1);border-bottom:1px solid rgba(255,255,255,.2)}
& .n66-l b{opacity:.5}
& .n67-bg{position:absolute;inset:0;z-index:1;background:radial-gradient(80% 60% at 80% 20%,var(--g1),transparent 70%),linear-gradient(180deg,#ff4a1a,var(--g2))}
& .n67-lines{display:block;height:min(18cqw,13cqh);background:repeating-linear-gradient(90deg,rgba(255,255,255,.85) 0 calc(var(--u)*.35),transparent 0 calc(var(--u)*1.6));-webkit-mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent)}
& .n67-n{font-size:min(19cqw,13.6cqh);font-weight:400;letter-spacing:-.06em;line-height:.9;margin-top:calc(var(--u)*2)}
& .n67-b{max-width:52%}
& .n67-mk{font-size:min(4.4cqw,3.2cqh)}
& .n68-top{display:flex;gap:calc(var(--u)*2);height:52%}
& .n68-mark{display:grid;grid-template-columns:repeat(3,1fr);width:min(26cqw,19cqh);aspect-ratio:1;flex:none;align-self:flex-start}
& .n68-mark b.on{background:#111}
& .n68-p{flex:1;min-width:0}
& .n68-h{font-size:min(7.4cqw,5.4cqh);letter-spacing:-.04em;line-height:.95}
& .n69{gap:calc(var(--u)*2.4)}
& .n69-h{font-size:min(6.4cqw,4.8cqh);letter-spacing:-.03em;line-height:1.08}
& .n69-b{max-width:40%;text-align:justify}
& .n69-p{position:relative;flex:1;min-height:0;overflow:hidden;margin:0 calc(var(--m)*-.4) calc(var(--m)*-.4);background:var(--g2)}
& .n69-o{position:absolute;z-index:3;left:4%;right:4%;top:5%;font-size:min(7.4cqw,5.4cqh);line-height:1.02;letter-spacing:.01em;color:#fff;text-align:justify;text-align-last:justify}
& .n70{padding:min(6cqw,4.4cqh)}
& .n70-g{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2);min-height:0}
& .n70-h{font-size:min(9.4cqw,6.6cqh);line-height:.82;letter-spacing:-.01em}
& .n70-r{display:flex;flex-direction:column;gap:calc(var(--u)*1.4);min-height:0}
& .n70-p{flex:1;min-height:0}
& .n70-n{font-size:min(12cqw,8.6cqh);font-weight:300;line-height:.8;letter-spacing:-.05em;opacity:.8}
& .n70-f{font-size:min(5cqw,3.6cqh);line-height:.9}
& .n70-b{max-width:46%;text-align:justify;line-height:1.15}
& .n71-smear{position:absolute;z-index:2;left:0;right:0;top:46%;height:18%;background:repeating-linear-gradient(180deg,rgba(255,255,255,.18) 0 calc(var(--u)*1.2),rgba(0,0,0,.12) 0 calc(var(--u)*2.4)),repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 calc(var(--u)*3),transparent 0 calc(var(--u)*6));-webkit-backdrop-filter:blur(calc(var(--u)*1.4)) saturate(1.2);backdrop-filter:blur(calc(var(--u)*1.4)) saturate(1.2)}
& .n71-w{font-family:var(--fdv);font-size:min(14cqw,10cqh);line-height:.9;color:#fff;letter-spacing:-.02em;margin:0}
& .n71-w sup{font-size:.3em;vertical-align:1.6em;font-family:var(--ftv)}
& .n71-d{font-size:min(5cqw,3.6cqh);color:#fff}
& .n72-w{font-size:min(10cqw,7.4cqh);font-weight:800;letter-spacing:-.04em;line-height:.9}
& .n72-p{flex:1;min-height:0;border-radius:calc(var(--u)*1);margin:calc(var(--u)*2) 0}
& .n72-b{max-width:80%}
& .n72-ic{display:flex;gap:calc(var(--u)*1.4);font-size:min(3cqw,2.2cqh)}
& .n72-ic i{font-style:normal}
& .n73-h{font-size:min(8cqw,6cqh);font-weight:400;letter-spacing:-.04em;line-height:1;background:linear-gradient(180deg,var(--ink) 50%,color-mix(in srgb,var(--ink) 25%,transparent) 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
& .n73-btn{padding:.4em .9em;border-radius:calc(var(--u)*.6);background:var(--accent);color:#fff}
& .n73-br{font-size:min(6cqw,4.4cqh);font-weight:700;letter-spacing:-.04em}
& .n74-tag{padding:.3em .8em;border-radius:calc(var(--u)*.6);background:#111;color:#fff}
& .n74-h{font-size:min(9cqw,6.6cqh);font-weight:500;letter-spacing:-.04em;line-height:1;margin-top:calc(var(--u)*3)}
& .n74-l{display:grid;gap:calc(var(--u)*1.2);justify-items:start}
& .n74-l span{padding:.6em 1.2em;border-radius:99px;background:#fff;color:#111;font-size:min(3cqw,2.2cqh)}
& .n74-l span:nth-child(odd){background:rgba(255,255,255,.88)}
& .n75-a{font-size:min(6cqw,4.4cqh);font-weight:500;letter-spacing:-.03em;line-height:1.05}
& .n75-i{font-family:var(--ftv);font-style:italic;font-size:min(6cqw,4.4cqh);line-height:1.05;opacity:.8}
& .n75-n{font-size:min(22cqw,16cqh);font-weight:500;letter-spacing:-.06em;line-height:.8}
& .n75-star{font-style:normal;font-size:min(7cqw,5cqh);color:var(--accent)}
& .n76-r{justify-content:center;gap:calc(var(--u)*1.4)}
& .n76-n{font-size:min(20cqw,14cqh);font-weight:500;letter-spacing:-.06em;color:var(--accent);line-height:.9}
& .n76-arr{font-style:normal;font-size:min(6cqw,4.4cqh);color:var(--accent)}
& .n76-d{display:block;align-self:center;width:min(42cqw,30cqh);aspect-ratio:1;border-radius:50%;background:conic-gradient(var(--accent) calc(var(--p)*1%),#e6e6e6 0);-webkit-mask:radial-gradient(circle,transparent 54%,#000 55%);mask:radial-gradient(circle,transparent 54%,#000 55%)}
& .n77-band{position:absolute;z-index:2;left:0;right:0;top:34%;height:36%;background:repeating-linear-gradient(180deg,rgba(0,0,0,.35) 0 calc(var(--u)*.5),rgba(255,255,255,.08) 0 calc(var(--u)*1));-webkit-backdrop-filter:blur(calc(var(--u)*.8));backdrop-filter:blur(calc(var(--u)*.8))}
& .n77-lb{position:relative;z-index:4}
& .n77-h{font-size:min(8cqw,6cqh);font-weight:400;letter-spacing:.06em;line-height:1.05}
& .n77-pl{justify-content:flex-start;gap:calc(var(--u)*2)}
& .n77-p{padding:.4em .9em;border-radius:99px;background:rgba(255,255,255,.18)}
& .n78{align-items:center;justify-content:center}
& .n78-c{position:relative;width:min(80cqw,62cqh);aspect-ratio:1;border-radius:calc(var(--u)*3);background:var(--accent);padding:calc(var(--u)*3);display:flex;flex-direction:column;overflow:hidden}
& .n78-grid{position:absolute;inset:0;background:linear-gradient(rgba(255,255,255,.14) 1px,transparent 1px) 0 0/16.66% 16.66%,linear-gradient(90deg,rgba(255,255,255,.14) 1px,transparent 1px) 0 0/16.66% 16.66%}
& .n78-c > *{position:relative}
& .n78-mk{font-size:min(5cqw,3.6cqh);margin-bottom:calc(var(--u)*1.6)}
& .n78-h{font-size:min(6.4cqw,4.8cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .n79{gap:calc(var(--u)*.8)}
& .n79-b{display:flex;flex-direction:column;gap:0}
& .n79-d{font-size:min(10cqw,7cqh);line-height:.9;color:var(--accent)}
& .n79-tg{align-self:center;margin-right:auto;margin-left:calc(var(--u)*2);line-height:1.05}
& .n79-n{font-size:min(14cqw,9.6cqh);line-height:.9;margin-top:.06em;letter-spacing:-.01em}
& .n79-c{justify-content:flex-start;gap:calc(var(--u)*2)}
& .n79-c i{font-style:normal;font-size:min(6cqw,4.4cqh)}
& .n79-g{font-size:min(6cqw,4.4cqh)}
& .n80{align-items:center;justify-content:center}
& .n80-p{position:relative;width:min(56cqw,40cqh);height:86%;padding:calc(var(--u)*3);display:flex;flex-direction:column;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.3));border:1px solid rgba(255,255,255,.6);-webkit-backdrop-filter:blur(22px) saturate(1.2);backdrop-filter:blur(22px) saturate(1.2);overflow:hidden}
& .n80-h{font-size:min(7.4cqw,5.4cqh);font-weight:500;letter-spacing:-.04em;line-height:1;color:#fff;text-shadow:0 0 calc(var(--u)*3) rgba(0,0,0,.15)}
& .n80-glow{position:absolute;left:-20%;right:-20%;bottom:-10%;height:46%;background:radial-gradient(50% 50% at 50% 70%,#0e1c38,transparent 70%);filter:blur(calc(var(--u)*2))}
& .n80-s{margin-top:auto;position:relative;color:#fff}
& .n81-t{max-width:40%}
& .n81-g{flex:1;min-height:0;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:calc(var(--u)*1.2);margin:calc(var(--u)*2) 0}
& .n81-w{font-size:min(18cqw,12.6cqh);font-weight:400;letter-spacing:-.05em;line-height:.8;align-self:center}
& .n81-1{grid-area:2/1/3/2}
& .n81-2{grid-area:2/3/3/5;text-align:right}
& .n81-3{grid-area:3/2/4/4}
& .n81-n{grid-area:2/4/3/5;align-self:start;text-align:right}
& .n81-p1{grid-area:1/2/2/3}
& .n81-p2{grid-area:1/4/2/5;height:60%}
& .n81-p3{grid-area:3/1/4/2}
& .n81-p4{grid-area:4/2/5/4}
& .n82-mk{font-size:min(4.4cqw,3.2cqh)}
& .n82-s{margin-left:auto;max-width:36%}
& .n82-g{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:calc(var(--u)*.8);margin:calc(var(--u)*3) 4% calc(var(--u)*2)}
& .n82-t{position:relative;overflow:hidden;background:#1c3148}
& .n82-b{background:var(--accent);color:#0e1f33;padding:calc(var(--u)*1.2);display:flex;align-items:flex-end}
& .n82-d{background:#cfd8e2}
& .n83-pl{padding:.4em 1em;border-radius:99px;border:1px solid rgba(255,255,255,.3)}
& .n83-g{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:calc(var(--u)*1.6);margin:calc(var(--u)*2.4) 0}
& .n83-t{position:relative;overflow:hidden;border-radius:calc(var(--u)*2.4);background:#222}
& .n83-in{position:absolute;z-index:3;inset:auto 0 0 0;padding:calc(var(--u)*1.8);display:flex;flex-direction:column;gap:calc(var(--u)*.6);background:linear-gradient(0deg,rgba(0,0,0,.65),transparent)}
& .n84{flex-direction:row;padding:min(8cqw,6cqh) min(5cqw,4cqh);gap:calc(var(--u)*1.6)}
& .n84-l{position:relative;flex:1;overflow:hidden;background:var(--g2)}
& .n84-li{position:absolute;z-index:3;inset:0;padding:calc(var(--u)*2);display:flex;flex-direction:column;color:#fff}
& .n84-w{font-size:min(11cqw,8cqh);font-weight:900;letter-spacing:-.02em;line-height:.9;color:#fff;text-shadow:0 0 0 #fff;-webkit-text-stroke:max(2px,calc(var(--u)*.6)) #fff;font-family:var(--fdv)}
& .n84-r{flex:1;background:#fff;color:#111;padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .n84-h{font-size:min(5.4cqw,4cqh);font-weight:400;letter-spacing:-.04em;line-height:.95}
& .n84-d{font-size:min(5.4cqw,4cqh);letter-spacing:-.04em}
& .n85-rect{display:block;width:calc(var(--u)*5);height:calc(var(--u)*1.8);background:#fff}
& .n85-dots{display:block;width:calc(var(--u)*10);height:calc(var(--u)*1.8);background:radial-gradient(circle,#fff 0 30%,transparent 35%) 0 0/calc(var(--u)*.9) calc(var(--u)*.9);margin-left:calc(var(--u)*2);margin-right:auto}
& .n85-sp{max-width:36%}
& .n85-h{font-size:min(8.6cqw,6.4cqh);font-weight:500;letter-spacing:-.03em;line-height:1;margin-top:calc(var(--u)*3)}
& .n85-ic{display:flex;gap:calc(var(--u)*2.4);font-size:min(2.4cqw,1.8cqh)}
& .n85-ic i{font-style:normal}
& .n85-dash{display:block;width:60%;border-top:max(1px,calc(var(--u)*.2)) dashed rgba(255,255,255,.8);margin:calc(var(--u)*1) 0}
`);
