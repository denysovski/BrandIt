// BrandIt: "From my templates", third set, part 1 of 4 (designs 1–20).
// Same kit as before: every text is its own layer, photos are slots, sizes follow the format.
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const vt = (s, c = '', st = '') => P(s, `t0 m-vt ${c}`, st); // a small vertical column of text

const sleep = (dark) => (f, im) => `<div class="k m17${dark ? ' dk' : ''}"><i class="m17-gr"></i>${P(f.top, 't1 b up cn m17-top')}<div class="m17-mid">${ph(im, 'm17-p', dark ? 'grey' : '')}${P(f.l1, 'dsp m17-w', 'left:34%;top:4%')}${P(f.l2, 'dsp m17-w', 'left:22%;top:16%')}${P(f.l3, 'dsp m17-w', 'right:0;top:26%')}${P(f.l4, 'dsp m17-w', 'left:0;top:48%')}${P(f.l5, 'dsp m17-w', 'left:9%;top:60%')}${P(f.l6, 'dsp m17-w', 'left:19%;top:72%')}</div>${P(f.credit, 't0 cn m17-cr')}${rows(f.meta, 4, 't0 cn m17-rw')}${P(f.tag, 't0 b up cn')}<div class="k-g"></div><div class="m17-ft">${P(f.foot, 't2 md up')}</div><div class="k-r e">${P(f.date, 't2')}<p class="t0 m17-pill">${esc(f.sig)}</p></div></div>`;

