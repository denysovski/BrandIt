import { loopD } from './route.js?v=53';
// BrandIt: "From my templates", second set, part 1 of 2 (designs 1–21).
// Same kit as the first set: flow layouts of rows and columns, so every format works.
import { esc, lines, img, list, R, P, rows, mk, ph, bgp, hr, lk, DK, LT } from './kit11.js?v=53';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
// small line icons of our own
const IC = {
  drop: '<path d="M14 4v6M20 2v5M26 4v6"/><path d="M6 14l10 10 18-18M30 6h6v6"/><path d="M6 30h32M6 37h32"/>',
  cells: '<rect x="5" y="9" width="32" height="24" rx="6"/><path d="M13 16h3M20 16h3M27 16h3M13 21h3M20 21h3M27 21h3M13 26h3M20 26h3M27 26h3"/>',
  stretch: '<path d="M6 6l10 10M6 6h8M6 6v8M38 6 28 16M38 6h-8M38 6v8M6 38l10-10M6 38h8M6 38v-8M38 38 28 28M38 38h-8M38 38v-8M6 22h32"/>',
  cycle: '<path d="M8 20a14 14 0 0 1 24-9M36 24a14 14 0 0 1-24 9"/><path d="M32 4v7h-7M12 40v-7h7"/>',
};
const icon = (k, c = '') => `<svg class="k-sym ${c}" viewBox="0 0 44 44" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="square">${IC[k] || ''}</svg>`;
const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor"/></svg>';
const ARROW = '<svg class="k-sym w-arr" viewBox="0 0 40 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 10h34M28 3l8 7-8 7"/></svg>';
// a running route drawn as one closed line
const ROUTE = (rs) => `<svg class="k-sym w15-rt" viewBox="0 0 100 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path class="bi-rt" d="${rs ? loopD(rs, 100, 80, 6) : 'M8 70 22 52 18 40 34 30 40 12 52 22 70 8 92 4 80 24 84 36 66 40 58 58 40 62 30 74Z'}"/></svg>`;
const ring = (pct) => { const r = 42, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, +pct || 0)); return `<svg class="k-sym w16-ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="7"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(c * v) / 100} ${c}" transform="rotate(-90 50 50)"/></svg>`; };
const rep = (s, n) => Array.from({ length: n }, () => s).join('\n');

