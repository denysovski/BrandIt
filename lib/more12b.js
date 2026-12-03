// BrandIt: "From my templates", second set, part 2 of 2 (designs 22–42).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, lk, DK, LT } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const PIN = '<svg class="k-sym w22-ic" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/><path d="M6 15l6-7 6 7"/></svg>';
const ARR = '<svg class="k-sym w25-ar" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 10h34M28 3l8 7-8 7"/></svg>';
const DOWN = '<svg class="k-sym w40-ar" viewBox="0 0 20 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 2v34M2 28l8 8 8-8"/></svg>';
// a block with two rounded notches cut from its bottom edge
const NOTCH = '<svg class="k-sym w29-n" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h300v100H225a28 28 0 0 1-28-28V36h-6v64h-82V36h-6v36a28 28 0 0 1-28 28H0Z" fill="currentColor"/></svg>';
// quarter-circle tiles: our own mark for the shapes poster
const TILES = '<svg class="k-sym w32-mk" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0h30a30 30 0 0 1-30 30Z M70 0h30v30a30 30 0 0 1-30-30Z M35 35h30v30H35Z M0 70a30 30 0 0 1 30 30H0Z M100 70v30H70a30 30 0 0 1 30-30Z" fill="currentColor"/></svg>';
const ARCH = '<svg class="k-sym w32-ar" viewBox="0 0 160 110" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 4h152v34h-28a48 48 0 0 0-96 0H4Z M4 106V72h28a48 48 0 0 0 96 0h28v34Z"/></svg>';
const CIRC = '<i class="w26-o" aria-hidden="true"></i>';

