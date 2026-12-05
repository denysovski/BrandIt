// BrandIt: "From my templates", part 3 of 4 (designs 45–66).
import { esc, lines, img, list, R, P, rows, mk, ph, bgp, hr, bar, sym, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const groups = (s = '') => String(s).split(/\n\s*\n/).map((g) => g.split('\n').filter((x) => x.trim())).filter((g) => g.length);
const PIX = { 0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001', 5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111' };
// big numbers drawn as blocks, our own
const pixNum = (s, c = '') => `<span class="k-pix ${c}" role="img" aria-label="${esc(s)}">${String(s).split('').map((ch) => PIX[ch] ? `<svg viewBox="0 0 3 5" aria-hidden="true">${PIX[ch].split('').map((v, i) => (v === '1' ? `<rect x="${i % 3}" y="${Math.floor(i / 3)}" width="1.02" height="1.02"/>` : '')).join('')}</svg>` : `<b>${esc(ch)}</b>`).join('')}</span>`;
const BURST = (n = 14) => `<svg class="k-sym burst" viewBox="0 0 100 100" aria-hidden="true"><path d="${'M' + Array.from({ length: n * 2 }, (_, i) => { const a = (Math.PI * i) / n, r = i % 2 ? 22 : 48 - ((i * 7) % 10); return `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`; }).join('L') + 'Z'}" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const CROSS = '<i class="k-x" aria-hidden="true"></i>';

export const more11cTemplates = [
  // 45 · a quotation sheet: columns of tiny lists over a dark photo, a big name at the bottom
  { id: 'k-spec-sheet', name: 'Quotation sheet', cat: 'Fashion', look: lk('#1a1a1a', '#ffffff', '#ffffff', 'black', 'grotesk'), art: DK,
    fields: { c1: 'CARA MORA\nQUOTATION\n\nLUXE\n\nCATEGORY', c2: 'QUOTATION NO.\nCMQ-2026-001\n\nCOLLECTIONS\n\nLUXURY', c3: '28 NOVEMBER\n2026\n\nLTD\n\nFRAGRANCE', c4: 'LIMITED EDITION\nBOX DESIGN\n\nPACKAGING', box1: 'BOX CONTENTS - NA\nFRAGRANCE BOTTLE (50ML)\nFRAGRANCE SAMPLE SET (5 X 2ML)\nSILK POUCH\nCERTIFICATE OF AUTHENTICITY\nLUXURY CANDLE (200G)\nHANDWRITTEN NOTE\nPREMIUM BOOKLET\nLINEN CLOTH\nLEATHER KEYCHAIN\nSCENTED DRAWER LINERS\nGOLD-PLATED BOOKMARK\nSET OF POSTCARDS', box2: 'BOX CONTENTS - DE\nHAND-BLOWN GLASS WITH ENGRAVED LOGO\nMINIATURES OF THE COLLECTION\nSIGNED AND NUMBERED\nCOMPLEMENTARY SCENT TO THE FRAGRANCE\nPERSONALIZED THANK-YOU MESSAGE\nNOTES ABOUT THE CREATION PROCESS\nEMBROIDERED WITH THE LOGO\nCOMPACT CASE FOR TRAVEL\nPRINTED DESIGNS FROM THE COLLECTION\nJOURNEY OF FRAGRANCE CREATION VISUALIZED', price: 'ITEM: · BOX DESIGN\nUNIT PRICE: · €25\nQUANTITY: · 500\nTOTAL: · €12,500', name: 'MIRA\nLANDOR' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh qs-sh"></div><div class="k qs"><div class="qs-g">${P(f.c1, 't0 b')}${P(f.c2, 't0 b')}${P(f.c3, 't0 b')}${P(f.c4, 't0 b')}</div><div class="qs-g2">${P(f.box1, 't0 b')}${P(f.box2, 't0 b')}</div>${rows(f.price, 2, 't0 b l qs-p')}<div class="k-g"></div>${P(f.name, 'dsp qs-n')}</div>` },

  // 46 · a green block with black type over a halftone photo
  { id: 'k-green-block', name: 'Green block', cat: 'Event', look: lk('#7a7a7a', '#0b0b0b', '#36f04a', 'tight', 'tight'), art: LT,
    fields: { title: 'TECHNO/\n/MYSTICISM', pres: 'PRESENTÉ PAR/PRESENTED BY', by: 'Eastern\nBloc', dates: '22.01.—\n26.02.2026', lbl: 'ARTISTES/ARTISTS', artists: 'Nicolas Lapointe\nXuan Ye\nBaron Lanteign\nMarilou Lyonnais A. &\nEtienne Montenegro' },
    html: (f, im) => `<div class="k gb"><div class="gb-a">${P(f.title, 'dsp b gb-t')}${P(f.pres, 't0 b')}${P(f.by, 'dsp md gb-by')}<div class="k-g"></div>${P(f.dates, 'dsp b gb-d')}</div><div class="gb-b">${img(im, 'grey')}<i class="hd-dot"></i>${P(f.lbl, 't0 b gb-l')}${P(f.artists, 't3 md gb-ar')}<i class="gb-tri"></i></div></div>` },

  // 47 · a podcast or radio night: a two-part title on dark, a tinted photo with the date
  { id: 'k-podcast', name: 'Weekly mix', cat: 'Music', look: lk('#121212', '#e9e4d6', '#2a48ff', 'grotesk', 'grotesk', 'mono'), art: LT,
    fields: { a: 'THE FUNDAMENTAL\nELECTROMAGNETIC\nNATURE OF OUR PLANET', b: '++\nCONSTANT MAGNETIC\nRECONNECTION', meta: 'WEEKLY ROUND-UP · MUSIC\nPODCAST # SUN51-2026', guests: 'THIS WEEK ON GUEST LIST ↓\n—COMING UPS—', date: '18.12.2026', day: 'SUNDAY', times: '09:29:49\n19:19:19', side: 'SIDE A\nJOURNALS DAY VI | Dedicated Mixtape' },
    html: (f, im) => `<div class="k pc"><div class="pc-a"><div class="k-r">${P(f.a, 'dsp pc-t')}${sym('ring', 'pc-r')}</div>${P(f.b, 'dsp pc-t')}<div class="k-g"></div><div class="k-r e">${P(f.meta, 't0 mono')}${P(f.guests, 't0 mono rt')}</div></div><div class="pc-b">${img(im, 'grey')}<i class="pc-tint"></i><div class="pc-in"><div class="k-r">${P(f.date, 'dsp pc-d')}${P(f.day, 'dsp pc-d')}</div><div class="k-g"></div><div class="k-r e">${P(f.times, 'dsp pc-d')}${P(f.side, 't0 mono')}</div></div></div></div>` },

  // 48 · an off-road course: light top, action photo, a cyan block with the date
  { id: 'k-enduro', name: 'Off-road course', cat: 'Sport', look: lk('#ededeb', '#0b0b0b', '#34d6e4', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'OFF — ROAD\nMASTERS\nHPRS', b: 'ENDURO\nADVANCED\nLEVEL', who: 'INSTRUCTOR\nMAGNUS LUDWIG', when: '17.07.2026 SAT\n09:30 / 16:00', where: 'ENDURO\nPARK\nOHLSTADT', foot: 'NORTH ENDURO PARK · WANKSTRAßE 12 · OHLSTADT / GERMANY · NORTH.STUDIO/ACADEMY' },
    html: (f, im, b) => `<div class="k en"><div class="k-r">${P(f.a, 'dsp en-t')}${sym('bolt', 'en-i')}</div>${P(f.b, 'dsp en-t rt')}<div class="k-r e">${P(f.who, 'dsp en-t')}${sym('ring', 'en-i')}</div>${ph(im, 'en-ph k-g', 'grey')}<div class="en-c"><div class="k-r">${P(f.when, 'dsp en-t')}${P(f.where, 'dsp en-t rt')}</div>${P(f.foot, 't0 b')}</div></div>` },

  // 49 · a photo above, a blue half below with a big name, a chain of bubbles and two dates
  { id: 'k-split-city', name: 'Two cities', cat: 'Music', look: lk('#1f6cf0', '#c9c9c9', '#c9c9c9', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Florence\nSinclair', c1: 'Barcelona', v1: 'Razzmatazz 3\n03.03.26', tag: 'oval SS26', c2: 'Madrid', v2: 'Sala B\n04.03.26' },
    html: (f, im) => `<div class="k sc"><div class="sc-ph">${img(im)}</div><div class="sc-b"><svg class="k-sym sc-bub" viewBox="0 0 100 100" aria-hidden="true">${R(16, (i) => `<circle cx="${(22 + Math.cos(i * 1.3) * (12 + i * 2.2)).toFixed(1)}" cy="${(70 - i * 3.6 + Math.sin(i) * 6).toFixed(1)}" r="${(3 + (i % 4)).toFixed(1)}"/>`)}<path d="M40 20 70 2" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>${P(f.name, 'dsp b sc-n')}<div class="k-g"></div><div class="k-r e">${P(f.c1, 't2 b')}${P(f.tag, 't2 b')}${P(f.c2, 't2 b')}</div><div class="k-r e">${P(f.v1, 'dsp lt sc-v')}${P(f.v2, 'dsp lt sc-v rt')}</div><svg class="k-sym sc-ov" viewBox="0 0 100 40" aria-hidden="true"><ellipse cx="50" cy="20" rx="44" ry="15" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="8 3"/></svg></div></div>` },

  // 50 · an event agency: a group photo, a giant word and a coloured panel with the about text
  { id: 'k-agency-word', name: 'Agency word', cat: 'Professional', slots: ['Group', 'Detail'], look: lk('#000000', '#0b0b0b', '#dcf76a', 'tight', 'grotesk'), art: DK,
    fields: { tag: 'creating immersive\ncorporate events', word: 'August', about: 'about.', head: 'we are a full-service london-\nbased event agency, creating\nhigh-impact experiences\nfor brands', small: 'from intimate product launches to\nlarge-scale afterparties and galas.', what: '// what we do:', list: 'afterparties\ngala dinners\nfestivals\nproduct launch', menu: 'about us\nprojects\nteam\ncontact us' },
    html: (f, im, b, c, ims = []) => `<div class="k ag"><div class="ag-ph">${img(ims[0] || im, 'grey')}${P(f.menu, 't0 ac ag-menu')}${P(f.tag, 't1 b ac ag-tag')}</div>${P(f.word + '®', 'dsp b ac ag-w')}<div class="ag-p"><div class="k-r">${P(f.about, 't1')}${P(f.head, 't4 b ag-h')}</div>${P(f.small, 't0 rt')}<div class="ag-low">${ph(ims[1] || im, 'ag-s', 'grey')}${P(f.what, 't0')}${P(f.list, 't0')}</div></div></div>` },

  // 51 · an agency board: one hero object, then a grid of service tiles with arrows
  { id: 'k-service-tiles', name: 'Service tiles', cat: 'Professional', slots: ['Hero', 'Tile 1', 'Tile 2', 'Tile 3'], look: lk('#202020', '#ffffff', '#cfe6e0', 'grotesk', 'grotesk', 'mono'), art: DK,
    fields: { note: 'FOR DIGITAL AGENCY [YOUR COMPANY NAME]\nPRAGUE [CITY]\nDESIGN_NORTH [2026 APRIL]', bar: 'North | Digital Agency', t: 'STRATEGY\nREPUTATION\nMANAGEMENT\nBRAND PAGE\nAMBASSADORS\nCONTENT\nSHOOTING\nVISUAL\nCONCEPTS\nCASES', foot: 'PARTNERSHIP · @NORTH.STUDIO · IG @DESIGN_NORTH' },
    html: (f, im, b, c, ims = []) => { const t = list(f.t); return `<div class="k st2"><div class="st2-h">${img(ims[0] || im)}${P(f.note, 't0 mono rt st2-n')}</div>${P(f.bar, 't1 st2-bar')}<div class="st2-g">${R(9, (i) => { const kind = [0, 3, 6].includes(i) ? 'ph' : i % 2 ? 'lt' : 'gr'; return `<div class="st2-t ${kind}">${kind === 'ph' ? img(ims[1 + (i / 3)] || im, 'grey') : ''}${P(t[i] || '', 't1 md up')}${sym('arrow', 'st2-a')}</div>`; })}</div>${rows(f.foot, 3, 't0 st2-f')}</div>`; } },

  // 52 · a wide giant word with a photo growing into it
  { id: 'k-word-tree', name: 'Word and tree', cat: 'Swiss', look: lk('#f2f0ea', '#0b0b0b', '#0b0b0b', 'wide', 'grotesk'), art: OB,
    fields: { a: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.', b: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.', c: 'Duis aute irure dolor in reprehenderit in voluptate.', d: 'Now is here.', word: 'NOW' },
    html: (f, im) => `<div class="k wt"><div class="wt-cols">${P(f.a, 't0')}${P(f.b, 't0')}${P(f.c, 't0')}</div>${P(f.d, 't0')}${hr()}<p class="dsp b wt-w">${esc(f.word)}</p>${hr()}<div class="k-g wt-ph">${img(im)}</div></div>` },

  // 53 · a run weekend: a blurred runner, giant block numbers, mono schedules
  { id: 'k-run-numbers', name: 'Run weekend', cat: 'Sport', look: lk('#9c9c9c', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'mono'), art: LT,
    fields: { brand: '—cadence', city: 'BRUSSELS 20K 2026', n1: '25', n2: '26', d1: 'SATURDAY\n11AM-7PM', l1: 'GREY CAFÉ OPENING\nSHAKE OUT RUN\nRACE WEEKEND MERCH RELEASE\nMUSIC PERFORMANCE\nCARB LOADING / PASTA PARTY', d2: 'SUNDAY\nFROM 10AM', l2: 'CHEERZONE BY NORTH\nRECOVERY STATION OPENING / DJ SET\nAFTERPARTY AT BAR DU MATIN', foot: 'NORTH GREY CAFÉ\nRUE LOCQUENGHIEN 35, 1000 BRUSSELS' },
    html: (f, im) => `${img(im, 'grey blurred')}<div class="k-sh rn-sh"></div><div class="k rn"><div class="k-r">${P(f.brand, 't3 b')}${P(f.city, 't0 mono')}<i class="rn-ch"></i></div><div class="k-g"></div><div class="rn-r">${P(f.d1, 't0 mono')}${P(f.l1, 't0 mono')}<p class="rn-n">${pixNum(f.n1)}</p></div><div class="rn-r">${P(f.d2, 't0 mono')}${P(f.l2, 't0 mono')}<p class="rn-n">${pixNum(f.n2)}</p></div><div class="k-r e">${P('▲▲', 't2 b')}${P(f.foot, 't0 mono')}</div></div>` },

  // 54 · a collage of giant words, starbursts and halftone pictures
  { id: 'k-collage-words', name: 'Word collage', cat: 'Swiss', slots: ['Picture 1', 'Picture 2', 'Picture 3'], look: lk('#f4f4f2', '#0b0b0b', '#0b0b0b', 'pixel', 'grotesk'), art: LT,
    fields: { w1: 'WILD', w2: 'E.', w3: 'COYOTE', w4: 'AND', w5: 'THE', w6: 'ROAD', w7: 'RUNNER', body: 'A character who keeps chasing a fast bird across the desert and never quite catches it. Every plan he builds is clever, every gadget arrives by mail, and every one of them backfires.' },
    html: (f, im, b, c, ims = []) => `<div class="k cw"><div class="cw-r">${P(f.w1, 'dsp cw-w')}${ph(ims[0] || im, 'cw-p a', 'grey')}</div><div class="cw-r">${ph(ims[1] || im, 'cw-p b', 'grey')}${P(f.w2, 'dsp cw-w')}${BURST(16)}</div>${P(f.w3, 'dsp cw-w cw-fw')}<div class="cw-r">${BURST(12)}${P(f.w4, 'dsp cw-w g')}${ph(ims[2] || im, 'cw-p c', 'grey')}</div><div class="cw-r">${P(f.body, 't0 cw-body')}${P(f.w5, 'dsp cw-w g')}</div><div class="cw-r">${P(f.w6, 'dsp cw-w g')}${BURST(18)}</div>${P(f.w7, 'dsp cw-w g cw-fw')}</div>` },

  // 55 · the stepping words again, set over a full photo
  { id: 'k-photo-stagger', name: 'Stepping words photo', cat: 'Swiss', look: lk('#0b0b0b', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'mono'), art: DK,
    fields: { a: 'WELCOME TO\nTHE OLD HARBOUR', b: 'THE NEW MEETING PLACE\nFOR FOOD, CULTURE\nAND EXPERIENCES', words: 'OLD\nHARBOUR\nNEW\nQUARTER', note: '4 000 HOMES\n10 000 WORKPLACES\n7 SCHOOLS', year: '20\n26', handles: '@OLDHARBOUR\n#OLDHARBOUR\nOLDHARBOUR.STUDIO' },
    html: (f, im) => { const w = list(f.words); return `${img(im, 'grey dim')}<div class="k-sh" style="background:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.2))"></div><div class="k sg sg-ph"><div class="k-r">${P(f.a, 't0 mono')}${P(f.b, 't0 mono')}</div><div class="k-g"></div>${P(w[0] || '', 'dsp sg-w')}<div class="k-r e">${P(f.note, 't0 mono')}${P(w[1] || '', 'dsp sg-w')}</div>${P(w[2] || '', 'dsp sg-w rt')}${P(w[3] || '', 'dsp sg-w sg-full')}<div class="k-r e">${P(f.year, 'dsp sg-y')}${P(f.handles, 't0 mono rt')}</div></div>`; } },

  // 56 · a services guide: two dark slides, the studio name and the question you answer
  { id: 'k-services-guide', name: 'Services guide', cat: 'Documents', look: lk('#232323', '#ffffff', '#ffffff', 'grotesk', 'grotesk'),
    fields: { studio: '[NORTH STUDIOS]', guide: 'SERVICES\nGUIDE', what: 'What I offer, how I work and what your investment includes — let’s get into it >>>', when: 'EARLY 2026 -\nLATE 2026', q: 'SO HOW CAN\nI REALLY\nHELP YOUR\nBUSINESS?', a: 'Let’s get into why I’m qualified and why you need me >>>', foot: '©COPYRIGHT NORTH 2026 · NORTH.STUDIO · [NRTH]' },
    html: (f) => `<div class="k sgd"><div class="sgd-s">${P(f.studio, 'dsp b sgd-h')}<div class="k-r">${P(f.guide, 't3 b sgd-g')}${P(f.what, 't0 b sgd-w')}${P(f.when, 't0 b')}</div><div class="k-g"></div>${rows(f.foot, 3, 't0')}</div><div class="sgd-s">${`<div class="k-r">${P(f.q, 't5 b up')}${P(f.a, 't1 md sgd-a')}</div>`}<div class="k-g"></div>${rows(f.foot, 3, 't0')}</div></div>` },

  // 57 · fashion week: a serif monogram, a portrait on colour and a big serif number
  { id: 'k-fashion-week', name: 'Fashion week', cat: 'Fashion', look: lk('#0a6cf0', '#ffffff', '#ffffff', 'dmserif', 'grotesk'), art: DK,
    fields: { mono: 'BV', rules: 'RESPECT ALL RULES\nAND REPRESENT YOUR\nCULTURE.', des: 'DESIGNED BY\nCHRIS DUBBY\nFEBRUARY 19, 2026', l: 'DON.', fw: 'FASHION\nWEEK', yr: '’08', show: 'SHOWROOM\nFRANCE\nPARIS', bring: 'BRING YOUR\nUNIQUE STYLE', to: 'TO THE\nSHOWROOM', num: '26' },
    html: (f, im) => `<div class="fw-ph">${img(im)}</div><div class="k fw"><div class="k-r">${P(f.mono + '©', 'dsp fw-m')}${P(f.rules, 't0 b')}</div>${P(f.des, 't0 b rt fw-des')}<div class="k-g"></div><div class="k-r m">${P(f.l, 't4 b')}${P(f.fw, 't4 md rt')}</div>${P(f.yr, 't3 rt fw-yr')}${P(f.show, 't0 b fw-sh')}<div class="k-r e">${P(f.bring + '\n\n' + f.to, 't0 b')}${P(f.num, 'dsp fw-n')}</div></div>` },

  // 58 · a lookbook: grainy photo, justified caps paragraphs, two giant letters and a time
  { id: 'k-lookbook', name: 'Lookbook letters', cat: 'Fashion', look: lk('#5f5f5c', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { a: 'INTRODUCING THE AU COLLECTION, A NEW MEN’S AUTUMN CLOTHING RANGE THAT COMBINES MINIMALISM, CLASS, AND EYE-CATCHING STYLE.', b: 'THE RANGE FEATURES A MIX OF CLASSIC AND CONTEMPORARY DESIGNS, WITH CLEAN LINES, SIMPLE SILHOUETTES, AND NEUTRAL COLOR PALETTES.', url: 'NORTH.STUDIO', page: '1/2', word: 'AU', c: 'THE KEY PIECES IN THE COLLECTION INCLUDE TAILORED JACKETS AND COATS, MADE FROM SOFT WOOL AND CASHMERE BLENDS.', d: 'COMPLETING THE COLLECTION ARE A SELECTION OF ACCESSORIES, INCLUDING LEATHER BELTS AND BAGS.', time: '2703\n14:44:23' },
    html: (f, im) => `${img(im, 'grey')}<i class="lb-gr"></i><div class="k lb"><div class="k-r">${P(f.a, 't0 b lb-j')}${P(f.b, 't0 b lb-j')}<div class="k-c lb-u">${P(f.url, 't0 b rt')}${P(f.page, 't1 b lb-pg')}</div></div><div class="k-g"></div>${P(f.word, 'dsp b lb-w')}<div class="k-r e">${`<div class="k-c lb-l">${P(f.c, 't0 b lb-j')}${P(f.d, 't0 b lb-j')}</div>`}${P(f.time, 'dsp md rt lb-t')}</div></div>` },

  // 59 · a showroom poster with crosshair marks, a product photo and a small inset
  { id: 'k-crosshair-sheet', name: 'Crosshair sheet', cat: 'Fashion', slots: ['Product', 'Inset'], look: lk('#dededd', '#111111', '#111111', 'tight', 'mono', 'mono'), art: OB,
    fields: { l: 'SHOWROOM PARIS\nEDITION FW26', title: 'D E M O N', r: 'CONTACT ✱ BOOKING\nSHOWROOM@NORTH.STUDIO', cap: 'SLAM JAM', f1: '10 RUE DE TURENNE,\n75004, PARIS', f2: '18TH - 23RD JANUARY\n9:30 - 18:30', f3: '@NORTH\n@DEMON_OFFICIAL' },
    html: (f, im, b, c, ims = []) => `<div class="k xs">${R(12, (i) => `<i class="k-x xs-x" style="left:${[6, 50, 94][i % 3]}%;top:${[4, 34, 64, 94][Math.floor(i / 3)]}%"></i>`)}<div class="k-r">${P(f.l, 't0 mono')}${P(f.title, 't3 cn')}${P(f.r, 't0 mono rt')}</div><div class="k-g xs-g"><div class="xs-in">${img(ims[1] || im, 'grey')}</div><div class="xs-ph">${img(ims[0] || im, 'grey')}${P(f.cap, 't2 md xs-cap')}</div></div><div class="k-r e">${P(f.f1, 't0 mono')}${P(f.f2, 't0 mono cn')}${P(f.f3, 't0 mono rt')}</div></div>` },

  // 60 · a white card on dark: a season title, small notes and a photo strip with the date
  { id: 'k-solar-card', name: 'Season card', cat: 'Nature', look: lk('#121212', '#111111', '#111111', 'grotesk', 'grotesk'), art: OB,
    fields: { title: 'SLIGHT HEAT\nIS THE 5TH SOLAR\nTERM OF SUMMER', tag: '{ SMALL · HEAT }', word: 'slight heat', mid: 'MIDSUMMER\nBEGINS', note: 'SLIGHT HEAT IS THE\nELEVENTH SOLAR TERM OF\nTHE TWENTY-FOUR SOLAR TERMS', date: '07.06.2026', day: 'SATURDAY', top: 'NORTH\nDESIGN', foot: 'Copyright @ North Design' },
    html: (f, im, b) => `<div class="k sl">${P(f.top, 't0 b rt sl-top')}<div class="sl-c"><div class="k-r">${P(f.title, 't5 md sl-t')}${mk(b)}</div>${P(f.tag, 't0 b')}${P(f.word, 't3 b sl-w')}<div class="k-g"></div>${P(f.mid, 't0 b rt')}${sym('sparkle', 'sl-s')}${P(f.note, 't0 rt')}<div class="sl-ph">${img(im)}<div class="k-r">${P(f.date, 't4 lt')}${P(f.day, 't4 lt')}</div></div></div>${P(f.foot, 't0 sl-foot')}</div>` },

  // 61 · a marathon record: a huge time, a portrait, the name and a line in red
  { id: 'k-race-time', name: 'Race time', cat: 'Sport', look: lk('#f4f4f2', '#0b0b0b', '#ff4b6e', 'condensed', 'grotesk'), art: DK,
    fields: { time: '01:59:30', tag: '#NORTHZERO', name: 'SABASTIAN\nSAWE', rec: 'WR SUB:1\n2026 LONDON MARATHON', stack: 'TRUST\nBUILT\nTHIS\nPATH.\nBELIEF\nLIGHTS\nTHE\nWAY.', url: 'WWW.NORTH.STUDIO', cred: 'CREATED BY\nNORTH STUDIO' },
    html: (f, im, b) => `<div class="k rt2">${P(f.time, 'dsp b rt2-t')}<div class="k-r">${mk(b)}<div class="rt2-p">${img(im, 'grey')}</div></div><div class="k-r rt2-row">${P(f.tag, 't0')}<div class="k-c rt2-c">${P(f.name, 't1 b')}${P(f.rec, 't1 ac')}</div></div><div class="k-g"></div><div class="k-r e">${P(f.url, 't0')}<div class="k-c rt2-c">${P(f.stack, 't0 b')}</div>${P(f.cred, 't0 rt')}</div></div>` },

  // 62 · architecture: a building photo on top, a quote, a bold title, projects and contact below
  { id: 'k-architecture', name: 'Future projects', cat: 'Professional', look: lk('#f8f8f6', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'), art: LT,
    fields: { quote: '“Architecture is not just about forms. It’s a way to change people’s behavior in space.”', title: 'FUTURE\nPROJECTS\nFOR LIFE', p: 'USA · Rosenthal Museum in Cincinnati · 2005\nUK · Olympic Aquatic Centre (London) · 2012\nUAE · Museum Centre in Abu Dhabi · 2014\nUK · Leeds Art Gallery · 2015', name: 'NORTH\nARCHITECTS', year: '2026', phone: '+ 44 20 7253 5147' },
    html: (f, im, b) => `<div class="k ar"><div class="ar-ph">${img(im, 'grey')}</div><div class="ar-b"><div class="k-r">${P(f.quote, 't2 ar-q')}${P(f.title, 'dsp b ar-t')}</div><div class="ar-p">${list(f.p).map((x) => { const [c, n, y] = x.split(/\s*·\s*/); return `<p class="t0"><span class="mu">${esc(c || '')}</span><br>${esc(n || '')}<br><br>${esc(y || '')}</p>`; }).join('')}</div><div class="k-g"></div><div class="k-r e">${`<div class="ar-logo">${sym('squares')}${P(f.name, 't1 b')}</div>`}${P(f.year, 't3 mu ar-y')}${P(f.phone, 't2 b')}</div></div></div>` },

  // 63 · an expo in acid lime: a building photo cut by a huge condensed title
  { id: 'k-lime-expo', name: 'Lime expo', cat: 'Event', slots: ['Top', 'Bottom'], look: lk('#d6ff2e', '#0b0b0b', '#0b0b0b', 'condensed', 'black'), art: LT,
    fields: { title: 'ARCHIEXPO 2026', head: 'THE FUTURE IS\nON DISPLAY', contact: 'north.studio\n+123 456 789', sub: 'Join the conversation\non design & living', when: 'AUG 22-24\n9AM-6PM', body: 'Live demos\nShowcase, By Sofia\nYun (Lead Architect)', booth: 'BOOTH D12,\nGRAND ARCH' },
    html: (f, im, b, c, ims = []) => `<div class="k lx"><div class="lx-ph">${img(ims[0] || im, 'grey')}${P(f.title, 'dsp b lx-t')}</div><div class="k-r">${P(f.head, 't5 b lx-h')}${P(f.contact, 't0 rt')}</div>${P(f.sub, 't2 lx-sub')}<div class="lx-low">${ph(ims[1] || im, 'lx-p', 'grey')}<div class="k-c lx-r">${P(f.when, 't2 b rt')}<div class="k-g"></div>${P(f.body, 't2')}<div class="k-g"></div>${P(f.booth, 't4 b rt lx-bo')}</div></div></div>` },

  // 64 · a studio poster that reads the same upside down
  { id: 'k-mirror-title', name: 'Mirror title', cat: 'Brand identity', slots: ['Photo 1', 'Photo 2'], look: lk('#ffffff', '#0b0b0b', '#0b0b0b', 'grotesk', 'grotesk'), art: DK,
    fields: { title: 'PROJECTS\n(BTTR    INARA)\nESTUDIO', meta: 'BTTR · INARA · Q4A 2026', a: 'CREATING A BETTER WORLD\nTHROUGH THE POWER OF DESIGN', b: 'INARA\nARCHITECTURE STUDIO\nESTABLISHED IN 2021', mark: 'INARA © BTTR', c: 'CREATIVE STUDIO & STRATEGIC\nDESIGN PARTNER' },
    html: (f, im, b, c, ims = []) => `<div class="k mt"><div class="k-r">${P(f.title, 'dsp md mt-t')}${rows(f.meta, 3, 't0')}</div>${P(f.a + '\n\n' + f.b, 't0 b')}<div class="k-g mt-g">${ph(ims[0] || im, 'mt-p1')}${ph(ims[1] || im, 'mt-p2')}</div><div class="k-r m">${P(f.mark, 't1 b')}${P(f.mark, 't1 b')}</div>${P(f.c, 't0 b mt-c')}<p class="dsp md mt-t mt-flip" aria-hidden="true">${lines(f.title)}</p></div>` },

  // 65 · an open house: a giant word cut at the top over the room, the details, a giant word at the bottom
  { id: 'k-open-house', name: 'Open house', cat: 'Professional', look: lk('#f6f5f2', '#0b0b0b', '#0b0b0b', 'tight', 'grotesk'), art: LT,
    fields: { top: 'OPEN', day: 'SUNDAY', date: '10.08.2026', time: '7 AM - 10 AM', body: 'STEP INSIDE THIS BEAUTIFUL 3-BEDROOM AND 2-BATHROOM HOME, FEATURING A SPACIOUS LIVING AREA, MODERN KITCHEN, COZY BEDROOMS, AND YOUR OWN PRIVATE POOL.', join: 'JOIN US', handle: '@NORTH.HOMES', bot: 'HOUSE' },
    html: (f, im) => `<div class="k oh"><div class="oh-ph">${img(im)}<p class="dsp oh-w oh-top">${esc(f.top)}</p></div><div class="k-r">${P(f.day, 't2')}${P(f.date, 't2')}${P(f.time, 't2')}</div><div class="k-g oh-g">${P(f.body, 't2 cn')}</div><div class="k-r">${P(f.join, 't1')}${P(f.handle, 't1')}</div><div class="oh-cut"><p class="dsp oh-w">${esc(f.bot)}</p></div></div>` },

  // 66 · a seasonal day: a caps title on teal, the date over a photo and tiny notes
  { id: 'k-season-teal', name: 'Cold dew', cat: 'Nature', look: lk('#0d7f95', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: OB,
    fields: { title: 'COLD DEW\nIS THE FIFTH SOLAR\nTERM OF AUTUMN', tag: '{ COLD · DEW }', word: 'cold dew', note: 'WARM DAY\nAND COOL NIGHT', date: '10.08.2026', day: 'TUESDAY', foot: 'IT IS A SOLAR TERM THAT REFLECTS THE CHANGE OF THE CLIMATE' },
    html: (f, im, b) => `<div class="k-bg st3-ph">${img(im)}</div><div class="k st3"><div class="k-r">${P(f.title, 't5 st3-t')}${mk(b)}</div>${P(f.tag, 't0 b')}${P(f.word, 't3 b')}<div class="k-g"></div>${P(f.note, 't0 b rt')}<div class="k-r">${P(f.date, 't4 lt')}${P(f.day, 't4 lt')}</div><div class="k-g"></div><div class="k-r e">${P('◎ ⊕ ◌', 't1')}${P(f.foot, 't0 rt st3-f')}</div></div>` },
];

export const more11cCss = `
.bi-ad[class*=" bi-k-"] .k-x{position:absolute;width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);translate:-50% -50%;background:linear-gradient(currentColor,currentColor) center/100% 1px no-repeat,linear-gradient(currentColor,currentColor) center/1px 100% no-repeat;opacity:.7}
.bi-ad[class*=" bi-k-"] .k-pix{display:inline-flex;gap:.12em;height:1em;align-items:stretch}.bi-ad[class*=" bi-k-"] .k-pix svg{height:100%;width:auto;fill:currentColor}
/* 45 quotation sheet */
.bi-ad[class*=" bi-k-"] .qs-sh{background:rgba(0,0,0,.45)}
.bi-ad[class*=" bi-k-"] .qs{gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .qs-g{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .qs-g2{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .qs-p{width:40%}
.bi-ad[class*=" bi-k-"] .qs-n{font-size:min(17cqw,13cqh);font-weight:800;letter-spacing:-.04em;line-height:.82}
/* 46 green block */
.bi-ad[class*=" bi-k-"] .k.gb{gap:0}
.bi-ad[class*=" bi-k-"] .gb-a{flex:1.1;background:var(--accent);padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .gb-t{font-size:min(10cqw,8cqh);letter-spacing:-.04em;line-height:.95;margin-bottom:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .gb-by{font-size:min(9cqw,7.4cqh);letter-spacing:-.04em;line-height:.95;margin-bottom:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .gb-d{font-size:min(10.6cqw,8.4cqh);letter-spacing:-.05em;line-height:.88}
.bi-ad[class*=" bi-k-"] .gb-b{flex:1;position:relative;overflow:hidden;background:var(--g2);color:#fff;padding:calc(var(--u)*2);display:flex;flex-direction:column;justify-content:flex-end;gap:calc(var(--u)*.4)}
.bi-ad[class*=" bi-k-"] .gb-b .hd-dot,.bi-ad[class*=" bi-k-"] .hd-dot{position:absolute;inset:0;z-index:2;background:radial-gradient(circle,transparent 38%,rgba(20,20,20,.55) 40%) 0 0/calc(var(--u)*.9) calc(var(--u)*.9)}
.bi-ad[class*=" bi-k-"] .gb-l,.bi-ad[class*=" bi-k-"] .gb-ar{z-index:3}.bi-ad[class*=" bi-k-"] .gb-ar{line-height:.98;letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .gb-tri{position:absolute;right:calc(var(--u)*2);bottom:calc(var(--u)*2);width:calc(var(--u)*5);height:calc(var(--u)*5);background:#fff;clip-path:polygon(0 0,100% 0,100% 100%);z-index:3}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.gb{flex-direction:row}}
/* 47 weekly mix */
.bi-ad[class*=" bi-k-"] .k.pc{gap:0;padding:calc(var(--m)*1.2)}
.bi-ad[class*=" bi-k-"] .pc-a{flex:1;background:#1b1b1b;padding:calc(var(--u)*1.8);display:flex;flex-direction:column;gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .pc-t{font-size:min(calc(var(--u)*5.4),7.6cqw);line-height:.98;letter-spacing:-.03em;font-weight:400}
.bi-ad[class*=" bi-k-"] .pc-r{width:calc(var(--u)*4)}
.bi-ad[class*=" bi-k-"] .pc-b{flex:1;position:relative;overflow:hidden;background:#ddd}
.bi-ad[class*=" bi-k-"] .pc-tint{position:absolute;inset:55% 0 0;background:var(--accent);mix-blend-mode:multiply;z-index:2}
.bi-ad[class*=" bi-k-"] .pc-in{position:absolute;inset:0;z-index:3;padding:calc(var(--u)*1.6);display:flex;flex-direction:column;color:#111}
.bi-ad[class*=" bi-k-"] .pc-d{font-size:min(calc(var(--u)*5.4),7.6cqw);line-height:.9;font-weight:400;letter-spacing:-.02em}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.pc{flex-direction:row}}
/* 48 off-road */
.bi-ad[class*=" bi-k-"] .en{gap:calc(var(--u)*1.2);padding:calc(var(--m)*1.2)}
.bi-ad[class*=" bi-k-"] .en-t{font-size:min(calc(var(--u)*5),6.6cqw);line-height:.88;letter-spacing:-.03em;font-weight:400}
.bi-ad[class*=" bi-k-"] .en-i{width:calc(var(--u)*4)}
.bi-ad[class*=" bi-k-"] .en-ph{min-height:calc(var(--u)*12)}
.bi-ad[class*=" bi-k-"] .en-c{background:var(--accent);margin:calc(-1*var(--u)*1.2) calc(-1*var(--m)*1.2) calc(-1*var(--m)*1.2);padding:calc(var(--u)*2) calc(var(--m)*1.2);display:flex;flex-direction:column;gap:calc(var(--u)*1.4)}
/* 49 two cities */
.bi-ad[class*=" bi-k-"] .k.sc{padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .sc-ph{flex:1;position:relative;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .sc-b{flex:1;position:relative;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .sc-n{font-size:min(14cqw,10cqh);letter-spacing:-.05em;line-height:.86;margin-left:10%;z-index:2}
.bi-ad[class*=" bi-k-"] .sc-bub{position:absolute;right:4%;top:2%;width:34%;fill:currentColor;opacity:.95}
.bi-ad[class*=" bi-k-"] .sc-v{font-size:min(7cqw,5.6cqh);line-height:.92;letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .sc-ov{width:calc(var(--u)*12);align-self:center}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.sc{flex-direction:row}}
/* 50 agency word */
.bi-ad[class*=" bi-k-"] .ag{gap:0;padding:calc(var(--m)*.8)}
.bi-ad[class*=" bi-k-"] .ag-ph{flex:1;position:relative;overflow:hidden;background:#222}
.bi-ad[class*=" bi-k-"] .ag-menu{position:absolute;right:calc(var(--u)*2);top:calc(var(--u)*2);z-index:3}
.bi-ad[class*=" bi-k-"] .ag-tag{position:absolute;right:calc(var(--u)*6);bottom:calc(var(--u)*1.4);z-index:3;text-align:right}
.bi-ad[class*=" bi-k-"] .ag-w{font-size:min(26cqw,18cqh);letter-spacing:-.06em;line-height:.76;margin:calc(-.42*min(26cqw,18cqh)) 0 0;z-index:3}
.bi-ad[class*=" bi-k-"] .ag-p{flex:1.1;background:var(--accent);padding:calc(var(--u)*2);padding-top:calc(var(--u)*3.6);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .ag-h{text-align:right;line-height:.98;letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .ag-low{flex:1;display:grid;grid-template-columns:38% 1fr 1fr;gap:calc(var(--u)*2);align-items:start;min-height:0}
.bi-ad[class*=" bi-k-"] .ag-s{height:100%}
/* 51 service tiles */
.bi-ad[class*=" bi-k-"] .st2{gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .st2-h{position:relative;flex:.8;overflow:hidden;background:#111}
.bi-ad[class*=" bi-k-"] .st2-n{position:absolute;right:calc(var(--u)*1.4);top:calc(var(--u)*1.4);z-index:2}
.bi-ad[class*=" bi-k-"] .st2-bar{background:#2b2b2b;padding:calc(var(--u)*.8) calc(var(--u)*1.4);border-radius:calc(var(--u)*.6)}
.bi-ad[class*=" bi-k-"] .st2-g{flex:2;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .st2-t{position:relative;overflow:hidden;padding:calc(var(--u)*1.2);display:flex;flex-direction:column;justify-content:flex-end}
.bi-ad[class*=" bi-k-"] .st2-t.gr{background:linear-gradient(180deg,var(--accent),#1a2a2a 78%)}
.bi-ad[class*=" bi-k-"] .st2-t.ph::after{content:"";position:absolute;inset:35% 0 0;z-index:1;background:linear-gradient(180deg,transparent,rgba(0,0,0,.7))}.bi-ad[class*=" bi-k-"] .st2-t.lt{background:#e9e9e7;color:#111}.bi-ad[class*=" bi-k-"] .st2-t.ph{background:#111}
.bi-ad[class*=" bi-k-"] .st2-t .t1{z-index:2;line-height:1.05}.bi-ad[class*=" bi-k-"] .st2-a{position:absolute;right:calc(var(--u)*1);bottom:calc(var(--u)*1);width:calc(var(--u)*2.2);z-index:2}
.bi-ad[class*=" bi-k-"] .st2-f span{text-align:center!important}
/* 52 word and tree */
.bi-ad[class*=" bi-k-"] .wt{border:calc(var(--u)*2.4) solid #0b0b0b;gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .wt-cols{display:grid;grid-template-columns:1.2fr 1.2fr .8fr;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .wt-w{font-size:min(27cqw,22cqh);text-align:center;letter-spacing:-.06em;line-height:.8;transform:scaleX(1.12);z-index:1}
.bi-ad[class*=" bi-k-"] .wt-ph{position:relative;overflow:hidden;background:#cfe1ee;margin-top:calc(-.24*min(27cqw,22cqh));z-index:2;-webkit-mask-image:linear-gradient(transparent,#000 12%);mask-image:linear-gradient(transparent,#000 12%)}
/* 53 run weekend */
.bi-ad[class*=" bi-k-"] .rn-sh{background:rgba(0,0,0,.18)}
.bi-ad[class*=" bi-k-"] .rn-ch{display:block;width:calc(var(--u)*5);height:calc(var(--u)*5);background:conic-gradient(#fff 25%,transparent 0 50%,#fff 0 75%,transparent 0) 0 0/calc(var(--u)*1.25) calc(var(--u)*1.25)}
.bi-ad[class*=" bi-k-"] .rn-r{display:grid;grid-template-columns:22% 1fr auto;gap:calc(var(--u)*2);align-items:end}
.bi-ad[class*=" bi-k-"] .rn-n{font-size:min(22cqw,18cqh);line-height:1}
/* 54 word collage */
.bi-ad[class*=" bi-k-"] .cw{gap:calc(var(--u)*.4)}
.bi-ad[class*=" bi-k-"] .cw-r{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*1.2);position:relative}
.bi-ad[class*=" bi-k-"] .cw-w{font-size:min(15cqw,10cqh);line-height:1;letter-spacing:-.02em;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .cw-w.g{font-family:var(--ftv);font-weight:500;letter-spacing:-.05em}
.bi-ad[class*=" bi-k-"] .cw-fw{text-align:center}
.bi-ad[class*=" bi-k-"] .cw-p{flex:1;height:min(15cqw,11cqh);min-width:0}
.bi-ad[class*=" bi-k-"] .burst{position:absolute;width:min(22cqw,17cqh);right:6%;z-index:3}.bi-ad[class*=" bi-k-"] .cw-r .burst:first-child{left:2%;right:auto}
.bi-ad[class*=" bi-k-"] .cw-body{max-width:56%}
/* 55 stepping words over a photo */
.bi-ad[class*=" bi-k-"] .sg-ph .sg-w,.bi-ad[class*=" bi-k-"] .sg-ph .sg-y{color:#fff}
/* 56 services guide */
.bi-ad[class*=" bi-k-"] .k.sgd{background:#232323;gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .sgd-s{flex:1;background:#000;padding:calc(var(--u)*2.2);display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .sgd-h{font-size:min(calc(var(--u)*6.4),8.6cqw);letter-spacing:-.03em;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .sgd-g{line-height:.95}.bi-ad[class*=" bi-k-"] .sgd-w{max-width:30%}
.bi-ad[class*=" bi-k-"] .sgd-s .t5{line-height:.95;letter-spacing:-.02em}.bi-ad[class*=" bi-k-"] .sgd-a{max-width:38%}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.sgd{flex-direction:row}}
/* 57 fashion week */
.bi-ad[class*=" bi-k-"] .fw-ph{position:absolute;left:16%;right:0;top:14%;bottom:0;z-index:1;overflow:hidden;-webkit-mask-image:radial-gradient(70% 80% at 60% 60%,#000 60%,transparent 100%);mask-image:radial-gradient(70% 80% at 60% 60%,#000 60%,transparent 100%)}
.bi-ad[class*=" bi-k-"] .fw-m{font-size:min(28cqw,22cqh);line-height:.8;letter-spacing:-.04em;font-weight:400}
.bi-ad[class*=" bi-k-"] .fw-des{margin-top:calc(-1*var(--u)*3)}
.bi-ad[class*=" bi-k-"] .fw-yr{margin-right:14%}.bi-ad[class*=" bi-k-"] .fw-sh{margin-left:22%}
.bi-ad[class*=" bi-k-"] .fw-n{font-size:min(30cqw,24cqh);line-height:.78;font-weight:400;letter-spacing:-.04em}
/* 58 lookbook */
.bi-ad[class*=" bi-k-"] .lb-gr{position:absolute;inset:0;z-index:2;background:radial-gradient(circle,rgba(255,255,255,.08) 0 .5px,transparent .6px) 0 0/calc(var(--u)*.7) calc(var(--u)*.7),rgba(0,0,0,.15)}
.bi-ad[class*=" bi-k-"] .lb-j{text-align:justify;max-width:34%;line-height:1.15}
.bi-ad[class*=" bi-k-"] .lb-u{align-items:flex-end}.bi-ad[class*=" bi-k-"] .lb-pg{background:rgba(255,255,255,.25);border-radius:99px;padding:calc(var(--u)*.4) calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .lb-w{font-size:min(42cqw,30cqh);line-height:.76;margin-bottom:calc(var(--u)*1.6);letter-spacing:-.06em;text-align:right}
.bi-ad[class*=" bi-k-"] .lb-l{max-width:36%}.bi-ad[class*=" bi-k-"] .lb-l .lb-j{max-width:100%}
.bi-ad[class*=" bi-k-"] .lb-t{font-size:min(9cqw,7cqh);line-height:.9;letter-spacing:-.03em}
/* 59 crosshair sheet */
.bi-ad[class*=" bi-k-"] .xs{border:calc(var(--u)*1.8) solid #fff;gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .xs-x{z-index:1}
.bi-ad[class*=" bi-k-"] .xs-g{display:grid;grid-template-columns:1fr 1.6fr;gap:calc(var(--u)*2);align-items:end}
.bi-ad[class*=" bi-k-"] .xs-in{position:relative;overflow:hidden;aspect-ratio:1.2;background:#222}
.bi-ad[class*=" bi-k-"] .xs-ph{position:relative;height:100%;overflow:hidden;background:#cfcfcf}
.bi-ad[class*=" bi-k-"] .xs-cap{position:absolute;left:0;right:0;bottom:calc(var(--u)*1);text-align:center;z-index:2}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .xs-g{grid-template-columns:1fr;grid-template-rows:auto 1fr}.bi-ad[class*=" bi-k-"] .xs-in{width:46%}}
/* 60 season card */
.bi-ad[class*=" bi-k-"] .sl{padding:calc(var(--m)*1.4) calc(var(--m)*1.6)}
.bi-ad[class*=" bi-k-"] .sl-top{position:absolute;right:var(--m);top:calc(var(--u)*2);color:#999}
.bi-ad[class*=" bi-k-"] .sl-foot{color:#999}
.bi-ad[class*=" bi-k-"] .sl-c{flex:1;background:#fff;color:#111;padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .sl-t{line-height:.98;letter-spacing:-.02em;font-weight:400}
.bi-ad[class*=" bi-k-"] .sl-w{font-family:var(--fdv);text-transform:lowercase;letter-spacing:-.04em}
.bi-ad[class*=" bi-k-"] .sl-s{width:calc(var(--u)*2.4);align-self:flex-end}
.bi-ad[class*=" bi-k-"] .sl-ph{position:relative;height:36%;overflow:hidden;background:#3a5a2a;margin-top:calc(var(--u)*1);color:#fff;padding:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .sl-ph .k-r{position:relative;z-index:2}
/* 61 race time */
.bi-ad[class*=" bi-k-"] .rt2{gap:calc(var(--u)*1.6);border:calc(var(--u)*1) solid #0b0b0b}
.bi-ad[class*=" bi-k-"] .rt2-t{font-size:min(17cqw,15cqh);letter-spacing:-.04em;line-height:.92;margin-bottom:calc(var(--u)*1.2);white-space:nowrap}
.bi-ad[class*=" bi-k-"] .rt2-p{position:relative;width:min(38%,calc(var(--u)*38));aspect-ratio:.86;overflow:hidden;background:#ccc}
.bi-ad[class*=" bi-k-"] .rt2-c{width:38%}
.bi-ad[class*=" bi-k-"] .rt2-row{align-items:flex-start}
/* 62 future projects */
.bi-ad[class*=" bi-k-"] .k.ar{padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .ar-ph{flex:1;position:relative;overflow:hidden;background:#ccc}
.bi-ad[class*=" bi-k-"] .ar-b{flex:1;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .ar-q{max-width:40%}
.bi-ad[class*=" bi-k-"] .ar-t{font-size:min(calc(var(--u)*7.6),9.6cqw);letter-spacing:-.04em;line-height:.9}
.bi-ad[class*=" bi-k-"] .ar-p{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);margin-left:46%}
.bi-ad[class*=" bi-k-"] .ar-logo{display:flex;align-items:center;gap:calc(var(--u)*1)}.bi-ad[class*=" bi-k-"] .ar-logo .k-sym{width:calc(var(--u)*4.4)}
.bi-ad[class*=" bi-k-"] .ar-y{opacity:.25}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.ar{flex-direction:row}.bi-ad[class*=" bi-k-"] .ar-p{margin-left:0}}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .ar-p{margin-left:0;grid-template-columns:1fr 1fr}}
/* 63 lime expo */
.bi-ad[class*=" bi-k-"] .lx{gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .lx-ph{position:relative;flex:1;overflow:hidden;background:#333}
.bi-ad[class*=" bi-k-"] .lx-t{position:absolute;left:0;right:0;bottom:-.08em;z-index:2;font-size:min(12.5cqw,10cqh);color:var(--bg);text-align:center;letter-spacing:-.03em;line-height:.8;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .lx-h{line-height:.9;letter-spacing:-.03em;font-family:var(--ftv);font-weight:900}
.bi-ad[class*=" bi-k-"] .lx-sub{margin-left:20%}
.bi-ad[class*=" bi-k-"] .lx-low{flex:1.1;display:grid;grid-template-columns:52% 1fr;gap:calc(var(--u)*2);min-height:0}
.bi-ad[class*=" bi-k-"] .lx-r{align-items:stretch}.bi-ad[class*=" bi-k-"] .lx-bo{line-height:.92;font-family:var(--ftv);font-weight:900}
/* 64 mirror title */
.bi-ad[class*=" bi-k-"] .mt{gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .mt-t{font-size:min(calc(var(--u)*7),9cqw);line-height:.9;letter-spacing:-.04em;white-space:pre}
.bi-ad[class*=" bi-k-"] .mt-g{position:relative}
.bi-ad[class*=" bi-k-"] .mt-p1{position:absolute;left:0;top:0;width:34%;height:62%}.bi-ad[class*=" bi-k-"] .mt-p2{position:absolute;left:34%;top:30%;width:28%;height:70%}
.bi-ad[class*=" bi-k-"] .mt-c{margin-left:62%}
.bi-ad[class*=" bi-k-"] .mt-flip{rotate:180deg;text-align:left}
/* 65 open house */
.bi-ad[class*=" bi-k-"] .k.oh{gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .oh-ph{position:relative;flex:1.4;overflow:hidden;margin:calc(-1*var(--m)) calc(-1*var(--m)) 0;background:#333}
.bi-ad[class*=" bi-k-"] .oh-w{font-size:min(30cqw,22cqh);line-height:.76;text-align:center;letter-spacing:-.04em;font-weight:500;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .oh-top{position:absolute;left:0;right:0;top:-.2em;z-index:2;color:#fff}
.bi-ad[class*=" bi-k-"] .oh-g{display:flex;align-items:center;justify-content:center}.bi-ad[class*=" bi-k-"] .oh-g p{max-width:86%}
.bi-ad[class*=" bi-k-"] .oh-cut{height:calc(min(30cqw,22cqh)*.62);overflow:hidden;margin-bottom:calc(-1*var(--m))}
/* 66 cold dew */
.bi-ad[class*=" bi-k-"] .st3-ph{top:45%}
.bi-ad[class*=" bi-k-"] .st3-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--bg),transparent 30%);z-index:2}
.bi-ad[class*=" bi-k-"] .st3-t{font-weight:400;line-height:.98;letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .st3-f{max-width:44%}
`;