export const more12aTemplates = [
  // 1 · a giant two-line word in the middle of a motion photo, four small labels at its corners
  { id: 'k-event-recap', name: 'Event recap', cat: 'Sport', look: lk('#1a1a1a', '#ffffff', '#5cf03a', 'black', 'grotesk'), art: DK,
    fields: { a: 'THE NORTH CLUB', b: 'THE SOCIAL HUB', title: 'EVENT\nRECAP', c: 'COMMUNITY EVENT', d: 'MAASTRICHT' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh" style="background:rgba(0,0,0,.2)"></div><div class="k w01"><div class="w01-b"><div class="k-r">${P(f.a, 't2 b up ac')}${P(f.b, 't2 b up ac rt')}</div>${P(f.title, 'dsp w01-t')}<div class="k-r">${P(f.c, 't2 b up ac')}${P(f.d, 't2 b up ac rt')}</div></div></div>` },

  // 2 · a quiet run invite: thin title in the accent, three ruled rows, a mark at the bottom
  { id: 'k-strides', name: 'Strides', cat: 'Event', look: lk('#2a2a2a', '#ffffff', '#e4ef6a', 'grotesk', 'grotesk'), art: DK,
    fields: { kicker: 'FREE 5K COMMUNITY RUN', title: 'STRIDES &\nRITUALS', rows: 'OCTOBER · 4TH, 11TH, 18TH, 25TH\n7:30AM · @RIVERSIDE PARK\n3010 HARBOUR ROAD, NORTH BAY', by: 'PRESENTED BY NORTH CLUB' },
    html: (f, im, b) => `${img(im, 'grey')}<div class="k-sh" style="background:rgba(0,0,0,.28)"></div><div class="k w02"><div class="k-g"></div>${P(f.kicker, 't0 up cn ac')}${P(f.title, 'w02-t ac')}${rows(f.rows, 2, 'ln t1 up w02-r ac')}<div class="k-g"></div>${mk(b, 'ac cn w02-m')}${P(f.by, 't0 b up cn ac')}</div>` },

  // 3 · a run calendar: city and month in bold, a table of dates with the day boxed
  { id: 'k-run-table', name: 'Run calendar', cat: 'Sport', look: lk('#5a5a5a', '#ffffff', '#ffe500', 'black', 'black'), art: DK,
    fields: { city: 'LISBON', month: 'MAY RUNS', table: 'SUNDAY 09/05 · 09:00 · COMMUNITY RUN · 21.1KM\nSUNDAY 16/05 · 09:00 · COMMUNITY RUN · 5KM\nSUNDAY 23/05 · 09:00 · COMMUNITY RUN · 5KM\n– · – · – · –', foot: 'SIGN UP VIA THE GROUP CHAT – LINK IN BIO', club: 'THE NORTH CLUB' },
    html: (f, im, b) => `${img(im, 'grey')}<div class="k-sh" style="background:rgba(0,0,0,.22)"></div><div class="k w03"><div class="k-g"></div>${mk(b, 'cn w03-m')}<div class="k-r e">${P(f.city, 'dsp ac w03-h')}${P(f.month, 'dsp ac rt w03-h')}</div>${rows(f.table, 4, 'b up w03-tb')}<div class="k-g"></div><div class="k-r e">${P(f.foot, 't1 b up')}${P(f.club, 't1 b up rt')}</div></div>` },

  // 4 · grainy black and white: one line of wordmark and two short texts across the upper third
  { id: 'k-klutch', name: 'Grain line', cat: 'Sport', look: lk('#202020', '#ffffff', '#d8f25a', 'wide', 'mono'), art: DK,
    fields: { word: 'NORTH', a: 'TRAIN HARD\nFUEL THE AMBITION', b: 'GEAR THAT FUELS AMBITION,\nFOR ATHLETES & DREAMERS' },
    html: (f, im) => `${img(im, 'grey')}<i class="k-sh w04-gr"></i><div class="k w04"><div class="w04-sp"></div><div class="k-r m w04-r">${P(f.word, 'dsp ac w04-w')}${P(f.a, 't1 mono ac up w04-j')}${P(f.b, 't1 mono ac up rt w04-j')}</div><div class="k-g"></div></div>` },

  // 5 · a product page: heavy name and mono specs on the left, a column of feature icons on the right
  { id: 'k-spec-icons', name: 'Feature icons', cat: 'Fashion', look: lk('#121418', '#dff03c', '#dff03c', 'black', 'grotesk', 'spacemono'), art: DK,
    fields: { title: 'STRETCH\nNORTHSHELL™\nINSULATED\nJACKET', spec: 'DRY.Q 2-LAYER\nSTRETCH RIPSTOP\nWITH MAPPED\nINSULATION', f1: 'WATERPROOF', f2: 'SYNTH INSUL', f3: 'STRETCHABLE', f4: 'DURABLE' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(90deg,rgba(0,0,0,.45),transparent 60%)"></div><div class="k w05"><div class="k-r w05-r"><div class="k-c">${P(f.title, 'dsp ac w05-t')}${P(f.spec, 'mono ac w05-s')}</div><div class="w05-ic">${[['drop', f.f1], ['cells', f.f2], ['stretch', f.f3], ['cycle', f.f4]].map(([k, l]) => `<div class="w05-i">${icon(k, 'ac')}${P(l, 't0 b up cn ac')}</div>`).join('')}</div></div></div>` },

  // 6 · a poem poster: a few lines on top, one giant word, two photos with a column of verse between
  { id: 'k-spargere', name: 'Verse spread', cat: 'Editorial', look: lk('#ededeb', '#1c1c1c', '#1c1c1c', 'black', 'grotesk'), art: LT, slots: ['Left', 'Right'],
    fields: { top: 'IS IT ME,\nOR IS IT YOU?\nDO I TRY,\nOR ARE WE THROUGH?', word: 'SPARGERE', by: 'Mira Holt', verse: 'I KNOW WHAT MY\nHEART IS LIKE\nSINCE YOUR\nLOVE DIED:\nIT IS LIKE A HOLLOW\nLEDGE\nHOLDING A LITTLE\nPOOL\nLEFT THERE BY\nTHE TIDE.' },
    html: (f, im, b, c, ims = []) => `<div class="k w06"><div class="k-r">${P('', 't0')}${P(f.top, 't0 up w06-top')}${P('', 't0')}</div><div class="k-r e">${P('', 't0')}${P(f.by, 't2 md rt')}</div>${P(f.word, 'dsp w06-w')}<div class="w06-b">${ph(ims[0] || im, 'w06-p', 'grey')}${P(f.verse, 't0 up w06-v')}${ph(ims[1] || im, 'w06-p', 'grey')}</div></div>` },

  // 7 · a quote card: a light sheet on black, one condensed word, a strip of a face, the quote below
  { id: 'k-saint', name: 'Saint card', cat: 'Editorial', look: lk('#0b0b0b', '#262626', '#262626', 'condensed', 'grotesk'), art: LT,
    fields: { word: 'SAINT', quote: 'I CAME INTO THIS WITH MY EYES OPEN,\nAND THEY STILL ARE…', name: 'FRANKLIN NORTH', credit: 'MADE BY NORTH STUDIO' },
    html: (f, im, b) => `<div class="k w07"><div class="w07-c">${P(f.word, 'dsp w07-w')}${ph(im, 'w07-p', 'grey')}<div class="w07-q">${P(f.quote, 't1 b up')}${P(f.name, 't1 b up rt')}</div><div class="k-g"></div><div class="k-r e">${mk(b, 'w07-m')}${P(f.credit, 't0 b up')}</div></div></div>` },

  // 8 · one sentence repeated down a red column over a black and white crowd
  { id: 'k-repeat-strip', name: 'Repeat column', cat: 'Bold photo', look: lk('#3a3a3a', '#e3241b', '#e3241b', 'black', 'grotesk'), art: DK,
    fields: { line: 'NOT FOR THEM.' },
    html: (f, im) => `${img(im, 'grey')}<div class="k w08"><p class="dsp w08-c">${lines(rep(f.line, 34))}</p><i class="w08-fig" aria-hidden="true"></i></div>` },

  // 9 · a big word, a mono headline and small names scattered across the photo
  { id: 'k-scattered-mono', name: 'Scattered names', cat: 'Swiss', look: lk('#9fa8ad', '#ffffff', '#ffffff', 'grotesk', 'grotesk', 'spacemono'), art: DK,
    fields: { word: 'TEMPLATE', head: 'BUILT FOR DESIGNERS, STUDIOS, AND\nVISUAL THINKERS', s1: 'NORTH.STUDIO', s2: 'FOCUS ON MINIMAL\n08', s3: 'TEMPLATE', s4: 'BELISARIUS', s5: 'GUALDI', s6: 'BALSA', s7: 'MONOCROMO', s8: 'PANORAMIS', s9: 'GORDIAN', s10: 'FOUCAULT', s11: 'PLUTARCH', s12: 'DIGITAL SOLUTION\n© NORTH.STUDIO. ALL RIGHTS RESERVED.' },
    html: (f, im) => { const pos = [[4, 38], [42, 38], [86, 40], [24, 54], [58, 51], [27, 58], [91, 56], [66, 60], [92, 60], [4, 64], [56, 63], [30, 67]]; return `${img(im, 'grey')}<div class="k w09">${P(f.word, 'dsp w09-w')}${P(f.head, 'mono w09-h')}${pos.map(([x, y], i) => P(f['s' + (i + 1)], 'mono w09-s', `left:${x}%;top:${y}%`)).join('')}</div>`; } },

  // 10 · a title set in a grid of hairline boxes, four small facts along the bottom
  { id: 'k-grid-title', name: 'Plan grid', cat: 'Sport', look: lk('#3a3330', '#ffffff', '#ffffff', 'tight', 'grotesk'), art: DK,
    fields: { n: '16', a: 'WEEK', b: 'MARATHON', c: 'PLAN', side: 'NORTH', foot: 'NORTH RUN CLUB · CITY MARATHON 2026 · 229 UNION STREET ARCHES · PLAN BY COACH TOM' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh" style="background:rgba(0,0,0,.25)"></div><div class="k w10">${P(f.side, 't1 b up w10-sd')}<div class="k-g"></div><div class="w10-g"><div class="w10-c">${P(f.n, 'dsp w10-t')}</div><div class="w10-c"></div><div class="w10-c rt">${P(f.a, 'dsp w10-t')}</div><div class="w10-c w10-wide">${P(f.b, 'dsp w10-t')}</div><div class="w10-c"></div><div class="w10-c"></div><div class="w10-c w10-wide rt">${P(f.c, 'dsp w10-t')}</div></div><div class="k-g"></div>${hr()}${rows(f.foot, 4, 't0 b up l w10-f')}</div>` },

  // 11 · a tall stack of heavy words on the right, a short line and an arrow at the bottom
  { id: 'k-stacked-right', name: 'Right stack', cat: 'Bold photo', look: lk('#2a5d86', '#f4f0e6', '#f4f0e6', 'black', 'grotesk'), art: DK,
    fields: { brand: 'NORTH', page: '01 / 07', stack: 'YOUR\nBODY\nWAS\nBUILT\nFOR THE\nWATER', sub: 'THERE’S AN ANCIENT SURVIVAL\nMECHANISM HIDING INSIDE YOU.' },
    html: (f, im) => `${img(im, '')}<div class="k w11"><div class="k-r">${P(f.brand, 't2 b up w11-sp')}${P(f.page, 't2 b w11-sp')}</div>${P(f.stack, 'dsp rt w11-s')}<div class="k-g"></div><div class="k-r e">${P(f.sub, 't2 md up w11-sub')}${ARROW}</div></div>` },

  // 12 · a customer review on a frosted card over a blurred photo
  { id: 'k-review-card', name: 'Review card', cat: 'Professional', look: lk('#4b3a2a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Sam', quote: 'After a week, I noticed I was waking up before my alarm feeling alert and focused, which has made my mornings so much smoother. I even hit a personal best at the gym after a full night’s sleep. It’s like North hacked my recovery.' },
    html: (f, im) => `${img(im, 'blurred')}<div class="k w12"><div class="k-g"></div><div class="w12-c"><p class="w12-st">${R(5, () => STAR)}</p>${P(f.name, 't3 md')}<div class="k-g"></div>${P(f.quote, 't3 w12-q')}</div><div class="k-g"></div></div>` },

  // 13 · a dark rounded note on the right side of a dark photo
  { id: 'k-note-card', name: 'Training note', cat: 'Sport', look: lk('#151515', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { title: 'MEASURE PROGRESS', text: 'RETEST EVERY 8–12 WEEKS. FASTER PACE AT THE SAME LACTATE = PROOF YOU’RE GETTING FITTER.' },
    html: (f, im) => `${img(im, 'grey dim')}<div class="k w13"><div class="w13-sp"></div><div class="w13-c">${P(f.title, 't4 b up w13-t')}${P(f.text, 't1 b up w13-x')}</div><div class="k-g"></div></div>` },

  // 14 · grainy black and white, a small mark on top, one statement in the middle, a call at the bottom
  { id: 'k-identity-center', name: 'Identity statement', cat: 'Brand identity', look: lk('#5a5a5a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { line: 'BUILD AN IDENTITY\nWITH INTENT.', cta: 'TO BUILD YOUR BRAND,\nDM US.' },
    html: (f, im, b) => `${img(im, 'grey')}<i class="k-sh w04-gr"></i><div class="k w14">${mk(b, 'cn w14-m')}<div class="k-g"></div>${P(f.line, 'dsp cn up w14-t')}<div class="k-g"></div>${P(f.cta, 't1 md up cn')}</div>` },

  // 15 · a run summary: four stats, a route outline and a caption over the photo
  { id: 'k-run-stats', name: 'Run summary', cat: 'Data & stats', route: true, look: lk('#3a3a2a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { l1: 'DISTANCE', v1: '9.3', u1: 'MILES', l2: 'TOTAL ASCENT', v2: '656', u2: 'FEET', l3: 'PACE', v3: '3.1', u3: 'MPH', l4: 'TEMPERATURE', v4: '82', u4: '°F', cap: 'Morning session complete. 1% better today.\n#MarathonTraining #KeepGoing' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:rgba(0,0,0,.52)"></div><div class="k w15"><div class="k-g"></div><div class="w15-b"><div class="w15-g">${[1, 2, 3, 4].map((i) => `<div class="w15-s">${P(f['l' + i], 't1 md up')}<p class="w15-v">${esc(f['v' + i])}<sup>${esc(f['u' + i])}</sup></p></div>`).join('')}</div>${ROUTE(f._rs)}</div>${P(f.cap, 't2 md w15-c')}<div class="k-g"></div></div>` },

  // 16 · an analytics card: two numbers on top and a ring chart below, outlined over a photo
  { id: 'k-analytics-card', name: 'Analytics card', cat: 'Data & stats', look: lk('#6a6460', '#ffffff', '#cdf564', 'grotesk', 'grotesk'), art: DK,
    fields: { title: 'Site visit to subscribe', pill: '4 days ago', a: '4.01', au: 'hrs', al: 'average conversion time', b: '↗ 5.18', bu: 'mins', bl: 'VS previous', pct: '72', n: '39,135', nl: 'users', foot: 'email clicked' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:rgba(0,0,0,.18)"></div><div class="k w16"><div class="k-g"></div><div class="w16-c"><div class="k-r m">${P(f.title, 't3 md')}${P(f.pill, 't0 w16-pl')}</div><div class="k-r e"><div class="k-c">${P(`${f.a}`, 'w16-a')}${P(f.al, 't1')}</div><div class="k-c">${P(`${f.b} ${f.bu}`, 'w16-b')}${P(f.bl, 't1')}</div></div><div class="w16-r">${ring(f.pct)}<div class="w16-in">${P(f.n, 'w16-n')}${P(f.nl, 't1')}</div></div>${P(f.foot, 't1 cn')}</div><div class="k-g"></div></div>` },

  // 17 · five tips: a heavy title on the left, a numbered ruled list on the right
  { id: 'k-tips-list', name: 'Five tips', cat: 'Professional', look: lk('#c9c6c0', '#ffffff', '#ffffff', 'black', 'grotesk'), art: DK,
    fields: { title: '5 tips for a\nHealthier\nLifestyle', list: 'Prioritize Whole Foods\nMove with Intention\nRespect Your Rest\nHydrate All Day\nFeed Your Mind Too' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(0deg,rgba(0,0,0,.5),transparent 70%)"></div><div class="k w17"><div class="k-g"></div><div class="w17-r">${P(f.title, 'dsp w17-t')}<div class="w17-l">${list(f.list).slice(0, 5).map((t, i) => `<div class="w17-i">${P(String(i + 1).padStart(2, '0'), 't4 b')}${P(t, 't2 md')}</div>`).join('')}</div></div></div>` },

  // 18 · a heavy slogan bottom left over a dark photo, two mono lines under it
  { id: 'k-slogan-bottom', name: 'Slogan', cat: 'Sport', look: lk('#1d2024', '#e6e1d6', '#e6e1d6', 'black', 'spacemono'), art: DK,
    fields: { slogan: 'YOU DO\nYOUR\nTHING.\nWE’LL DO\nOURS.', sub: 'THE PR8 KEEPS YOU GROUNDED THROUGH\nEVERY SWING, LIFT AND PUSH.' },
    html: (f, im, b) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(0deg,rgba(0,0,0,.55),transparent 60%)"></div><div class="k w18">${mk(b, 'w18-m')}<div class="k-g"></div>${P(f.slogan, 'dsp up w18-s')}${P(f.sub, 't1 mono up w18-sub')}</div>` },

  // 19 · one line repeated in the middle, fading towards the top and the bottom
  { id: 'k-repeat-fade', name: 'Fading repeat', cat: 'Sport', look: lk('#0e0e0e', '#ffffff', '#ffffff', 'black', 'grotesk'), art: DK,
    fields: { line: 'PRESSURE IS A PRIVILEGE.' },
    html: (f, im, b) => `${img(im, 'blurred dim')}<div class="k w19"><div class="k-g"></div><p class="dsp up cn w19-c">${lines(rep(f.line, 13))}</p><div class="k-g"></div>${mk(b, 'cn w19-m')}</div>` },

  // 20 · a small centred lockup: a square badge, three lines and a series note
  { id: 'k-badge-center', name: 'Drop lockup', cat: 'Fashion', look: lk('#5d6a3a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { letter: 'N', a: 'SPORT AND ADVENTURE', b: 'NOTHING EXTRA', c: 'JUST YOU AND THE\nMOTION', series: 'SERIES\n1\nDROP\n02' },
    html: (f, im) => `${img(im, '')}<div class="k w20"><div class="w20-l">${P(f.letter, 'dsp w20-bd')}<div class="k-c w20-t">${P(f.a, 't2 up')}${P(f.b, 't2 b up')}${P(f.c, 't2 up')}</div>${P(f.series, 't2 up rt')}</div></div>` },

  // 21 · a yellow band of mono stats across a landscape, a big heading and a paragraph at the bottom
  { id: 'k-yellow-band', name: 'About band', cat: 'Brand identity', look: lk('#3a4a3a', '#ffe500', '#ffe500', 'spacemono', 'spacemono', 'spacemono'), art: DK,
    fields: { s1: 'DISTANCE 10KM\nELEVATION GAIN 890M\nHEART RATE 155', s2: 'HIKE TIME 02:23:55\n\nFUEL UP.\nKEEP MOVING.', s3: 'TEMPERATURE +10C', url: 'WWW.NORTH66.COM', head: 'ABOUT US', text: 'North 66 is built at intersections — of people, of places, of paths crossed for the first time. North is that rare meeting point where strangers become something more, drawn together by a shared pull toward the unknown. Two shapes. One mark. Endless roads.', word: 'north' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(0deg,rgba(0,0,0,.7),transparent 45%)"></div><div class="k w21"><div class="k-g"></div><div class="w21-band"><div class="w21-cols">${P(f.s1, 't1 mono up')}${P(f.s2, 't1 mono up')}${P(f.s3, 't1 mono up')}</div>${P(f.url, 't1 mono up')}</div><div class="k-g"></div>${P(f.head, 'mono ac w21-h')}<div class="k-r e">${P(f.text, 't0 mono ac w21-x')}${P(f.word, 'dsp ac w21-w')}</div></div>` },
];

export const more12aCss = css(`
& .k-sym[fill="none"]{fill:none}
& .w01{justify-content:center;align-items:center} .w01{justify-content:center;align-items:center}
& .w01-b{display:flex;flex-direction:column;gap:calc(var(--u)*2.4);width:fit-content;max-width:100%}
& .w01-t{font-size:min(19cqw,14cqh);font-weight:900;letter-spacing:-.05em;line-height:.88;color:#fff;text-transform:uppercase}
& .w02{align-items:center;text-align:center;gap:calc(var(--u)*2.6)}
& .w02-t{font-size:min(11cqw,9cqh);font-weight:300;letter-spacing:-.02em;line-height:1;text-align:left;align-self:center}
& .w02-r{width:min(70%,calc(var(--u)*60));margin-top:calc(var(--u)*2)}
& .w02-m{font-size:calc(var(--u)*4);font-weight:400;letter-spacing:.08em}
& .w03{gap:calc(var(--u)*2.2)}
& .w03-m{align-self:center;font-size:calc(var(--u)*6);margin-bottom:calc(var(--u)*3)}
& .w03-m .bi-logo{height:calc(var(--u)*9*var(--ls,1))}
& .w03-h{font-size:min(6cqw,5cqh);font-weight:900;letter-spacing:-.02em;line-height:1}
& .w03-tb{font-size:calc(var(--u)*1.7);row-gap:calc(var(--u)*1.3);align-items:center}
& .w03-tb span:nth-child(4n+1){border:max(1px,calc(var(--u)*.2)) solid var(--accent);padding:calc(var(--u)*.6) calc(var(--u)*1);color:var(--accent);text-align:left!important;white-space:pre}
& .w04-gr{background:radial-gradient(rgba(255,255,255,.14) 0 .6px,transparent .8px) 0 0/3px 3px;mix-blend-mode:overlay}
& .w04-sp{flex:0 0 22%}
& .w04-r{gap:calc(var(--u)*4)}
& .w04-w{font-size:min(6cqw,5cqh);letter-spacing:.02em;font-weight:800}
& .w04-j{letter-spacing:.12em;line-height:1.25}
& .w05-r{flex:1;align-items:stretch}
& .w05-t{font-size:min(7.4cqw,6cqh);font-weight:900;letter-spacing:-.02em;line-height:.92;text-transform:uppercase}
& .w05-s{font-size:min(3.6cqw,3cqh);line-height:1.05;margin-top:calc(var(--u)*1.5)}
& .w05-ic{display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:calc(var(--u)*2)}
& .w05-i{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.8)}
& .w05-i .k-sym{width:calc(var(--u)*9);height:calc(var(--u)*9)}
& .w06{gap:calc(var(--u)*1.2);padding-left:0;padding-right:0}
& .w06 > .k-r{padding:0 var(--m)}
& .w06-top{font-weight:500;line-height:1.25}
& .w06 > .k-r.e{margin-bottom:calc(var(--u)*1.2)}
& .w06-w{font-size:min(17.4cqw,15cqh);font-weight:900;letter-spacing:-.05em;line-height:.9;text-align:center;white-space:nowrap}
& .w06-b{flex:1;display:grid;grid-template-columns:20% 18% 1fr;gap:calc(var(--u)*2);min-height:0;margin-top:calc(var(--u)*1)}
& .w06-p{height:100%}
& .w06-v{line-height:1.3;font-weight:500;overflow:hidden}
& .w07{padding:calc(var(--m)*1.2)}
& .w07-c{flex:1;background:#e7e5e1;display:flex;flex-direction:column;gap:calc(var(--u)*2.4);padding:calc(var(--u)*2.4);min-height:0}
& .w07-w{font-size:min(24cqw,24cqh);font-weight:800;letter-spacing:-.03em;line-height:.8;text-align:center;text-transform:uppercase;white-space:nowrap}
& .w07-p{flex:0 0 auto;height:min(24%,calc(var(--u)*24))}
& .w07-q{display:grid;grid-template-columns:1.6fr 1fr;gap:calc(var(--u)*2);padding:0 calc(var(--u)*6);align-items:end}
& .w07-m{font-size:calc(var(--u)*2)}
& .w08{align-items:flex-end;justify-content:center;padding:0}
& .w08-c{position:absolute;top:-1%;bottom:0;right:14%;font-size:min(5cqw,3.3cqh);font-weight:900;letter-spacing:-.03em;line-height:.92;color:var(--accent);overflow:hidden;white-space:nowrap}
& .w08-fig{position:absolute;left:4%;bottom:3%;width:calc(var(--u)*1.4);height:calc(var(--u)*4);background:var(--accent);border-radius:calc(var(--u)*.7) calc(var(--u)*.7) 2px 2px}
& .w09{display:block}
& .w09-w{position:absolute;right:var(--m);top:28%;font-size:min(10cqw,8cqh);font-weight:700;letter-spacing:-.02em;line-height:1;white-space:nowrap}
& .w09-h{position:absolute;left:var(--m);right:var(--m);top:44%;font-size:min(3.3cqw,2.6cqh);line-height:1.2;text-transform:uppercase}
& .w09-s{position:absolute;font-size:calc(var(--u)*1.1);line-height:1.2;text-transform:uppercase;white-space:pre;max-width:40%}
& .w10-sd{position:absolute;left:calc(var(--m)*.4);top:40%;writing-mode:vertical-rl;rotate:180deg}
& .w10-g{display:grid;grid-template-columns:auto 1fr auto;border:1px solid rgba(255,255,255,.75);border-width:1px 0 0 1px}
& .w10-c{border:1px solid rgba(255,255,255,.75);border-width:0 1px 1px 0;min-height:calc(var(--u)*2)}
& .w10-wide{grid-column:span 2}
& .w10-t{font-size:min(12.6cqw,9cqh);font-weight:600;letter-spacing:-.05em;line-height:1;color:#fff;white-space:nowrap}
& .w10-f{row-gap:calc(var(--u)*.2)}
& .w11-sp{letter-spacing:.22em}
& .w11-s{font-size:min(13.4cqw,10.2cqh);font-weight:900;letter-spacing:-.05em;line-height:.84;text-transform:uppercase;margin-top:calc(var(--u)*3)}
& .w11-sub{line-height:1;letter-spacing:-.02em}
& .w-arr{width:calc(var(--u)*5);height:calc(var(--u)*2.5);flex:none}
& .w12{padding:calc(var(--m)*1.4)}
& .w12-c{flex:0 1 auto;display:flex;flex-direction:column;gap:calc(var(--u)*1.6);padding:calc(var(--u)*4);border-radius:calc(var(--u)*1.6);background:rgba(20,20,20,.28);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);min-height:52%}
& .w12-st{display:flex;gap:calc(var(--u)*1.2)}
& .w12-st svg{width:calc(var(--u)*3);height:calc(var(--u)*3)}
& .w12-q{font-size:min(3.4cqw,3cqh);line-height:1.25}
& .w13{align-items:flex-end}
& .w13-sp{flex:0 0 30%}
& .w13-c{width:min(46%,calc(var(--u)*46));background:rgba(12,12,12,.92);border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*1.4)}
& .w13-t{letter-spacing:-.03em;line-height:1}
& .w13-x{text-align:justify;line-height:1.25}
& .w14-m{align-self:center;font-weight:300;letter-spacing:.1em}
& .w14-t{font-size:min(6.4cqw,5.4cqh);font-weight:500;letter-spacing:-.02em;line-height:1.05}
& .w15{align-items:center}
& .w15-b{display:flex;align-items:center;gap:calc(var(--u)*3)}
& .w15-g{display:grid;grid-template-columns:auto auto;gap:calc(var(--u)*2.4) calc(var(--u)*4)}
& .w15-s{display:flex;flex-direction:column;gap:calc(var(--u)*.6)}
& .w15-v{font-size:min(7cqw,6cqh);font-weight:500;letter-spacing:-.03em;line-height:1;white-space:nowrap}
& .w15-v sup{font-size:.3em;font-weight:500;letter-spacing:0;vertical-align:.4em;margin-left:.15em}
& .w15-rt{width:calc(var(--u)*16);height:auto}
& .w15-c{margin-top:calc(var(--u)*3);width:min(100%,calc(var(--u)*72))}
& .w16{align-items:center}
& .w16-c{width:min(78%,calc(var(--u)*64));border:1px solid rgba(255,255,255,.75);border-radius:calc(var(--u)*1);padding:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*2.4);background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(calc(var(--u)*2.2)) saturate(1.3);backdrop-filter:blur(calc(var(--u)*2.2)) saturate(1.3)}
& .w16-pl{border:1px solid currentColor;border-radius:calc(var(--u)*.6);padding:calc(var(--u)*.4) calc(var(--u)*.9);white-space:nowrap}
& .w16-a{font-size:min(10cqw,8cqh);font-weight:300;letter-spacing:-.04em;line-height:1}
& .w16-b{font-size:min(5cqw,4cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .w16-r{position:relative;align-self:center;width:min(60%,calc(var(--u)*34));aspect-ratio:1}
& .w16-ring{position:absolute;inset:0;width:100%;height:100%}
& .w16-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1.2)}
& .w16-n{font-size:min(6cqw,5cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .w17-r{display:grid;grid-template-columns:1.1fr 1fr;gap:calc(var(--u)*4);align-items:end}
& .w17-t{font-size:min(7.6cqw,6.4cqh);font-weight:800;letter-spacing:-.05em;line-height:.98}
& .w17-l{display:flex;flex-direction:column;gap:calc(var(--u)*1.6)}
& .w17-i{display:flex;flex-direction:column;gap:calc(var(--u)*.6);border-bottom:1px solid rgba(255,255,255,.7);padding-bottom:calc(var(--u)*.8)}
& .w18-m{color:#fff}
& .w18-s{font-size:min(9.6cqw,7.4cqh);font-weight:900;letter-spacing:-.04em;line-height:.86}
& .w18-sub{letter-spacing:.06em;margin-top:calc(var(--u)*1.6)}
& .w19-c{font-size:min(4.6cqw,3.4cqh);font-weight:900;letter-spacing:.01em;line-height:1.1;white-space:nowrap;-webkit-mask-image:linear-gradient(180deg,rgba(0,0,0,.25),#000 50%,rgba(0,0,0,.25));mask-image:linear-gradient(180deg,rgba(0,0,0,.25),#000 50%,rgba(0,0,0,.25))}
& .w19-m{align-self:center;font-size:calc(var(--u)*2.2)}
& .w20{align-items:center;justify-content:center}
& .w20-l{display:grid;grid-template-columns:auto 1fr auto;gap:calc(var(--u)*2);align-items:start;width:min(86%,calc(var(--u)*76))}
& .w20-bd{width:calc(var(--u)*10);height:calc(var(--u)*10);border:max(2px,calc(var(--u)*.45)) solid currentColor;border-radius:calc(var(--u)*1.4);display:grid;place-items:center;font-size:calc(var(--u)*7.4);font-weight:900;font-style:normal;line-height:1;letter-spacing:-.06em}
& .w20-t{gap:0}
& .w21{padding-left:0;padding-right:0}
& .w21 > :not(.w21-band){margin-left:var(--m);margin-right:var(--m)}
& .w21-band{background:var(--accent);color:#111;padding:calc(var(--u)*2) var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2);width:88%}
& .w21-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*2)}
& .w21-h{font-size:min(9cqw,7cqh);font-weight:400;letter-spacing:-.02em;line-height:1}
& .w21-x{max-width:66%;line-height:1.3}
& .w21-w{font-size:min(7cqw,6cqh);font-weight:800;letter-spacing:-.04em;line-height:1}
`);
