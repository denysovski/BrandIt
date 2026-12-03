// BrandIt: "From my templates", third set, part 3 of 4 (designs 41–60): posters, then identity cards.
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const DIAG = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 5l14 14M19 8v11H8"/></svg>`;
// two business cards stacked in the middle of a backdrop; front and back take any markup
const cards = (front, back, c = '') => `<div class="k m-cards ${c}"><div class="m-card m-front">${front}</div><div class="m-card m-back">${back}</div></div>`;
// a lanyard clip and strap above an ID card
const strap = '<i class="m-strap"></i><i class="m-clip"></i>';

export const more13cTemplates = [
  // 41 · two lines of caps at the top and the bottom, two staggered photos, small words scattered between
  { id: 'k-two-talks', name: 'Two talks', cat: 'Editorial', look: lk('#232323', '#151515', '#151515', 'grotesk', 'grotesk'), art: LT, slots: ['Second photo'],
    fields: { top: 'TWO TALKS\nON A RIDE', w1: 'city light', w2: 'cancel noise', w3: 'filling head', w4: 'hard music', bot: 'ONE SINGING\nEVERYTIME' },
    html: (f, im, b, c, ims = []) => `<div class="k m41"><div class="m41-c">${P(f.top, 'm41-t')}<div class="m41-mid">${ph(im, 'm41-p1', '')}<i class="m41-co">©</i>${P(f.w1, 't2 m41-w', 'left:66%;top:6%')}${P(f.w2, 't2 m41-w', 'left:42%;top:26%')}${P(f.w3, 't2 m41-w', 'left:0;top:76%')}${P(f.w4, 't2 m41-w', 'left:24%;top:88%')}${ph(ims[0] || im, 'm41-p2', '')}</div>${P(f.bot, 'm41-t rt')}</div></div>` },

  // 42 · a word split into a big and a small part, scattered tiny words, a photo and a definition
  { id: 'k-confidence', name: 'Split word', cat: 'Fashion', look: lk('#000000', '#151515', '#151515', 'grotesk', 'grotesk'), art: LT, slots: ['Small photo', 'Corner photo'],
    fields: { by: 'by Mira Holt', soc: 'all social media: @northstudio', a: 'c-on', b: 'fidence', note: 'YOUR ABILITIES\nHAVING TRUST', n1: '[01]', words: 'lacking · trust · rules · believe · energy · opinion', uk: 'UK · [ˈkɒn.fɪ.dəns] · noun', def: 'THE QUALITY OF BEING CERTAIN OF YOUR ABILITY OR OF HAVING TRUST IN PEOPLE, PLANS, OR THE FUTURE', page: 'PAGE 1', n2: '[02]', more: 'READ MORE', f1: 'ALL SOCIAL MEDIA: @NORTHSTUDIO', f2: '2026' },
    html: (f, im, b, c, ims = []) => { const w = list(f.words.replace(/\s*·\s*/g, '\n')); const pos = [[2, 0], [44, 6], [72, 12], [10, 22], [34, 40], [58, 46]]; return `<div class="k m42"><div class="k-r m42-o">${P(f.by, 't1')}${P(f.soc, 't1 rt')}</div><div class="m42-c"><div class="m42-h">${P(f.a, 'dsp m42-a')}${P(f.b, 'm42-b')}${ph(ims[0] || im, 'm42-sp', '')}<div class="k-c m42-nt">${P(f.note, 't0 up rt')}${P(f.n1, 't0 rt')}</div></div><div class="m42-wd">${w.map((x, i) => P(x, 't0 m42-w', `left:${(pos[i] || [0, 0])[0]}%;top:${(pos[i] || [0, 0])[1] * 1.6}%`)).join('')}</div>${rows(f.uk, 3, 't0 m42-uk')}<div class="m42-b2">${ph(im, 'm42-p', '')}<div class="k-c m42-df">${P(f.def, 't1 b up')}<div class="k-g"></div>${P(f.n2, 't0 rt')}<div class="k-r e">${P(f.more, 't1 m42-rm')}${ph(ims[1] || im, 'm42-cp', '')}</div></div>${P(f.page, 't1 up m42-pg')}</div><div class="k-r e">${P(f.f1, 't0')}${P(f.f2, 't0 rt')}</div></div></div>`; } },

  // 43 · an art fair card: a vertical title, two object photos, small words and a vertical city
  { id: 'k-metal-fair', name: 'Object fair', cat: 'Editorial', look: lk('#bdbdb9', '#1a1a1a', '#1a1a1a', 'grotesk', 'grotesk'), art: LT, slots: ['Second object'],
    fields: { title: 'Art et Métal', date: '21.05.2026\n10.30 pm', w1: 'furniture', w2: 'art', w3: 'fair', city: 'Paris.70123' },
    html: (f, im, b, c, ims = []) => `<div class="k m43"><div class="m43-c">${P(f.title, 'm43-t')}${P(f.date, 'm43-d rt')}${P(f.w1, 't1 m43-w', 'left:40%;top:23%')}${P(f.w2, 't1 m43-w', 'left:30%;top:46%')}${P(f.w3, 't1 m43-w', 'left:56%;top:64%')}${ph(im, 'm43-p1', 'grey')}${ph(ims[0] || im, 'm43-p2', 'grey')}${P(f.city, 'm43-ct')}</div></div>` },

  // 44 · an exhibition opening: opening hours on the left, a name and a title in big type, two objects, dates
  { id: 'k-opening', name: 'Exhibition opening', cat: 'Event', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT, slots: ['Second object'],
    fields: { gal: 'Galerija North\nRiver Street 17a', h: 'Opening hours:', h1: 'Mon – Fri\n09:30 – 19:00', h2: 'Saturday\n09:30 – 14:00', name: 'Dimitar\nNorth', title: 'Opening of the\nExhibition', dates: '21.12.2026 -\n10.01.2027', web: 'north.gallery\n+381 18 240 307', small: 'The opening is held in the hall of the North gallery. Due to the number of visitors, entry is in groups; please follow the staff on site.' },
    html: (f, im, b, c, ims = []) => `<div class="k m44"><div class="m44-r">${P(f.gal, 't1 md')}${P(f.name, 'm44-n')}${ph(im, 'm44-p1', '')}</div><div class="m44-r">${P(f.h + '\n\n' + f.h1 + '\n\n' + f.h2, 't1 md')}</div><div class="m44-r m44-mid">${ph(ims[0] || im, 'm44-p2', '')}${P(f.title, 'm44-t')}</div><div class="k-g"></div><div class="m44-r m44-e">${P(f.web, 't0')}${P(f.dates, 'm44-d')}</div>${P(f.small, 't0 cn m44-s')}</div>` },

  // 45 · a pale blue paper with an event set in one size: a name and number, vertical lines, a place
  { id: 'k-retina', name: 'Blue paper event', cat: 'Event', look: lk('#5d5e4a', '#1a1d25', '#1a1d25', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'Retina', b: 'Nº03', v1: 'NT301 –\n2nd Floor', ev: 'European Videoart\nScreenrecording\n19 February\n19:00/21:00\n+ After Party', v2: '2026', mix: 'MixTree', yr: '2026', place: 'North 301 - Amsterdam\nEuropean videoart & music\nscreen sessions.' },
    html: (f) => `<div class="k m45"><div class="m45-c"><div class="k-r">${P(f.a, 'm45-t')}${P(f.b, 'm45-t rt')}</div><div class="m45-m">${P(f.v1, 'm45-t m45-v')}${P(f.ev, 'm45-t cn')}${P(f.v2, 'm45-t m45-v')}</div><div class="k-r">${P(f.mix, 'm45-t')}${P(f.yr, 'm45-t rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.place, 'm45-t')}${P('–', 'm45-t')}</div></div></div>` },

  // 46 · a portfolio cover in one size of type: a title, a list, a release date at the bottom
  { id: 'k-portfolio-archive', name: 'Archive cover', cat: 'Minimal', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'NORTH\nPORTFOLIO\nARCHIVE 0024', b: 'SELECTED WORKS\n2022–2026\nDESIGN\nPHOTOGRAPHY\nTYPOGRAPHY\nLAYOUT', c: 'RELEASED ON\n22.04. 2026' },
    html: (f) => `<div class="k m46">${P(f.a, 'm46-t')}${P(f.b, 'm46-t m46-b')}<div class="k-g"></div>${P(f.c, 'm46-t')}</div>` },

  // 47 · a statement split by a vertical second half, a small note, an edition line and a justified paragraph
  { id: 'k-white-space', name: 'White space', cat: 'Swiss', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'WHITE SPACE\nIS NOT', b: 'EMPTY SPACE', note: 'IT SEPARATES, GROUPS,\nAND PRIORITIZES\nINFORMATION', ed: 'EDITION NO. · 03', p: 'CLARITY IS OFTEN ACHIEVED NOT BY ADDING ELEMENTS, BUT BY REMOVING UNNECESSARY ONES. THROUGH REDUCTION, PRECISION, SIMPLICITY AND CLARITY', ser: 'GRID   SYSTEMS   SERIES' },
    html: (f) => `<div class="k m47">${P(f.a, 'm47-t')}${P(f.b, 'm47-v')}${P(f.note, 't1 md up m47-n')}<div class="k-g"></div><div class="m47-f"><div class="k-c m47-ed">${rows(f.ed, 2, 't2 up')}${P(f.p, 't0 up m47-p')}</div>${P(f.ser, 't2 up')}</div></div>` },

  // 48 · a justified headline over a portrait, a short note on the right, a barcode and a vertical credit
  { id: 'k-marketing-power', name: 'Justified headline', cat: 'Editorial', look: lk('#ffffff', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { t: 'WHY  NORTH  IS\nTHE         NEXT\nMARKETING\nPOWERHOUSE.', note: 'HERE’S WHAT YOU\nNEED TO KNOW\nTO STAY AHEAD +', cr: 'north - studio' },
    html: (f, im) => `<div class="k m48">${ph(im, 'm48-p', 'grey')}${P(f.t, 'm48-t')}${P(f.note, 't3 up m48-n')}<i class="m48-bc"></i>${P(f.cr, 't1 m48-cr')}</div>` },

  // 49 · a paper card over a black and white photo: a ringed word in a five-line title, a call and a sign-off
  { id: 'k-agency-card', name: 'Agency card', cat: 'Professional', look: lk('#2a2a2a', '#111111', '#d0453a', 'grotesk', 'grotesk'), art: DK,
    fields: { url: 'NORTH.COMMUNITY', a: 'DIGITAL', t: 'MARKETING\nAND SOCIAL\nMEDIA\nAGENCY', cta: 'TAP TO DISCOVER MORE', by: 'By John D.', role: 'Social Media Manager' },
    html: (f, im, b) => `${img(im, 'grey')}<div class="k m49"><div class="m49-c">${P(f.url, 't0 up cn')}<div class="k-g"></div><p class="m49-t"><span class="m49-ring">${esc(f.a)}</span><br>${lines(f.t)}</p><p class="t0 b up cn m49-cta">${esc(f.cta)} ${DIAG('m49-ar')}</p><div class="k-g"></div><div class="k-r e">${P(f.by, 't0')}${P(f.role, 't0 rt')}</div></div>${mk(b, 'm49-mk')}</div>` },

  // 50 · a dark portrait, a justified light statement with one bold word, a quiet second voice
  { id: 'k-design-quote', name: 'Design quote', cat: 'Editorial', look: lk('#0e0e0e', '#f1f1f1', '#f1f1f1', 'grotesk', 'grotesk'), art: DK,
    fields: { top: 'MIRA HOLT · /// · 2026 · /// · NORTH', a: 'FOR A LONG TIME,\nI THOUGHT THAT', b: 'DESIGN', c: 'WOULD BE\nENOUGH.', sub: 'That it would be the\nonly path to\nclear communication.', small: 'BUT COMMUNICATION GOES BEYOND. IT HOLDS GROWTH.', q: 'But communication goes\nbeyond. It holds\ngrowth.' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh" style="background:rgba(0,0,0,.42)"></div><div class="k m50">${rows(f.top, 5, 't0 up m50-r')}<div class="k-g"></div><div class="m50-b"><p class="m50-t">${esc(f.a.replace(/\n/g, ' '))} <b>${esc(f.b)}</b> ${esc(f.c.replace(/\n/g, ' '))}</p>${P(f.sub, 't3 m50-s')}${P(f.small, 't0 up m50-sm')}${P(f.q, 't3 rt m50-q')}<i class="m50-ln"></i></div><div class="k-g"></div>${rows(f.top, 5, 't0 up m50-r')}</div>` },

  // 51 · a grey ID card on a strap, a darker card behind it, a name, contacts and a wordmark
  { id: 'k-badge-grey', name: 'ID badge, grey', cat: 'Brand identity', look: lk('#c9c9c7', '#141414', '#141414', 'grotesk', 'grotesk'), art: LT,
    fields: { name: 'Sergey Avery Brin', role: 'Architect & Founder', con: '(+1) 425 847 2080\nsergey@northstudio.com', word: 'north', sub: 'Architecture\nStudio' },
    html: (f) => `<div class="k m51">${strap}<div class="m51-back">${P(f.word, 'dsp m51-bw')}</div><div class="m51-card"><i class="m51-hole"></i><i class="m51-sh"></i>${P(f.name, 't2 md')}${P(f.role, 't0')}${P(f.con, 't0 m51-con')}<div class="k-g"></div><div class="m51-wm">${P(f.word, 'dsp m51-w')}${P(f.sub, 't0')}</div></div></div>` },

  // 52 · a lime ID card on a strap: a name and role, a code, a wordmark at the bottom
  { id: 'k-badge-lime', name: 'ID badge, lime', cat: 'Brand identity', look: lk('#000000', '#111111', '#d6f531', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Fernando Lima', role: 'Civil Engineer', word: 'Northtek' },
    html: (f) => `<div class="k m52">${strap}<div class="m52-card"><i class="m51-hole"></i><div class="k-r">${P(f.name + '\n', 't2 md')}${qr(52, 'm52-qr')}</div>${P(f.role, 't0 m52-ro')}<div class="k-g"></div>${P(f.word, 'dsp m52-w')}</div></div>` },

  // 53 · two pressed white cards: a coloured wordmark over a blind shape, a name and contacts
  { id: 'k-made-visual', name: 'Pressed cards', cat: 'Brand identity', look: lk('#000000', '#1f3fd6', '#1f3fd6', 'wide', 'grotesk'), art: DK,
    fields: { word: 'MADE NORTH', name: 'DANIEL NORTH', con: '0458 064 055\nHELLO@MADENORTH.COM\nMADENORTH.COM\n@MADE_NORTH' },
    html: (f) => cards(`${P(f.word, 'dsp up m53-w')}<i class="m53-em"></i>`, `${P(f.name, 't2 b up m53-n')}<i class="m53-em m53-em2"></i><div class="k-g"></div>${P(f.con, 't2 b up m53-c')}`, 'm53') },

  // 54 · two white cards over a tree photo: a scribble mark and a label, contacts around a code
  { id: 'k-museum-cards', name: 'Museum cards', cat: 'Brand identity', look: lk('#cfcfcf', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { label: 'NORTH', sub: 'museum of\ncontemporary\nart', a: 'museum of\ncontemporary\nart', b: 'River Street,\nNo. 58\n3rd floor', h: 'Mon–Sun 10:00–22:00', p: '+420 123 456 789' },
    html: (f, im) => `${img(im, 'grey')}${cards(`<svg class="k-sym m54-sc" viewBox="0 0 200 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".8"><path d="M14 70c10-50 40-58 52-30s-30 40-20 10 50-40 60-12-26 44-10 24 40-50 56-20 10 40-16 30 30-40 44-24"/><path d="M20 80c30-6 60 4 90-2s50 4 70-4" opacity=".6"/></svg><div class="m54-lb"><p class="t1 m54-bx">${esc(f.label)}</p>${P(f.sub, 't1')}</div>`, `<div class="k-r">${P(f.a, 't1')}${P(f.b, 't1 rt')}</div><div class="m54-q">${qr(54)}</div><div class="k-r e">${P(f.h, 't1')}${P(f.p, 't1 rt')}</div>`, 'm54')}` },

  // 55 · two rounded white cards on black: a fat rounded wordmark, contacts in two bold columns
  { id: 'k-loud-cards', name: 'Rounded cards', cat: 'Brand identity', look: lk('#000000', '#111111', '#111111', 'black', 'grotesk'), art: DK,
    fields: { word: 'loud', name: 'MAYA NORTH', role: 'CREATIVE DIRECTOR', a: 'MAYA@\n+44\nWWW.\nIG', b: 'NORTHLOUD.CO.UK\n07917 364 867\nNORTHLOUD.CO.UK\n@N___LOUD', w: 'NORTH', s: 'INTERIOR DESIGN\nHOSPITALITY SOLUTIONS\nART CONSULTANCY' },
    html: (f) => cards(`${P(f.word, 'dsp m55-w')}`, `<div class="m55-g">${P(f.name, 't1 b up')}${P(f.role, 't1 b up')}${P(f.a, 't1 b up')}${P(f.b, 't1 b up')}</div><div class="k-g"></div><div class="m55-g">${P(f.w, 't1 b up')}${P(f.s, 't1 b up')}</div>`, 'm55') },

  // 56 · a green card with a pressed monogram, a paper card with a wordmark, a code and an address
  { id: 'k-nova-cards', name: 'Green and paper', cat: 'Brand identity', look: lk('#d6d4cf', '#4f6b5c', '#6f8f7c', 'grotesk', 'grotesk'), art: LT,
    fields: { mono: 'NB', word: 'NOVA', sub: 'construction & development', name: 'Daniel Carter\nProject Manager', addr: '245 River Avenue, Prague\nhello@novabuild.com\nwww.novabuild.com\n+1 202 555 0187' },
    html: (f) => cards(`${P(f.mono, 'dsp m56-m')}`, `${P(f.word, 'dsp m56-w')}${P(f.sub, 't0 mu')}${P(f.name, 't1 mu m56-n')}<div class="k-g"></div><div class="k-r e">${qr(56, 'm56-q')}${P(f.addr, 't0 rt mu')}</div>`, 'm56') },

  // 57 · a white card with a bold stepped letter mark, a second card with small contacts
  { id: 'k-hybrid-cards', name: 'Stepped mark', cat: 'Brand identity', look: lk('#0d0d0d', '#111111', '#111111', 'grotesk', 'grotesk'), art: DK,
    fields: { brand: 'NORTH CREATIVE LAB®', who: 'RONITA FINCH\nFOUNDER & CEO', con: '(P) +465 2345-90-880\n(E) HI@NORTHCREATIVELAB.COM\n(W) NORTHCREATIVELAB.COM\n@NORTHCREATIVELAB', addr: '5678 RIVER BOULEVARD\nPRAGUE\n110 00, CZ' },
    html: (f) => cards(`<svg class="k-sym m57-mk" viewBox="0 0 100 80" aria-hidden="true"><path d="M2 2h18v40h22v16h20v20H40V64H20v14H2Z" fill="currentColor"/></svg><p class="t1 m57-r">®</p>`, `${P(f.brand, 't0 b up')}<div class="k-g"></div><div class="m57-d">${P(f.who, 't0 b up')}${P(f.con, 't0 up')}${P(f.addr, 't0 up')}</div><div class="k-g"></div>`, 'm57') },

  // 58 · two dark textured cards: a pale wordmark, an icon, a name and mono contacts
  { id: 'k-superlab-cards', name: 'Dark textured cards', cat: 'Brand identity', look: lk('#1c1c1c', '#ececec', '#ececec', 'grotesk', 'grotesk', 'spacemono'), art: DK,
    fields: { word: 'Northlab', name: 'Michael North', role: 'FILMMAKER', labels: 'T:\nE:\nW:\nIG:', con: '\nMIKE@NORTHLAB.COM\nNORTHLAB.COM\n@NORTHLAB_FILM' },
    html: (f) => cards(`${P(f.word + '®', 'dsp m58-w')}`, `<div class="k-r">${'<svg class="k-sym m58-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4c8 0 16 4 16 8s-8 8-16 8c4-4 4-12 0-16Z" fill="currentColor"/></svg>'}<div class="k-c m58-n">${P(f.name, 't3 md')}${P(f.role, 't0 mono')}</div></div><div class="k-g"></div><div class="m58-c">${P(f.labels, 't0 mono')}${P(f.con, 't0 mono')}</div>`, 'm58') },

  // 59 · two white cards on concrete: a pixel monogram, names and lines of a grid
  { id: 'k-pixel-cards', name: 'Pixel monogram', cat: 'Brand identity', look: lk('#6b6b6b', '#111111', '#111111', 'grotesk', 'grotesk'), art: LT,
    fields: { mono: 'NHN', name: 'OLIVIA AINSLEY\nPRINCIPAL ARCHITECT', firm: 'NORTH + HOLT', con: 'OLIVIA@NORTHHOLT.COM\n+1 212 555 0192', kind: 'ARCHITECTURE\n& DESIGN', web: 'NORTHHOLT.COM' },
    html: (f, im) => `${img(im, 'grey')}${cards(`<div class="k-r">${P('', 't0')}<p class="pixel m59-mg">${esc(f.mono)}</p></div><div class="k-g"></div><div class="k-r e">${P(f.name, 't0 b')}${P(f.firm, 't0 b rt')}</div><div class="k-r e">${P(f.con, 't0 mu')}${P(f.kind, 't0 mu rt')}</div>`, `<div class="m59-g"><p class="t0 b">${esc(f.firm)}</p><p class="pixel m59-mg rt">${esc(f.mono)}</p><p class="t0 mu">${lines(f.kind)}</p><p class="t0 mu">${esc(f.web)}</p></div>`, 'm59')}` },

  // 60 · two pale cards on a grainy dark ground: a centred name with a mark, a back with corners
  { id: 'k-strive-cards', name: 'Studio name cards', cat: 'Brand identity', look: lk('#1a1a1a', '#232323', '#232323', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'NORTH STUDIO ©', tag: '●● BUILT FOR IMPACT.', a: 'NORTH', b: 'STUDIO', who: 'DAMON\nTHOMPSON', h: '@NORTH.STUDIO', p: '+44 7564 103 229', f1: '/ CREATIVE DIRECTION\n/ BASED IN LONDON' },
    html: (f) => `<i class="m60-gr"></i>${cards(`<div class="k-g"></div>${P(f.name, 't4 b cn')}<div class="k-g"></div>${P(f.tag, 't0 b rt')}`, `<div class="k-r">${P(f.a, 't1 md')}${P(f.b, 't1 md rt')}</div><div class="k-g"></div>${P(f.who, 't0 b cn')}<div class="k-r m60-r">${P(f.h, 't0')}${P(f.p, 't0 rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.f1, 't0 b')}${P(f.tag, 't0 b rt')}</div>`, 'm60')}` },
];

export const more13cCss = css(`
& .m-cards{align-items:center;justify-content:center;gap:min(5cqh,5cqw)}
& .m-card{position:relative;width:min(72cqw,calc(42cqh*1.6));aspect-ratio:1.6;flex:none;display:flex;flex-direction:column;padding:calc(var(--u)*2.4);overflow:hidden;box-shadow:0 calc(var(--u)*1.2) calc(var(--u)*3) rgba(0,0,0,.35);background:#f6f6f4;color:#111}
@container (min-aspect-ratio:13/10){& .m-cards{flex-direction:row}& .m-card{width:min(44cqw,calc(70cqh*1.6))}}
& .m-strap{position:absolute;left:50%;top:-2%;width:min(7cqw,5cqh);height:14%;translate:-50% 0;background:#1b1b1b;border-radius:0 0 calc(var(--u)*.6) calc(var(--u)*.6)}
& .m-clip{position:absolute;left:50%;top:11%;width:min(5cqw,3.6cqh);height:min(7cqw,5cqh);translate:-50% 0;border:max(2px,calc(var(--u)*.6)) solid #3a3a3a;border-radius:calc(var(--u)*1.2);z-index:3}
& .m41{padding:min(4cqw,3cqh)}
& .m41-c{flex:1;background:#dedede;color:#151515;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*1.6);min-height:0}
& .m41-t{font-size:min(7.6cqw,6cqh);font-weight:500;letter-spacing:-.03em;line-height:.92;white-space:pre}
& .m41-mid{flex:1;position:relative;min-height:0}
& .m41-p1{position:absolute;left:0;top:4%;width:44%;height:52%}
& .m41-p2{position:absolute;right:0;bottom:2%;width:40%;height:56%}
& .m41-co{position:absolute;left:48%;top:4%;font-style:normal;font-size:calc(var(--u)*4);font-weight:700}
& .m41-w{position:absolute;white-space:nowrap}
& .m42{gap:calc(var(--u)*1.2);padding-top:calc(var(--m)*.7)}
& .m42-o{color:#fff}
& .m42-c{flex:1;background:#fff;padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*1.4);min-height:0}
& .m42-h{display:flex;align-items:flex-end;gap:calc(var(--u)*1)}
& .m42-a{font-size:min(14cqw,10cqh);font-weight:400;letter-spacing:-.06em;line-height:.8}
& .m42-b{font-size:min(4.6cqw,3.6cqh);letter-spacing:-.03em;line-height:1}
& .m42-sp{width:min(12cqw,9cqh);aspect-ratio:1.4;flex:none;margin-left:calc(var(--u)*1)}
& .m42-nt{margin-left:auto;align-self:flex-start}
& .m42-wd{position:relative;height:14%;flex:none}
& .m42-w{position:absolute;font-size:calc(var(--u)*1)}
& .m42-uk{grid-template-columns:auto auto 1fr}
& .m42-b2{flex:1;display:grid;grid-template-columns:1fr 1fr auto;gap:calc(var(--u)*1.4);min-height:0}
& .m42-p{height:100%}
& .m42-df{min-height:0}
& .m42-df .t1{line-height:1}
& .m42-rm{text-decoration:underline;text-underline-offset:.2em}
& .m42-cp{width:min(10cqw,8cqh);aspect-ratio:1.3;flex:none}
& .m43{padding:min(10cqw,8cqh) min(14cqw,10cqh)}
& .m43-c{flex:1;position:relative;background:#ededea;overflow:hidden;box-shadow:0 calc(var(--u)*1) calc(var(--u)*2.4) rgba(0,0,0,.15)}
& .m43-t{position:absolute;left:4%;top:4%;writing-mode:vertical-rl;rotate:180deg;font-size:min(7.6cqw,6.4cqh);letter-spacing:-.01em;line-height:1;white-space:nowrap}
& .m43-d{position:absolute;right:4%;top:4%;font-size:min(4.4cqw,3.6cqh);line-height:1.05}
& .m43-w{position:absolute}
& .m43-p1{position:absolute;right:4%;top:24%;width:30%;height:28%}
& .m43-p2{position:absolute;left:4%;bottom:4%;width:30%;height:28%}
& .m43-ct{position:absolute;right:4%;bottom:4%;writing-mode:vertical-rl;rotate:180deg;font-size:min(5cqw,4.2cqh);white-space:nowrap}
& .m44{gap:calc(var(--u)*1.2)}
& .m44-r{display:grid;grid-template-columns:1fr 2.2fr 1.3fr;gap:calc(var(--u)*2);align-items:start}
& .m44-n{font-size:min(8.6cqw,6.6cqh);font-weight:500;letter-spacing:-.04em;line-height:.92}
& .m44-p1{grid-row:span 2;height:min(24cqh,30cqw);width:100%}
& .m44-mid{grid-template-columns:1.2fr 2fr;align-items:center}
& .m44-p2{height:min(20cqh,26cqw);width:100%}
& .m44-t{font-size:min(7.6cqw,6cqh);font-weight:500;letter-spacing:-.04em;line-height:.95}
& .m44-e{grid-template-columns:1fr 3fr;align-items:end}
& .m44-d{font-size:min(9.6cqw,6.4cqh);font-weight:500;letter-spacing:-.04em;line-height:.92}
& .m44-s{opacity:.8}
& .m45{padding:min(9cqw,7cqh) min(12cqw,9cqh)}
& .m45-c{flex:1;background:#d9e3ee;color:#1a1d25;padding:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*1) calc(var(--u)*2.4) rgba(0,0,0,.25)}
& .m45-t{font-size:min(4.4cqw,3.4cqh);letter-spacing:-.02em;line-height:1.04}
& .m45-m{display:flex;justify-content:space-between;align-items:flex-start;gap:calc(var(--u)*1)}
& .m45-v{writing-mode:vertical-rl;rotate:180deg}
& .m46-t{font-size:min(6.4cqw,4.6cqh);font-weight:500;letter-spacing:-.02em;line-height:.92;text-transform:uppercase}
& .m46-b{margin-top:calc(var(--u)*6)}
& .m47{gap:calc(var(--u)*1.6)}
& .m47-t{font-size:min(10.6cqw,8cqh);font-weight:500;letter-spacing:-.05em;line-height:.9;max-width:84%}
& .m47-v{position:absolute;right:var(--m);top:24%;writing-mode:vertical-rl;font-size:min(10.6cqw,8cqh);font-weight:500;letter-spacing:-.05em;line-height:.9;white-space:nowrap}
& .m47-n{margin-left:32%;line-height:1.15;margin-top:calc(var(--u)*12)}
& .m47-f{display:flex;align-items:flex-end;gap:calc(var(--u)*2);max-width:84%}
& .m47-ed{width:58%;gap:calc(var(--u)*.6)}
& .m47-p{text-align:justify;line-height:1.1}
& .m48{display:block}
& .m48-p{position:absolute;left:0;bottom:0;width:66%;height:68%}
& .m48-t{position:absolute;left:var(--m);right:var(--m);top:calc(var(--m)*.6);font-size:min(10cqw,7.4cqh);font-weight:500;letter-spacing:-.03em;line-height:.92;white-space:pre;z-index:2;text-align:left}
& .m48-n{position:absolute;left:70%;right:var(--m);top:58%;line-height:1.08}
& .m48-bc{position:absolute;left:70%;bottom:var(--m);width:min(9cqw,7cqh);height:min(12cqw,10cqh);background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 12px)}
& .m48-cr{position:absolute;right:calc(var(--m)*.5);bottom:var(--m);writing-mode:vertical-rl;rotate:180deg}
& .m49{align-items:center;justify-content:center}
& .m49-c{width:min(56cqw,46cqh);aspect-ratio:.72;max-height:88%;background:#e9e8e4;color:#111;padding:calc(var(--u)*3) calc(var(--u)*2.4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.4)}
& .m49-c > .k-r{width:100%}
& .m49-t{font-size:min(6.4cqw,5cqh);font-weight:400;letter-spacing:-.03em;line-height:.96;text-align:center;text-transform:uppercase}
& .m49-ring{position:relative;display:inline-block}
& .m49-ring::after{content:"";position:absolute;inset:-.1em -.25em;border:max(1px,calc(var(--u)*.2)) solid var(--accent);border-radius:50%}
& .m49-cta{display:inline-flex;align-items:center;gap:calc(var(--u)*1);border-bottom:1px solid currentColor;padding-bottom:calc(var(--u)*.4)}
& .m49-ar{width:calc(var(--u)*1.6);height:calc(var(--u)*1.6)}
& .m49-mk{position:absolute;right:var(--m);bottom:var(--m);color:#fff;font-size:calc(var(--u)*3)}
& .m50-r{opacity:.8}
& .m50-b{position:relative;margin-left:24%;max-width:62%;padding-right:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
& .m50-t{font-size:min(5.6cqw,4.4cqh);font-weight:200;letter-spacing:-.04em;line-height:1.02;text-transform:uppercase;text-align:justify}
& .m50-t b{font-weight:600;display:inline}
& .m50-s{font-weight:200;line-height:1.1}
& .m50-sm{max-width:40%;text-align:justify;line-height:1.2}
& .m50-q{font-weight:200;line-height:1.1}
& .m50-ln{position:absolute;right:0;top:0;bottom:30%;width:1px;background:currentColor}
& .m51{align-items:center;justify-content:center}
& .m51-back{position:absolute;left:50%;top:58%;width:min(44cqw,34cqh);aspect-ratio:.72;translate:-78% -50%;rotate:-14deg;background:#0f0f0f;color:#c9c9c7;border-radius:calc(var(--u)*1.6);overflow:hidden}
& .m51-bw{position:absolute;left:4%;bottom:10%;font-size:min(16cqw,12cqh);font-weight:700;rotate:-90deg;transform-origin:0 100%;translate:100% 0;white-space:nowrap}
& .m51-card{position:relative;margin-top:14%;width:min(46cqw,36cqh);aspect-ratio:.72;background:#bdbfbf;color:#151515;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*2.6) calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*.6);padding-top:calc(var(--u)*12);box-shadow:0 calc(var(--u)*1.4) calc(var(--u)*3) rgba(0,0,0,.25);overflow:hidden}
& .m51-hole{position:absolute;left:50%;top:calc(var(--u)*2);width:calc(var(--u)*5);height:calc(var(--u)*1.2);translate:-50% 0;border-radius:99px;background:rgba(0,0,0,.6)}
& .m51-sh{position:absolute;right:-10%;top:4%;width:70%;height:40%;background:rgba(255,255,255,.18);clip-path:polygon(40% 0,100% 0,100% 100%,0 100%,0 70%)}
& .m51-con{margin-top:calc(var(--u)*1.2)}
& .m51-wm{display:flex;align-items:flex-end;gap:calc(var(--u)*1)}
& .m51-w{font-size:min(9cqw,7cqh);font-weight:700;letter-spacing:-.03em;line-height:.9}
& .m52{align-items:center;justify-content:center}
& .m52-card{position:relative;margin-top:14%;width:min(52cqw,40cqh);aspect-ratio:.82;background:var(--accent);color:#111;border-radius:calc(var(--u)*2);padding:calc(var(--u)*8) calc(var(--u)*2.6) calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*.6);box-shadow:0 0 calc(var(--u)*6) rgba(214,245,49,.18)}
& .m52-qr{width:calc(var(--u)*6)}
& .m52-ro{margin-top:calc(var(--u)*-3)}
& .m52-w{font-size:min(9.6cqw,7.4cqh);font-weight:600;letter-spacing:-.03em;line-height:1}
& .m53 .m-card{background:#ededeb}
& .m53-w{font-size:min(7cqw,4.6cqh);font-weight:800;letter-spacing:-.01em;line-height:1;color:var(--accent);position:relative;z-index:2}
& .m53-em{position:absolute;left:4%;right:4%;bottom:6%;height:56%;background:linear-gradient(135deg,transparent 30%,rgba(0,0,0,.06) 30% 50%,transparent 50%) 0 0/34% 100%;filter:drop-shadow(1px 1px 0 rgba(255,255,255,.9)) drop-shadow(-1px -1px 0 rgba(0,0,0,.08))}
& .m53-em2{top:10%;height:80%}
& .m53-n,.m53-c{color:var(--accent);position:relative;z-index:2}
& .m53-c{line-height:1.05}
& .m54 .m-card{background:#f8f8f6}
& .m54-sc{position:absolute;inset:4%;width:92%;height:92%}
& .m54-lb{position:absolute;left:40%;top:38%;display:flex;flex-direction:column}
& .m54-bx{background:#111;color:#fff;padding:0 calc(var(--u)*.6);align-self:flex-start}
& .m54-q{align-self:center;padding:calc(var(--u)*.8);border:1px solid currentColor}
& .m54-q .k-qr{width:calc(var(--u)*9);display:block}
& .m55 .m-card{border-radius:calc(var(--u)*3)}
& .m55-w{margin:auto;font-size:min(20cqw,12cqh);font-weight:900;letter-spacing:-.04em;line-height:.9;font-family:'BI Unbounded',var(--fdv)}
& .m55-g{display:grid;grid-template-columns:1fr 1.4fr;gap:calc(var(--u)*.4) calc(var(--u)*3)}
& .m56 .m-front{background:#6f8f7c;color:#6f8f7c;align-items:center;justify-content:center}
& .m56-m{font-size:min(22cqw,13cqh);font-weight:400;letter-spacing:-.02em;line-height:1;text-shadow:1px 1px 0 rgba(255,255,255,.18),-1px -1px 0 rgba(0,0,0,.2)}
& .m56 .m-back{background:#f1f0ec;color:#4f6b5c}
& .m56-w{font-size:min(6cqw,4cqh);font-weight:500;letter-spacing:.02em;line-height:1}
& .m56-n{margin-top:calc(var(--u)*1.2)}
& .m56-q{width:calc(var(--u)*6)}
& .m57-mk{width:62%;height:auto;margin:auto auto auto 0}
& .m57-r{position:absolute;right:12%;bottom:8%;font-size:calc(var(--u)*2.4)}
& .m57-d{display:flex;flex-direction:column;gap:calc(var(--u)*1);margin-left:44%}
& .m58 .m-card{background:#1e1e1e;color:#ececec;box-shadow:0 calc(var(--u)*1) calc(var(--u)*2) rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.04)}
& .m58-w{margin:auto 0;font-size:min(10cqw,6.6cqh);font-weight:700;letter-spacing:-.04em;line-height:1}
& .m58-ic{width:calc(var(--u)*4);height:calc(var(--u)*4)}
& .m58-n{margin-left:24%}
& .m58-c{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--u)*3);padding-left:0}
& .m58-c p:last-child{margin-left:28%}
& .m59 .m-card{background:#fbfbfa}
& .m59-mg{font-family:'BI Pixel',monospace;font-size:min(6cqw,4cqh);letter-spacing:.02em;line-height:1}
& .m59-g{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;border:1px solid #c9c9c9}
& .m59-g p{padding:calc(var(--u)*1);border:1px solid #c9c9c9;margin:0}
& .m60-gr{position:absolute;inset:0;background:radial-gradient(rgba(255,255,255,.12) .5px,transparent .9px) 0 0/3px 3px,radial-gradient(60% 50% at 70% 60%,#3a3a3a,#111)}
& .m60 .m-card{background:#e6e6e4}
& .m60-r{justify-content:space-around}
`);
