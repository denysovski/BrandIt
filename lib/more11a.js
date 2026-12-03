// BrandIt: "From my templates", part 1 of 4 (designs 1–22). Each one follows one of the author's own
// reference layouts step by step: the texts are split into fields, photos into slots, and the layout is
// built from rows and columns so it holds in square, portrait, story and landscape.
import { esc, lines, img, list, R, P, rows, mk, ph, bgp, hr, bar, sym, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const groups = (s = '') => String(s).split(/\n\s*\n/).map((g) => g.split('\n').filter((x) => x.trim())).filter((g) => g.length);
const AST = '<svg class="k-sym ast" viewBox="0 0 100 100" aria-hidden="true">' + R(6, (i) => `<rect x="42" y="4" width="16" height="46" rx="8" transform="rotate(${i * 60} 50 50)"/>`) + '</svg>';
// an organic chrome shape with spikes, our own
const THORN = (() => {
  let d = 'M100 0';
  for (let i = 0; i <= 12; i++) { const y = i * 8.33, x = 62 + (i % 2 ? -6 : 4) + Math.sin(i * 1.7) * 6, tip = 22 + ((i * 37) % 26); d += ` C${x + 6} ${y - 3} ${x - 2} ${y + 1} ${tip} ${y + 3} C${x - 4} ${y + 4} ${x + 4} ${y + 5} ${x + 2} ${y + 8}`; }
  return `<svg class="k-sym th-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="thg" x1="0" x2="1"><stop offset="0" stop-color="#f4f4f4"/><stop offset=".45" stop-color="#8d8d8d"/><stop offset=".7" stop-color="#e6e6e6"/><stop offset="1" stop-color="#5a5a5a"/></linearGradient></defs><path d="${d} L100 100Z" fill="url(#thg)"/></svg>`;
})();

export const more11aTemplates = [
  // 1 · a receipt printed over a portrait on saturated blue
  { id: 'k-receipt', name: 'Receipt portrait', cat: 'Music', look: lk('#1d1df2', '#ffffff', '#ffffff', 'mono', 'mono'), art: DK,
    fields: { head: 'TELL ME\nPRODUCED BY NORTH', meta: '6/25/2026   8:36:18 PM\nTABLE 3      HOST: NORTH\nTAX INVOICE · ABN 11346093268', items: '1 · LEAD · $5.40\n1 · KICK · $8.13\n2 · CHORDS · $23.38\n1 · VOCALS · $4.60', sub: 'SUBTOTAL · $41.51\nSALE TAX · $3.10', total: 'AMOUNT · $44.61', thanks: '*** THANK YOU ***' },
    html: (f, im) => `<div class="k free">${ph(im, 'rc-ph', 'grey')}<div class="rc">${P(f.head, 't2 cn')}${P(f.meta, 't1')}${hr('dash')}${rows(f.items, 3, 't1 rc-it')}${hr('dash')}${rows(f.sub, 2, 't1 rc-sub')}${rows(f.total, 2, 't3 rc-tot')}${hr('dash')}${P(f.thanks, 't1 cn')}${bar('rc-bar')}</div></div>` },

  // 2 · three panels side by side, one flowing photo, statements at different heights
  { id: 'k-triptych', name: 'Light triptych', cat: 'Brand identity', look: lk('#000000', '#ffffff', '#9cc8ff', 'grotesk', 'grotesk'), art: DK,
    fields: { a: 'From chaos to a clear\nstrategy and result.', b: 'When we need\nthe right vector\nwe set it.', c: 'Where ideas\nflow like fresh air.', small: 'We are approached by a developer who wants a clear and calm way to talk about the work. We build it in weeks, not months.', foot: 'north.studio · 100 King Street West' },
    html: (f, im, b) => `<div class="k tp">${['a', 'b', 'c'].map((k, i) => `<div class="tp-p p${i}"><div class="k-ph">${img(im)}</div><div class="tp-t">${i === 0 ? mk(b) : P(f.foot, 't0 mu')}${i === 2 ? P(f.small, 't0 mu tp-sm') : ''}${P(f[k], 't3 md tp-h')}${i === 2 ? mk(b, 'tp-m2') : i === 0 ? P(f.small, 't0 mu tp-sm') : ''}</div></div>`).join('')}</div>` },

  // 3 · a dark invoice with a big bracketed studio name
  { id: 'k-invoice-dark', name: 'Studio invoice', cat: 'Documents', look: lk('#0b0b0b', '#ffffff', '#ffffff', 'grotesk', 'grotesk'),
    fields: { studio: '[NORTH STUDIOS]', a: '[7th April 2026]\n[Client Name]', c: '[#001845]\n[Invoice subject line]', label: 'INVOICE', items: 'Project item one · 1 · 3,500 · 3,500.00\n   Sub item one ·  ·  · \n   Sub item two ·  ·  · \nProject item two · 1 · 3,500 · 3,500.00\n   Sub item one ·  ·  · ', totals: 'SUB TOTAL · $7,000.00\nTAX (GST 10%) · $700.00\nDISCOUNT · $0.00\nBALANCE DUE (AUD) · $7,700.00', pay: 'PAYMENT', payinfo: '[BANK TRANSFER]\n[ACCOUNT NAME]\nBSB 000 000\nACC NO. 000 000 000\n[TERMS: 7 DAYS FROM ISSUE DATE]', terms: 'TERMS & CONDITIONS\n1. This invoice covers the services listed above only.\n2. A 50% deposit is paid before work starts.\n3. The balance is due within 7 days of delivery.\n4. Late payments carry a 2% monthly fee.', foot: '[NORTH STUDIOS] · [MELBOURNE VIC 3002] · [TAX NUMBER] · [HELLO@NORTH.STUDIO]' },
    html: (f) => `<div class="k ivd">${P(f.studio, 'dsp b ivd-h')}<div class="k-r e">${P(f.a, 't1 b')}${P(f.c, 't1 b')}${P(f.label, 't4 b')}</div>${hr()}${rows(f.items, 4, 't1')}<div class="k-g"></div>${rows(f.totals, 2, 't1 b ivd-tot')}${hr()}<div class="k-r ivd-pay"><div class="k-c">${P(f.pay, 't4 b')}${P(f.payinfo, 't0 b')}</div>${qr(3)}${P(f.terms, 't0 ivd-terms')}</div>${hr()}${rows(f.foot, 4, 't0 b l')}</div>` },

  // 4 · four posters of one identity in a grid: product, title, pattern, detail
  { id: 'k-poster-grid', name: 'Identity grid', cat: 'Brand identity', slots: ['Product', 'Detail'], look: lk('#e4e4e4', '#ffffff', '#2f8cff', 'grotesk', 'grotesk'), art: OB,
    fields: { title: 'Structural\nProof', body: 'The advanced verification framework operating on Covalent Bonds is a rigorous, multi-layered approach to measured integrity.', body2: 'Our protocols ensure molecular purity using advanced methods of spectral testing, done again for every batch.', cap: 'Molecular integrity\nEngineered for rigorous stress testing.', cap2: 'Analyzing\nCovalent Bonds', label: 'Covalent' },
    html: (f, im, b, c, ims = []) => `<div class="k pg"><div class="pg-p l">${img(ims[0] || im)}${P(f.cap, 't0 pg-cap')}</div><div class="pg-p">${P(f.title, 'dsp t5 pg-t')}<div class="pg-cols">${P(f.body, 't0 mu')}${P(f.body2, 't0 mu')}</div>${P('✦ ' + f.label, 't0 b pg-f')}</div><div class="pg-p dots">${P(f.cap2, 't3 md pg-f2')}</div><div class="pg-p">${img(ims[1] || im)}${P('✦ ' + f.label, 't0 b pg-f')}</div></div>` },

  // 5 · four real-estate cards: photo with a band, a light card, another photo, a navy card
  { id: 'k-home-cards', name: 'Home cards', cat: 'Professional', slots: ['Home 1', 'Home 2'], look: lk('#0b0b0b', '#ffffff', '#1e3a6b', 'grotesk', 'grotesk', 'mono', '#cfe3ee', '#1e3a6b'), art: LT,
    fields: { t1: 'North — your key to\nthe perfect home!', t2: 'Discover a seamless real estate experience with North', t3: 'North — your key to\nthe perfect home!', t4: 'Buying a home\nmade easy\nwith North', body: 'Viewings within 24 hours, contracts within one week and one person who answers every question.', cta: 'Learn more →' },
    html: (f, im, b, c, ims = []) => `<div class="k hc"><div class="hc-c n">${ph(ims[0] || im)}<div class="hc-b">${P(f.t1, 't2 md')}${P(f.body, 't0 mu')}</div></div><div class="hc-c l">${P(f.t2, 't2 md')}${P(f.body, 't0 mu')}<div class="k-g"></div>${mk(b)}</div><div class="hc-c w">${ph(ims[1] || im)}<div class="hc-b">${P(f.t3, 't1 md')}${P(f.cta, 't0 b hc-btn')}</div></div><div class="hc-c n s">${mk(b)}<div class="k-g"></div>${P(f.t4, 't2 md')}${P(f.body, 't0 mu')}</div></div>` },

  // 6 · a season in numbers next to a black-and-white portrait
  { id: 'k-stat-portrait', name: 'Season numbers', cat: 'Sport', look: lk('#0b0b0b', '#ffffff', '#ffffff', 'tight', 'tight'), art: DK,
    fields: { season: '22-23 · 23-24', s1p: '10.6', s1: '22.5', s1l: 'Points / Game', note1: 'LARGEST INCREASE IN THE LEAGUE THIS SEASON', note2: 'FIRST PLAYER IN CLUB HISTORY WITH\n20+ POINTS & LESS THAN 2 TURNOVERS PER GAME', s2p: '3.9', s2: '4.4', s2l: 'Assists / 100 Possessions', s3p: '12.7%', s3: '15.7%', s3l: 'Assist Percentage', s4: '43.6%', s4l: 'On Catch-and-Shoot Threes', s4n: 'Career High' },
    html: (f, im, b) => `${img(im, 'grey')}<div class="k-sh sp-sh"></div><div class="k sp"><div class="k-r">${P('+', 't4 lt')}${P(f.season, 't1 b')}</div><div class="sp-c">${[1, 2, 3].map((i) => `<div class="sp-s${i === 1 ? ' one' : ''}">${P(f['s' + i + 'p'], 'dsp lt mu sp-p')}${sym('arrow', 'sp-a')}${P(f['s' + i], 'dsp md sp-n')}</div>${P(f['s' + i + 'l'], 't3 md rt')}${i === 1 ? P(f.note1, 't1 b up rt') + '<i class="k-hr sp-hr"></i>' + P(f.note2, 't1 b up rt') : ''}`).join('')}<div class="sp-s">${P(f.s4, 'dsp md sp-n')}</div>${P(f.s4l, 't3 md rt')}${P(f.s4n, 't3 b rt')}</div><div class="k-r e">${P('+', 't4 lt')}${mk(b)}</div></div>` },

  // 7 · a studio's welcome page: mark, big welcome, two text columns and a small collage
  { id: 'k-studio-welcome', name: 'Studio welcome', cat: 'Professional', slots: ['Photo 1', 'Photo 2'], look: lk('#141212', '#e9e4dc', '#ff3b1f', 'grotesk', 'grotesk'), art: DK,
    fields: { brand: 'make it\nsimple.', tag: '(1) Discover more about us', head: 'Welcome to\nour studio!', sub: 'We help our clients to realize\nthe full potential of their space.', colA: 'As multidisciplinary architects and designers, we consider the synthesis of aesthetics and function to be at the heart of our work.', colB: 'Our studio’s unique blend of contemporary architecture and classic design is balanced with attention to detail.', link: '(2) That’s why we offer a full range of services. Discover', statement: 'We believe that the design should be both timeless and meaningful.' },
    html: (f, im, b, c, ims = []) => `<div class="k ksw"><div class="k-r m">${AST.replace('k-sym ast', 'k-sym ast ac sw-a0')}${P('+', 't4 ac')}</div><div class="sw-brand">${AST}${P(f.brand, 't4 b')}</div><div class="k-g sw-mid">${P(f.tag, 't1 b')}${P(f.head, 'dsp b sw-h')}${P(f.sub, 't2 b cn')}</div><div class="sw-bot"><div class="sw-col">${ph(ims[0] || im, 'sw-p1')}${ph(ims[1] || im, 'sw-p2')}${AST.replace('k-sym ast', 'k-sym ast ac sw-a2')}</div><div class="k-c">${`<div class="sw-cols">${P(f.colA, 't0 mu')}${P(f.colB, 't0 mu')}</div>`}${P(f.link, 't0 b')}${P(f.statement, 't3 b')}</div></div></div>` },

  // 8 · a calm list over a black-and-white photo
  { id: 'k-stoic', name: 'Quiet list', cat: 'Editorial', look: lk('#9a9a9a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { top: 'O p e n', title: 'STRESS\nMANAGEMENT\n+ STOICISM', items: 'Focus on what is\nin your control.\n\nRelease what is\nbeyond your control.\n\nHave a hobby\nbeyond work.\n\nWrite & reflect daily.\n\nPrepare in advance.\n\nMemento mori.' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh st-sh"></div><div class="k st">${P(f.top, 't3 cn')}<div class="st-c">${P(f.title, 't5 md st-t')}<p class="t3 st-l">${groups(f.items).map((g) => `<span>${g.map(esc).join('<br>')}</span>`).join('')}</p></div></div>` },

  // 9 · a dense numbered list in heavy condensed capitals, centred
  { id: 'k-dense-list', name: 'Dense services', cat: 'Swiss', look: lk('#0e0d0c', '#ece6dc', '#ece6dc', 'black', 'grotesk'),
    fields: { list: 'BRANDING AND VISUAL IDENTITY\nCONTENT DESIGN AND EDITING\nBRAND CONSULTING\nCONTENT CURATION\nPRINTED MATERIALS', foot: '— · CREATED · DESIGN · TO · CREATE\nMETHOD · BY NORTH · DONE · LAST · BRANDS' },
    html: (f, im, b) => `<div class="k dl">${mk(b, 'dl-m')}<div class="k-g dl-g"><p class="dsp dl-l">${list(f.list).map((x, i) => `<span><sup>${String(i + 1).padStart(2, '0')}.</sup>${esc(x)}</span>`).join(' ')}</p></div>${rows(f.foot, 5, 't0 b dl-f')}</div>` },

  // 10 · an abstract chrome shape with tiny scattered texts
  { id: 'k-thorn', name: 'Chrome thorn', cat: 'Music', look: lk('#000000', '#d9d9d9', '#d9d9d9', 'grotesk', 'mono'),
    fields: { top: 'THERE IS NO\nPLAN B +', a: 'EVEN IF YOUR HOPE IS A STRONG POWER\nTO ELABORATE NEW STRATEGY', b: 'THIS WILL NOT BE ENOUGH ON THE FIELD.\nONLY ONE SOLUTION EXISTS', c: 'THIS PROBLEM HAS ALREADY COME TO WAIT\nINSIDE OUR SYSTEM, OUR OWN LIVING WAY', d: 'BUILD MORE. WILL NOT HELP US. DON’T KEEP\nTHIS STAKE. COME ON. BE CHANGE.', side: 'NORTH · PLNT · 2026 · SIDE A', name: 'PLNT Ce.', foot: 'YOU KNOW THAT WE DON’T HAVE MUCH TIME\nSO LET’S MOVE RIGHT NOW' },
    html: (f) => `<div class="k th">${THORN}<svg class="k-sym th-rings" viewBox="0 0 100 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".8">${R(3, (i) => `<ellipse cx="${30 + i * 18}" cy="20" rx="16" ry="18" transform="rotate(-20 ${30 + i * 18} 20)"/>`)}</g></svg><div class="th-side">${P(f.side, 't0 mono')}</div><div class="k-r th-top">${P(f.top, 't0 b mono')}${P('▬ ▬ ▬', 't1 b')}${P(f.a, 't0 mono')}</div><div class="k-g th-mid">${P(f.b, 't0 mono cn')}${P(f.c, 't0 mono cn')}${P(f.d, 't0 mono cn')}</div><div class="k-r e">${P(f.name, 't4 b')}${P(f.foot, 't0 mono')}</div></div>` },

  // 11 · a services and prices menu with the word SERVICES running down the side
  { id: 'k-services-vertical', name: 'Services menu', cat: 'Documents', look: lk('#000000', '#ffffff', '#ffffff', 'black', 'grotesk'),
    fields: { word: 'SERVICES', name: 'JANE DOE', role: 'hair stylist & colorist', cats: 'CATEGORY ONE\nCut and style · $40\nColour · $85\nHighlights · $120\nBlow dry · $30\n\nCATEGORY TWO\nToner · $25\nTreatment · $35\nFringe trim · $10\n\nCATEGORY THREE\nBridal · $150\nEvent styling · $80' },
    html: (f) => { const w = String(f.word || ''); return `<div class="k sv"><p class="dsp sv-w" style="--n:${Math.max(4, w.length)}">${esc(w)}</p><div class="k-c sv-c"><div class="sv-hd">${P(f.name, 't3 b')}${P(f.role, 't2 mu')}</div>${groups(f.cats).map((g) => `<div class="sv-g">${P(g[0], 't3 up sv-cat')}${rows(g.slice(1).join('\n'), 2, 't2 l sv-r')}</div>`).join('')}</div></div>`; } },

  // 12 · a rate card in a dark panel over a photo
  { id: 'k-rate-card', name: 'Rate card', cat: 'Documents', look: lk('#0b0b0b', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: LT,
    fields: { brand: 'NORTH® [Brand name / Logo]', note: 'Pricing guide for freelance creative services.', title: 'Rate Card', s1: 'Standard Rates', r1: ' · Hourly · Half day · Full day\nCreative direction · 75.00 · 280.00 · 500.00\nDesign / visual work · 60.00 · 220.00 · 400.00\nStyling / set design · 65.00 · 240.00 · 450.00\nPhotography / video · 80.00 · 300.00 · 550.00\nStrategy / consultation · 90.00 · 340.00 · 600.00', s2: 'Project-Based Pricing', r2: 'Brand identity package · 1,500 – 4,500\nEditorial styling (per day) · 350 – 600\nCampaign creative direction · 2,000 – 6,000\nSocial content pack · 600 – 2,000', s3: 'Add-Ons & Extras', r3: 'Rush turnaround (<72 hours) · +25% of total fee\nAdditional revisions (after 2) · €50 per round\nTravel / on-location expenses · Billed separately', s4: 'Payment Terms', t4: '50% deposit / 50% due on completion\nPayment via bank transfer or card\nLate payments incur a 5% monthly fee', s5: 'Need something custom?', t5: 'Let’s chat and build a quote around your needs.\nhello@north.studio' },
    html: (f, im) => `${img(im, 'grey')}<div class="k rk"><div class="rk-card"><div class="k-r">${P(f.brand, 't0')}${P(f.note, 't0')}</div>${hr()}${P(f.title, 't5 md')}${hr()}<div class="rk-body"><div class="rk-s">${P(f.s1, 't3')}${rows(f.r1, 4, 't0 ln')}</div><div class="rk-s">${P(f.s2, 't3')}${rows(f.r2, 2, 't0 ln l')}</div><div class="rk-s">${P(f.s3, 't3')}${rows(f.r3, 2, 't0 ln l')}</div><div class="rk-s rk-2"><div class="k-c">${P(f.s4, 't3')}${P(f.t4, 't0')}</div><div class="k-c">${P(f.s5, 't3')}${P(f.t5, 't0')}</div></div></div></div></div>` },

  // 13 · one wordmark repeated down the page, the identity's first poster
  { id: 'k-wordmark-stack', name: 'Wordmark stack', cat: 'Brand identity', look: lk('#f2f25a', '#111111', '#111111', 'grotesk', 'grotesk'),
    fields: { word: 'North®', a: 'Digital design company', b: 'Brand system 2026\nPoster 01', n: '01' },
    html: (f) => `<div class="k ws"><div class="k-g ws-g">${R(8, (i) => `<p class="dsp b ws-w"${i ? ' aria-hidden="true"' : ''}>${esc(f.word)}</p>`)}</div><div class="k-r e">${P(f.a, 't0 b')}${P(f.b, 't0 mu')}${P(f.n, 't0 b')}</div></div>` },

  // 14 · a portfolio cover and its index in big capitals
  { id: 'k-portfolio-index', name: 'Portfolio index', cat: 'Documents', look: lk('#000000', '#ffffff', '#ffffff', 'tight', 'tight'),
    fields: { a: 'PORTFOLIO\n(001)', b: '2026\nTEMPLATE', links: 'DOWNLOAD NOW · WWW.NORTH.STUDIO · INSTAGRAM.COM/NORTH · HELLO@NORTH.STUDIO', index: 'INTRODUCTION\nWORK\nLINKS\nDESIGN APPROACH\nWORK WITH ME', foot: 'PORTFOLIO 2026 · NORTH.STUDIO' },
    html: (f) => `<div class="k pi"><div class="k-r">${P(f.a, 'dsp md pi-h')}${P(f.b, 'dsp md pi-h rt')}</div>${rows(f.links, 4, 't0 l pi-ln')}<div class="k-g"></div><p class="dsp md pi-i">${list(f.index).map((x, i) => `<span><sup>${String(i + 1).padStart(2, '0')}.</sup>${esc(x)}</span>`).join('')}</p>${rows(f.foot, 2, 't0')}</div>` },

  // 15 · a printed invoice on paper with a signature
  { id: 'k-invoice-paper', name: 'Paper invoice', cat: 'Documents', look: lk('#efeeeb', '#111111', '#111111', 'grotesk', 'grotesk'),
    fields: { title: 'Invoice', no: '0-0024', from: 'From\nNorth Studio Ltd\nhello@north.studio\nVAT GB089023800\n24 Fulham Rd, London', to: 'To\nClient Company Inc.\nclient@company.com\nVAT FR52211800\n24 Rue du Port, Paris', date: 'Date\nInvoice date · March 11, 2026\nDue date · Within 7 days', bank: 'Bank Details\nIBAN · GB60 0000 0000 0000 00\nSWIFT · NRTHGB2L', items: 'Services · Qty · Price · Total\nUX research · 1 · $3,560.00 · $3,560.00\nWeb app design · 1 · $45,350.00 · $45,350.00\nDesign system · 2 · $5,600.00 · $11,200.00\nBranding · 1 · $32,965.00 · $32,965.00', sub: 'Subtotal · $93,075.00\nDiscount · $1,643.00\nTax · $827.30', total: 'Total · $92,259.30', p: 'P1' },
    html: (f) => `<div class="k ip"><div class="k-r">${P(f.title, 't5 md')}${P(f.no, 't5 md ip-no')}</div><div class="ip-grid">${P(f.from, 't0')}${P(f.to, 't0')}<i></i>${P(f.date, 't0')}<i></i>${P(f.bank, 't0')}</div><div class="k-g"></div>${rows(f.items, 4, 't1 ip-it')}${rows(f.sub, 2, 't0 ip-sub')}${rows(f.total, 2, 't3 md ip-sub')}<div class="k-r e">${P(f.p, 't5 md')}<svg class="k-sym ip-sig" viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30c10-2 16-22 22-24 6-2-2 30 4 30s8-20 14-20 2 16 8 16 10-12 16-12 4 8 10 8 20-6 38-10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></div></div>` },

  // 16 · an invoice coming out of a small printer
  { id: 'k-invoice-printer', name: 'Printed invoice', cat: 'Documents', look: lk('#aaa49b', '#141414', '#141414', 'grotesk', 'grotesk'),
    fields: { studio: 'NOLAN WELLS\nSTUDIOS®', no: 'INVOICE N° · 0001', from: 'FROM\nNorth Studios\n28 Park Street\nSpringfield', to: 'TO\nClient Name\n20 Swell Street\nSpringfield', date: 'DATE\n05/22/2026', items: 'DESCRIPTION OF SERVICES · QTY · HOURS · SUBTOTAL\nBrand identity · 1 · 40 · 10000\nTAXES ·  ·  · 0%\nTOTAL ·  ·  · 10000', terms: 'TERMS AND CONDITIONS\nPayment is due within 14 days. Work starts once the deposit is received. Revisions beyond two rounds are billed hourly.', pay: 'PAYMENTS METHODS\nBank transfer\nCard' },
    html: (f) => `<div class="k ipr"><div class="ipr-box"><i class="ipr-slot"></i></div><div class="ipr-paper">${P(f.studio, 'dsp b ipr-h')}${P(f.no, 't0 b')}<div class="ipr-3">${P(f.from, 't0')}${P(f.to, 't0')}${P(f.date, 't0 rt')}</div><div class="k-g"></div>${rows(f.items, 4, 't0 ln')}<div class="k-r e ipr-f">${qr(5)}${P(f.terms, 't0')}${P(f.pay, 't0')}</div></div></div>` },

  // 17 · a tech product: the object on the left, one line on the right
  { id: 'k-tech-product', name: 'Product line', cat: 'Bold photo', look: lk('#f4f4f2', '#0b0b0b', '#0b0b0b', 'pixel', 'mono'), art: OB,
    fields: { brand: 'WINBOT', tag: 'Embrace a beautiful\nand intelligent life', body: 'An innovation centre that brings product design, engineering and service under one roof, built for the home of tomorrow.', foot: 'No. 9504374085' },
    html: (f, im) => `<div class="k tpd"><div class="tpd-ph">${img(im)}</div><div class="tpd-t"><div class="k-r">${P(f.brand, 'dsp b tpd-b')}${P(f.body, 't0 tpd-body')}</div><div class="k-g"></div>${P(f.tag, 't3 b mono')}${P(f.foot, 't0 mu mono')}</div></div>` },

  // 18 · a product screen: title, descriptor, vertical labels and add to wishlist
  { id: 'k-product-app', name: 'Product screen', cat: 'Bold photo', look: lk('#ffffff', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'), art: OB,
    fields: { time: '4:21 PM', title: 'BASHI', desc: 'UNDERWEAR\nWASHING MACHINE', side: 'PRODUCTS.', num: '— NUMBER # 04 —', cta: 'ADD TO\nWISHLIST.' },
    html: (f, im) => `<div class="k-bg pa-ph">${img(im)}</div><div class="k pa"><div class="k-r m">${P('●●●●', 't0 b')}${P(f.time, 't0 b')}${P('▮▮▯', 't0 b')}</div><div class="k-r">${`<div class="k-c">${P(f.title, 'dsp b pa-t')}${P(f.desc, 't1 b up')}</div>`}${P(f.side, 't1 b pa-v')}</div><div class="k-g"></div><div class="k-r e">${P(f.num, 't1 b pa-v')}${P(f.cta, 't1 b rt')}</div></div>` },

  // 19 · a product hero: big title, the object in the light, two labels and a code
  { id: 'k-product-hero', name: 'Product hero', cat: 'Bold photo', look: lk('#2a2c30', '#ffffff', '#ffffff', 'black', 'grotesk'), art: OB,
    fields: { url: 'www.north.studio', small: 'All images belong to North Studio\nPlease do not reuse', title: 'NORTH\nVISION', l1: 'DESIGN\nProduct design / retouching', l2: 'PHOTOGRAPHY\nProduct / portrait', note: 'Scan to work with us', corner: 'W / ▾' },
    html: (f, im) => `${img(im)}<div class="k-sh ph-sh"></div><div class="k phx"><div class="k-r">${`<div class="k-c">${P('⌕ ' + f.url, 't0')}<i class="k-hr phx-hr"></i>${P(f.small, 't0 mu')}</div>`}${P(f.corner, 't0 b')}</div>${P(f.title, 'dsp b phx-t')}<div class="k-g"></div><div class="k-r e">${P(f.l1, 't1 md')}${P(f.l2, 't1 md')}<div class="k-c phx-q">${qr(9)}${P(f.note, 't0 mu')}</div></div></div>` },

  // 20 · an event bill: a big title, the dates, a schedule and round dots
  { id: 'k-bill-schedule', name: 'Event bill', cat: 'Event', look: lk('#eceae6', '#0b0b0b', '#0b0b0b', 'black', 'grotesk'),
    fields: { title: 'SHADOWS ● &\nSILHOUETTES', ss: 'SS./1', d1: '19.12.2026', d2: '22.12.2026', sched: '(5PM) · ETHEREAL TAPESTRIES ’26:\nURBAN DREAMSCAPE ODYSSEY\n\n(RR.1) · (RR.1)\n\n(8PM) · LUNAR ELEGANCE ’26:\nCELESTIAL COUTURE SOIRÉE', c: '©26', city: 'NYC' },
    html: (f) => `<div class="k bs"><p class="dsp b bs-t">${lines(f.title)}</p><div class="k-r bs-d">${P(f.ss, 't3 b')}${P(f.d1, 't3 b')}${P('–', 't3 b')}${P(f.d2, 't3 b')}</div><div class="k-g bs-g"><div class="kbs-dots">${R(5, (i) => `<i class="d${i}"></i>`)}</div><div class="bs-s">${groups(f.sched).map((g) => { const [a, ...r] = g[0].split(/\s*·\s*/); return `<div class="k-r">${P(a, 't2 b')}${P([r.join(' '), ...g.slice(1)].join('\n'), 't2 b bs-sn')}</div>`; }).join('')}</div></div><div class="k-r e">${P(f.c, 't4 b')}${P(f.city, 't4 b')}</div></div>` },

  // 21 · a halftone photo panel with a slashed title and huge dates
  { id: 'k-halftone-dates', name: 'Halftone dates', cat: 'Event', look: lk('#1b1b1b', '#f0f0f0', '#f0f0f0', 'tight', 'tight'), art: LT,
    fields: { title: 'Techno/\n/Mysticism', lbl: 'ARTISTES/ARTISTS', artists: 'Nicolas Lapointe\nXuan Ye\nBaron Lanteign\nMarilou Lyonnais A. &\nEtienne Montenegro', pres: 'PRESENTÉ PAR/PRESENTED BY', by: 'Eastern Bloc', dates: '22.01.—\n26.02.2026' },
    html: (f, im) => `<div class="k hd"><div class="hd-p">${img(im, 'grey')}<i class="hd-dot"></i><div class="hd-t">${P(f.title, 'dsp md hd-h')}${P(f.lbl, 't0 b')}${P(f.artists, 't3 md')}<div class="k-g"></div>${P(f.pres, 't0 b')}${P(f.by, 't3 md')}${P(f.dates, 'dsp md hd-d')}</div></div></div>` },

  // 22 · an affirmation poster: cropped giant words, small lines between
  { id: 'k-affirm', name: 'Affirmation', cat: 'Swiss', look: lk('#0b0b0b', '#f1ede4', '#f1ede4', 'wide', 'grotesk'),
    fields: { word: 'POSITIVE', focus: 'FOCUS', l: 'FOCUS ON', r: 'POSITIVITY', aff: 'DAILY // AFFIRMATION\nFOCUS YOUR PHYSICAL AND MENTAL\nENERGY ON THE POSITIVE', m1: 'MARCH 10 · NEW YORK, NY · SPRING 2026', on: 'ON', the: 'THE', m2: 'VISUAL DESIGN · 03 | 10 | 2026 MADE WITH LOVE · EXPLORATION', breath: 'TAKE A DEEP BREATH\nWHAT ALREADY IS — IS OKAY' },
    html: (f) => `<div class="k af"><p class="dsp af-w af-top">${esc(f.word)}</p><div class="k-r m af-f">${P(f.l, 't0 b')}<p class="dsp af-fo">${esc(f.focus)}<svg class="k-sym af-sw" viewBox="0 0 100 60" aria-hidden="true"><path d="M8 50C30 40 50 4 66 6s-6 40-26 44S6 40 30 30s52-10 64-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></p>${P(f.r, 't0 b')}</div>${P(f.aff, 't1 md cn up')}${rows(f.m1, 3, 't0 b af-m')}<div class="k-r m af-ot">${P(f.on, 'dsp af-x')}${P(f.the, 'dsp af-x')}</div>${rows(f.m2, 3, 't0 b af-m')}${P(f.breath, 't1 md cn')}<p class="dsp af-w af-bot" aria-hidden="true">${esc(f.word)}</p></div>` },
];

export const more11aCss = `
.bi-ad[class*=" bi-k-"] .k.free{display:block}
/* 1 receipt */
.bi-ad[class*=" bi-k-"] .rc-ph{position:absolute;left:14%;right:14%;top:12%;bottom:0;border-radius:50% 50% 0 0/26% 26% 0 0}
.bi-ad[class*=" bi-k-"] .rc-ph::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.38)}
.bi-ad[class*=" bi-k-"] .rc{position:absolute;z-index:3;left:50%;top:22%;width:min(56%,58cqh);translate:-50% 0;display:flex;flex-direction:column;gap:calc(var(--u)*1.3);font-family:var(--fmv)}
.bi-ad[class*=" bi-k-"] .rc .k-hr.dash{background:none;border-top:1px dashed currentColor;height:0;opacity:.75}
.bi-ad[class*=" bi-k-"] .rc-it{grid-template-columns:auto 1fr auto}.bi-ad[class*=" bi-k-"] .rc-it span:nth-child(3n+2){text-align:left}
.bi-ad[class*=" bi-k-"] .rc-sub{padding-left:35%}.bi-ad[class*=" bi-k-"] .rc-tot{padding-left:22%}
.bi-ad[class*=" bi-k-"] .rc-bar{align-self:center;width:calc(var(--u)*24);height:calc(var(--u)*3.4)}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .rc{top:26%;width:70%}.bi-ad[class*=" bi-k-"] .rc-ph{left:6%;right:6%;top:18%}}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .rc-ph{left:30%;right:30%;top:8%}.bi-ad[class*=" bi-k-"] .rc{top:14%;width:34cqw}}
/* 2 triptych */
.bi-ad[class*=" bi-k-"] .k.tp{display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .tp-p{position:relative;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .tp-p>.k-ph{position:absolute;inset:0}
.bi-ad[class*=" bi-k-"] .tp-p.p0 .bi-media{object-position:0% 50%}.bi-ad[class*=" bi-k-"] .tp-p.p2 .bi-media{object-position:100% 50%}
.bi-ad[class*=" bi-k-"] .tp-t{position:absolute;inset:0;z-index:3;padding:calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*1.4);background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 30%,transparent 60%,rgba(0,0,0,.45))}
.bi-ad[class*=" bi-k-"] .tp-p.p0 .tp-h{margin-top:auto}.bi-ad[class*=" bi-k-"] .tp-p.p1 .tp-h{margin-top:auto;margin-bottom:22%}.bi-ad[class*=" bi-k-"] .tp-p.p2 .tp-h{order:-1;margin-top:10%}
.bi-ad[class*=" bi-k-"] .tp-p.p2 .tp-m2{margin-top:auto;align-self:flex-end}
.bi-ad[class*=" bi-k-"] .tp-h{font-size:calc(var(--u)*2.9);letter-spacing:-.02em}
@container (max-aspect-ratio:9/10){.bi-ad[class*=" bi-k-"] .k.tp{grid-template-columns:1fr;grid-template-rows:repeat(3,1fr)}.bi-ad[class*=" bi-k-"] .tp-p.p0 .bi-media{object-position:50% 0%}.bi-ad[class*=" bi-k-"] .tp-p.p2 .bi-media{object-position:50% 100%}.bi-ad[class*=" bi-k-"] .tp-sm{display:none}.bi-ad[class*=" bi-k-"] .tp-p.p1 .tp-h{margin-bottom:0}}
/* 3 invoice dark */
.bi-ad[class*=" bi-k-"] .ivd{gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .ivd-h{font-size:min(calc(var(--u)*7.2),9.6cqw);letter-spacing:-.03em;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .ivd-tot{align-self:flex-end;width:min(46%,52cqh)}
.bi-ad[class*=" bi-k-"] .ivd-pay{align-items:flex-start}.bi-ad[class*=" bi-k-"] .ivd-terms{max-width:46%}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .ivd-pay{flex-wrap:wrap}.bi-ad[class*=" bi-k-"] .ivd-terms{max-width:100%}}
/* 4 identity grid */
.bi-ad[class*=" bi-k-"] .k.pg{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:calc(var(--u)*1.4);padding:calc(var(--m)*1.2)}
.bi-ad[class*=" bi-k-"] .pg-p{position:relative;overflow:hidden;background:#111;color:#fff;padding:calc(var(--u)*1.8);display:flex;flex-direction:column;gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .pg-p.l{background:#fff}
.bi-ad[class*=" bi-k-"] .pg-p .bi-media{z-index:0}
.bi-ad[class*=" bi-k-"] .pg-cap{position:absolute;left:calc(var(--u)*1.8);bottom:calc(var(--u)*1.8);z-index:2;color:#111;max-width:70%}
.bi-ad[class*=" bi-k-"] .pg-t{font-size:calc(var(--u)*4.6);letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .pg-cols{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.2);margin-left:30%}
.bi-ad[class*=" bi-k-"] .pg-f{margin-top:auto;z-index:2}
.bi-ad[class*=" bi-k-"] .pg-p.dots{background-color:#111;background-image:radial-gradient(circle at 50% 28%,var(--accent) 0 26%,transparent 28%),radial-gradient(circle at 50% 72%,var(--accent) 0 26%,transparent 28%),linear-gradient(var(--accent),var(--accent));background-size:calc(var(--u)*5.2) calc(var(--u)*7.4),calc(var(--u)*5.2) calc(var(--u)*7.4),calc(var(--u)*1.2) calc(var(--u)*2.4);background-position:0 0,0 0,calc(var(--u)*2) calc(var(--u)*2.5)}
.bi-ad[class*=" bi-k-"] .pg-f2{margin-top:auto;background:#111;align-self:flex-start;padding:calc(var(--u)*.6) calc(var(--u)*1)}
/* 5 home cards */
.bi-ad[class*=" bi-k-"] .k.hc{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.6);padding:calc(var(--m)*1.1)}
.bi-ad[class*=" bi-k-"] .hc-c{position:relative;overflow:hidden;display:flex;flex-direction:column;gap:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .hc-c.n{background:var(--accent);color:#fff}.bi-ad[class*=" bi-k-"] .hc-c.l{background:var(--g1);color:var(--accent);padding:calc(var(--u)*2)}.bi-ad[class*=" bi-k-"] .hc-c.w{background:#fff;color:var(--accent)}
.bi-ad[class*=" bi-k-"] .hc-c .k-ph{flex:1 1 0;min-height:0}
.bi-ad[class*=" bi-k-"] .hc-b{padding:calc(var(--u)*1.6) calc(var(--u)*2) calc(var(--u)*2);display:flex;flex-direction:column;gap:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .hc-c.s{padding:calc(var(--u)*2);background:var(--accent) linear-gradient(135deg,transparent 55%,rgba(255,255,255,.12) 55% 75%,transparent 75%)}
.bi-ad[class*=" bi-k-"] .hc-btn{align-self:flex-start;padding:calc(var(--u)*.5) calc(var(--u)*1.2);border-radius:99px;background:var(--accent);color:#fff}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .k.hc{grid-template-columns:repeat(4,1fr);padding:calc(var(--m)*1.6) var(--m)}}
/* 6 season numbers */
.bi-ad[class*=" bi-k-"] .sp-sh{background:linear-gradient(90deg,transparent 20%,rgba(0,0,0,.75) 62%)}
.bi-ad[class*=" bi-k-"] .sp{gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .sp-c{flex:1;display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:calc(var(--u)*.7);width:58%;margin-left:auto}
.bi-ad[class*=" bi-k-"] .sp-s{display:flex;align-items:flex-end;gap:calc(var(--u)*1);margin-top:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .sp-n{font-size:calc(var(--u)*9)}.bi-ad[class*=" bi-k-"] .sp-s.one .sp-n{font-size:calc(var(--u)*14)}
.bi-ad[class*=" bi-k-"] .sp-p{font-size:calc(var(--u)*4.4);margin-bottom:.4em}.bi-ad[class*=" bi-k-"] .sp-a{width:calc(var(--u)*3);margin-bottom:calc(var(--u)*2);opacity:.6}
.bi-ad[class*=" bi-k-"] .sp-c>.t3{margin-top:calc(var(--u)*.5)}
.bi-ad[class*=" bi-k-"] .sp-hr{width:calc(var(--u)*6);align-self:flex-end;margin:calc(var(--u)*.6) 0}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .sp-c{width:84%}}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .sp-c{width:44%}.bi-ad[class*=" bi-k-"] .sp-s.one .sp-n{font-size:calc(var(--u)*12)}}
/* 7 studio welcome */
.bi-ad[class*=" bi-k-"] .ksw{gap:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .ast{fill:currentColor}.bi-ad[class*=" bi-k-"] .sw-a0{width:calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .sw-brand{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1.4)}.bi-ad[class*=" bi-k-"] .sw-brand .ast{width:calc(var(--u)*7)}
.bi-ad[class*=" bi-k-"] .sw-brand p{line-height:.95;letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .sw-mid{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1.2)}
.bi-ad[class*=" bi-k-"] .sw-h{font-size:calc(var(--u)*9.4);text-align:center;letter-spacing:-.045em;line-height:.98;margin:calc(var(--u)*.6) 0}
.bi-ad[class*=" bi-k-"] .sw-bot{display:grid;grid-template-columns:40% 1fr;gap:calc(var(--u)*3);align-items:end}
.bi-ad[class*=" bi-k-"] .sw-col{position:relative;height:calc(var(--u)*24)}
.bi-ad[class*=" bi-k-"] .sw-p1{position:absolute;left:0;top:0;width:62%;height:72%}.bi-ad[class*=" bi-k-"] .sw-p2{position:absolute;right:0;bottom:0;width:58%;height:66%}
.bi-ad[class*=" bi-k-"] .sw-a2{position:absolute;left:40%;bottom:8%;width:calc(var(--u)*6)}
.bi-ad[class*=" bi-k-"] .sw-cols{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.6)}
/* 8 quiet list */
.bi-ad[class*=" bi-k-"] .st-sh{background:linear-gradient(90deg,transparent 30%,rgba(0,0,0,.3))}
.bi-ad[class*=" bi-k-"] .st-c{flex:1;display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*3);margin-left:44%}
.bi-ad[class*=" bi-k-"] .st-t{margin-left:-8%;letter-spacing:-.01em;line-height:1}
.bi-ad[class*=" bi-k-"] .st-l span{display:block;margin-bottom:calc(var(--u)*1.6)}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .st-c{margin-left:30%}}
/* 9 dense list */
.bi-ad[class*=" bi-k-"] .dl-m{align-self:center;font-size:calc(var(--u)*4.2)}
.bi-ad[class*=" bi-k-"] .dl-g{display:flex;align-items:center;justify-content:center}
.bi-ad[class*=" bi-k-"] .dl-l{text-align:center;font-weight:800;text-transform:uppercase;font-size:min(calc(var(--u)*7.2),9cqw);line-height:.94;letter-spacing:-.05em;max-width:86%}
.bi-ad[class*=" bi-k-"] .dl-l sup{font-size:.38em;vertical-align:.95em;margin-right:.12em;letter-spacing:0}
.bi-ad[class*=" bi-k-"] .k-rows.c5{grid-template-columns:repeat(5,1fr)}.bi-ad[class*=" bi-k-"] .dl-f span{text-align:center!important}
/* 10 chrome thorn */
.bi-ad[class*=" bi-k-"] .th{background:linear-gradient(160deg,#2a2a2a,#0d0d0d 60%);margin:calc(var(--m)*.8);padding:calc(var(--m)*.9)}
.bi-ad[class*=" bi-k-"] .th-shape{position:absolute;right:0;top:0;height:100%;width:48%}
.bi-ad[class*=" bi-k-"] .th-rings{position:absolute;left:12%;top:4%;width:30%;color:currentColor;opacity:.8}
.bi-ad[class*=" bi-k-"] .th-side{position:absolute;left:calc(var(--u)*1.2);top:20%;bottom:20%;writing-mode:vertical-rl;rotate:180deg;opacity:.7}
.bi-ad[class*=" bi-k-"] .th-top{justify-content:flex-start;gap:calc(var(--u)*6);margin-left:4%}
.bi-ad[class*=" bi-k-"] .th-mid{display:flex;flex-direction:column;justify-content:space-around;width:62%}
/* 11 services menu */
.bi-ad[class*=" bi-k-"] .k.sv{flex-direction:row;padding:0 var(--m) 0 0;gap:calc(var(--u)*4)}
.bi-ad[class*=" bi-k-"] .sv-w{writing-mode:vertical-rl;font-weight:800;font-size:min(calc(100cqh / var(--n) * 1.12),34cqw);line-height:.78;letter-spacing:-.04em;margin:0 0 0 -.06em;align-self:stretch;text-align:center;overflow:hidden}
.bi-ad[class*=" bi-k-"] .sv-c{flex:1;justify-content:center;gap:calc(var(--u)*3);padding:var(--m) 0}
.bi-ad[class*=" bi-k-"] .sv-hd{display:flex;align-items:baseline;gap:calc(var(--u)*1.6);padding-bottom:calc(var(--u)*1.6);border-bottom:1px solid color-mix(in srgb,currentColor 40%,transparent)}
.bi-ad[class*=" bi-k-"] .sv-cat{letter-spacing:.12em;padding-bottom:calc(var(--u)*.8);border-bottom:1px solid color-mix(in srgb,currentColor 40%,transparent);margin-bottom:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .sv-r{grid-template-columns:auto 1fr;font-family:var(--fdv)}
/* 12 rate card */
.bi-ad[class*=" bi-k-"] .rk{padding:calc(var(--m)*1.3)}
.bi-ad[class*=" bi-k-"] .rk-card{flex:1;background:#0b0b0b;color:#fff;padding:calc(var(--u)*2.4);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);overflow:hidden}
.bi-ad[class*=" bi-k-"] .rk-body{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .rk-s{display:flex;flex-direction:column;gap:calc(var(--u)*.8)}
.bi-ad[class*=" bi-k-"] .rk-2{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2)}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .rk-body{display:grid;grid-template-columns:1fr 1fr;align-content:space-between}}
/* 13 wordmark stack */
.bi-ad[class*=" bi-k-"] .ws-g{display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.bi-ad[class*=" bi-k-"] .ws-w{font-size:min(25cqw,11.2cqh);letter-spacing:-.05em;line-height:.86;white-space:nowrap}
/* 14 portfolio index */
.bi-ad[class*=" bi-k-"] .pi-h{font-size:calc(var(--u)*7.4);letter-spacing:-.04em}
.bi-ad[class*=" bi-k-"] .pi-ln{margin-top:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .pi-i{display:flex;flex-direction:column;align-items:flex-end;font-size:min(calc(var(--u)*6.6),8.4cqw);letter-spacing:-.04em;line-height:.95}
.bi-ad[class*=" bi-k-"] .pi-i sup{font-size:.3em;vertical-align:1.6em;margin-right:.3em;letter-spacing:0}
/* 15 paper invoice */
.bi-ad[class*=" bi-k-"] .ip{border:calc(var(--u)*3.2) solid var(--ink);padding:calc(var(--u)*3)}
.bi-ad[class*=" bi-k-"] .ip-no{margin-right:10%}
.bi-ad[class*=" bi-k-"] .ip-grid{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*1.4) calc(var(--u)*4);margin-left:0}
.bi-ad[class*=" bi-k-"] .ip-grid>i{display:none}
.bi-ad[class*=" bi-k-"] .ip-it{grid-template-columns:1.6fr auto auto auto}.bi-ad[class*=" bi-k-"] .ip-it span:nth-child(-n+4){font-size:1.6em}
.bi-ad[class*=" bi-k-"] .ip-sub{align-self:flex-end;width:min(44%,56cqh)}
.bi-ad[class*=" bi-k-"] .ip-sig{width:calc(var(--u)*22);margin-right:6%}
/* 16 printed invoice */
.bi-ad[class*=" bi-k-"] .ipr{align-items:center;padding-top:calc(var(--m)*1.6);gap:0}
.bi-ad[class*=" bi-k-"] .ipr-box{width:76%;height:calc(var(--u)*16);background:linear-gradient(#ecebe7,#d6d4cf);border-radius:calc(var(--u)*3) calc(var(--u)*3) calc(var(--u)*1) calc(var(--u)*1);display:flex;align-items:flex-end;justify-content:center;padding-bottom:calc(var(--u)*2.6);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.2)}
.bi-ad[class*=" bi-k-"] .ipr-slot{display:block;width:82%;height:calc(var(--u)*1.2);background:#2a2a2a;border-radius:99px}
.bi-ad[class*=" bi-k-"] .ipr-paper{flex:1;width:58%;margin-top:calc(var(--u)*-3.2);background:#fbfbfa;color:#141414;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*1) calc(var(--u)*2) rgba(0,0,0,.15);z-index:2}
.bi-ad[class*=" bi-k-"] .ipr-h{font-size:calc(var(--u)*5);letter-spacing:-.03em;text-align:right;line-height:.9}
.bi-ad[class*=" bi-k-"] .ipr-3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .ipr-f{align-items:flex-start}.bi-ad[class*=" bi-k-"] .ipr-f .k-qr{width:calc(var(--u)*6);height:calc(var(--u)*6)}
@container (max-aspect-ratio:7/10){.bi-ad[class*=" bi-k-"] .ipr-paper{width:76%}.bi-ad[class*=" bi-k-"] .ipr-box{width:92%}}
@container (min-aspect-ratio:13/10){.bi-ad[class*=" bi-k-"] .ipr-paper{width:40%}.bi-ad[class*=" bi-k-"] .ipr-box{width:54%}}
/* 17 product line */
.bi-ad[class*=" bi-k-"] .k.tpd{flex-direction:row;gap:calc(var(--u)*3);border:calc(var(--u)*1.6) solid #111}
.bi-ad[class*=" bi-k-"] .tpd-ph{position:relative;flex:1.15;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .tpd-t{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .tpd-b{font-size:calc(var(--u)*5.4);letter-spacing:0}.bi-ad[class*=" bi-k-"] .tpd-body{max-width:56%}
@container (max-aspect-ratio:9/10){.bi-ad[class*=" bi-k-"] .k.tpd{flex-direction:column-reverse}.bi-ad[class*=" bi-k-"] .tpd-ph{flex:1.3}}
/* 18 product screen */
.bi-ad[class*=" bi-k-"] .pa-ph{top:30%}
.bi-ad[class*=" bi-k-"] .pa-t{font-size:calc(var(--u)*7.2);letter-spacing:-.03em}
.bi-ad[class*=" bi-k-"] .pa-v{writing-mode:vertical-rl;letter-spacing:.06em}
.bi-ad[class*=" bi-k-"] .k.pa .k-r.e .pa-v{rotate:180deg}
/* 19 product hero */
.bi-ad[class*=" bi-k-"] .ph-sh{background:linear-gradient(180deg,rgba(0,0,0,.55),transparent 40%,transparent 70%,rgba(0,0,0,.5))}
.bi-ad[class*=" bi-k-"] .phx-hr{width:calc(var(--u)*4)}
.bi-ad[class*=" bi-k-"] .phx-t{font-size:calc(var(--u)*9);letter-spacing:-.02em;margin-top:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .phx-q{align-items:center}
/* 20 event bill */
.bi-ad[class*=" bi-k-"] .bs{border:calc(var(--u)*3) solid #0b0b0b;padding:calc(var(--u)*2.4);gap:calc(var(--u)*1.4)}
.bi-ad[class*=" bi-k-"] .bs-t{font-size:min(calc(var(--u)*11),10.4cqw);font-weight:800;letter-spacing:-.05em;line-height:.84}
.bi-ad[class*=" bi-k-"] .bs-d{justify-content:flex-start;gap:calc(var(--u)*4)}.bi-ad[class*=" bi-k-"] .bs-d p:nth-child(2){margin-left:auto}
.bi-ad[class*=" bi-k-"] .bs-g{display:flex;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .kbs-dots{position:relative;width:28%}
.bi-ad[class*=" bi-k-"] .kbs-dots i{position:absolute;width:calc(var(--u)*4.4);aspect-ratio:1;border-radius:50%;background:currentColor}
.bi-ad[class*=" bi-k-"] .kbs-dots .d0{left:30%;top:2%}.bi-ad[class*=" bi-k-"] .kbs-dots .d1{left:30%;top:22%}.bi-ad[class*=" bi-k-"] .kbs-dots .d2{right:-180%;top:34%}.bi-ad[class*=" bi-k-"] .kbs-dots .d3{right:-200%;top:34%}.bi-ad[class*=" bi-k-"] .kbs-dots .d4{right:-190%;top:62%}
.bi-ad[class*=" bi-k-"] .bs-s{flex:1;display:flex;flex-direction:column;gap:calc(var(--u)*2.4);padding-top:calc(var(--u)*1)}
.bi-ad[class*=" bi-k-"] .bs-s .k-r{justify-content:flex-start;gap:calc(var(--u)*3)}.bi-ad[class*=" bi-k-"] .bs-sn{max-width:62%;line-height:1.05}
/* 21 halftone dates */
.bi-ad[class*=" bi-k-"] .hd{padding:calc(var(--m)*1.4)}
.bi-ad[class*=" bi-k-"] .hd-p{position:relative;flex:1;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .hd-dot{position:absolute;inset:0;z-index:2;background:radial-gradient(circle,transparent 38%,rgba(20,20,20,.32) 40%) 0 0/max(4px,calc(var(--u)*.9)) max(4px,calc(var(--u)*.9))}
.bi-ad[class*=" bi-k-"] .hd-t{position:absolute;inset:0;z-index:3;padding:calc(var(--u)*1.4);display:flex;flex-direction:column;gap:calc(var(--u)*.4)}
.bi-ad[class*=" bi-k-"] .hd-h{font-size:min(calc(var(--u)*10),12cqw);letter-spacing:-.05em;line-height:.92;margin-bottom:calc(var(--u)*1.6)}
.bi-ad[class*=" bi-k-"] .hd-t .t3{line-height:.98;letter-spacing:-.02em}
.bi-ad[class*=" bi-k-"] .hd-d{font-size:min(calc(var(--u)*10.4),11.6cqw);letter-spacing:-.05em;line-height:.92;margin-top:calc(var(--u)*1.4)}
/* 22 affirmation */
.bi-ad[class*=" bi-k-"] .af{gap:calc(var(--u)*1.2);justify-content:space-between;overflow:hidden}
.bi-ad[class*=" bi-k-"] .af-w{font-size:min(17cqw,13cqh);text-align:center;line-height:.8;letter-spacing:-.04em;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .af-top{margin-top:-.42em}.bi-ad[class*=" bi-k-"] .af-bot{margin-bottom:-.5em}
.bi-ad[class*=" bi-k-"] .af-f{align-items:center}.bi-ad[class*=" bi-k-"] .af-fo{font-size:min(15cqw,10cqh);position:relative;letter-spacing:-.04em}
.bi-ad[class*=" bi-k-"] .af-sw{position:absolute;left:30%;top:-10%;width:42%}
.bi-ad[class*=" bi-k-"] .af-m span{text-align:center!important}.bi-ad[class*=" bi-k-"] .af-m span:first-child{text-align:left!important}.bi-ad[class*=" bi-k-"] .af-m span:last-child{text-align:right!important}
.bi-ad[class*=" bi-k-"] .af-x{font-size:min(14cqw,10cqh);letter-spacing:-.03em}
`;