export const more12bTemplates = [
  // 22 · a tour list: five huge dates with the city and the trail on the right, ruled rows
  { id: 'k-tour-dates', name: 'Tour dates', cat: 'Event', look: lk('#2c3e50', '#f6f7a8', '#f6f7a8', 'grotesk', 'grotesk'), art: DK,
    fields: { label: 'HIKE CLUB WORLD TOUR 2026', intro: 'Five cities.\nFive iconic trails.\nOne community.', tour: 'MAR 28 · SYDNEY · Blue Mountains\nAPR 18 · PARIS · Fontainebleau\nMAY 16 · LONDON · Seven Sisters\nSEP 12 · CAPE TOWN · Table Mountain\nNOV 7 · LOS ANGELES · Runyon Canyon' },
    html: (f, im, b) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,.2) 70%,transparent)"></div><div class="k w22"><div class="w22-lb">${PIN}${P(f.label, 't2 b up')}</div><div class="k-r m">${P(f.intro, 't2 md')}${mk(b, 'w22-mk')}</div><div class="w22-l">${list(f.tour).slice(0, 5).map((r) => { const [d, c, p] = r.split(/\s*·\s*/); return `<div class="w22-r">${P(d || '', 'dsp w22-d')}${P(`${c || ''}\n${p || ''}`, 't2 b rt w22-c')}</div>`; }).join('')}</div><div class="k-g"></div></div>` },

  // 23 · two yellow cards over a grey photo: one with a picture and a wide title, one with the story
  { id: 'k-two-cards', name: 'Two cards', cat: 'Event', look: lk('#4a4a4a', '#1a1a10', '#e6ee3a', 'wide', 'grotesk'), art: DK, slots: ['Card photo'],
    fields: { date: 'OCTOBER\n1–4', place: 'Harbour Tower Plaza\nNorth st. 23A, 1st floor', title: 'LEAVE YOUR\nDOUBTS\nAT ZERO', logos: 'N52 · NORTH CAFÉ · NORDSKI', lead: 'EVERY JOURNEY TOWARD A GOAL\nIS A MARATHON.', body: 'A marathon takes discipline, endurance and patience. The greatest opponent we face isn’t other people — it’s our own doubts. We want everyone to experience the taste of victory and leave their doubts behind.', when: '10.1–10.4', addr: 'Harbour Tower Plaza\nNorth st. 23A' },
    html: (f, im, b, c, ims = []) => `${img(im, 'grey')}<div class="k w23"><div class="w23-cs"><div class="w23-a">${img(ims[0] || im, '')}<div class="w23-in"><div class="k-r">${P(f.date, 't2 b up w23-ac')}${P(f.place, 't0 b rt w23-wh')}</div><div class="k-g"></div>${P(f.title, 'dsp cn w23-t')}${rows(f.logos, 3, 't0 b up w23-wh')}</div></div><div class="w23-b">${rows(f.logos, 3, 't1 b up')}${P(f.title, 'dsp cn w23-gh')}${P(f.lead, 't1 b up')}${P(f.body, 't0 w23-x')}<div class="k-g"></div><div class="k-r e">${P(f.when, 't1 b')}${P(f.addr, 't0 b rt')}</div></div></div></div>` },

  // 24 · a sport app tile: photo on top, an orange panel with two ruled lines of text and store badges
  { id: 'k-athlete-tile', name: 'Athlete app', cat: 'Sport', look: lk('#ef7b22', '#ffffff', '#ef7b22', 'condensed', 'grotesk'), art: DK,
    fields: { brand: 'north', a: 'Train. Compete.', b: 'Share', s1: 'Google Play', s2: 'App Store' },
    html: (f, im) => `<div class="k w24"><div class="w24-ph">${img(im, '')}${P(f.brand, 'dsp w24-br')}</div><div class="w24-p">${P(f.a, 'dsp w24-t')}${P(f.b, 'dsp w24-t')}<div class="k-g"></div><div class="w24-st">${P(f.s1, 't2 b w24-pl')}${P(f.s2, 't2 b w24-pl')}</div></div></div>` },

  // 25 · a feed post: a dark photo, two words with the second in the accent, a short note and an arrow
  { id: 'k-strategy-tile', name: 'Strategy post', cat: 'Professional', look: lk('#2a2a2a', '#ffffff', '#d7ec2a', 'condensed', 'grotesk'), art: DK,
    fields: { a: 'DIGITAL', b: 'STRATEGY', note: 'isn’t just about\nbeing online.\nit’s about\nbeing found.' },
    html: (f, im) => `${img(im, 'grey dim')}<div class="k w25"><div class="k-g"></div>${P(f.a, 'dsp up w25-t')}${P(f.b, 'dsp up ac w25-t')}${P(f.note, 't2 w25-n')}<div class="k-g"></div>${ARR}</div>` },

  // 26 · a club night card: a stacked date title, one huge number and a thin circle
  { id: 'k-indie-gig', name: 'Club card', cat: 'Music', look: lk('#232220', '#e9e6df', '#e9e6df', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'NORTH\nRECORDS', b: 'Digital Music Agency', title: '16MAR27\nYEAH!\nINDIEROCK\nCLUB NORTH', n: '16', l1: 'DJ VASSNOVA', l2: 'DS16.03.27', foot: 'north.com' },
    html: (f) => `<div class="k w26">${CIRC}<div class="k-r">${P(f.a, 't0 b up')}${P(f.b, 't0 rt')}</div><div class="k-g"></div><div class="k-r m">${P(f.title, 'dsp up w26-t')}${P(f.n, 'dsp w26-n')}</div><div class="k-g"></div><div class="k-r e">${P(f.l1, 't1 b up')}${P(f.l2, 't1 b up rt')}</div>${P(f.foot, 't0 mu')}</div>` },

  // 27 · a light sheet inset on black: a name row, a photo filling the lower half
  { id: 'k-noir-studio', name: 'Noir sheet', cat: 'Fashion', look: lk('#0c0c0c', '#121212', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'a. OUR WORK\nb. ABOUT US', b: 'NEW YORK, CA 5:12 AM', name: 'NOIR.', studio: 'Studio', n1: 'FL', n2: 'D16', n3: 'NOIR LINE SS’27', top: 'JUNE 2, 2027', side: 'STUDIO' },
    html: (f, im) => `<div class="k w27"><div class="k-r w27-o">${P(f.top, 't0 up')}${P(f.side, 't0 up rt')}</div><div class="w27-c"><div class="k-r">${P(f.a, 't0 b up')}${P(f.b, 't0 b up rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.name, 't4 md')}${P(f.studio, 't3 md rt')}</div><div class="k-r">${P(f.n1, 't0 up')}${P(f.n2, 't0 up')}${P(f.n3, 't0 up rt')}</div>${ph(im, 'w27-p', 'grey')}</div><div class="k-r w27-o">${P('20', 't0')}${P('26', 't0 rt')}</div></div>` },

  // 28 · a tour on a dark photo: huge pale condensed dates, the city in mono beside each
  { id: 'k-mono-dates', name: 'Tour list mono', cat: 'Music', look: lk('#1c1710', '#f1efb4', '#f1efb4', 'condensed', 'grotesk', 'spacemono'), art: DK,
    fields: { label: 'OUTER SPACE:\nWITH NORA MCCULLAGH', tag: 'Alt_Road™', tour: 'OCT 2 · LOS ANGELES\nOCT 5 · LOS ANGELES (EAST)\nOCT 26 · BOULDER\nNOV 9 · BENTONVILLE\nDEC 7 · NEW YORK CITY', word: 'NORTH', foot: 'Experience:\nALTERED SPACE PROJECT' },
    html: (f, im) => `${img(im, 'dim')}<div class="k-sh" style="background:rgba(0,0,0,.3)"></div><div class="k w28"><div class="k-g"></div><div class="k-r e">${P(f.label, 't0 mono up')}${P(f.tag, 't3 md rt')}</div>${hr()}<div class="w28-l">${list(f.tour).slice(0, 5).map((r) => { const [d, c] = r.split(/\s*·\s*/); return `<div class="w28-r">${P(d || '', 'dsp up w28-d')}${P(c || '', 't1 mono up')}</div>`; }).join('')}</div><div class="k-g"></div><div class="k-r e">${P(f.word, 'dsp up w28-w')}${P(f.foot, 't0 mono rt')}</div></div>` },

  // 29 · a catalogue cover: a black block with two round notches, a ruled label row, a title, a rounded photo
  { id: 'k-cut-catalogue', name: 'Notched cover', cat: 'Shapes', look: lk('#f3efe6', '#151515', '#151515', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'North Marine', b: 'Catalogue', title: 'Disjoncteur\nmanuel' },
    html: (f, im) => `<div class="k w29">${NOTCH}<div class="k-r w29-lb">${P(f.a, 't1')}${P(f.b, 't1 w29-b')}</div>${hr('w29-hr')}${P(f.title, 'dsp w29-t')}${ph(im, 'w29-p', '')}</div>` },

  // 30 · a studio poster: a heading, a big wordmark, a photo with white block letters cut into it
  { id: 'k-hausen', name: 'Studio cut-out', cat: 'Brand identity', look: lk('#ecebe7', '#161616', '#161616', 'grotesk', 'grotesk'), art: LT,
    fields: { head: 'Thoughtful Design\nat Every Scale', note: 'From luxury hospitality to retail environments, we design commercial spaces that engage the senses while serving a clear business purpose.', cta: 'Let’s Build Together →', word: 'North\n&Co.', url: 'northstudio.co' },
    html: (f, im) => `<div class="k w30"><div class="k-r">${P(f.head, 't2 md')}${P(f.note, 't0 w30-n')}</div><div class="k-r e">${P(f.cta, 't0')}${P(f.word, 'dsp w30-w')}</div><div class="w30-p">${img(im, 'grey')}<svg class="k-sym w30-k" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18h14v42H0Z M30 60 52 30 30 0h22l22 30-22 30Z M78 34h22v26H78Z" fill="var(--bg)"/></svg>${P(f.url, 't0 w30-u')}</div></div>` },

  // 31 · two columns: notes on white, a black column with tall stacked numerals
  { id: 'k-numeral-poster', name: 'Numeral column', cat: 'Swiss', look: lk('#ffffff', '#111111', '#111111', 'condensed', 'grotesk'), art: LT,
    fields: { brand: 'NORTH', a: 'BUILT FOR YOUR\nKIND OF COMFORT', text: 'Every North home is built on twenty-five years of craft, with a care for light, air and quiet. We design rooms that age well and feel good to come home to.', b: 'EVERY HOME BY NORTH\nIS MADE TO LAST,\nWITH CARE FOR LIGHT,\nAIR AND QUIET', n: '25' },
    html: (f) => `<div class="k w31"><div class="w31-l">${P(f.brand, 't0 b up')}<div class="k-g"></div>${P(f.a, 't1 b up')}${P(f.text, 't0 w31-x')}<div class="k-g"></div></div><div class="w31-r">${hr('w31-hr')}${P(f.b, 't0 b up w31-b')}<div class="k-g"></div><p class="dsp w31-n">${esc(f.n)}</p></div></div>` },

  // 32 · a shapes poster: our tile mark, a photo cut by two half circles, an outline arch
  { id: 'k-extendra', name: 'Tile mark', cat: 'Shapes', look: lk('#121212', '#f2f1ee', '#f2f1ee', 'wide', 'grotesk'), art: DK,
    fields: { brand: 'NORTHERA', a: 'Virtual realities,\nwide possibilities.', b: 'VISUAL IDENTITY\nNORTH STUDIO', foot: 'Conferences in\nthe metaverse' },
    html: (f, im) => `<div class="k w32"><div class="k-r">${P(f.brand, 't2 b w32-br')}${P(f.b, 't0 up rt mu')}</div>${P(f.a, 't4 w32-a')}<div class="w32-row"><div class="w32-ph">${img(im, 'grey')}</div>${TILES}</div><div class="k-g"></div><div class="k-r e">${P(f.foot, 't2')}${ARCH}</div></div>` },

  // 33 · a quotation set in tiny white mono inside a black silhouette
  { id: 'k-silhouette-quote', name: 'Silhouette sheet', cat: 'Documents', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk', 'spacemono'), art: LT,
    fields: { a: 'SILK INSERTS\n15 DECEMBER 2026\nAIR FREIGHT', b: 'ITEM:\nUNIT PRICE:\nQUANTITY:\nTOTAL:', c: 'BOX DESIGN\n€25\n500\n€12,500', d: '€12,500', e: 'QUOTATION NO.:\nNQ-2026-001', f2: '28 NOVEMBER\n2026', g: 'A1' },
    html: (f, im) => `<div class="k-bg" style="background:#fff"></div><div class="w33-ph">${img(im, 'grey')}</div><div class="k w33">${P(f.a, 'mono rt w33-s', 'left:36%;top:30%')}${P(f.b, 'mono w33-s', 'left:58%;top:30%')}${P(f.c, 'mono w33-s', 'left:74%;top:30%')}${P(f.d, 'mono w33-s', 'left:10%;top:36%')}${P(f.e, 'mono w33-s', 'left:34%;top:44%')}${P(f.f2, 'mono w33-s', 'left:58%;top:44%')}${P(f.g, 'mono w33-s', 'left:48%;top:68%')}</div>` },

  // 34 · a fair poster: a vertical title, a photo cut into a soft wave, a few small words around it
  { id: 'k-art-metal', name: 'Wave cut', cat: 'Shapes', look: lk('#e6e5e2', '#1b1b1b', '#1b1b1b', 'wide', 'grotesk'), art: LT,
    fields: { title: 'Art et Métal', date: '21.05.2026\n10.30 pm', w1: 'furniture', w2: 'art', w3: 'fair', city: 'Paris.70123' },
    html: (f, im) => `<div class="k w34"><svg width="0" height="0" aria-hidden="true" style="position:absolute"><clipPath id="w34-c" clipPathUnits="objectBoundingBox"><path d="M.38 .06C.62 -.02 .98 .02 1 .14V1H0V.62C.18 .58 .32 .5 .26 .42 .2 .34 .1 .3 .2 .24 .3 .18 .2 .1 .38 .06Z"/></clipPath></svg><div class="w34-ph">${img(im, 'grey')}</div>${P(f.title, 'dsp w34-t')}${P(f.date, 'dsp rt w34-d')}${P(f.w1, 't0 w34-s', 'left:36%;top:12%')}${P(f.w2, 't0 w34-s', 'left:24%;top:42%')}${P(f.w3, 't0 w34-s', 'left:34%;top:54%')}${P(f.city, 'dsp w34-c')}</div>` },

  // 35 · a postcard on black: photo above, a cream panel with a serif title below
  { id: 'k-donghae', name: 'Autumn card', cat: 'Editorial', look: lk('#0b0b0b', '#1a1a1a', '#1a1a1a', 'bodoni', 'grotesk'), art: LT,
    fields: { a: 'OCTOBER\n2026\nAUTUMN', b: 'NORTH CREATIVE DESIGN STUDIO .\nPRESENTS', small: 'Autumn', title: 'IN DONGHAE' },
    html: (f, im) => `<div class="k w35"><div class="w35-c">${ph(im, 'w35-p', '')}<div class="w35-b"><div class="k-r">${P(f.a, 't0 up')}${P(f.b, 't0 up')}</div><div class="k-g"></div>${P(f.small, 'dsp rt w35-s')}${P(f.title, 'dsp w35-t')}</div></div></div>` },

  // 36 · a grainy type poster: one giant word, phrases in every direction, an object photo and a date
  { id: 'k-nectar', name: 'Type and object', cat: 'Editorial', look: lk('#ebebea', '#1c1c1c', '#1c1c1c', 'tight', 'tight'), art: OBJ(),
    fields: { word: 'NECTAR®', a: 'BUILDERS\nOF LIQUID\nARCHITECTURE', v: 'A\nDIALOGUE\nWITH THE\nEARTH', b: 'THE\nHUM\nOF PURPOSE', date: '11.05', credit: 'north.studio' },
    html: (f, im) => `<div class="k w36"><i class="w36-gr"></i>${P(f.word, 'dsp w36-w')}${P(f.a, 'dsp rt w36-a')}<div class="w36-mid">${P(f.v, 'dsp w36-v')}<div class="w36-ph">${img(im, 'grey')}</div></div><div class="k-r e">${P(f.b, 'dsp w36-b')}${P('', 't0')}</div><div class="k-r e">${P(f.credit, 't1 md')}${P(f.date, 'dsp w36-d')}</div></div>` },

  // 37 · light big type on black: a date, a street set across a square photo, a city and an address
  { id: 'k-berlin-type', name: 'Address type', cat: 'Swiss', look: lk('#121212', '#f2f2f2', '#f2f2f2', 'grotesk', 'grotesk'), art: DK,
    fields: { date: 'Oct.\n28.1987', street: 'Unter den\nLinden 2', zip: '10117\nGermany', city: 'Berlin', venue: 'Deutsches\nHistorisches Museum', contact: '+49 30 203040\ntours@north.de' },
    html: (f, im) => `<div class="k w37"><div class="w37-ph">${img(im, 'grey')}</div>${P(f.date, 'w37-t')}${P(f.street, 'w37-t w37-s')}${P(f.zip, 'w37-t')}${P(f.city, 't3 w37-c')}<div class="k-g"></div><div class="k-r e">${P(f.contact, 't0')}${P(f.venue, 't2')}</div></div>` },

  // 38 · a festival line-up: a small photo card, then a wall of stacked caps in mixed alignment
  { id: 'k-shallou', name: 'Line-up wall', cat: 'Music', look: lk('#000000', '#e6e6e6', '#e6e6e6', 'tight', 'grotesk'), art: DK,
    fields: { h: 'ART DIRECTION /\nDEVELOPMENT · VISUAL IDENTITY\nFOR ALL YOUR DAYS · ALL RIGHTS RESERVED.\n2026', a: 'SHALLOU\nALL YOUR DAYS', b: '(FT.EMMIT\nFENN)', c: 'NORTHFEST', d: 'APRIL 14,21\nLOS ANGELES, CA\n©2026', small: 'LOS ANGELES, CA\n03.29.2026' },
    html: (f, im) => `<div class="k w38">${rows(f.h.replace(/\n/g, ' · ').replace(/ · (?=[^·]*$)/, ' · '), 3, 't0 up l w38-h')}<div class="w38-card">${img(im, 'grey')}</div><div class="k-g"></div>${P(f.a, 'dsp up w38-t')}${P(f.b, 'dsp up rt w38-t')}${P(f.c, 'dsp up cn w38-t')}${P(f.d, 'dsp up w38-t')}${P(f.small, 't0 up')}</div>` },

  // 39 · a symposium poster: names on top, a two-column bilingual title, the date big at the bottom
  { id: 'k-gesta', name: 'Symposium', cat: 'Event', look: lk('#000000', '#f2f2f2', '#f2f2f2', 'grotesk', 'grotesk'), art: DK,
    fields: { names: 'SVEA HEGER/JONAS DAHL\nNIKOLA SIX & PAUL PETRA\nBARBARA HOLM & PAUL RAJA', more: 'Šárka Zahálková, Tamara Moyzes, Tomáš Moravec, Matěj Hájek, Matouš Lipus, Tereza Volná, Martin Zet, Filip Hauser', t1: 'GESTA\nEMANCIPACE', t2: 'GESTURES OF\nEMANCIPATION', s1: 'Doktorandské sympozium\nk otázkám umění\nve veřejném prostoru', s2: 'Doctoral Symposium\non Questions of Art\nin Public Space', date: '8–11 11 2026', org: 'north', addr: 'Academy of Fine Arts, Prague\n(auditorium, 2nd floor)' },
    html: (f) => `<div class="k w39">${P(f.names, 'dsp up w39-n')}${P(f.more, 't1 md w39-m')}<div class="k-g"></div><div class="w39-2">${P(f.t1, 'dsp up w39-t')}${P(f.t2, 'dsp up w39-t')}${P(f.s1, 't1 md')}${P(f.s2, 't1 md')}</div><div class="k-g"></div><div class="k-r e">${P(f.date, 'dsp w39-d')}<div class="k-c">${P(f.org, 'dsp w39-o')}${P(f.addr, 't0 md')}</div></div></div>` },

  // 40 · a portfolio index: a tall right-aligned statement with a portrait over it, two lists below
  { id: 'k-folio-index', name: 'Folio index', cat: 'Professional', look: lk('#121212', '#ededed', '#ededed', 'tight', 'grotesk'), art: DK,
    fields: { url: 'north.studio', about: 'Independent Design Pair\nfrom Prague\n2026', stack: 'N&N®\nDESIGN\n& ANIMATIONS\nFOR\nAGENCIES\n& STARTUPS\nCREATIVE\nDESIGN\nPAIR', l1: 'CTMK®\nAlchemy Project\nAspect\nLogomarks\nFocus Reactive', l2: 'Explead\nSolnce\nPosted\nFuge—18\nPetiole\nSportspace', foot: '70x Featured' },
    html: (f, im) => `<div class="k w40"><div class="k-r">${P(f.url, 't0')}${P(f.about, 't0 mu w40-ab')}<span></span></div><div class="w40-st">${P(f.stack, 'dsp up rt w40-t')}<div class="w40-ph">${img(im, 'grey')}</div></div><div class="k-g"></div><div class="k-r e"><div class="w40-ls">${P(f.l1, 't0')}${P(f.l2, 't0')}</div>${DOWN}<span></span></div>${P(f.foot, 't0')}</div>` },

  // 41 · a gig poster on white: three photos in a row, then the venue, the date and the times huge
  { id: 'k-le-nid', name: 'Gig times', cat: 'Music', look: lk('#f4f4f2', '#0f0f0f', '#0f0f0f', 'grotesk', 'grotesk'), art: LT, slots: ['Photo 2', 'Photo 3'],
    fields: { head: 'LA BASE & TRU COMERS, PRINCE WALY, MYTH SYZER AT NORTH, NANTES (FR)', ticket: '26.00 € THE ENTRY TICKET,\nON SALE AT THE SHOP :\n18 R. DE L’ARCHE SÈCHE,\nNANTES (FR)\nOR ON WWW.NORTH.FR\n(LIMITED TO 180 PLACES)', venue: 'Le Nid', date: '12.05.27', a: '5\nPM', b: '22h\n4h' },
    html: (f, im, b, c, ims = []) => `<div class="k w41">${P(f.head, 't1 md up w41-h')}<div class="w41-ph">${ph(im, '', '')}${ph(ims[0] || im, '', '')}${ph(ims[1] || im, '', '')}</div><div class="w41-v">${P(f.ticket, 't0 md up')}${P(f.venue, 'w41-t rt')}</div>${P(f.date, 'w41-t rt')}<div class="k-r e w41-x">${P(f.a, 'w41-t')}${P(f.b, 'w41-t rt')}</div></div>` },

  // 42 · a place card: photo on top, a number, a two-line name with the second line to the right
  { id: 'k-place-card', name: 'Place card', cat: 'Editorial', look: lk('#e9e8e4', '#1a1a1a', '#1a1a1a', 'grotesk', 'grotesk'), art: LT,
    fields: { n: '6', a: 'Suurtüki', b: 'Tallinn', meta: 'SUURTÜKI, 10412 TALLINN, ESTONIA\n59.442162°N 24.742516°E' },
    html: (f, im) => `<div class="k w42">${ph(im, 'w42-p', '')}<div class="k-r">${P('', 't0')}${P(f.n, 'w42-t rt')}</div><div class="k-r e">${P(f.a, 'w42-t')}${P(f.meta, 't0 up w42-m')}</div>${P(f.b, 'w42-t rt')}</div>` },
];

