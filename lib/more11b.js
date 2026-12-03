// BrandIt: "From my templates", part 2 of 4 (designs 23–44).
import { esc, lines, img, list, R, P, rows, mk, ph, bgp, hr, bar, sym, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const groups = (s = '') => String(s).split(/\n\s*\n/).map((g) => g.split('\n').filter((x) => x.trim())).filter((g) => g.length);
const clip = (im, s, c = '') => `<p class="dsp k-clip ${c}" style="background-image:url('${esc(im)}')">${lines(s)}</p>`;
const STAR5 = 'M50 2 61.8 36.2 98 36.2 68.6 57.6 79.4 92 50 70.8 20.6 92 31.4 57.6 2 36.2 38.2 36.2Z';

export const more11bTemplates = [
  // 23 · huge words stepping left and right, mono notes between, the year at the bottom
  { id: 'k-stagger-words', name: 'Stepping words', cat: 'Swiss', look: lk('#000000', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'mono'),
    fields: { a: 'WELCOME TO\nTHE MARKET HALL', b: 'THE NEW MEETING PLACE\nFOR FOOD, CULTURE\nAND EXPERIENCES', info: '40 000 SQM RETAIL, RESTAURANTS AND SERVICE\n4 000 HOMES · 10 000 WORKPLACES · 7 SCHOOLS', words: 'NEW\nFOOD\nHALL\nQUARTER', note: '90 000 SQM OLD PREMISES\n90 000 SQM NEW PREMISES', year: '20\n26', list: 'STREET FOOD\nFINE DINING\nNEW KITCHENS\nLOCAL BREWERIES\nFOOD TASTINGS', handles: '@MARKETHALL\n#MARKETHALL\nMARKETHALL.STUDIO' },
    html: (f) => { const w = list(f.words); return `<div class="k sg"><div class="k-r">${P(f.a, 't0 mono')}${P(f.b, 't0 mono')}</div>${P(f.info, 't0 mono sg-info')}${P(w[0] || '', 'dsp sg-w')}<div class="k-r e">${P(f.note, 't0 mono')}${P(w[1] || '', 'dsp sg-w')}</div>${P(w[2] || '', 'dsp sg-w rt')}${P(w[3] || '', 'dsp sg-w sg-full')}<div class="k-r e k-g">${P(f.year, 'dsp sg-y')}<div class="k-c">${P(f.list, 't0 mono')}<div class="k-g"></div>${P(f.handles, 't0 mono')}</div></div></div>`; } },

  // 24 · fashion: a justified text block, a photo card and a white card stacked over a photo
  { id: 'k-fashion-stack', name: 'Fashion stack', cat: 'Fashion', slots: ['Background', 'Card'], look: lk('#7d7f84', '#ffffff', '#111111', 'tight', 'tight'), art: LT,
    fields: { block: 'THE DAWN OF FUSION MARKS A DEPARTURE FROM TRADITIONAL, EMBRACING A CAPTIVATING BLEND OF CULTURES, AESTHETICS, AND ATTITUDES.', num: '*72', card: 'BOUNDARIES\nBETWEEN\nFASHION\n& ART\n\nHAVE\nBECOME\nBLURRED', dates: '18–24*', who: 'NORTH\nCHROMA\n& BLST02' },
    html: (f, im, b, c, ims = []) => `${img(ims[0] || im, 'grey')}<div class="k free fs"><div class="fs-a">${P(f.block, 'dsp fs-txt')}</div><div class="fs-b">${img(ims[1] || im, 'grey')}${P(f.num, 'dsp lt fs-n')}</div><div class="fs-c">${P(f.card, 'dsp fs-ct')}<div class="k-r e">${P(f.dates, 'dsp fs-d')}${P(f.who, 'dsp fs-d rt')}</div></div></div>` },

  // 25 · a month name cut by the top and bottom edges, a framed sheet
  { id: 'k-month-crop', name: 'Cropped month', cat: 'Swiss', look: lk('#e8e6e1', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'),
    fields: { word: 'August', credits: 'VISUAL EXPLORATION BIN:00082639 — MADE WITH LOVE\nCREATED @NORTH.STUDIO // FOLLOW FOR MORE CREATIVE INSPO\n\nAUGUST 01 ©2026', year: '©2026' },
    html: (f) => `<div class="k mc"><div class="mc-cut top"><p class="dsp mc-w">${esc(f.word)}</p></div><div class="k-g mc-mid">${P(f.credits, 't0 b cn')}<div class="k-g"></div>${P(f.year, 'dsp b mc-y')}</div><div class="mc-cut bot"><p class="dsp mc-w" aria-hidden="true">${esc(f.word)}</p></div></div>` },

  // 26 · a countdown tile: a big number, blocks of colour and an arrow
  { id: 'k-countdown', name: 'Days to go', cat: 'Event', look: lk('#d4f542', '#0b0b0b', '#2340ff', 'grotesk', 'grotesk'),
    fields: { n: '14', label: 'DAYS\nTO GO', date: 'OCT 12–13 2026\nJakarta Convention Center', tag: 'Ideas\nConnections\nOpportunities' },
    html: (f, im, b) => `<div class="k cd"><div class="k-r">${mk(b)}${sym('arrow', 'cd-ar')}</div>${P(f.tag, 't3 md')}<div class="k-g cd-g"><svg class="k-sym cd-blk" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40h22v20h22v20h22v20H0Z"/><path d="M70 0h30v30H85V15H70Z"/></svg></div><div class="k-r e">${P(f.n, 'dsp md cd-n')}${P(f.label, 't5 b cd-l')}</div><div class="k-r e">${P(f.date, 't1 md')}${sym('arrow', 'cd-ar2')}</div></div>` },

  // 27 · a delivery ad: headline, a short promise, a button and a person with review chips
  { id: 'k-logistics', name: 'Fast delivery ad', cat: 'Professional', look: lk('#0b0b0b', '#ffffff', '#d6f22a', 'grotesk', 'grotesk'), art: DK,
    fields: { tag: 'LOGISTICS · DELIVERY', head: 'Efficient logistics,\nincredible results!', body: 'No matter the size of the parcel, our team delivers with precision and care.', cta: 'Get a quote', r1: 'Hudson Vinicius\n“Faster than promised.”', r2: 'Kaio Silva\n“Every order on time.”', r3: 'Luana Freire\n“My go-to partner.”' },
    html: (f, im, b) => `<div class="k lg"><div class="lg-a">${sym('star12', 'lg-s')}${P(f.tag, 't0 b')}${P(f.head, 'dsp md lg-h')}${P(f.body, 't1')}${P(f.cta + '  →', 't1 b lg-btn')}<div class="k-g"></div>${mk(b)}</div><div class="lg-b">${img(im)}${sym('bolt', 'lg-bolt')}<div class="lg-rv">${['r1', 'r2', 'r3'].map((k) => `<div class="lg-chip"><i></i>${P(f[k], 't0')}</div>`).join('')}</div></div></div>` },

  // 28 · a course promo: a lime card on dark teal, a ghost word behind it
  { id: 'k-mock-exam', name: 'Mock exam', cat: 'Event', look: lk('#0d2a2e', '#ffffff', '#e3f53a', 'black', 'grotesk'),
    fields: { ghost: 'START', title: 'MOCK\nEXAM', date: '10 April · 10:00 / 14:00', foot: 'Book your seat at the front desk', brand: 'START 21' },
    html: (f) => `<div class="k me"><p class="dsp me-gh" aria-hidden="true">${esc(f.ghost)}</p>${P(f.brand, 't1 b me-b')}<div class="k-g me-g"><div class="me-card"><svg class="k-sym me-clip" viewBox="0 0 40 60" aria-hidden="true"><path d="M14 4h12v40a6 6 0 0 1-12 0V12" fill="none" stroke="currentColor" stroke-width="3"/></svg>${P(f.title, 'dsp me-t')}${P(f.date, 't2 b')}</div></div>${P(f.foot, 't1 cn mu')}</div>` },

  // 29 · a concert poster: a huge word on top, a photo, a city and date, and the name at the bottom
  { id: 'k-concert', name: 'Concert night', cat: 'Music', look: lk('#141414', '#ffffff', '#d8f53b', 'bebas', 'grotesk'), art: DK,
    fields: { top: 'SOUTH', lead: 'HE WILL PRESENT HIS BEST HITS, AS WELL AS NEW COMPOSITIONS THAT HAVE\nALREADY WON THE HEARTS OF MILLIONS OF FANS AROUND THE WORLD.', l: 'POWERFUL RHYTHMS,\nMESMERIZING MELODIES\nAND DEEP LYRICS — YOU\nWILL NOT BE ABLE TO RESIST.', r: 'THE MEETING PLACE\nIS A LEGENDARY ARENA,\nWHERE EVERY SOUND WILL\nCREATE AN INCREDIBLE\nSPECTACLE.', date: '15 / 08', city: 'SAINT PETERSBURG', name: 'SIDE', url: 'WWW.NORTH.STUDIO' },
    html: (f, im) => `<div class="k cc"><div class="cc-ph">${img(im, 'grey')}</div>${P(f.url, 'dsp ac cc-url')}${P(f.top, 'dsp ac cc-top')}${P(f.lead, 't0 b up cn')}<div class="k-g cc-mid"><div class="k-r">${P(f.l, 't0 b')}${P(f.r, 't0 b rt cc-r')}</div></div><div class="k-r e">${P(f.date, 'dsp ac cc-d')}${P(f.city, 'dsp ac cc-d')}</div>${P(f.name, 'dsp ac cc-name')}</div>` },

  // 30 · a DJ tour poster: globe icons, small blocks of text and a two-line name in acid colour
  { id: 'k-dj-tour', name: 'DJ tour', cat: 'Music', look: lk('#11302e', '#ffffff', '#e1f53a', 'black', 'grotesk'), art: DK,
    fields: { title: 'RECONNECT', dates: '11-12-13', about: 'ABOUT US', body: 'A dynamic and versatile artist moving across house, techno and melodic sounds, known for long sets that tell a story.', r1: 'EXTENDED MIX\nTIME /', r2: 'INDIA TOUR\n2026', name: 'PIERO\nFARHO', when: '11-12-13\nSEPTEMBER', more: 'MORE\nDETAILS OUT\nSOON' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh dj-sh"></div><div class="k dj">${P(f.title, 'dsp ac cn dj-t')}<div class="k-g dj-g"><div class="k-c dj-l">${P(f.dates, 't1 b ac')}${sym('globe', 'dj-gl ac')}${P(f.about, 't1 b ac')}${P(f.body, 't0 ac dj-body')}</div><div class="k-c dj-rr">${P(f.r1, 't1 b ac rt')}${sym('globe', 'dj-gl ac')}${sym('globe', 'dj-gl ac')}${P(f.r2, 't2 b ac rt')}</div></div>${P(f.name, 'dsp ac dj-n')}<div class="k-r e">${P(f.when, 't3 b ac')}${sym('globe', 'dj-gl ac')}${P(f.more, 't2 b ac rt')}</div></div>` },

  // 31 · highlighter labels stacked over a grainy portrait
  { id: 'k-highlighter', name: 'Highlighter labels', cat: 'Music', look: lk('#9a9a9a', '#000000', '#c9ff2e', 'condensed', 'grotesk'), art: LT,
    fields: { date: 'MAY 24', name: 'AMTRAC', set: 'DJ SET', s1: 'SUPPORT', s2: 'SUPPORT', venue: 'CODA  |  794 BATHURST ST, TORONTO\nTICKETS & TABLES: NORTH.STUDIO', club: 'CODA' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh hl-sh"></div><div class="k hl"><div class="k-g"></div><div class="hl-st">${P(f.date, 'dsp hl-l a')}<div class="hl-row">${P(f.name, 'dsp hl-l b')}${P(f.set, 'dsp hl-l c')}</div>${P(f.s1, 'dsp hl-l d')}${P(f.s2, 'dsp hl-l d')}</div><div class="k-g"></div><div class="hl-v">${P('-' + f.club + '-', 't2 b ac cn')}${P(f.venue, 't0 b ac cn')}</div></div>` },

  // 32 · a blue panel with an oval photo window, over a street photo
  { id: 'k-oval-panel', name: 'Oval window', cat: 'Event', slots: ['Background', 'Window'], look: lk('#3443b5', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { when: 'SAT 9TH MAY\n8PM - 2AM\nLOMAH', pres: 'HEAVY\nLOVE\nAFFAIR\nPRESENTS:', name: 'dublon', collab: 'IN COLLABORATION WITH · THE FORUM STORE' },
    html: (f, im, b, c, ims = []) => `${img(ims[0] || im)}<div class="k ov"><div class="ov-p"><div class="ov-o">${img(ims[1] || im)}</div><div class="ov-t">${P(f.when, 't3 b up')}<div class="k-g"></div><div class="k-r e">${P(f.pres, 't3 b up ov-pr')}${P(f.name, 'dsp b ov-n')}</div>${P(f.collab, 't1 b up cn ov-c')}</div></div></div>` },

  // 33 · a star cut out of a yellow sheet over a portrait, a world tour
  { id: 'k-star-tour', name: 'Star tour', cat: 'Music', look: lk('#f0dc5a', '#111111', '#f0dc5a', 'condensed', 'grotesk'), art: DK,
    fields: { city: 'Paris', name: 'Jennie', by: 'By North Studio', a: 'World\nTOUR', d: '7-9-11\nFeb\n2026' },
    html: (f, im) => `${img(im, 'grey')}<svg class="k-sym stt-y" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd" d="M0 0h100v60H0Z ${STAR5.replace(/(\d+(\.\d+)?) (\d+(\.\d+)?)/g, (m, x, _, y) => `${(+x * .62 + 19).toFixed(1)} ${(+y * .66 - 6).toFixed(1)}`)}"/></svg><div class="k stt"><div class="k-r">${P(f.city, 'dsp b stt-c')}<div class="k-c">${P(f.name, 'dsp b stt-c rt')}<i class="stt-dash"></i></div></div><div class="k-g"></div>${P(f.by, 't1 b rt stt-by')}<div class="k-g"></div><div class="k-r e">${P(f.a, 'dsp b ac stt-a')}${P(f.d, 'dsp b ac stt-d rt')}</div></div>` },

  // 34 · a film poster: the photo seen through giant letters
  { id: 'k-letter-film', name: 'Film letters', cat: 'Bold photo', look: lk('#e3f54a', '#b9512f', '#b9512f', 'condensed', 'condensed'), art: DK,
    fields: { cast: 'JAMIE GRAY · DAVINA JOY · LIL YATES · WITH SANA LATHAM · AND CLIFF SMITH', top: 'ON THE', mid: 'RISE', tag: 'IT ONLY TAKES ONE BATTLE TO CHANGE YOUR LIFE', bot: 'UP', date: 'STREAMING SEPTEMBER 23', credits: 'BASED ON THE NOVEL BY ANNE THOMAS · SCREENPLAY BY KAY OYE · DIRECTED BY SANA LATHAM' },
    html: (f, im) => `<div class="k lf">${P(f.cast, 't1 b up cn lf-cast')}${clip(im, f.top, 'lf-top')}${clip(im, f.mid, 'lf-mid')}${P(f.tag, 't1 b up cn')}${clip(im, f.bot, 'lf-bot')}${P(f.date, 't3 b up cn')}${P(f.credits, 't0 b up cn')}</div>` },

  // 35 · blue sheet, black stretched letters behind, a green stacked line in front
  { id: 'k-expose', name: 'Expose yourself', cat: 'Swiss', look: lk('#1f3ad1', '#53e04a', '#0b0b0b', 'black', 'grotesk'),
    fields: { ghost: 'EXP', head: 'EXPOSE\nYOURSELF\nTO\nTHE\nUNKNOWN.', small: 'IT’S THE LIGHT THAT REVEALS, THE SPARK\nTHAT IGNITES. NEW THINGS AWAIT BEYOND\nTHE SHADOWS.', l: 'EVERYDAY', r: 'ANYWHERE' },
    html: (f) => `<div class="k kex"><p class="dsp ex-gh" aria-hidden="true">${esc(f.ghost)}</p>${R(4, (i) => `<i class="ex-x x${i}"></i>`)}${P(f.small, 't0 b cn')}<div class="k-g ex-g">${P(f.l, 't0 b')}${P(f.head, 'dsp ex-h')}${P(f.r, 't0 b')}</div>${P(f.small, 't0 b cn')}</div>` },

  // 36 · a club night: a neon swirl, a wide title, the lineup and the venue in mono
  { id: 'k-club-night', name: 'Club night', cat: 'Music', look: lk('#000000', '#ffffff', '#1fd6a0', 'unbounded', 'grotesk', 'mono', '#2d4dff', '#000000'),
    fields: { club: 'WonderBar', sponsor: 'NORTH · DRINK RESPONSIBLY', title: 'THE\nAFTER', date: '18/10/26', lineup: 'DROI · (SLEEPONIT)\nSIMON · (PERKY CLUB)\nKRESNA B2B FABI · (DUB CONTAINER)', day: 'FRIDAY', time: '11.00PM', venue: 'ÉLYSÉE SCBD - LEVEL 3A', rsvp: 'RSVP 0811 2777 776' },
    html: (f) => `<i class="cn-sw"></i><div class="k cnx"><div class="k-r">${P(f.club, 't3 b')}${P(f.sponsor, 't0 b rt')}</div><div class="k-g"></div><div class="k-r e">${P(f.title, 'dsp b cn-t')}${P(f.date, 't3 b')}</div><div class="cn-l">${list(f.lineup).map((x) => { const [a, s] = x.split(/\s*·\s*/); return `<p class="t4 b">${esc(a)} <sup>${esc(s || '')}</sup></p>`; }).join('')}</div><div class="k-g"></div><div class="k-r">${P(f.day, 't3 b')}${P(f.time, 't3 b')}</div><div class="k-r">${P(f.venue, 't1 mono')}${P(f.rsvp, 't1 mono')}</div></div>` },

  // 37 · two columns of giant letters, the photo seen only through them
  { id: 'k-letter-clip', name: 'Letter windows', cat: 'Swiss', look: lk('#0a2cf0', '#ffffff', '#ffffff', 'black', 'grotesk'), art: LT,
    fields: { a: 'DEPT.', b: 'CAVE' },
    html: (f, im) => `<div class="k lc">${clip(im, f.a, 'lc-w')}${clip(im, f.b, 'lc-w')}</div>` },

  // 38 · a poem in pixel letters with numbered lines in between
  { id: 'k-pixel-poem', name: 'Pixel poem', cat: 'Swiss', look: lk('#2310f0', '#ffffff', '#ffffff', 'pixel', 'grotesk'),
    fields: { author: 'Richard Brautigan', year: '1978', date: 'June 30th, June 30th', w1: 'What', w2: 'makes', w3: 'rea-', w4: 'lity', w5: 'real', n1: '(1)  Waiting for her . . .\nNothing to do but write a poem.\nShe is now 5 minutes late.', n2: '(2)\nI have a feeling that she will be at least\n15 minutes late.', n3: '(3)\n— NOW exactly NOW —\nthe doorbell rang', n4: '(4)  She is at the door:\n6 minutes after 9 P.M.', n5: '(5)\nnothing has changed\nexcept that she is here.' },
    html: (f) => `<div class="k pp"><div class="k-r">${P(f.author, 't4 md')}${P(f.year + '\n' + f.date, 't4 md rt')}</div><div class="pp-r">${P(f.w1, 'dsp pp-w')}${P(f.n1, 't1 md')}</div><div class="pp-r">${P(f.n2, 't1 md')}${P(f.w2, 'dsp pp-w')}</div><div class="pp-r">${P(f.w3, 'dsp pp-w')}${P(f.n3, 't1 md')}</div><div class="pp-r">${P(f.w4, 'dsp pp-w')}${P(f.n4, 't1 md')}${P(f.w5, 'dsp pp-w')}</div>${P(f.n5, 't1 md pp-last')}</div>` },

  // 39 · a festival: a title, three round badges, a big date and place
  { id: 'k-badges', name: 'Three badges', cat: 'Event', look: lk('#000000', '#ececec', '#ececec', 'grotesk', 'grotesk'),
    fields: { title: 'Wav.Disort', when: '09.12–14\nAtlanta GA\n2026', small: 'IMMERSIVE VISUALS, RAW AUDIO TENSION, SPATIAL REVERB STATES\nPRESENTED ACROSS UNDERGROUND VENUES, ABANDONED THEATRES, GALLERIES' },
    html: (f) => `<div class="k bd">${P(f.title, 'dsp b cn bd-t')}<div class="bd-b">${['star12', 'cross', 'flower6'].map((k) => `<span>${sym(k)}</span>`).join('')}</div>${P(f.when, 'dsp b cn bd-w')}<div class="k-g"></div>${P(f.small, 't0 b cn')}</div>` },

  // 40 · a jazz bill in alternating black and yellow bars
  { id: 'k-jazz-bars', name: 'Jazz bars', cat: 'Music', look: lk('#f7e400', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'),
    fields: { words: 'JAZZ\nCLUB\nSAT\nNIGHT\nLIVE\nBAND\n22:00', left: 'JAZZ\nNIGHT · 28\n20\nVOCALS\nWITH\nBAND\nTHE JESTERS', right: 'CLUB\nJAZZ · APRIL\n18\nBY\nTHE\nTHE JESTERS\nTHE JESTERS' },
    html: (f) => { const w = list(f.words), l = list(f.left), r = list(f.right); return `<div class="k jz">${w.map((x, i) => `<div class="jz-r${i % 2 ? ' inv' : ''}">${P(l[i] || '', 't0 b jz-s')}${P(x, 'dsp jz-w')}${P(r[i] || '', 't0 b rt jz-s')}</div>`).join('')}</div>`; } },

  // 41 · cropped giant words, a dark strip, a photo of clouds and a short statement
  { id: 'k-watch-me', name: 'Watch me', cat: 'Swiss', look: lk('#d8d8d8', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { word: 'WATCH\nME', say: 'THEY SAID\nI COULDN’T\nTHAT’S EXACTLY\nWHY I WILL', no: 'No- 138', meta: 'Daily poster design · Years of production 2026 · Designer NT · No- 138', date: '2026 05/26' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh wm-sh"></div><i class="wm-strip"></i><div class="k wm"><div class="wm-cut">${P(f.word, 'dsp wm-w')}</div><div class="k-g wm-mid"><div class="k-c">${P(f.say, 't4 lt up')}${P(f.no, 't4 lt rt')}</div></div>${rows(f.meta, 4, 't0 l wm-meta')}${P('*' + f.word.replace(/\n/g, '\n') + ' ©', 'dsp wm-w wm-b')}${P(f.date, 't1')}</div>` },

  // 42 · an exhibition: a light condensed title in steps, a photo and the dates
  { id: 'k-exhibition', name: 'Poster exhibition', cat: 'Event', look: lk('#000000', '#ececec', '#ececec', 'condensed', 'grotesk'), art: LT,
    fields: { title: 'CREATIVE\nPOSTER\nEXHIBITION', side: 'IMAGI-\nNATION\nIN PRINT', dates: 'APRIL.3-5.2026', name: 'LINDA G.\nAREVALO', time: '10 AM\n- 6 PM', note: 'SHOWCASING\nIMAGINATIVE,\nEXPERIMENTAL\nPOSTERS.', addr: 'FELDHOF STREET 210,\nDÜSSELDORF (GERMANY)', mail: 'MAIL@NORTH.STUDIO\nWWW.NORTH.STUDIO' },
    html: (f, im) => `<div class="k eh"><div class="k-r">${`<p class="dsp lt eh-t">${list(f.title).map((x, i) => `<span style="padding-left:${i * 12}%">${esc(x)}</span>`).join('')}</p>`}${P(f.side, 't2 md rt')}</div>${ph(im, 'eh-ph k-g', 'grey')}<div class="eh-b">${P(f.dates + '\n' + f.name, 'dsp lt eh-d')}${P(f.time, 'dsp lt eh-d')}${P(f.note, 't0 b')}${P(f.addr, 't0 b')}${P(f.mail, 't0 b rt')}</div></div>` },

  // 43 · an expo poster with a photo cut on the diagonal
  { id: 'k-expo-cut', name: 'Expo diagonal', cat: 'Event', look: lk('#000000', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { contact: 'north.studio\n+123 456 789', head: 'THE FUTURE\nIS ON DISPLAY', a: 'Join the conversation\non design & living', b: 'Live demos, project\nshowcases, by Sofia Yun', when: 'AUG 22-24 • 9AM-6PM\nCITY EXPO CENTER', booth: 'Booth D12, Grand\nArch Pavilion', name: 'ARCHIEXPO' },
    html: (f, im, b) => `<div class="ec-ph">${img(im, 'grey')}</div><div class="k ec"><div class="k-r">${mk(b)}${P(f.contact, 't1 rt')}</div>${P(f.head, 'dsp md ec-h')}<div class="k-r">${P(f.a, 't2')}${P(f.b, 't2 rt')}</div><div class="k-r ec-w">${P(f.when, 't2 b')}${sym('arrow', 'ec-ar')}</div><div class="k-g">${P(f.booth, 't2 ec-bo')}</div>${P(f.name, 'dsp md ec-n')}</div>` },

  // 44 · a sport landing page: two words, a lime star in brackets, a photo underneath
  { id: 'k-landing-star', name: 'Landing star', cat: 'Sport', look: lk('#0e0e0e', '#ffffff', '#e1f75a', 'grotesk', 'grotesk'), art: DK,
    fields: { l: 'LANDING', r: 'PAGE', a: 'ICAN', al: 'school · of', b: 'SPORT', bl: 'physical · education', body: 'This project is about long-term, stable results that will stay with you for years and not disappear after holidays, vacations or cheat meals.', who: 'V.KARRINA', c: '© 2026' },
    html: (f, im) => `<div class="ls-ph">${img(im, 'grey')}</div><div class="k ls"><div class="k-r">${P(f.l, 't0 ac')}${P(f.r, 't0 ac')}</div><div class="k-r ls-ww"><div class="k-c">${P(f.a, 'dsp b ls-w')}${rows(f.al, 2, 't0 mu')}</div><div class="k-c">${P(f.b, 'dsp b ls-w')}${rows(f.bl, 2, 't0 mu')}</div></div><div class="k-g ls-g"><i class="ls-br"></i>${sym('sparkle', 'ac ls-st')}</div>${P(f.body, 't1 cn ls-body')}<div class="k-r e">${P(f.who, 't0')}${bar('ac ls-bar')}${P(f.c, 't0')}</div></div>` },
];

export const more11bCss = `
/* 23 stepping words */
.bi-ad[class*=" bi-k-"] .sg{gap:calc(var(--u)*1.5)}
.bi-ad[class*=" bi-k-"] .sg-info{margin-left:50%;margin-bottom:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .sg-w{font-size:min(18cqw,11cqh);letter-spacing:-.05em;line-height:1;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .sg .k-r.e .sg-w{margin-left:auto}
.bi-ad[class*=" bi-k-"] .sg-full{font-size:min(18.4cqw,12.4cqh)}
.bi-ad[class*=" bi-k-"] .sg-y{font-size:min(16cqw,11cqh);letter-spacing:-.05em;line-height:.9;margin-top:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .sg .k-r.k-g{align-items:stretch}.bi-ad[class*=" bi-k-"] .sg .k-r.k-g .k-c{align-items:flex-end;text-align:right}
/* 24 fashion stack */
.bi-ad[class*=" bi-k-"] .fs-a{position:absolute;right:7%;top:6%;width:56%;height:52%;background:rgba(220,222,226,.55);padding:calc(var(--u)*1.6);overflow:hidden}
.bi-ad[class*=" bi-k-"] .fs-txt{text-align:justify;text-align-last:justify;font-size:calc(var(--u)*4.6);line-height:.96;letter-spacing:-.02em;color:rgba(255,255,255,.85)}
.bi-ad[class*=" bi-k-"] .fs-b{position:absolute;left:12%;top:26%;width:32%;height:42%;overflow:hidden;box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.3)}
.bi-ad[class*=" bi-k-"] .fs-n{position:absolute;left:8%;bottom:4%;font-size:calc(var(--u)*7);color:rgba(255,255,255,.8)}
.bi-ad[class*=" bi-k-"] .fs-c{position:absolute;right:5%;bottom:6%;width:36%;height:48%;background:#f6f6f6;color:#111;padding:calc(var(--u)*1.6);display:flex;flex-direction:column;justify-content:space-between}
.bi-ad[class*=" bi-k-"] .fs-ct{font-size:calc(var(--u)*3.6);line-height:.92;letter-spacing:-.02em;text-align:right}
.bi-ad[class*=" bi-k-"] .fs-d{font-size:calc(var(--u)*3);line-height:.95}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .fs-a{width:78%;height:40%}.bi-ad[class*=" bi-k-"] .fs-b{left:6%;width:44%;height:34%;top:30%}.bi-ad[class*=" bi-k-"] .fs-c{width:52%;height:40%}}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .fs-a{width:44%}.bi-ad[class*=" bi-k-"] .fs-b{left:18%;width:22%}.bi-ad[class*=" bi-k-"] .fs-c{width:26%;height:56%}}
/* 25 cropped month */
.bi-ad[class*=" bi-k-"] .mc{border:calc(var(--u)*3) solid #000;padding:0 var(--m);gap:0}
.bi-ad[class*=" bi-k-"] .mc-cut{height:calc(min(27cqw,26cqh)*.52);overflow:hidden;display:flex;justify-content:center}
.bi-ad[class*=" bi-k-"] .mc-cut.top{align-items:flex-end}.bi-ad[class*=" bi-k-"] .mc-cut.bot{align-items:flex-start}
.bi-ad[class*=" bi-k-"] .mc-w{font-size:min(27cqw,26cqh);font-weight:800;letter-spacing:-.05em;line-height:.74;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .mc-mid{display:flex;flex-direction:column;align-items:center;padding:calc(var(--u)*5) 0 calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .mc-y{font-size:calc(var(--u)*7);letter-spacing:-.05em;margin-bottom:calc(var(--u)*2)}
/* 26 countdown */
.bi-ad[class*=" bi-k-"] .cd-ar{width:calc(var(--u)*4)}.bi-ad[class*=" bi-k-"] .cd-ar2{width:calc(var(--u)*5);rotate:45deg}
.bi-ad[class*=" bi-k-"] .cd-g{min-height:calc(var(--u)*8)}.bi-ad[class*=" bi-k-"] .cd-blk{position:absolute;inset:0;width:100%;height:100%;fill:var(--accent)}
.bi-ad[class*=" bi-k-"] .cd-n{font-size:calc(var(--u)*30);letter-spacing:-.06em;line-height:.86}
.bi-ad[class*=" bi-k-"] .cd-l{margin-right:auto;margin-left:calc(var(--u)*2);line-height:.92}
/* 27 logistics */
.bi-ad[class*=" bi-k-"] .k.lg{flex-direction:row;padding:0;gap:0}
.bi-ad[class*=" bi-k-"] .lg-a{flex:1;background:var(--accent);color:#0b0b0b;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*1.6);position:relative}
.bi-ad[class*=" bi-k-"] .lg-s{position:absolute;right:var(--m);top:var(--m);width:calc(var(--u)*9)}
.bi-ad[class*=" bi-k-"] .lg-h{font-size:calc(var(--u)*6.4);letter-spacing:-.04em;line-height:.95}
.bi-ad[class*=" bi-k-"] .lg-btn{align-self:flex-start;background:#0b0b0b;color:var(--accent);padding:calc(var(--u)*.9) calc(var(--u)*2);border-radius:99px}
.bi-ad[class*=" bi-k-"] .lg-b{flex:1;position:relative;overflow:hidden;background:#111}
.bi-ad[class*=" bi-k-"] .lg-bolt{position:absolute;left:8%;top:8%;width:calc(var(--u)*10);color:var(--accent);z-index:2}
.bi-ad[class*=" bi-k-"] .lg-rv{position:absolute;right:6%;bottom:6%;z-index:3;display:flex;flex-direction:column;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .lg-chip{display:flex;align-items:center;gap:calc(var(--u)*1);background:#fff;color:#111;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.8) calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .lg-chip i{width:calc(var(--u)*3);height:calc(var(--u)*3);border-radius:50%;background:var(--accent);flex:none}
@container (max-aspect-ratio:9/10){.bi-ad[class*=" bi-k-"] .k.lg{flex-direction:column}}
/* 28 mock exam */
.bi-ad[class*=" bi-k-"] .me{overflow:hidden}
.bi-ad[class*=" bi-k-"] .me-gh{position:absolute;left:-4%;top:28%;font-size:min(36cqw,30cqh);font-weight:800;letter-spacing:-.05em;line-height:.8;color:rgba(255,255,255,.06);white-space:nowrap}
.bi-ad[class*=" bi-k-"] .me-b{align-self:flex-start;background:var(--accent);color:#0d2a2e;padding:calc(var(--u)*.4) calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .me-g{display:flex;align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .me-card{position:relative;width:min(74%,74cqh);background:var(--accent);color:#0d2a2e;border-radius:calc(var(--u)*3);padding:calc(var(--u)*5) calc(var(--u)*4);display:flex;flex-direction:column;gap:calc(var(--u)*2);rotate:-3deg}
.bi-ad[class*=" bi-k-"] .me-clip{position:absolute;left:50%;top:calc(var(--u)*-5);width:calc(var(--u)*4);color:#111}
.bi-ad[class*=" bi-k-"] .me-t{font-size:calc(var(--u)*12);font-weight:800;letter-spacing:-.04em;line-height:.86}
/* 29 concert */
.bi-ad[class*=" bi-k-"] .cc{gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .cc-ph{position:absolute;left:22%;right:22%;top:30%;bottom:16%;z-index:1;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 18%,#000 80%,transparent);mask-image:linear-gradient(transparent,#000 18%,#000 80%,transparent)}
.bi-ad[class*=" bi-k-"] .cc-url{position:absolute;right:calc(var(--u)*1.4);top:var(--m);writing-mode:vertical-rl;font-size:calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .cc-top{font-size:min(30cqw,22cqh);text-align:center;line-height:.86;letter-spacing:-.01em}
.bi-ad[class*=" bi-k-"] .cc-mid{z-index:3}.bi-ad[class*=" bi-k-"] .cc-r{margin-top:28%}
.bi-ad[class*=" bi-k-"] .cc-d{font-size:calc(var(--u)*5)}
.bi-ad[class*=" bi-k-"] .cc-name{font-size:min(44cqw,28cqh);text-align:center;line-height:.86;z-index:2}
/* 30 dj tour */
.bi-ad[class*=" bi-k-"] .dj-sh{background:linear-gradient(180deg,rgba(17,48,46,.65),rgba(17,48,46,.2) 40%,rgba(17,48,46,.7))}
.bi-ad[class*=" bi-k-"] .dj-t{font-size:calc(var(--u)*5.2);letter-spacing:-.05em}
.bi-ad[class*=" bi-k-"] .dj-g{display:flex;justify-content:space-between}
.bi-ad[class*=" bi-k-"] .dj-l,.bi-ad[class*=" bi-k-"] .dj-rr{width:30%;gap:calc(var(--u)*1.6)}.bi-ad[class*=" bi-k-"] .dj-rr{align-items:flex-end}
.bi-ad[class*=" bi-k-"] .dj-gl{width:calc(var(--u)*6)}.bi-ad[class*=" bi-k-"] .dj-body{max-height:30cqh;overflow:hidden}
.bi-ad[class*=" bi-k-"] .dj-n{font-size:min(20cqw,14cqh);letter-spacing:-.06em;line-height:.82;font-weight:800}
/* 31 highlighter */
.bi-ad[class*=" bi-k-"] .hl-sh{background:rgba(255,255,255,.12)}
.bi-ad[class*=" bi-k-"] .hl-st{display:flex;flex-direction:column;align-items:flex-start;gap:calc(var(--u)*1.2);margin-left:6%}.bi-ad[class*=" bi-k-"] .hl-st p{width:fit-content;flex:none}
.bi-ad[class*=" bi-k-"] .hl-row{display:flex;align-items:flex-start;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .hl-l{background:var(--accent);color:#000;padding:0 calc(var(--u)*1) calc(var(--u)*.3);font-weight:700;letter-spacing:-.03em;line-height:1.05}
.bi-ad[class*=" bi-k-"] .hl-l.a{font-size:calc(var(--u)*7)}.bi-ad[class*=" bi-k-"] .hl-l.b{font-size:calc(var(--u)*9);margin-left:18%}.bi-ad[class*=" bi-k-"] .hl-l.c{font-size:calc(var(--u)*4.6)}.bi-ad[class*=" bi-k-"] .hl-l.d{font-size:calc(var(--u)*4.2);margin-left:62%}
.bi-ad[class*=" bi-k-"] .hl-v{display:flex;flex-direction:column;gap:calc(var(--u)*.6);background:rgba(0,0,0,.55);align-self:center;padding:calc(var(--u)*1) calc(var(--u)*2)}
/* 32 oval window */
.bi-ad[class*=" bi-k-"] .ov{padding:12% 14%}
.bi-ad[class*=" bi-k-"] .ov-p{flex:1;position:relative;background:var(--bg);overflow:hidden}
.bi-ad[class*=" bi-k-"] .ov-o{position:absolute;left:12%;right:6%;top:6%;bottom:30%;border-radius:50%;overflow:hidden}
.bi-ad[class*=" bi-k-"] .ov-t{position:absolute;inset:0;z-index:3;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .ov-pr{line-height:.86;letter-spacing:-.02em}.bi-ad[class*=" bi-k-"] .ov-n{font-size:calc(var(--u)*9);letter-spacing:-.05em;line-height:.85}
.bi-ad[class*=" bi-k-"] .ov-c{letter-spacing:.24em}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .ov{padding:6% 24%}}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .ov{padding:14% 8%}}
/* 33 star tour */
.bi-ad[class*=" bi-k-"] .stt-y{position:absolute;left:0;top:0;right:0;bottom:40%;width:100%;height:auto;fill:var(--accent);z-index:2}
.bi-ad[class*=" bi-k-"] .stt-c{font-size:calc(var(--u)*7);line-height:.9;letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .stt-dash{display:block;height:calc(var(--u)*1);background:repeating-linear-gradient(90deg,#111 0 calc(var(--u)*1.2),transparent 0 calc(var(--u)*1.8));margin-top:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .stt-by{margin-top:calc(-1*var(--u)*2)}
.bi-ad[class*=" bi-k-"] .stt-a{font-size:min(17cqw,14cqh);line-height:.82;letter-spacing:-.02em;text-transform:none}
.bi-ad[class*=" bi-k-"] .stt-d{font-size:min(10cqw,8.6cqh);line-height:.9}
/* 34 film letters */
.bi-ad[class*=" bi-k-"] .k-clip{-webkit-background-clip:text;background-clip:text;color:transparent!important;background-size:cover;background-position:center;filter:sepia(.2) saturate(1.2)}
.bi-ad[class*=" bi-k-"] .lf{gap:calc(var(--u)*1.2);align-items:stretch;padding-top:calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .lf-cast{letter-spacing:.02em}.bi-ad[class*=" bi-k-"] .lf .k-clip{padding:.06em 0;margin:0}
.bi-ad[class*=" bi-k-"] .lf-top{font-size:min(15cqw,11cqh);text-align:center;font-weight:800;line-height:1;letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .lf-mid{font-size:min(32cqw,22cqh);text-align:center;font-weight:800;line-height:1;letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .lf-bot{flex:1;font-size:min(38cqw,25cqh);text-align:center;font-weight:800;line-height:1}
/* 35 expose */
.bi-ad[class*=" bi-k-"] .kex{overflow:hidden}
.bi-ad[class*=" bi-k-"] .ex-gh{position:absolute;inset:6% 6%;display:flex;align-items:center;justify-content:center;font-size:min(42cqw,36cqh);font-weight:900;color:var(--accent);transform:scaleY(2.2);letter-spacing:-.08em;line-height:1;opacity:.95}
.bi-ad[class*=" bi-k-"] .ex-x{position:absolute;width:calc(var(--u)*3);height:calc(var(--u)*3);background:linear-gradient(currentColor,currentColor) center/100% 1px no-repeat,linear-gradient(currentColor,currentColor) center/1px 100% no-repeat}
.bi-ad[class*=" bi-k-"] .ex-x.x0{left:var(--m);top:var(--m)}.bi-ad[class*=" bi-k-"] .ex-x.x1{right:var(--m);top:var(--m)}.bi-ad[class*=" bi-k-"] .ex-x.x2{left:var(--m);bottom:var(--m)}.bi-ad[class*=" bi-k-"] .ex-x.x3{right:var(--m);bottom:var(--m)}
.bi-ad[class*=" bi-k-"] .ex-g{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .ex-h{font-size:min(10cqw,9cqh);font-weight:800;text-align:center;line-height:.9;letter-spacing:-.03em}
/* 36 club night */
.bi-ad[class*=" bi-k-"] .cn-sw{position:absolute;inset:-10%;z-index:1;background:radial-gradient(40% 30% at 70% 30%,var(--g1),transparent 70%),radial-gradient(30% 40% at 85% 60%,var(--accent),transparent 70%),conic-gradient(from 200deg at 75% 45%,transparent,var(--g1) 10%,transparent 22%,var(--accent) 34%,transparent 48%);filter:blur(calc(var(--u)*2.6));opacity:.9}
.bi-ad[class*=" bi-k-"] .cn-t{font-size:calc(var(--u)*8);letter-spacing:-.02em;line-height:.92}
.bi-ad[class*=" bi-k-"] .cn-l{display:flex;flex-direction:column;gap:calc(var(--u)*.6)}
.bi-ad[class*=" bi-k-"] .cn-l p{margin:0}.bi-ad[class*=" bi-k-"] .cn-l sup{font-size:.48em;font-weight:400;vertical-align:.8em}
/* 37 letter windows */
.bi-ad[class*=" bi-k-"] .k.lc{flex-direction:row;padding:var(--m) calc(var(--m)*.6);gap:0;justify-content:center}
.bi-ad[class*=" bi-k-"] .lc-w{writing-mode:vertical-rl;rotate:180deg;font-size:min(46cqw,27cqh);font-weight:900;line-height:.8;letter-spacing:-.04em;text-align:center;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .lc-w+.lc-w{rotate:0deg}
/* 38 pixel poem */
.bi-ad[class*=" bi-k-"] .pp{gap:calc(var(--u)*2.2)}
.bi-ad[class*=" bi-k-"] .pp-r{display:flex;align-items:flex-start;justify-content:space-between;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .pp-w{font-size:min(15cqw,10.4cqh);letter-spacing:0;line-height:1}
.bi-ad[class*=" bi-k-"] .pp-r .t1{max-width:36%;padding-top:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .pp-last{margin-left:22%}
/* 39 badges */
.bi-ad[class*=" bi-k-"] .bd{align-items:center;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .bd-t{font-size:calc(var(--u)*9.6);letter-spacing:-.05em}
.bi-ad[class*=" bi-k-"] .bd-b{display:flex;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .bd-b span{display:grid;place-items:center;width:calc(var(--u)*11);aspect-ratio:1;border-radius:50%;background:var(--ink);color:var(--bg)}
.bi-ad[class*=" bi-k-"] .bd-b .k-sym{width:62%}
.bi-ad[class*=" bi-k-"] .bd-w{font-size:calc(var(--u)*9.6);letter-spacing:-.05em;line-height:.92}
/* 40 jazz bars */
.bi-ad[class*=" bi-k-"] .k.jz{gap:0;padding:calc(var(--m)*.8)}
.bi-ad[class*=" bi-k-"] .jz-r{flex:1;display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*1);min-height:0;overflow:hidden;padding:0 calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .jz-r.inv{background:var(--ink);color:var(--bg)}
.bi-ad[class*=" bi-k-"] .jz-s{width:14%;flex:none}
.bi-ad[class*=" bi-k-"] .jz-w{font-size:min(15cqw,11.4cqh);font-weight:900;letter-spacing:-.04em;line-height:.8;text-align:center;flex:1;white-space:nowrap}
/* 41 watch me */
.bi-ad[class*=" bi-k-"] .wm-sh{background:rgba(0,0,0,.25)}
.bi-ad[class*=" bi-k-"] .wm-strip{position:absolute;left:var(--m);top:0;bottom:0;width:22%;z-index:2;background:#0b0b0b}
.bi-ad[class*=" bi-k-"] .wm{gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .wm-cut{height:calc(min(20cqw,14cqh)*1.1);overflow:hidden;margin-top:calc(-1*var(--m));display:flex;align-items:flex-end}
.bi-ad[class*=" bi-k-"] .wm-w{font-size:min(20cqw,14cqh);line-height:.8;letter-spacing:-.03em;font-weight:500}
.bi-ad[class*=" bi-k-"] .wm-mid{display:flex;align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .wm-meta{border-top:1px solid currentColor;padding-top:calc(var(--u)*.6)}
.bi-ad[class*=" bi-k-"] .wm-b{margin-top:calc(var(--u)*1.4)}
/* 42 exhibition */
.bi-ad[class*=" bi-k-"] .eh{gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .eh-t{display:flex;flex-direction:column;font-size:min(13cqw,10.6cqh);line-height:.86;letter-spacing:-.02em;flex:1;font-weight:300}
.bi-ad[class*=" bi-k-"] .eh-ph{width:44%;min-height:calc(var(--u)*14)}
.bi-ad[class*=" bi-k-"] .eh-b{display:grid;grid-template-columns:1.5fr 1fr;gap:calc(var(--u)*1) calc(var(--u)*2);align-items:end}
.bi-ad[class*=" bi-k-"] .eh-d{font-size:min(9cqw,7.4cqh);line-height:.9;font-weight:300}
.bi-ad[class*=" bi-k-"] .eh-b{grid-template-columns:1.4fr 1fr 1fr;row-gap:calc(var(--u)*2.6)}.bi-ad[class*=" bi-k-"] .eh-b .eh-d:first-child{grid-column:1 / 3}
/* 43 expo diagonal */
.bi-ad[class*=" bi-k-"] .ec-ph{position:absolute;right:var(--m);bottom:var(--m);width:58%;height:44%;z-index:1;overflow:hidden;clip-path:polygon(28% 0,100% 0,100% 100%,0 100%,0 42%)}
.bi-ad[class*=" bi-k-"] .ec-h{font-size:calc(var(--u)*8.4);letter-spacing:-.04em;line-height:.9}
.bi-ad[class*=" bi-k-"] .ec-w{margin-left:42%}.bi-ad[class*=" bi-k-"] .ec-ar{width:calc(var(--u)*3.6);rotate:90deg}
.bi-ad[class*=" bi-k-"] .ec-bo{position:absolute;left:0;top:30%}
.bi-ad[class*=" bi-k-"] .ec-n{font-size:calc(var(--u)*5.4);letter-spacing:-.02em;z-index:3}
/* 44 landing star */
.bi-ad[class*=" bi-k-"] .ls-ph{position:absolute;left:0;right:0;bottom:0;height:46%;z-index:1;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 40%);mask-image:linear-gradient(transparent,#000 40%)}
.bi-ad[class*=" bi-k-"] .ls-ww{margin-top:calc(var(--u)*4)}
.bi-ad[class*=" bi-k-"] .ls-w{font-size:min(14cqw,11cqh);letter-spacing:-.05em;line-height:.95}
.bi-ad[class*=" bi-k-"] .ls-g{display:grid;place-items:center}
.bi-ad[class*=" bi-k-"] .ls-br{position:absolute;left:50%;top:50%;width:calc(var(--u)*16);height:calc(var(--u)*14);translate:-50% -50%;background:linear-gradient(var(--accent),var(--accent)) 0 0/18% 1px no-repeat,linear-gradient(var(--accent),var(--accent)) 0 0/1px 18% no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 0/18% 1px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 0/1px 18% no-repeat,linear-gradient(var(--accent),var(--accent)) 0 100%/18% 1px no-repeat,linear-gradient(var(--accent),var(--accent)) 0 100%/1px 18% no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 100%/18% 1px no-repeat,linear-gradient(var(--accent),var(--accent)) 100% 100%/1px 18% no-repeat}
.bi-ad[class*=" bi-k-"] .ls-st{width:calc(var(--u)*10)}
.bi-ad[class*=" bi-k-"] .ls-body{max-width:76%;align-self:center;z-index:3}
.bi-ad[class*=" bi-k-"] .ls-bar{width:calc(var(--u)*7);height:calc(var(--u)*3)}
`;