export const more13aTemplates = [
  // 1 · one huge number with a small photo beside it, a thin column of text standing above
  { id: 'k-number-plane', name: 'Number and plane', cat: 'Swiss', look: lk('#d9d9d6', '#1b1b1b', '#1b1b1b', 'black', 'grotesk'), art: LT,
    fields: { n: '117', note: 'Built on a single idea and printed in one colour, the series follows how a shape becomes familiar. Each issue takes one object and looks at it until it turns into a sign. Issue 117 looks at flight: the outline that everyone knows and nobody has drawn.', cap: 'North studio, issue 117, printed in Prague.', page: '117' },
    html: (f, im) => `<div class="k m01">${vt(f.note, 'm01-v')}${P(f.page, 't0 m01-pg')}<div class="m01-r">${P(f.n, 'dsp m01-n')}${ph(im, 'm01-p', 'grey')}</div>${vt(f.cap, 'm01-c')}</div>` },

  // 2 · notes in every corner, a number in the middle, a small photo rising from the bottom edge
  { id: 'k-corner-notes', name: 'Corner notes', cat: 'Swiss', look: lk('#f8f1e3', '#141414', '#141414', 'grotesk', 'grotesk'), art: LT,
    fields: { tl: 'STILL BE\nABLE\nTO\nDO', tc: 'THE ABBREVIATION\nOF “OFF THE CHARTS” IS “OTC”,\nWHICH IS ALSO\nTHE ABBREVIATION OF\nEACH INITIAL LETTER', tr: 'WHAT I LIKE,\nAND\nMAKE', ml: 'AND “COMMON\nMUSEUM LAW”.\nTHIS INEXPLICABLE\nSENSE OF RULE\nIS ANOTHER\nOBSESSION OF MINE.', brand: 'NORTHWORK©', n: '159\n6', bl: 'OFF\nTHE LINE', date: '2026/3/22', fl: 'SOME\nSLOW PROGRESS.', fr: 'I’M\nGLAD TO' },
    html: (f, im) => `<div class="k m02">${P(f.tl, 'm02-big', 'grid-area:1/1')}${P(f.tc, 't0 cn up m02-tc', 'grid-area:1/2')}${P(f.tr, 'm02-big rt', 'grid-area:1/3')}${P(f.ml, 't0 up m02-ml', 'grid-area:2/1')}${P(f.brand, 'm02-br rt', 'grid-area:2/3')}${P(f.n, 'm02-n rt', 'grid-area:3/2')}${P(f.bl, 'm02-big m02-bl', 'grid-area:4/1')}${P(f.date, 'm02-big rt m02-bl', 'grid-area:4/3')}${P(f.fl, 'm02-big m02-f', 'grid-area:5/1')}${ph(im, 'm02-p', '')}${P(f.fr, 'm02-big rt m02-f', 'grid-area:5/3')}</div>` },

  // 3 · a light number and a square photo on one line, a framed white page, the wordmark leaving the edge
  { id: 'k-number-photo', name: 'Number and photo', cat: 'Minimal', look: lk('#0b0b0b', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT, slots: ['Corner'],
    fields: { n: '001', a: 'The stone that stands through every season is no stone: it is a habit, kept in place by the hands that return to it every morning.', b: 'The stone that stands through every season.', word: 'north' },
    html: (f, im, b, c, ims = []) => `<div class="k m03"><div class="m03-c">${ph(ims[0] || im, 'm03-cn', 'grey')}${vt(f.a, 'm03-v1')}<div class="m03-r">${P(f.n, 'dsp m03-n')}${ph(im, 'm03-p', '')}</div>${vt(f.b, 'm03-v2')}${P(f.word, 'dsp m03-w')}</div></div>` },

  // 4 · a ruled sheet of huge decimals, some cut by the grid, a dense column of notes
  { id: 'k-numbers-grid', name: 'Decimal grid', cat: 'Swiss', look: lk('#8f8f8f', '#0d0d0d', '#0d0d0d', 'black', 'grotesk'), art: LT,
    fields: { word: 'octavo', a: '86.1', b: '86.2', big: '87.4', s1: '88.5', s2: '88.6', s3: '89.7', s4: '89.8', last: '87.3', notes: 'Octavo is a journal of typography printed in eight issues. Every number on this sheet is a page, a weight or a year, set on the same grid that holds the text. Nothing is decoration; the numbers are the index. Read across for the issues, read down for the years they came out. The grid stays, the content changes.' },
    html: (f) => `<div class="k m04"><div class="m04-s"><i class="m04-g"></i>${P(f.word, 't1 m04-wd')}${P(f.a, 'dsp m04-a')}${P(f.b, 'dsp m04-b')}${P(f.big, 'dsp m04-big')}${P(f.s1, 't1 m04-s1')}${P(f.s2, 't1 m04-s2')}${P(f.s3, 't1 m04-s3')}${P(f.s4, 't1 m04-s4')}${P(f.last, 'dsp m04-l')}${P(f.notes, 'm04-x')}</div></div>` },

  // 5 · an artists' series: two photos, two names in bold, small labels and a mono caption
  { id: 'k-artist-series', name: 'Artist series', cat: 'Editorial', look: lk('#dfe3df', '#141414', '#141414', 'grotesk', 'grotesk', 'spacemono'), art: LT, slots: ['Second photo'],
    fields: { cap: 'MARA HOLT, PARKED\nCAR, BROOKLYN, 1976©\nTHE ESTATE OF MARA\nHOLT, COURTESY\nNORTH GALLERY,\nSAN FRANCISCO', a: 'JONAS VEIL', b: 'MARA HOLT', l1: 'STORY BEHIND\nTHE IMAGES', l2: 'SEEN BY\nJONAS VEIL', f1: 'THE ARTISTS\nSERIES', f2: 'PARKED CAR, 1976\nJONAS VEIL' },
    html: (f, im, b, c, ims = []) => `<div class="k m05"><div class="m05-top">${ph(im, 'm05-p1', 'grey')}${P(f.cap, 't0 mono up m05-cap')}</div><div class="m05-n">${P(f.a, 'dsp up m05-nm')}${P(f.b, 'dsp up m05-nm')}</div><div class="m05-mid"><div class="m05-ls">${P(f.l1, 't0 b up cn')}${P(f.l2, 't0 b up cn')}</div>${ph(ims[0] || im, 'm05-p2', 'grey')}</div><div class="k-g"></div><div class="m05-ft">${P(f.f1, 't0 b up cn')}${P(f.f2, 't0 b up cn')}</div></div>` },

  // 6 · a white card with half of a numeral leaving its right edge, a short list with square markers
  { id: 'k-half-numeral', name: 'Half numeral', cat: 'Minimal', look: lk('#cfcfcc', '#151515', '#151515', 'black', 'grotesk'), art: LT,
    fields: { n: '9', a: 'NORTH HOTEL GALLERY\n11.02 — 12.01', list1: 'Mira Kanno\nTomas Hel\nhyslom\nNakano\nLeo Sato', b: 'SECOND ROOM\n11.30 — 12.01', list2: 'Ema Ruiz\nKai Yamada' },
    html: (f) => `<div class="k m06"><div class="m06-c">${P(f.n, 'dsp m06-n')}<div class="m06-l"><div class="m06-g"><i></i>${P(f.a, 't0 b up')}</div>${P(f.list1, 't1 m06-li')}<div class="m06-g"><i></i>${P(f.b, 't0 b up')}</div>${P(f.list2, 't1 m06-li')}</div></div></div>` },

  // 7 · one numeral split in two and set apart, columns of underlined text standing on their side
  { id: 'k-split-five', name: 'Split numeral', cat: 'Swiss', look: lk('#ffffff', '#141414', '#141414', 'black', 'grotesk'), art: LT,
    fields: { n: '5', a: 'Works from the first semester\nof visual design at North 2026/2027', b: 'Ade, ade, Gutenberg ade.', c: 'With a foreword by Dr. Lena Moor' },
    html: (f) => `<div class="k m07">${P(f.n, 'dsp m07-n m07-t')}${P(f.n, 'dsp m07-n m07-b')}${P(f.a, 'b m07-v m07-v1')}${P(f.b, 'b m07-v m07-v2')}${P(f.c, 'b m07-v m07-v3')}</div>` },

  // 8 · reduction as a layout: a bold two-line title, a dark photo strip, a huge right-set statement
  { id: 'k-structure-visible', name: 'Structure visible', cat: 'Professional', look: lk('#f7f7f6', '#151515', '#151515', 'tight', 'grotesk'), art: LT, slots: ['Bottom photo'],
    fields: { labels: 'Order · 04 · · Control', title: 'INTENTIONAL\n/  REDUCTION', side: 'CONTROL DEFINES THE\nVISUAL OUTCOME.', para: 'RESTRAINT REQUIRES PRECISION AND AWARENESS AT EVERY STAGE OF THE PROCESS. THERE IS NO ROOM FOR ACCIDENTAL DECISIONS OR UNNECESSARY GESTURES.', less: 'LESS ELEMENTS DEMAND\nMORE PRECISION.', big: 'STRUCTURE\nBECOMES\nVISIBLE', mark: '05 · Logic' },
    html: (f, im, b, c, ims = []) => `<div class="k m08">${rows(f.labels, 4, 't0 m08-lb')}<div class="m08-r"><div class="k-c m08-l">${P(f.title, 'dsp up m08-t')}<div class="k-g"></div>${P(f.less, 't0 up')}</div>${ph(im, 'm08-p', 'grey')}<div class="k-c m08-s">${P(f.side, 't0 up')}<div class="k-g"></div>${P(f.para, 't0 up m08-x')}</div></div>${rows(f.mark, 2, 't0 m08-lb')}<div class="k-g"></div>${P(f.big, 'dsp up rt m08-b')}${ph(ims[0] || im, 'm08-p2', 'grey')}</div>` },

  // 9 · a talk series: a giant numeral cut into the white half, the title and the time in the black half
  { id: 'k-graphic-dialogue', name: 'Talk series', cat: 'Event', look: lk('#ffffff', '#0b0b0b', '#0b0b0b', 'grotesk', 'grotesk'), art: LT,
    fields: { n: '12', lead: 'A series\nof visual\nconversations', sched: '10.00\nAna Kovac &\nLeo Brandt\n12.00\nMira Holt &\nJan Sobota\n14.00\nKenji Hara &\nEva Lind\n16.00\nTom Weiss &\nNora Pike', n2: '12\n12', title: 'Graphic\nDialogue', a: 'Main Lecture Theatre\nNorth School of\nCommunication\nRiver Street 12', b: 'To book email:\nhello@north.studio' },
    html: (f) => `<div class="k m09"><div class="m09-t">${P(f.n, 'dsp m09-n')}<div class="m09-s">${P(f.lead, 't3 md m09-ld')}${P(f.sched, 't1 b m09-sc')}</div></div><div class="m09-b">${P(f.n2, 'dsp m09-n2')}<div class="m09-bt">${P(f.title, 'dsp m09-ti')}<div class="k-r">${P(f.a, 't0 b')}${P(f.b, 't0 b')}</div></div></div></div>` },

  // 10 · a biennale poster: huge black numerals, a rounded black block with the title, a band of credits
  { id: 'k-biennale', name: 'Biennale', cat: 'Event', look: lk('#ffffff', '#0d0d0d', '#0d0d0d', 'black', 'grotesk'), art: LT,
    fields: { n: '2\n3', title: 'north\nbiennale', date: '13.12.2026 – 27.01.2027', a: 'North Gallery of Fine Arts, River Avenue 9', b: 'Painting, sculpture, print, video, comics, illustration and animation', logos: 'NORTH · CITY · ARTS' },
    html: (f) => `<div class="k m10">${P(f.n, 'dsp m10-n')}<div class="m10-blk">${P(f.title, 'dsp m10-t')}${P(f.date, 't0')}</div><div class="m10-band"><div class="k-c">${P(f.a, 't0 b')}${P(f.b, 't0')}</div>${rows(f.logos, 3, 't0 b up m10-lg')}</div></div>` },

  // 11 · a journal issue: letters cut by the edges, spaced dates, a features list and a vertical title
  { id: 'k-journal-issue', name: 'Journal issue', cat: 'Editorial', look: lk('#ffffff', '#151515', '#151515', 'grotesk', 'grotesk', 'spacemono'), art: LT,
    fields: { r: 'R', n: 'N', when: 'J A N\nF E B\n’ 2 7', issue: 'I N  T H I S\nI S S U E', a: 'graphic discourse:\na tale of two typefaces', b: 'open and close:\ntitle design for television', feat: 'FEATURES', l1: 'saul vance\npia zwart\nalvin lund\nlester bell\nlou dorr', l2: 'el lissen   paul rand\njosef brock\nshigeo fuka\narmin hoff\nwolf weingart', side: 'J O U R N A L  F O R  G R A P H I C  D E S I G N' },
    html: (f) => `<div class="k m11">${P(f.r, 'dsp m11-r')}<i class="m11-eq"></i><i class="m11-eq m11-eq2"></i><i class="m11-sl"></i>${P(f.n, 'dsp m11-nn')}${P(f.when, 't2 b cn m11-wh')}${P(f.issue, 't1 b m11-is')}${P(f.a, 't1 mono m11-a')}${P(f.b, 't1 mono m11-b')}<div class="m11-f">${P(f.feat, 't1 b up')}<div class="m11-fc">${P(f.l1, 't1')}${P(f.l2, 't1')}</div></div>${P(f.side, 't1 m11-sd')}</div>` },

  // 12 · an exhibition notice: a heavy two-line title, a manifesto line, a wide photo and the dates
  { id: 'k-ornament-crime', name: 'Manifesto notice', cat: 'Editorial', look: lk('#ececea', '#1d1d1d', '#1d1d1d', 'black', 'grotesk'), art: LT,
    fields: { title: 'ORNAMENT IS\n—CRIME .', lead: 'A visual manifesto for modern architecture, from early 1900s designs to the buildings that carry the austere style into the 21st century.', kind: 'EXHIBITION', date: '15.03 | 20.03', addr: 'River Street 63, Prague' },
    html: (f, im) => `<div class="k m12">${P(f.title, 'dsp up m12-t')}${P(f.lead, 't1 m12-ld')}${ph(im, 'm12-p', 'grey')}${P(f.kind, 'm12-d')}${P(f.date, 'm12-d')}<div class="k-g"></div>${P(f.addr, 't1')}</div>` },

  // 13 · a home tour: a logo and a code on top, a headline with one bold word, a photo and huge dates
  { id: 'k-estate-tour', name: 'Home tour', cat: 'Professional', look: lk('#dcdcda', '#121212', '#121212', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'Find', b: 'Yourself', c: 'Here.', scan: 'SCAN HERE', lead: 'Join our exclusive home\ntour this weekend', addr: 'Mira House, 3056 Chestnut Road', days: 'SAT–SUN, AUG', time: '10AM–04PM', big: '17–18', f1: 'Book a tour •\nwww.northhomes.com', f2: 'Alex Hart, +123 456 789' },
    html: (f, im, b) => `<i class="m13-gr"></i><div class="k m13"><div class="k-r">${mk(b, 'm13-mk')}<div class="m13-qr">${qr(13)}${P(f.scan, 't0 b cn')}</div></div><div class="m13-h">${P(f.a, 'm13-ht')}${P(f.b, 'm13-ht b')}${P(f.c, 'm13-ht')}</div>${ph(im, 'm13-p', '')}<div class="m13-i"><div class="k-c">${P(f.lead, 't1')}${P(f.addr, 't0')}</div><div class="k-c">${P(f.days, 't1 b')}${P(f.big, 'dsp m13-big')}</div>${P(f.time, 't1 b rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.f1, 't0')}${P(f.f2, 't0 rt')}</div></div>` },

  // 14 · a light card on black: tiny numbers, a heavy right-set title, a photo filling the lower part
  { id: 'k-shadow-card', name: 'Shadow card', cat: 'Bold photo', look: lk('#000000', '#1b1b1b', '#1b1b1b', 'black', 'grotesk'), art: LT,
    fields: { nums: '21\n02\n12', i: 'AJ', title: 'THE\nSHADOW\nOF YOUR\nSMILE' },
    html: (f, im) => `<div class="k m14"><div class="m14-c"><div class="m14-r">${P(f.nums, 't0 m14-nm')}${P(f.i, 't0 m14-i')}${P(f.title, 'dsp up rt m14-t')}</div>${ph(im, 'm14-p', 'grey')}</div></div>` },

  // 15 · a white sheet in a black frame: a heavy title, a small photo with a vertical line, a wide photo
  { id: 'k-space-walls', name: 'Space between walls', cat: 'Professional', look: lk('#000000', '#111111', '#111111', 'black', 'grotesk'), art: LT, slots: ['Wide photo'],
    fields: { a: 'Book a Tour •\nwww.northhomes.com', title: 'The\nSpace', sub: 'Between Walls', phone: 'Alex Hart, +123 456 789', lead: 'Join our exclusive home tour\nthis weekend', f1: 'Mira House, 3056\nChestnut Road', f2: 'Sat–Sun, Aug\n17–18 • 10AM–4PM' },
    html: (f, im, b, c, ims = []) => `<div class="k m15"><div class="m15-c"><div class="m15-r"><div class="k-c">${P(f.a, 't1 md')}<div class="m15-ph">${ph(im, 'm15-p', '')}${P(f.phone, 't2 md m15-v')}</div></div><div class="k-c m15-tc">${P(f.title, 'dsp m15-t rt')}${P(f.sub, 'dsp m15-s rt')}<div class="k-g"></div>${P(f.lead, 't1 md rt')}</div></div>${ph(ims[0] || im, 'm15-p2', '')}<div class="k-r e">${P(f.f1, 't1 md')}${P(f.f2, 't1 md rt')}</div></div></div>` },

  // 16 · a yellow square over a black and white city: a light title, two notes, the venue
  { id: 'k-archetypes', name: 'Archetypes', cat: 'Event', look: lk('#5a5a5a', '#1a1a1a', '#ffee10', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'ARCHE', b: 'TYPES', on: 'ON VIEW\nSEP 06 -\nOCT 10', addr: '157\nBOWERY ST,\nNY', venue: 'GALERIA NORTH\nNEW YORK' },
    html: (f, im) => `${img(im, 'grey')}<div class="k m16"><div class="m16-sq">${P(f.a, 'm16-t')}${P(f.b, 'm16-t m16-in')}<div class="k-r">${P(f.on, 't1 up')}${P(f.addr, 't1 up rt')}</div><div class="k-g"></div>${P(f.venue, 'm16-v rt up')}</div></div>` },

  // 17 · a daily poster: lines of a sentence staggered around a square photo, credits below
  { id: 'k-sleep-now', name: 'Staggered lines', cat: 'Editorial', look: lk('#f1f0ec', '#121212', '#121212', 'grotesk', 'grotesk'), art: LT,
    fields: { top: '©2026 NORTH\nALL RIGHTS RESERVED.', l1: 'SLEEP', l2: 'NOW', l3: 'IT’S', l4: 'TIME', l5: 'TO END', l6: 'THIS STORY', credit: '“Sleep now”\n©MMXXVI North, all rights reserved.', meta: 'Daily poster design · Years of production 2026 · Designer North · No. 099', tag: 'DAILY POSTER\nDESIGN', foot: 'NORTH GRAPHIC DESIGN.   DESIGNED WITH CARE IN PRAGUE', date: '2026 04/15', sig: 'North' },
    html: sleep(false) },

  // 18 · the same staggered poster at night, a cold photo on black
  { id: 'k-sleep-now-dark', name: 'Staggered lines, night', cat: 'Editorial', look: lk('#0d0d0d', '#f2f2f2', '#f2f2f2', 'grotesk', 'grotesk'), art: DK,
    fields: { top: '©2026 NORTH\nALL RIGHTS RESERVED.', l1: 'SLEEP', l2: 'NOW', l3: 'IT’S', l4: 'TIME', l5: 'TO END', l6: 'THIS STORY', credit: '“Sleep now”\n©MMXXVI North, all rights reserved.', meta: 'Daily poster design · Years of production 2026 · Designer North · No. 100', tag: 'DAILY POSTER\nDESIGN', foot: 'NORTH GRAPHIC DESIGN.   DESIGNED WITH CARE IN PRAGUE', date: '2026 04/16', sig: 'North' },
    html: sleep(true) },

  // 19 · a photo behind ribbed glass: small bracketed labels scattered, a two-line title
  { id: 'k-mood-trend', name: 'Ribbed glass', cat: 'Bold photo', look: lk('#2a2520', '#f2ede6', '#f2ede6', 'grotesk', 'grotesk'), art: DK,
    fields: { y: '[ 2026 ]', n3: '[03]', w1: 'dusk', w2: 'friday, 13', w3: 'it', n1: '[01]', a: 'HALLOWEEN', b: 'MOOD TREND', n2: '[02]', sub: 'WE CREATE TRENDY IMAGES\nFROM YOUR PORTRAIT', w4: 'Y2K style', f1: 'NORTH', f2: 'EDUCATION' },
    html: (f, im) => `${img(im, '')}<i class="m19-rib"></i><div class="k m19">${P(f.y, 't2 m19-s', 'left:var(--m);top:9%')}${P(f.n3, 't2 m19-s', 'right:calc(var(--m)*1.6);top:15%')}${P(f.w1, 't3 m19-s', 'left:24%;top:20%')}${P(f.w2, 't3 m19-s', 'left:var(--m);top:31%')}${P(f.w3, 't2 m19-s', 'right:calc(var(--m)*1.6);top:34%')}<div class="m19-h">${P(f.n1, 't2 m19-n1')}${P(f.a, 'dsp up m19-t')}<div class="m19-r">${P(f.b, 'dsp up m19-t rt')}${P(f.n2, 't2')}</div>${P(f.sub, 't3 up m19-sub')}</div>${P(f.w4, 't3 m19-s', 'left:24%;top:80%')}<div class="k-g"></div><div class="k-r e">${P(f.f1, 't2 up')}${P(f.f2, 't2 up rt')}</div></div>` },

  // 20 · a white card with a four-letter monogram set as a square, a stamp and a small address
  { id: 'k-monogram-card', name: 'Monogram card', cat: 'Brand identity', look: lk('#e4e4e2', '#121212', '#121212', 'black', 'grotesk', 'spacemono'), art: LT,
    fields: { a: 'N', b: 'S', c: 'T', d: '–', name: 'NST\nSERIGRAPHY', addr: 'via River 5\n20875 North (MB)\nTel +39 039 651 872\nFax +39 039 689 44 13', web: 'info@nst.studio\nwww.nst.studio' },
    html: (f) => `<div class="k m20"><div class="m20-c"><div class="m20-st">${P(f.a + ' ' + f.b + '\n' + f.c + ' ' + f.d, 't0 b')}</div><div class="m20-mg">${P(f.a, 'dsp')}${P(f.b, 'dsp')}${P(f.c, 'dsp')}${P(f.d, 'dsp')}</div><div class="m20-ad">${P(f.name, 't0 mono up')}${P(f.addr, 't0 mono')}${P(f.web, 't0 mono')}</div></div></div>` },
];

export const more13aCss = css(`
& .m-vt{writing-mode:vertical-rl;font-size:calc(var(--u)*1.15);line-height:1.35;overflow:hidden}
& .m01{display:block}
& .m01-v{position:absolute;left:58%;top:var(--m);height:36%;max-width:12%}
& .m01-pg{position:absolute;right:calc(var(--m)*1.6);top:20%}
& .m01-r{position:absolute;left:0;right:0;top:50%;translate:0 -50%;display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*2.4)}
& .m01-n{font-size:min(30cqw,25cqh);font-weight:900;letter-spacing:-.07em;line-height:.8}
& .m01-p{width:min(25cqw,22cqh);aspect-ratio:1.25;flex:none}
& .m01-c{position:absolute;left:58%;bottom:var(--m);height:22%}
& .m02{display:grid;grid-template-columns:1fr 1.25fr 1fr;grid-template-rows:auto auto 1fr auto auto;gap:calc(var(--u)*1.4) calc(var(--u)*2)}
& .m02-big{font-size:min(4.6cqw,3.7cqh);font-weight:500;line-height:.98;letter-spacing:-.02em;text-transform:uppercase}
& .m02-tc{line-height:1.15}
& .m02-ml{line-height:1.15}
& .m02-br{font-size:min(4.4cqw,3.6cqh);font-weight:500;letter-spacing:-.02em;align-self:end}
& .m02-n{font-size:min(4.6cqw,3.7cqh);font-weight:500;line-height:1;align-self:center}
& .m02-bl{align-self:end}
& .m02-f{align-self:end}
& .m02-p{grid-column:2;grid-row:4 / 6;align-self:end;justify-self:center;width:min(100%,calc(var(--u)*30));aspect-ratio:.86;margin-bottom:calc(-1*var(--m))}
& .m03{padding:calc(var(--m)*.55)}
& .m03-c{flex:1;position:relative;background:#fbfbfa;overflow:hidden}
& .m03-cn{position:absolute;right:-6%;top:-6%;width:26%;aspect-ratio:1;border-radius:0 0 0 46%}
& .m03-r{position:absolute;left:7%;right:7%;top:50%;translate:0 -50%;display:flex;align-items:center;gap:calc(var(--u)*1.2)}
& .m03-n{font-size:min(23cqw,20cqh);font-weight:400;letter-spacing:-.06em;line-height:.8}
& .m03-p{width:min(23cqw,18cqh);aspect-ratio:1;flex:none}
& .m03-v1{position:absolute;left:52%;top:calc(var(--m)*.8);height:30%}
& .m03-v2{position:absolute;left:52%;bottom:calc(var(--m)*.8);height:24%}
& .m03-w{position:absolute;right:-1.5%;bottom:-.06em;font-size:min(12cqw,10cqh);font-weight:500;letter-spacing:-.05em;line-height:1}
& .m04{padding:min(6cqw,5cqh) min(10cqw,8cqh)}
& .m04-s{flex:1;position:relative;background:#f4f4f3;overflow:hidden}
& .m04-g{position:absolute;inset:0;background:linear-gradient(currentColor,currentColor) 50% 0/1px 100% no-repeat,linear-gradient(currentColor,currentColor) 0 25%/100% 1px no-repeat,linear-gradient(currentColor,currentColor) 0 50%/100% 1px no-repeat,linear-gradient(currentColor,currentColor) 0 75%/100% 1px no-repeat;opacity:.3}
& .m04-wd{position:absolute;left:7%;top:30%}
& .m04-a,.m04-b,.m04-big,.m04-l{position:absolute;font-weight:900;letter-spacing:-.07em;line-height:.78;white-space:nowrap}
& .m04-a{left:40%;top:19%;font-size:min(10cqw,8.4cqh);clip-path:inset(0 0 22% 0)}
& .m04-b{right:1%;top:12%;font-size:min(10cqw,8.4cqh)}
& .m04-big{left:-3%;top:41%;font-size:min(30cqw,24cqh)}
& .m04-l{right:2%;bottom:-2%;font-size:min(12cqw,10cqh)}
& .m04-s1{position:absolute;left:38%;top:72%}
& .m04-s2{position:absolute;left:32%;top:75.5%}
& .m04-s3{position:absolute;left:3%;top:79%}
& .m04-s4{position:absolute;left:10%;top:91%}
& .m04-x{position:absolute;right:3%;top:52%;width:21%;font-size:calc(var(--u)*.95);line-height:1.25;text-align:justify}
& .m05{gap:calc(var(--u)*2.2)}
& .m05-top{display:grid;grid-template-columns:1.7fr 1fr;gap:calc(var(--u)*2);flex:1.15;min-height:0}
& .m05-p1{height:100%}
& .m05-cap{line-height:1.25}
& .m05-n{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2)}
& .m05-nm{font-size:min(5.2cqw,4.4cqh);font-weight:700;letter-spacing:-.02em;line-height:1;text-align:center}
& .m05-mid{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2);flex:.8;min-height:0;align-items:start}
& .m05-ls{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.4)}
& .m05-p2{height:100%}
& .m05-ft{display:grid;grid-template-columns:1fr 1fr 1fr 1fr}
& .m05-ft > :nth-child(2){grid-column:4}
& .m06{padding:min(14cqw,10cqh) min(16cqw,12cqh)}
& .m06-c{flex:1;position:relative;background:#fbfbfa;overflow:hidden;box-shadow:0 calc(var(--u)*1.4) calc(var(--u)*3) rgba(0,0,0,.18)}
& .m06-n{position:absolute;right:-26%;top:2%;font-size:min(84cqh,96cqw);font-weight:900;line-height:.74;letter-spacing:-.06em}
& .m06-l{position:absolute;left:9%;top:46%;display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .m06-g{display:flex;gap:calc(var(--u)*1);align-items:center;border-top:1px solid currentColor;padding-top:calc(var(--u)*.8)}
& .m06-g i{width:calc(var(--u)*1.6);height:calc(var(--u)*1.6);background:currentColor;flex:none}
@container (min-aspect-ratio:13/10){& .m06-n{font-size:min(92cqh,60cqw);right:-12%;top:4%}& .m06-l{top:30%}}
& .m06-li{line-height:1.5;padding-left:calc(var(--u)*2.6);margin-bottom:calc(var(--u)*2)}
& .m07{display:block}
& .m07-n{position:absolute;font-size:min(86cqh,100cqw);font-weight:900;line-height:.74;letter-spacing:-.06em}
& .m07-t{right:4%;top:2%;clip-path:inset(0 0 50% 0)}
& .m07-b{left:10%;top:23%;clip-path:inset(50% 0 0 0)}
& .m07-v{position:absolute;writing-mode:vertical-rl;font-size:min(2.6cqw,2cqh);line-height:1.6;text-decoration:underline;text-underline-offset:.25em;text-decoration-thickness:max(1px,.06em)}
& .m07-v1{left:20%;top:var(--m)}
& .m07-v2{left:11%;top:var(--m)}
& .m07-v3{left:52%;bottom:var(--m)}
& .m08{gap:calc(var(--u)*1.6)}
& .m08-lb{opacity:.9}
& .m08-r{display:grid;grid-template-columns:1.25fr .9fr 1fr;gap:calc(var(--u)*2);flex:1.1;min-height:0}
& .m08-t{font-size:min(4.6cqw,3.6cqh);font-weight:600;letter-spacing:-.02em;line-height:1.05;white-space:pre}
& .m08-p{height:100%}
& .m08-x{text-align:justify;line-height:1.25}
& .m08-b{font-size:min(10cqw,7.6cqh);font-weight:600;letter-spacing:-.04em;line-height:.92}
& .m08-p2{align-self:flex-end;width:62%;height:18%;flex:none}
& .m09{padding:0;gap:0}
& .m09-t,.m09-b{flex:1;position:relative;overflow:hidden;min-height:0}
& .m09-b{background:#0b0b0b;color:#fafafa}
& .m09-n{position:absolute;left:-6%;top:-6%;font-size:min(62cqh,56cqw);font-weight:600;letter-spacing:-.07em;line-height:.8}
& .m09-s{position:absolute;right:var(--m);top:var(--m);width:34%;z-index:2;background:#fff;padding:0 0 calc(var(--u)*1) calc(var(--u)*1.4);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
& .m09-ld{line-height:1.05}
& .m09-sc{line-height:1.12}
& .m09-n2{position:absolute;right:-5%;top:-4%;font-size:min(30cqh,26cqw);font-weight:600;letter-spacing:-.07em;line-height:.8;text-align:right}
& .m09-bt{position:absolute;left:var(--m);right:var(--m);bottom:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2.4)}
& .m09-ti{font-size:min(8cqw,6.2cqh);font-weight:500;letter-spacing:-.04em;line-height:.95}
& .m09-bt .k-r{justify-content:flex-start;gap:calc(var(--u)*8)}
& .m10{padding:0}
& .m10-n{position:absolute;left:-8%;top:-4%;font-size:min(56cqh,92cqw);font-weight:900;letter-spacing:-.06em;line-height:.72}
& .m10-blk{position:absolute;right:0;top:0;width:44%;height:36%;background:#0d0d0d;color:#fff;border-bottom-left-radius:46%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1);text-align:center}
& .m10-t{font-size:min(6cqw,4.8cqh);font-weight:700;letter-spacing:-.03em;line-height:.95}
& .m10-band{position:absolute;left:0;right:0;bottom:0;height:22%;background:#0d0d0d;color:#fff;padding:calc(var(--u)*2.6) var(--m);display:flex;flex-direction:column;justify-content:space-between;gap:calc(var(--u)*1.4)}
& .m10-lg{justify-content:flex-start;column-gap:calc(var(--u)*2)}
& .m10-lg span{flex:none;border:1px solid currentColor;border-radius:99px;padding:calc(var(--u)*.4) calc(var(--u)*1.2)}
& .m11{display:block}
& .m11-r{position:absolute;left:-1%;top:-2%;font-size:min(30cqw,24cqh);font-weight:700;line-height:.78}
& .m11-nn{position:absolute;left:30%;bottom:-6%;font-size:min(30cqw,24cqh);font-weight:700;line-height:.78}
& .m11-eq{position:absolute;left:0;top:43%;width:10%;height:4%;background:currentColor}
& .m11-eq2{top:53%}
& .m11-sl{position:absolute;left:58%;top:38%;width:5%;height:20%;background:currentColor;transform:skewX(-30deg)}
& .m11-wh{position:absolute;left:58%;top:12%;letter-spacing:.5em;line-height:2.2}
& .m11-is{position:absolute;left:var(--m);top:34%;letter-spacing:.4em;line-height:2}
& .m11-a{position:absolute;left:52%;right:var(--m);top:34%;letter-spacing:.06em}
& .m11-b{position:absolute;left:52%;right:var(--m);top:59%;letter-spacing:.06em}
& .m11-f{position:absolute;left:52%;right:8%;top:69%;display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .m11-fc{display:grid;grid-template-columns:1fr 1.4fr;gap:calc(var(--u)*2)}
& .m11-sd{position:absolute;right:calc(var(--m)*.6);top:var(--m);writing-mode:vertical-rl;opacity:.6;white-space:nowrap}
& .m12{gap:calc(var(--u)*2.2)}
& .m12-t{font-size:min(9cqw,7cqh);font-weight:800;letter-spacing:.01em;line-height:1}
& .m12-ld{max-width:62%;line-height:1.3}
& .m12-p{flex:1;min-height:0;max-height:40%}
& .m12-d{font-size:min(5cqw,4.2cqh);font-weight:300;letter-spacing:.02em;line-height:1.15}
& .m13-gr{position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.08) .5px,transparent .8px) 0 0/4px 4px}
& .m13{gap:calc(var(--u)*1.8)}
& .m13-mk{font-size:calc(var(--u)*3.6)}
& .m13-qr{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4)}
& .m13-qr .k-qr{width:calc(var(--u)*7)}
& .m13-h{display:flex;flex-wrap:wrap;column-gap:.25em;align-items:baseline}
& .m13-ht{font-size:min(8.4cqw,6.4cqh);letter-spacing:-.02em;line-height:1;font-weight:400}
& .m13-ht.b{font-weight:800}
& .m13-p{flex:1;min-height:0}
& .m13-i{display:grid;grid-template-columns:1fr 1.5fr auto;gap:calc(var(--u)*2);align-items:start}
& .m13-big{white-space:nowrap;font-size:min(14cqw,11cqh);font-weight:400;letter-spacing:-.04em;line-height:.9;margin-top:calc(var(--u)*1)}
& .m14{padding:min(11cqw,9cqh) min(11cqw,8cqh)}
& .m14-c{flex:1;background:#eeeeec;display:flex;flex-direction:column;min-height:0}
& .m14-r{display:grid;grid-template-columns:auto 1fr auto;gap:calc(var(--u)*2);padding:calc(var(--u)*2.4);align-items:start}
& .m14-nm{line-height:1.2}
& .m14-i{align-self:center}
& .m14-t{font-size:min(7.4cqw,6cqh);font-weight:800;letter-spacing:-.01em;line-height:1}
& .m14-p{flex:1;min-height:0}
& .m15{padding:min(4cqw,3cqh)}
& .m15-c{flex:1;background:#fff;color:#111;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2);min-height:0}
& .m15-r{display:grid;grid-template-columns:1fr 1.15fr;gap:calc(var(--u)*2);flex:1;min-height:0}
& .m15-r > .k-c{min-height:0}
& .m15-ph{flex:1;display:flex;gap:calc(var(--u)*1.4);min-height:0;margin-top:calc(var(--u)*2)}
& .m15-p{flex:1;min-height:0}
& .m15-v{writing-mode:vertical-rl;rotate:180deg;white-space:nowrap}
& .m15-t{font-size:min(10cqw,8cqh);font-weight:800;letter-spacing:-.04em;line-height:.88}
& .m15-s{font-size:min(5cqw,4cqh);font-weight:700;letter-spacing:-.02em;line-height:1;margin-top:calc(var(--u)*.8)}
& .m15-p2{flex:1.15;min-height:0}
& .m16{align-items:center;justify-content:center}
& .m16-sq{width:min(78cqw,70cqh);aspect-ratio:1;max-height:100%;background:var(--accent);color:#1a1a1a;padding:calc(var(--u)*1.6);display:flex;flex-direction:column;gap:calc(var(--u)*.6)}
& .m16-t{font-size:min(9.6cqw,8.6cqh);font-weight:300;letter-spacing:-.03em;line-height:.9}
& .m16-in{padding-left:18%;margin-bottom:calc(var(--u)*2)}
& .m16-v{font-size:min(5cqw,4.4cqh);font-weight:300;letter-spacing:-.03em;line-height:.95}
& .m17{gap:calc(var(--u)*1.2);align-items:center}
& .m17-gr{position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.07) .5px,transparent .9px) 0 0/3px 3px;pointer-events:none}
& .m17.dk .m17-gr{background:radial-gradient(rgba(255,255,255,.07) .5px,transparent .9px) 0 0/3px 3px}
& .m17-top{line-height:1.05}
& .m17-mid{position:relative;width:min(96%,calc(var(--u)*92));flex:0 0 auto;height:min(56%,calc(var(--u)*62));margin:calc(var(--u)*1.6) 0}
& .m17-p{position:absolute;left:24%;top:10%;width:48%;height:68%}
& .m17-w{position:absolute;font-size:min(8.6cqw,6.8cqh,calc(var(--u)*8.6));font-weight:500;letter-spacing:-.05em;line-height:.9;white-space:nowrap;z-index:2}
& .m17-cr{line-height:1.2}
& .m17-rw{width:min(70%,calc(var(--u)*60));column-gap:calc(var(--u)*1.2)}
& .m17-rw span{border-left:1px solid currentColor;padding-left:calc(var(--u)*.8)}
& .m17-rw span:first-child{border:0;padding:0}
& .m17-ft{width:100%;border-top:1px solid currentColor;padding-top:calc(var(--u)*.8)}
& .m17 > .k-r{width:100%}
& .m17-pill{border:1px solid currentColor;border-radius:99px;padding:calc(var(--u)*.3) calc(var(--u)*2)}
& .m19-rib{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.1) 0 1px,rgba(0,0,0,.22) 1px 2px,rgba(255,255,255,.05) 2px 5px);-webkit-backdrop-filter:blur(2.5px);backdrop-filter:blur(2.5px)}
& .m19{display:block}
& .m19-s{position:absolute}
& .m19-h{position:absolute;left:calc(var(--m)*.6);right:var(--m);top:46%;display:flex;flex-direction:column;gap:calc(var(--u)*.4)}
& .m19-n1{position:absolute;left:0;top:0}
& .m19-t{font-size:min(7.6cqw,6.4cqh);font-weight:500;letter-spacing:-.02em;line-height:1;padding-left:calc(var(--u)*5)}
& .m19-r{display:flex;justify-content:flex-end;gap:calc(var(--u)*1.2)}
& .m19-sub{padding-left:calc(var(--u)*8);margin-top:calc(var(--u)*2);line-height:1.15}
& .m19 > .k-g{display:none}
& .m19 > .k-r{position:absolute;left:var(--m);right:var(--m);bottom:var(--m)}
& .m20{align-items:center;justify-content:center}
& .m20-c{position:relative;width:min(76cqw,58cqh);aspect-ratio:.72;max-height:94%;background:#fdfdfc;box-shadow:calc(var(--u)*.8) calc(var(--u)*1.6) calc(var(--u)*3) rgba(0,0,0,.18)}
& .m20-st{position:absolute;right:9%;top:6%;border:max(1px,calc(var(--u)*.2)) solid currentColor;box-shadow:calc(var(--u)*.5) calc(var(--u)*-.5) 0 -1px #fdfdfc,calc(var(--u)*.5) calc(var(--u)*-.5) 0 0 currentColor;padding:calc(var(--u)*.5) calc(var(--u)*.7)}
& .m20-st p{font-size:calc(var(--u)*1.3);line-height:1.05;white-space:pre}
& .m20-mg{position:absolute;left:18%;right:16%;top:30%;display:grid;grid-template-columns:1fr 1fr;row-gap:calc(var(--u)*4)}
& .m20-mg p{font-size:min(13cqw,9.6cqh);font-weight:900;line-height:.9}
& .m20-mg p:nth-child(even){text-align:right}
& .m20-ad{position:absolute;left:7%;bottom:8%;display:flex;flex-direction:column;gap:calc(var(--u)*1);font-size:calc(var(--u)*.9)}
& .m20-ad p{font-size:calc(var(--u)*.95);line-height:1.35}
`);