function OBJ() { return ['object', ['#ebe9e4', '#8a7a6a']]; }

export const more12bCss = css(`
& .k-sym[fill="none"]{fill:none}
& .w22{gap:calc(var(--u)*1.8)} .w22{gap:calc(var(--u)*1.8)}
& .w22-lb{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1)}
& .w22-ic{width:calc(var(--u)*2.6);height:calc(var(--u)*2.6)}
& .w22-mk{font-size:calc(var(--u)*4)}
& .w22-l{display:flex;flex-direction:column;border-top:1px solid currentColor}
& .w22-r{display:flex;justify-content:space-between;align-items:center;gap:calc(var(--u)*2);border-bottom:1px solid currentColor;padding:calc(var(--u)*1) 0}
& .w22-d{font-size:min(11.6cqw,6.8cqh);font-weight:700;letter-spacing:-.01em;line-height:1;white-space:nowrap}
& .w22-c{line-height:1.15}
& .w23{align-items:center;justify-content:center}
& .w23-cs{display:flex;flex-direction:column;gap:calc(var(--u)*2);width:min(62%,calc(var(--u)*62));height:96%}
& .w23-a,.w23-b{flex:1;min-height:0;position:relative;overflow:hidden;box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.35)}
& .w23-a{background:#222}
& .w23-in{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;padding:calc(var(--u)*2);gap:calc(var(--u)*1)}
& .w23-ac{color:var(--accent);font-family:var(--fdv);letter-spacing:.06em}
& .w23-wh{color:#fff}
& .w23-t{font-size:min(5.4cqw,4.2cqh);font-weight:800;letter-spacing:.04em;line-height:.95;color:var(--accent)}
& .w23-b{background:var(--accent);padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .w23-gh{font-size:min(5cqw,3.6cqh);font-weight:800;letter-spacing:.04em;line-height:.95;opacity:.12}
& .w23-x{line-height:1.35}
@container (min-aspect-ratio:13/10){& .w23-cs{flex-direction:row;width:86%;height:86%}}
& .w24{padding:0;gap:0}
& .w24-ph{flex:1.4;position:relative;overflow:hidden;min-height:0;background:#333}
& .w24-br{position:absolute;left:var(--m);top:calc(var(--m)*.6);z-index:2;color:#fff;font-size:min(9cqw,7cqh);font-weight:600;letter-spacing:-.04em;line-height:1}
& .w24-p{flex:1;background:var(--accent);color:#fff;padding:calc(var(--u)*1.6) var(--m) var(--m);display:flex;flex-direction:column;gap:0}
& .w24-t{font-size:min(9cqw,6.6cqh);font-weight:700;letter-spacing:-.01em;line-height:1.1;border-bottom:max(2px,calc(var(--u)*.4)) solid #fff;padding:calc(var(--u)*.6) 0}
& .w24-st{display:flex;gap:calc(var(--u)*1.6)}
& .w24-pl{border:max(1px,calc(var(--u)*.25)) solid #fff;border-radius:calc(var(--u)*1);padding:calc(var(--u)*.6) calc(var(--u)*1.6)}
& .w25-t{font-size:min(12cqw,10cqh);font-weight:700;letter-spacing:-.01em;line-height:1}
& .w25-n{margin-top:calc(var(--u)*2);line-height:1.25}
& .w25-ar{width:calc(var(--u)*6);height:calc(var(--u)*3)}
& .w26-o{position:absolute;right:-8%;top:30%;width:min(58cqw,48cqh);aspect-ratio:1;border:1px solid currentColor;border-radius:50%;opacity:.35}
& .w26-t{font-size:min(6.6cqw,5cqh);font-weight:500;letter-spacing:-.03em;line-height:.98}
& .w26-n{font-size:min(17cqw,13cqh);font-weight:600;letter-spacing:-.04em;line-height:1}
& .w27{gap:calc(var(--u)*1.2);padding:calc(var(--m)*.7) var(--m);color:#fff}
& .w27-o{color:#fff}
& .w27-c{flex:1;background:#f1f0ec;color:#121212;padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1);min-height:0}
& .w27-p{flex:1.3;min-height:0}
& .w28{gap:calc(var(--u)*1.4)}
& .w28-l{display:flex;flex-direction:column}
& .w28-r{display:flex;justify-content:space-between;align-items:flex-start;gap:calc(var(--u)*2);border-bottom:1px solid rgba(241,239,180,.55);padding:calc(var(--u)*.4) 0}
& .w28-d{font-size:min(13cqw,8cqh);font-weight:500;letter-spacing:-.01em;line-height:1;white-space:nowrap}
& .w28-w{font-size:calc(var(--u)*4);font-weight:800;letter-spacing:.2em}
& .w29{gap:calc(var(--u)*1.6)}
& .w29-n{width:100%;height:24%;flex:none;color:var(--ink)}
& .w29-lb{justify-content:flex-start;gap:calc(var(--u)*10)}
& .w29-hr{opacity:.8}
& .w29-t{font-size:min(7.6cqw,6.4cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .w29-p{flex:1;min-height:0;margin-top:calc(var(--u)*1);border-bottom-right-radius:min(14cqw,12cqh)}
& .w30{gap:calc(var(--u)*1.6)}
& .w30-n{max-width:42%}
& .w30-w{font-size:min(10cqw,8cqh);font-weight:400;letter-spacing:-.04em;line-height:.92;text-align:left}
& .w30-p{flex:1;position:relative;min-height:0;overflow:hidden}
& .w30-k{position:absolute;left:0;right:0;bottom:0;width:100%;height:58%;z-index:2}
& .w30-u{position:absolute;right:calc(var(--u)*1);top:calc(var(--u)*2);writing-mode:vertical-rl;color:#fff;z-index:3}
& .w31{flex-direction:row;gap:0;padding:0}
& .w31-l{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.6);padding:var(--m)}
& .w31-x{max-width:90%}
& .w31-r{flex:1.1;background:#0c0c0c;color:#f4f4f4;display:flex;flex-direction:column;gap:calc(var(--u)*1.4);padding:var(--m);overflow:hidden;position:relative}
& .w31-hr{opacity:1;width:60%}
& .w31-n{font-size:min(56cqh,46cqw);font-weight:900;line-height:.76;letter-spacing:-.08em;writing-mode:vertical-rl;rotate:180deg;align-self:flex-end;margin:0 calc(var(--u)*-2) calc(var(--u)*-3) 0}
& .w32{gap:calc(var(--u)*2)}
& .w32-br{letter-spacing:.3em}
& .w32-a{letter-spacing:-.02em;font-family:var(--ftv);max-width:80%}
& .w32-row{display:grid;grid-template-columns:1.2fr 1fr;gap:calc(var(--u)*4);align-items:center;flex:1;min-height:0}
& .w32-ph{height:100%;min-height:0;position:relative;overflow:hidden;-webkit-mask:radial-gradient(circle at 50% 0,transparent 30%,#000 30.5%) top/100% 50% no-repeat,radial-gradient(circle at 50% 100%,#000 49.5%,transparent 50%) bottom/100% 50% no-repeat;mask:radial-gradient(circle at 50% 0,transparent 30%,#000 30.5%) top/100% 50% no-repeat,radial-gradient(circle at 50% 100%,#000 49.5%,transparent 50%) bottom/100% 50% no-repeat}
& .w32-mk{width:100%;height:auto;max-height:100%}
& .w32-ar{width:calc(var(--u)*26);height:auto}
& .w33-ph{position:absolute;inset:var(--m);z-index:2;overflow:hidden;background:#111}
& .w33-ph .bi-media{filter:grayscale(1) contrast(1.5) brightness(.42)!important}
& .w33{display:block}
& .w33-s{position:absolute;font-size:calc(var(--u)*2.3);line-height:1.2;color:#fff;mix-blend-mode:difference;white-space:pre;text-transform:uppercase}
& .w34{display:block;padding:0}
& .w34-ph{position:absolute;left:18%;right:var(--m);top:14%;bottom:var(--m);clip-path:url(#w34-c)}
& .w34-ph .bi-media{width:100%;height:100%;object-fit:cover}
& .w34-t{position:absolute;left:var(--m);bottom:var(--m);writing-mode:vertical-rl;rotate:180deg;font-size:min(8cqw,7cqh);font-weight:400;letter-spacing:-.02em;line-height:1;white-space:nowrap}
& .w34-d{position:absolute;right:var(--m);top:var(--m);font-size:min(5cqw,4.2cqh);font-weight:400;line-height:1.05}
& .w34-s{position:absolute;font-size:calc(var(--u)*1.4)}
& .w34-c{position:absolute;right:calc(var(--m)*1.4);bottom:calc(var(--m)*1.4);writing-mode:vertical-rl;rotate:180deg;font-size:min(5cqw,4.4cqh);font-weight:400;color:#fff;line-height:1;mix-blend-mode:difference}
& .w35{padding:calc(var(--m)*1.3)}
& .w35-c{flex:1;display:flex;flex-direction:column;min-height:0;background:#efebe1}
& .w35-p{flex:1.25;min-height:0}
& .w35-b{flex:1;display:flex;flex-direction:column;padding:calc(var(--u)*2);gap:calc(var(--u)*.6)}
& .w35-b > .k-r{display:grid;grid-template-columns:1fr 1.4fr}
& .w35-s{font-size:min(6cqw,5cqh);font-weight:400;letter-spacing:-.01em;line-height:1;margin-bottom:calc(var(--u)*.8)}
& .w35-t{font-size:min(9.6cqw,8cqh);font-weight:400;letter-spacing:-.02em;line-height:.95;white-space:nowrap}
& .w36{gap:calc(var(--u)*1)}
& .w36-gr{position:absolute;inset:0;background:radial-gradient(rgba(0,0,0,.18) 0 .6px,transparent .8px) 0 0/3px 3px;pointer-events:none}
& .w36-w{font-size:min(17cqw,13cqh);font-weight:800;letter-spacing:-.05em;line-height:.95;margin-bottom:calc(var(--u)*1);text-align:center;white-space:nowrap}
& .w36-a{font-size:min(5.4cqw,4.4cqh);font-weight:700;letter-spacing:-.05em;line-height:.9}
& .w36-mid{flex:1;display:grid;grid-template-columns:auto 1fr;gap:calc(var(--u)*2);min-height:0;align-items:center}
& .w36-v{writing-mode:vertical-rl;rotate:180deg;font-size:min(5.2cqw,4.2cqh);font-weight:700;letter-spacing:-.05em;line-height:.9}
& .w36-ph{height:100%;position:relative;overflow:hidden}
& .w36-ph .bi-media{object-fit:contain;mix-blend-mode:multiply}
& .w36-b{font-size:min(5.4cqw,4.4cqh);font-weight:700;letter-spacing:-.05em;line-height:.9}
& .w36-d{font-size:min(17cqw,12cqh);font-weight:800;letter-spacing:-.07em;line-height:.8}
& .w37{gap:calc(var(--u)*.6)}
& .w37-ph{position:absolute;left:30%;top:33%;width:min(42%,calc(var(--u)*44));aspect-ratio:1;z-index:0;overflow:hidden}
& .w37-t{font-size:min(10.6cqw,8cqh);font-weight:300;letter-spacing:-.05em;line-height:1.02;z-index:2}
& .w37-s{margin-left:16%}
& .w37-c{margin-left:20%;font-weight:400}
& .w38{gap:calc(var(--u)*.4)}
& .w38-h{opacity:.75}
& .w38-card{align-self:center;width:min(30%,calc(var(--u)*28));aspect-ratio:3/4;position:relative;overflow:hidden;margin-top:calc(var(--u)*3);flex:none}
& .w38-t{font-size:min(9.4cqw,6.2cqh);font-weight:700;letter-spacing:-.05em;line-height:.92}
& .w39{gap:calc(var(--u)*1.2)}
& .w39-n{font-size:min(5.4cqw,4.2cqh);font-weight:600;letter-spacing:-.02em;line-height:1.05}
& .w39-m{max-width:80%;line-height:1.2}
& .w39-2{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.2) 0}
& .w39-t{font-size:min(6.6cqw,5.4cqh);font-weight:600;letter-spacing:-.03em;line-height:1;white-space:nowrap}
& .w39-d{font-size:min(7cqw,6cqh);font-weight:500;letter-spacing:-.03em;line-height:1;white-space:nowrap}
& .w39-o{font-size:min(6cqw,5cqh);font-weight:500;letter-spacing:-.04em;line-height:1}
& .w40{gap:calc(var(--u)*1.4)}
& .w40-ab{flex:1}
& .w40-st{position:relative}
& .w40-t{font-size:min(8.6cqw,5.6cqh);font-weight:500;letter-spacing:-.06em;line-height:.86;position:relative;z-index:1}
& .w40-ph{position:absolute;left:36%;top:30%;width:min(22%,calc(var(--u)*22));aspect-ratio:3/4;overflow:hidden;z-index:2;background:#b8735a}
& .w40-ls{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*4)}
& .w40-ar{width:calc(var(--u)*2.6);height:calc(var(--u)*5.2)}
& .w41{gap:calc(var(--u)*1.2)}
& .w41-h{letter-spacing:-.01em}
& .w41-ph{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*.6);flex:1.1;min-height:0}
& .w41-ph .k-ph{height:100%}
& .w41-v{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--u)*2);align-items:start}
& .w41-t{font-size:min(12.8cqw,8cqh);font-weight:500;letter-spacing:-.04em;line-height:.96;white-space:nowrap}
& .w41-x .w41-t{line-height:.96}
& .w42{gap:calc(var(--u)*.8)}
& .w42-p{flex:1.25;min-height:0;margin-bottom:calc(var(--u)*1.4)}
& .w42-t{font-size:min(9.6cqw,7cqh);font-weight:400;letter-spacing:-.03em;line-height:1;white-space:nowrap}
& .w42-m{max-width:36%;font-size:calc(var(--u)*.9);margin-bottom:calc(var(--u)*1.4)}
`);
