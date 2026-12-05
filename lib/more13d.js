// BrandIt: "From my templates", third set, part 4 of 4 (designs 61–81).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const ARR = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 10h34M28 3l8 7-8 7"/></svg>`;
const cards = (front, back, c = '') => `<div class="k m-cards ${c}"><div class="m-card m-front">${front}</div><div class="m-card m-back">${back}</div></div>`;

export const more13dTemplates = [
  // 61 · a black envelope with a big rounded wordmark, a second panel with contacts and a window
  { id: 'k-envelope', name: 'Envelope', cat: 'Brand identity', look: lk('#c3c8d0', '#ffffff', '#ffffff', 'unbounded', 'grotesk'), art: LT,
    fields: { tags: 'Mosaics · Kitchens · Wardrobes', word: 'nora', con: 'UAN +92 42 111 123 456\n123 Street - North Lane - Prague\nwww.nora.studio', sub: 'Mosaics\nKitchens\nWardrobes' },
    html: (f) => cards(`<i class="m61-flap"></i>${rows(f.tags, 3, 't0 m61-tg')}<div class="k-g"></div>${P(f.word, 'dsp m61-w')}`, `${P(f.con, 't0')}<div class="k-g"></div><div class="k-r e"><div class="m61-lk">${P(f.word, 'dsp m61-sw')}${P(f.sub, 't0')}</div><i class="m61-win"></i></div>`, 'm61') },

  // 62 · two warm grey cards: a wordmark and a line, a big ghost shape, a mark and contacts
  { id: 'k-puls-cards', name: 'Ghost shape cards', cat: 'Brand identity', look: lk('#0f0f0f', '#151515', '#151515', 'grotesk', 'grotesk'), art: DK,
    fields: { word: 'puls', tag: 'Connected by\nmovement', name: 'Syune North', role: 'Founder of the Project\nConsultant', lab: 'E:\nP:', con: 'contact@puls.com\n(55) 876 76 76' },
    html: (f) => cards(`<i class="m62-gh"></i><div class="k-g"></div><div class="k-r m">${P(f.word + '®', 'dsp m62-w')}${P(f.tag, 't3')}</div><div class="k-g"></div>`, `<div class="m62-g"><svg class="k-sym m62-mk" viewBox="0 0 30 24" aria-hidden="true"><path d="M2 22 8 2h12a7 7 0 0 1 0 14h-8l-2 6Z" fill="currentColor"/></svg><div class="k-c">${P(f.name, 't2')}${P(f.role, 't2')}</div></div><div class="k-g"></div><div class="m62-g">${P(f.lab, 't1')}${P(f.con, 't2')}</div>`, 'm62') },

  // 63 · a paper card with a bold two-letter monogram, a second with a wordmark and two columns
  { id: 'k-urban-cards', name: 'Monogram paper', cat: 'Brand identity', look: lk('#a9a9a9', '#141414', '#141414', 'black', 'grotesk'), art: LT,
    fields: { mono: 'UN', word: 'urban\nnorth™', who: 'Hugh Perkins\nArchitect\nperkins@urbannorth.com\nMobile, (864) 5029 2176', addr: '300 River Dr.\nPrague, CZ\n110 00\nwww.urbannorth.com' },
    html: (f) => cards(`<p class="dsp m63-m">${esc(f.mono)}</p>`, `${P(f.word, 'm63-w')}<i class="m63-ol">${esc(f.mono)}</i><div class="k-g"></div><div class="k-r e">${P(f.who, 't0')}${P(f.addr, 't0')}</div>`, 'm63') },

  // 64 · black and white cards: a swirling stroke, a name in big type, a site and a number
  { id: 'k-swirl-cards', name: 'Swirl cards', cat: 'Brand identity', look: lk('#cfd0cc', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { name: 'Adom\nNorth', role: 'CEO', web: 'ema.com', tel: '+00013000100', word: 'ema' },
    html: (f) => cards(`<svg class="k-sym m64-sw" viewBox="0 0 160 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"><path d="M10 92C20 40 60 10 92 22s4 60-22 52 0-58 40-58 44 40 30 70"/></svg><p class="t2 b m64-lg">ⓔ ${esc(f.word)}</p>`, `${P(f.name, 'm64-n')}${P(f.role, 't2')}<div class="k-g"></div><div class="k-r e">${P(f.web, 't2')}${P(f.tel, 't2 rt')}</div>`, 'm64') },

  // 65 · a dark card with a faded wordmark, a white card with mono details and short labels
  { id: 'k-hyper-cards', name: 'Mono detail cards', cat: 'Brand identity', look: lk('#000000', '#151515', '#151515', 'black', 'grotesk', 'spacemono'), art: DK,
    fields: { word: 'NORTHBOLI©', who: 'DR. JASPER ZHANG\nCEO', lab: 'A.\n\n\nE.\nX.\nP', con: '149 RIVER ST\nPRAGUE, CZ 110 00\n\nJASPER@NORTHBOLIC.XYZ\n@NORTHBOLIC\n+1 415 356 4315' },
    html: (f) => cards(`<div class="k-g"></div>${P(f.word, 'dsp m65-w')}`, `<div class="m65-g">${P(f.word, 't0 b')}${P(f.who, 't1 mono')}${P(f.lab, 't1 mono')}${P(f.con, 't1 mono')}</div>`, 'm65') },

  // 66 · a grainy dark gradient with an orange glow, a heavy six-line title with the first lines in colour
  { id: 'k-plugins-post', name: 'Hot gradient post', cat: 'Professional', look: lk('#0b0b0b', '#ffffff', '#ff4a1c', 'black', 'grotesk'), art: DK,
    fields: { a: 'Design Agency', b: 'north.design', hot: 'TOP 5 FIGMA\nPLUGINS', rest: 'TO SPEED UP\nYOUR\nDESIGN\nSYSTEM', who: 'Mira North ✦', h: '@northdesign', rp: 'Repost ⟳' },
    html: (f) => `<i class="m66-bg"></i><div class="k m66"><div class="k-r">${P(f.a, 't2 md')}${P(f.b, 't2 md rt')}</div><div class="k-g"></div><div class="m66-t">${P(f.hot, 'dsp up m66-hot')}${P(f.rest, 'dsp up')}</div><div class="k-g"></div><div class="k-r e"><div class="m66-who"><i class="m66-av">N</i>${P(f.who + '\n' + f.h, 't1 b')}</div>${P(f.rp, 't1 md rt')}</div></div>` },

  // 67 · a blue glow on black: a three-line headline in two weights, a short note and two tags
  { id: 'k-one-agency', name: 'Blue glow post', cat: 'Professional', look: lk('#05050a', '#ffffff', '#3b3bdc', 'grotesk', 'grotesk'), art: DK,
    fields: { brand: 'North Media', tag: 'Design. Strategy. Results — Delivered.', a: 'ONE AGENCY,', b: 'SIX POWERFUL\nSERVICES', note: 'swipe through all 6 offerings.', t1: '#DigitalAgency', t2: '#ScaleYourBrand', url: 'www.northmedia.com' },
    html: (f, im, b) => `<i class="m67-bg"></i><div class="k m67"><div class="k-r m">${mk(b, 'm67-mk')}${P(f.tag, 't1 rt')}</div><div class="k-g"></div>${P(f.a, 'dsp up m67-a')}${P(f.b, 'up m67-b')}<p class="t2 m67-n"><i></i>${esc(f.note)}</p><div class="k-g"></div><div class="k-r e"><div class="m67-tg">${P(f.t1, 't1')}${P(f.t2, 't1')}</div>${P(f.url, 't1 rt')}</div></div>` },

  // 68 · one yellow card on black: a name with contacts in two columns, a wordmark and a row of blocks
  { id: 'k-yellow-card', name: 'Yellow card', cat: 'Brand identity', look: lk('#000000', '#111111', '#ffea00', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'Mathis North\nCreative director\n+33 1405 565380\ninfo@northnorth.com', b: '58 Rue River\nNice 06100\nFrance\nnorthnorth.com', word: 'North\nNorth' },
    html: (f) => `<div class="k m68"><i class="m68-fr"></i><div class="m68-c"><div class="m68-g">${P(f.a, 'm68-t')}${P(f.b, 'm68-t')}</div><div class="k-g"></div><div class="k-r e">${P(f.word, 't2 md m68-w')}<p class="m68-bl"><i></i><i></i><i class="s"></i><i></i><i></i></p></div></div></div>` },

  // 69 · two white cards on black: a contact block and a round wordmark, three linked rings and lines
  { id: 'k-coture-cards', name: 'Rings cards', cat: 'Brand identity', look: lk('#0c0c0c', '#111111', '#111111', 'black', 'grotesk'), art: DK,
    fields: { con: 'DESIGN STUDIO\nCONTACT :\nNORTHSTUDIO@GMAIL.COM\n[+62 896 6903 0492]', word: 'coture', mail: 'NORTHSTUDIO@GMAIL.COM' },
    html: (f) => cards(`${P(f.con, 't1 md')}<div class="k-g"></div><p class="dsp m69-w">${esc(f.word)}<sup>®</sup></p>`, `<div class="k-g"></div><svg class="k-sym m69-r" viewBox="0 0 120 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="60" cy="18" rx="44" ry="14"/><ellipse cx="60" cy="30" rx="44" ry="14"/><ellipse cx="60" cy="42" rx="44" ry="14"/></svg><div class="k-g"></div>${hr()}${hr()}${P(f.mail, 't1 md')}`, 'm69') },

  // 70 · two cards on a camel fabric: a stencil monogram on black, a wordmark with a small "still"
  { id: 'k-paper-cards', name: 'Stencil cards', cat: 'Brand identity', look: lk('#a3865f', '#ffffff', '#ffffff', 'black', 'grotesk'), art: LT,
    fields: { mono: 'PSM', a: 'PAPER', s: 'still', b: 'MATTERS', con: 'northmatters.com\ninfo@northmatters\n@northmatters', w: 'w\ne\nig' },
    html: (f) => `<i class="m70-fab"></i>${cards(`<div class="k-r">${P(f.w, 't1 m70-wl')}${P(f.con, 't2 rt')}</div><div class="k-g"></div><p class="dsp m70-m">${esc(f.mono)}</p>`, `<p class="dsp m70-w">${esc(f.a)}<span>${esc(f.s)}</span>${esc(f.b)}</p><div class="k-g"></div><div class="k-r e">${P(f.w, 't1 m70-wl')}${P(f.con, 't2 rt')}</div>`, 'm70')}` },

  // 71 · a chart of bars cutting into a black and white portrait, an axis and small labels
  { id: 'k-bar-portrait', name: 'Bar chart portrait', cat: 'Data & stats', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { title: 'Gender (In) equity', note: 'Data from “The Gender Equity Index 2026”, measuring the gap between women and men in education, economy and political empowerment per country.', vals: '62 48 71 35 80 55 44 66 30 74 52 40 68 58 36 76 46 64 50 70 42 60 34 72' },
    html: (f, im) => { const v = String(f.vals).split(/\s+/).map(Number).filter((x) => x >= 0); return `<div class="k m71"><div class="k-r">${P(f.note, 't0 m71-n')}${P(f.title, 't2 b rt')}</div><div class="m71-ch"><div class="m71-ax">${R(11, (i) => `<i style="bottom:${i * 10}%"></i>`)}</div><div class="m71-pl">${img(im, 'grey')}<div class="m71-bars">${v.map((x) => `<i style="height:${Math.min(100, x)}%"></i>`).join('')}</div></div></div></div>`; } },

  // 72 · a film season: a name in the corner, two dates, and a huge vertical word filled with stripes of photo
  { id: 'k-film-season', name: 'Film season', cat: 'Editorial', look: lk('#f2f6f7', '#111111', '#111111', 'condensed', 'grotesk'), art: LT,
    fields: { name: 'FRANÇOIS\nNORTH', from: '16. MAI\nBIS', to: '30. JUNI\n2027', word: 'north', small: 'Film house North\nRiver Street 11\nPrague' },
    html: (f, im) => `<div class="k m72"><div class="m72-l">${P(f.name, 't3 b up')}<div class="k-g"></div>${P(f.from, 't3 b up')}<div class="k-g"></div>${P(f.to, 't3 b up')}</div><div class="m72-w"><div class="m72-ph">${img(im, 'grey')}</div><p class="dsp m72-t"><span>${esc(f.word)}</span></p></div>${P(f.small, 't0 m72-s')}</div>` },

  // 73 · a numeral cut out of a photo: lists of works on top, a small black square below
  { id: 'k-photo-numeral', name: 'Numeral window', cat: 'Shapes', look: lk('#f2f2f2', '#141414', '#141414', 'black', 'grotesk'), art: LT,
    fields: { n: '2', who: 'Jorge North\nBuenos Aires, 1899\nGeneva, 1986', l1: 'POETRY\nFervor of Buenos Aires\nMoon Across the Way\nSan Martín Notebook\nThe Self and the Other', l2: 'STORIES\nThe Garden of Paths\nFictions\nThe Aleph\nThe Book of Sand', l3: 'ESSAYS\nInquisitions\nThe Size of My Hope\nOther Inquisitions\nSeven Nights', yr: '2026' },
    html: (f, im) => `<div class="k m73"><div class="m73-top">${P(f.who, 't0 b')}${P(f.l1, 't0')}${P(f.l2, 't0')}${P(f.l3, 't0')}${P(f.yr, 't0 m73-y')}</div><div class="m73-n"><div class="m73-ph">${img(im, 'grey')}</div><p class="dsp m73-g">${esc(f.n)}</p></div><i class="m73-sq"></i></div>` },

  // 74 · two halves of a word with a gap, small columns on top, a photo with one letter on a finger
  { id: 'k-gap-word', name: 'Gap word', cat: 'Bold photo', look: lk('#ffffff', '#111111', '#111111', 'wide', 'grotesk'), art: LT,
    fields: { c1: 'NORTH ART UNIVERSITY\nGRADUATE SCHOOL\nDESIGN\nFINE ARTS', c2: 'PAINTING\nSCULPTURE\nGRAPHIC DESIGN\nPRODUCT DESIGN\nTEXTILES', c3: 'ARCHITECTURE\nINFORMATION DESIGN\nMEDIA ART', c4: 'NORTH ART UNIVERSITY\nRiver Campus 2-1-1\nTel 012-345-6789\nwww.northart.ac', a: 'NOR', b: 'TH', letter: 'A', v: 'MADE BY HANDS. NORTH ART UNIVERSITY 2026' },
    html: (f, im) => `<div class="k m74"><div class="m74-top">${P(f.c1, 't0')}${P(f.c2, 't0')}${P(f.c3, 't0')}${P(f.c4, 't0')}</div><div class="m74-w">${P(f.a, 'dsp m74-t')}${P(f.b, 'dsp m74-t')}</div><div class="m74-ph">${img(im, 'grey')}${P(f.letter, 'dsp m74-l')}${P(f.v, 't0 b m74-v')}</div></div>` },

  // 75 · a paper sheet on grey: a list of facts, a paragraph, a photo with a serif word on it
  { id: 'k-quiet-sheet', name: 'Quiet sheet', cat: 'Editorial', look: lk('#c9c9c9', '#1a1a1a', '#1a1a1a', 'dmserif', 'grotesk'), art: LT,
    fields: { top: 'figma templates :: available on the North platform', k: 'Category\nCollection\nMaterial\nConcept\nLocation\nFormat\nEdition\nYear', v: 'Objects\nQuiet Forms\nGlass & Stone\nNatural Balance\nCoastal Studio\nPrint, archive, web\n08\n2026', p: 'The collection began with observation rather than a fixed concept. Over time, familiar objects, materials and everyday references started to form unexpected connections, creating a visual language of their own.', l: 'Quiet Forms', no: 'S.021', yr: '2026', word: 'Quiet', bot: 'more at the link\n/  tap  go to the site' },
    html: (f, im) => `<div class="k m75">${P(f.top, 't2 cn m75-tp')}<div class="m75-c"><div class="m75-h">${P(f.k, 't0')}${P(f.v, 't0')}${P(f.p, 't0 m75-p')}</div><div class="m75-m">${P(f.l, 't0 m75-sf')}<div class="m75-ph">${img(im, '')}${P(f.word, 'dsp m75-w')}</div><div class="k-r m75-n">${P(f.no, 't0 m75-sf')}${P(f.yr, 't0 m75-sf')}</div></div></div>${P(f.bot, 't1 cn m75-bt')}</div>` },

  // 76 · a numbered list, a huge three-line title, a vertical name and a building photo
  { id: 'k-five-principles', name: 'Five principles', cat: 'Editorial', look: lk('#f1f1ef', '#121212', '#121212', 'grotesk', 'grotesk'), art: LT,
    fields: { list: '1. SUPPORT PILLARS.\n2. FLAT ROOF TERRACES\n3. FREE LAYOUT\n4. RIBBON WINDOWS\n5. FREE FACADE.', t: 'FIVE\nDESIGN\nPRINCIPLES', v: 'VILLA NORTH', cap: 'Villa North is a modernist villa on the outskirts of Prague. It was designed by the architect North and his cousin, and built between 1928 and 1931 from reinforced concrete.' },
    html: (f, im) => `<div class="k m76"><div class="m76-top">${P(f.list, 't0 up')}${P(f.t, 'dsp up m76-t')}</div><div class="m76-b">${P(f.v, 't3 up m76-v')}${ph(im, 'm76-p', '')}</div>${P(f.cap, 't0 m76-cap')}</div>` },

  // 77 · a show sheet: vertical rules, a huge date, a round badge of text, a wide photo below
  { id: 'k-architect-show', name: 'Architect show', cat: 'Event', look: lk('#000000', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'the', b: 'Architect\nShow', d: '28.4', c: 'Leisure\nArchitecture\n& Resorts', e: 'Metropolitan\nExpo', ring: 'PRAGUE 2026 · PRAGUE 2026 · PRAGUE 2026 · ' },
    html: (f, im) => `<div class="k m77"><div class="m77-c"><div class="m77-g"><div class="m77-col">${P(f.a, 'm77-s')}</div><div class="m77-col">${P(f.b, 'm77-s')}<svg class="k-sym m77-ring" viewBox="0 0 100 100" aria-hidden="true"><defs><path id="m77p" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0"/></defs><text font-size="10.5" font-weight="600" letter-spacing="1.5" fill="currentColor"><textPath href="#m77p">${esc(f.ring)}</textPath></text></svg></div><div class="m77-col m77-wide">${P(f.d, 'm77-d')}${P(f.c, 'm77-s')}${P(f.e, 'm77-s')}</div></div>${ph(im, 'm77-p', 'grey')}</div></div>` },

  // 78 · a street poster: a title in the light upper part, huge initials at the bottom, a permit line
  { id: 'k-balanced-architect', name: 'Initials poster', cat: 'Professional', look: lk('#e6e6e3', '#141414', '#141414', 'grotesk', 'grotesk'), art: LT,
    fields: { top: 'OAC #1121 · PERMIT #120341077-01-SG', meta: 'The concept\nby North Hano', title: 'The Balanced\nArchitect', web: 'north@hano.com\nhello@hano.com\n\nStudio Hano', ini: 'S.H' },
    html: (f) => `<div class="k m78">${rows(f.top, 2, 't0 up')}${P(f.meta, 't0 m78-m')}<div class="k-g"></div>${P(f.title, 'm78-t')}${P(f.web, 't0 m78-wb')}<div class="k-g"></div><div class="m78-b">${P(f.ini, 'm78-i')}</div></div>` },

  // 79 · a close-up of an eye: a three-line question with outlined pills set between the words
  { id: 'k-ready-shine', name: 'Pill question', cat: 'Bold photo', look: lk('#1a1612', '#ffffff', '#ff6a1c', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'ARE', b: 'YOU', c: 'READY', d: 'TO SHINE ?', body: 'THE PRICE\nOF OUR\nTREATMENT\nIS YOUR', hot: 'INVEST\nMENT', tail: 'IN A CONFI\nDENT LOOK', br: '[ WILDLY NATURAL ]' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.1) 50%,rgba(0,0,0,.5))"></div><div class="k m79"><div class="m79-q"><p class="m79-l">${esc(f.a)}<i></i>${esc(f.b)}<i></i></p><p class="m79-l">${esc(f.c)}<i class="w"></i></p><p class="m79-l"><i></i>${esc(f.d)}</p></div><div class="k-g"></div><p class="m79-b">${lines(f.body)}<br><span>${lines(f.hot)}</span><br>${lines(f.tail)}</p><div class="k-g"></div>${P(f.br, 't2 cn mono')}</div>` },

  // 80 · words turned along the edges of the page, a column of dates and a column of names
  { id: 'k-edge-words', name: 'Edge words', cat: 'Swiss', look: lk('#f5f7f8', '#111111', '#111111', 'black', 'grotesk'), art: LT,
    fields: { e: 'E', top: 'ure', p: 'Paläste', l: 'leer', s: 'sind', dates: '21.\n4.\nPremiere\n\n22.\n23.\n24.\n4.\n22', addr: 'School\nstreet\n30\n94034\nPassau', crew: 'Direction\nFlorian Beck\n\nPlaying\nAnna Vieira\nNils Aimer\nMarcus North\nHyun Minh\nGyan Ros', by: 'NORTH ACADEMY\nnorth.de' },
    html: (f) => `<div class="k m80">${P(f.e, 'dsp m80-e')}${P(f.top, 'dsp m80-u')}${P(f.p, 'dsp m80-p')}${P(f.l, 'dsp m80-l')}${P(f.s, 'dsp m80-s')}<div class="m80-c">${P(f.dates, 'm80-d')}${P(f.addr, 't0 b m80-a')}</div><div class="m80-r">${P(f.crew, 't0 b')}</div>${P(f.by, 't0 b m80-by')}</div>` },

  // 81 · a portrait on deep green: a huge two-line title in yellow, a row of icons, three columns at the bottom
  { id: 'k-festival-portrait', name: 'Festival portrait', cat: 'Event', look: lk('#0f3a33', '#ffe600', '#ffe600', 'wide', 'grotesk'), art: DK,
    fields: { t: 'NORTH\nTHEATRE', a: 'FESTIVAL\nSYMBIOTIC', b: 'First festival of\naccessible stage arts', c: 'Because it is only theatre\nif it is for everyone', d: '29–30 November\n1 December', e: 'North National\nTheatre', logos: 'WE ACT · CITY · CULTURE · NORTH · ONCE' },
    html: (f, im) => `${img(im, '')}<div class="k m81">${P(f.t, 'dsp up cn m81-t')}<p class="m81-ic">◐ ◑ ◒ ◓ ◔</p><div class="k-g"></div><div class="m81-g">${P(f.a, 't3 up')}<div class="k-c">${P(f.b, 't3')}${P(f.c, 't3')}</div><div class="k-c">${P(f.d, 't3')}${P(f.e, 't3')}</div></div>${hr('m81-hr')}${rows(f.logos, 5, 't0 b up')}</div>` },
];

export const more13dCss = css(`
& .m-cards{align-items:center;justify-content:center;gap:min(5cqh,5cqw)}
& .m-card{position:relative;width:min(72cqw,calc(42cqh*1.6));aspect-ratio:1.6;flex:none;display:flex;flex-direction:column;padding:calc(var(--u)*2.4);overflow:hidden;box-shadow:0 calc(var(--u)*1.2) calc(var(--u)*3) rgba(0,0,0,.35);background:#f6f6f4;color:#111}
@container (min-aspect-ratio:13/10){& .m-cards{flex-direction:row}& .m-card{width:min(44cqw,calc(70cqh*1.6))}}
& .m61 .m-card{background:#0c0c0c;color:#fff;aspect-ratio:2.2}
& .m61-flap{position:absolute;left:0;right:0;top:0;height:34%;border-bottom:1px solid rgba(255,255,255,.18);clip-path:polygon(0 0,100% 0,96% 100%,4% 100%)}
& .m61-tg{align-self:flex-end;column-gap:calc(var(--u)*1.4)}
& .m61-w{font-size:min(14cqw,8cqh);font-weight:700;letter-spacing:-.04em;line-height:.85;font-family:'BI Unbounded',var(--fdv)}
& .m61-lk{display:flex;align-items:flex-end;gap:calc(var(--u)*1)}
& .m61-sw{font-size:min(5cqw,3cqh);font-weight:700;font-family:'BI Unbounded',var(--fdv);line-height:1}
& .m61-win{width:26%;aspect-ratio:2;background:#fff;border-radius:calc(var(--u)*.4)}
& .m62 .m-card{background:#d9d4cf}
& .m62-gh{position:absolute;right:-6%;top:-10%;width:70%;height:96%;background:rgba(0,0,0,.06);border-radius:0 0 30% 30% / 0 0 40% 40%;clip-path:polygon(30% 0,100% 0,100% 100%,0 100%,0 60%,30% 60%)}
& .m62-w{font-size:min(7cqw,4.6cqh);font-weight:600;letter-spacing:-.03em}
& .m62-g{display:grid;grid-template-columns:1fr 1.4fr;gap:calc(var(--u)*2);align-items:start;position:relative}
& .m62-mk{width:calc(var(--u)*6);height:auto}
& .m63 .m-card{background:#e8e7e3}
& .m63-m{margin:auto;font-size:min(22cqw,15cqh);font-weight:900;letter-spacing:-.06em;line-height:.8}
& .m63-w{font-size:min(4.6cqw,3cqh);font-weight:400;letter-spacing:.02em;line-height:.9}
& .m63-ol{position:absolute;left:36%;top:18%;font-style:normal;font-size:min(20cqw,14cqh);font-weight:900;line-height:.8;color:transparent;-webkit-text-stroke:1px rgba(0,0,0,.12)}
& .m63 .m-back .k-r .t0{font-size:calc(var(--u)*.95)}
& .m64 .m-front{background:#0c0c0c;color:#fff}
& .m64-sw{position:absolute;right:-6%;top:-8%;width:80%;height:auto}
& .m64-lg{position:absolute;left:calc(var(--u)*2.4);bottom:calc(var(--u)*2)}
& .m64-n{font-size:min(7cqw,4.6cqh);font-weight:600;letter-spacing:-.02em;line-height:1.02;margin-bottom:calc(var(--u)*.6)}
& .m65 .m-front{background:#333;color:#555}
& .m65-w{font-size:min(8.6cqw,5.6cqh);font-weight:900;letter-spacing:.02em;line-height:1;color:#a7a7a7}
& .m65 .m-back{background:#f2f2f0}
& .m65-g{display:grid;grid-template-columns:1fr 1.6fr;gap:calc(var(--u)*1.6)}
& .m66-bg{position:absolute;inset:0;background:radial-gradient(70% 40% at 60% 100%,#ff4a1c,transparent 70%),radial-gradient(40% 50% at 80% 10%,#6a6a6a,transparent 70%),#0b0b0b}
& .m66-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.14) .5px,transparent .9px) 0 0/3px 3px}
& .m66-t{font-size:min(10.6cqw,7.4cqh);font-weight:900;line-height:.92;letter-spacing:-.02em;padding-left:6%}
& .m66-t p{font-size:inherit;line-height:.92}
& .m66-hot{color:var(--accent)}
& .m66-who{display:flex;align-items:center;gap:calc(var(--u)*1)}
& .m66-av{width:calc(var(--u)*4);height:calc(var(--u)*4);border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:calc(var(--u)*1.8)}
& .m67-bg{position:absolute;inset:0;background:radial-gradient(60% 45% at 40% 70%,var(--accent),transparent 70%),radial-gradient(30% 20% at 90% 4%,rgba(59,59,220,.7),transparent 70%),#05050a}
& .m67{gap:calc(var(--u)*1)}
& .m67-mk{font-size:calc(var(--u)*3.4)}
& .m67-a{font-size:min(9cqw,7cqh);font-weight:700;letter-spacing:-.03em;line-height:1}
& .m67-b{font-size:min(9cqw,7cqh);font-weight:300;letter-spacing:-.03em;line-height:1}
& .m67-n{display:flex;align-items:center;gap:calc(var(--u)*1.4);margin-top:calc(var(--u)*2)}
& .m67-n i{width:calc(var(--u)*4);height:1px;background:currentColor}
& .m67-tg{display:flex;gap:calc(var(--u)*1)}
& .m67-tg p{border:1px solid rgba(255,255,255,.6);padding:calc(var(--u)*.3) calc(var(--u)*.8)}
& .m68{align-items:center;justify-content:center}
& .m68-fr{position:absolute;inset:16% 3%;border:1px solid rgba(255,255,255,.08)}
& .m68-c{width:min(80cqw,calc(60cqh*1.55));aspect-ratio:1.55;background:var(--accent);color:#111;padding:calc(var(--u)*2.4);display:flex;flex-direction:column}
& .m68-g{display:grid;grid-template-columns:1.3fr 1fr;gap:calc(var(--u)*2)}
& .m68-t{font-size:min(4cqw,3cqh);font-weight:500;letter-spacing:-.03em;line-height:1}
& .m68-w{line-height:.95}
& .m68-bl{display:flex;gap:calc(var(--u)*.6);height:calc(var(--u)*4)}
& .m68-bl i{width:calc(var(--u)*1.8);background:#111}
& .m68-bl i.s{width:calc(var(--u)*.8)}
& .m69 .m-card{background:#fff}
& .m69-w{font-size:min(11cqw,7cqh);font-weight:900;letter-spacing:-.03em;line-height:.85;font-family:'BI Unbounded',var(--fdv)}
& .m69-w sup{font-size:.3em;vertical-align:1.6em}
& .m69-r{width:44%;height:auto;align-self:center}
& .m69 .k-hr{margin:calc(var(--u)*.6) 0}
& .m70-fab{position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 2px,transparent 2px 5px),linear-gradient(90deg,#a3865f,#b6987a 50%,#8d714f)}
& .m70 .m-front{background:#232323;color:#efefef}
& .m70 .m-back{background:#ecebe6}
& .m70-m{font-size:min(15cqw,9cqh);font-weight:900;letter-spacing:-.02em;line-height:.85}
& .m70-w{font-size:min(6.6cqw,4cqh);font-weight:900;letter-spacing:-.03em;line-height:1}
& .m70-w span{font-size:.4em;font-weight:600;margin:0 .1em;vertical-align:-.1em}
& .m70-wl{line-height:1.3;padding-left:calc(var(--u)*1)}
& .m71{gap:calc(var(--u)*2)}
& .m71-n{max-width:56%;opacity:.85}
& .m71-ch{flex:1;display:flex;gap:calc(var(--u)*1.4);min-height:0}
& .m71-ax{position:relative;width:calc(var(--u)*2);border-right:1px solid currentColor}
& .m71-ax i{position:absolute;right:0;width:calc(var(--u)*1.2);height:1px;background:currentColor}
& .m71-pl{flex:1;position:relative;overflow:hidden}
& .m71-bars{position:absolute;inset:0;display:flex;align-items:flex-start;gap:1.4%}
& .m71-bars i{flex:1;background:#fff;border-bottom:max(2px,calc(var(--u)*.5)) solid #111}
& .m72{flex-direction:row;gap:calc(var(--u)*2)}
& .m72-l{flex:0 0 26%;display:flex;flex-direction:column}
& .m72-w{flex:1;position:relative;min-height:0}
& .m72-t{position:absolute;inset:0;z-index:2;color:#000;background:var(--bg);mix-blend-mode:screen;display:flex;align-items:center;justify-content:center;overflow:hidden}
& .m72-t span{writing-mode:vertical-rl;font-size:min(64cqw,30cqh);font-weight:800;line-height:.8;letter-spacing:-.03em;white-space:nowrap}
& .m72-ph{position:absolute;inset:0;z-index:1}
& .m72-w::after{content:"";position:absolute;inset:0;z-index:3;background:repeating-linear-gradient(180deg,transparent 0 23%,var(--bg) 23% 25%);pointer-events:none}
& .m72-s{position:absolute;right:var(--m);bottom:calc(var(--m)*.4);z-index:3}
& .m73{gap:0}
& .m73-top{display:grid;grid-template-columns:1fr 1fr 1fr 1fr auto;gap:calc(var(--u)*1.6);font-size:calc(var(--u)*.9)}
& .m73-top .t0{font-size:calc(var(--u)*.95);line-height:1.25}
& .m73-y{writing-mode:vertical-rl}
& .m73-n{flex:1;position:relative;min-height:0;overflow:hidden}
& .m73-ph{position:absolute;inset:0}
& .m73-g{position:absolute;inset:0;display:grid;place-items:center;font-size:min(100cqh,80cqw);font-weight:900;line-height:.8;color:#000;background:var(--bg);mix-blend-mode:screen}
& .m73-n{background:var(--bg)}
& .m73-ph{-webkit-mask:linear-gradient(#000,#000);mask:linear-gradient(#000,#000)}
& .m73-sq{position:absolute;right:20%;bottom:10%;width:min(10cqw,8cqh);aspect-ratio:1;background:#111}
& .m74{padding:0;gap:0}
& .m74-top{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.6);padding:var(--m) var(--m) 0}
& .m74-top .t0{font-size:calc(var(--u)*1);line-height:1.25}
& .m74-w{display:flex;justify-content:space-between;padding:calc(var(--u)*3) var(--m)}
& .m74-t{font-size:min(15cqw,10cqh);font-weight:900;letter-spacing:.04em;line-height:.9}
& .m74-ph{flex:1;position:relative;overflow:hidden;min-height:0}
& .m74-l{position:absolute;left:58%;top:28%;font-size:min(11cqw,9cqh);font-weight:900;line-height:1;color:#111}
& .m74-v{position:absolute;left:var(--m);bottom:var(--m);writing-mode:vertical-rl;rotate:180deg}
& .m75{align-items:center;gap:calc(var(--u)*2)}
& .m75-tp{opacity:.85}
& .m75-c{flex:1;width:min(80%,calc(var(--u)*76));background:#efeeeb;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*2);min-height:0;box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.15)}
& .m75-h{display:grid;grid-template-columns:auto auto 1.6fr;gap:calc(var(--u)*1.6)}
& .m75-h .t0{font-size:calc(var(--u)*1.2);line-height:1.2}
& .m75-p{text-align:justify}
& .m75-m{flex:1;display:grid;grid-template-columns:1fr 1.3fr 1fr;align-items:center;gap:calc(var(--u)*1.4);min-height:0}
& .m75-sf{font-family:'BI DM Serif Display',serif;font-size:calc(var(--u)*1.2)}
& .m75-ph{position:relative;width:100%;aspect-ratio:.78;max-height:100%;justify-self:center;overflow:hidden}
& .m75-w{position:absolute;left:0;right:0;bottom:8%;text-align:center;color:#fff;font-size:min(8cqw,6cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .m75-n{justify-content:space-between}
& .m75-bt{opacity:.8}
& .m76{gap:calc(var(--u)*1.6)}
& .m76-top{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--u)*2);align-items:start}
& .m76-t{font-size:min(11cqw,8.6cqh);font-weight:500;letter-spacing:-.05em;line-height:.86;text-align:right}
& .m76-b{flex:1;display:flex;gap:calc(var(--u)*2);min-height:0}
& .m76-v{writing-mode:vertical-rl;letter-spacing:-.01em;line-height:1}
& .m76-p{flex:1;min-height:0;margin-left:16%}
& .m76-cap{max-width:42%;line-height:1.3}
& .m77{padding:min(5cqw,4cqh)}
& .m77-c{flex:1;background:#fff;color:#111;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2);min-height:0}
& .m77-g{display:grid;grid-template-columns:auto auto 1fr;gap:0;flex:1.1;min-height:0}
& .m77-col{border-left:max(1px,calc(var(--u)*.3)) solid #111;padding:0 calc(var(--u)*1.4);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
& .m77-s{font-size:min(4.4cqw,3.4cqh);font-weight:500;letter-spacing:-.02em;line-height:1}
& .m77-d{font-size:min(17cqw,12cqh);font-weight:500;letter-spacing:-.05em;line-height:.85}
& .m77-ring{width:min(14cqw,11cqh);height:auto;margin-top:auto}
& .m77-p{flex:1;min-height:0}
& .m78{padding:0;gap:calc(var(--u)*.8)}
& .m78 > *:not(.m78-b){margin:0 var(--m)}
& .m78 > .k-rows{margin-top:var(--m)}
& .m78-m{line-height:1.25}
& .m78-t{font-size:min(7cqw,5.2cqh);font-weight:400;letter-spacing:-.03em;line-height:1}
& .m78-wb{line-height:1.3;margin-top:calc(var(--u)*2)}
& .m78-b{background:#fff;padding:var(--m);flex:0 0 auto;height:38%;display:flex;align-items:flex-end;overflow:hidden}
& .m78-i{font-size:min(28cqw,26cqh);font-weight:400;letter-spacing:-.05em;line-height:.78;white-space:nowrap}
& .m79{align-items:center;gap:calc(var(--u)*1)}
& .m79-q{align-self:stretch;display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .m79-l{display:flex;align-items:center;gap:calc(var(--u)*1);font-size:min(8.6cqw,6.6cqh);font-weight:300;letter-spacing:-.04em;line-height:1;white-space:nowrap}
& .m79-l i{flex:1;max-width:30%;height:.62em;border:max(1px,calc(var(--u)*.2)) solid currentColor;border-radius:99px}
& .m79-l i.w{max-width:60%}
& .m79-b{text-align:center;font-size:min(4.6cqw,3.6cqh);font-weight:300;letter-spacing:.02em;line-height:1;text-transform:uppercase;opacity:.92}
& .m79-b span{color:var(--accent)}
& .m80{display:block;padding:0}
& .m80-e{position:absolute;left:var(--m);top:-2%;font-size:min(22cqw,16cqh);font-weight:900;line-height:.8}
& .m80-u{position:absolute;left:24%;top:0;font-size:min(10cqw,8cqh);font-weight:900;line-height:.8;letter-spacing:-.04em}
& .m80-p{position:absolute;right:-1%;top:var(--m);writing-mode:vertical-rl;font-size:min(16cqw,11cqh);font-weight:900;line-height:.8;letter-spacing:-.03em;white-space:nowrap}
& .m80-l{position:absolute;left:var(--m);bottom:var(--m);writing-mode:vertical-rl;rotate:180deg;font-size:min(16cqw,11cqh);font-weight:900;line-height:.8;letter-spacing:-.03em;white-space:nowrap}
& .m80-s{position:absolute;right:var(--m);bottom:-1%;rotate:180deg;font-size:min(16cqw,11cqh);font-weight:900;line-height:.8;letter-spacing:-.03em;white-space:nowrap}
& .m80-c{position:absolute;left:calc(var(--m) + min(17cqw,12cqh));top:24%;display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .m80-d{font-size:min(4.4cqw,3.4cqh);font-weight:900;line-height:.92;letter-spacing:-.03em}
& .m80-r{position:absolute;right:calc(var(--m) + min(13cqw,9cqh));top:56%}
& .m80-by{position:absolute;left:44%;bottom:calc(var(--m) + min(10cqw,8cqh))}
& .m81{gap:calc(var(--u)*1.2)}
& .m81-t{font-size:min(14cqw,10cqh);font-weight:900;letter-spacing:.02em;line-height:.86}
& .m81-ic{text-align:center;font-size:calc(var(--u)*3.4);letter-spacing:.2em;line-height:1}
& .m81-g{display:grid;grid-template-columns:1fr 1.6fr 1.4fr;gap:calc(var(--u)*2)}
& .m81-g .t3{line-height:1.08}
& .m81-hr{opacity:.8}
`);
