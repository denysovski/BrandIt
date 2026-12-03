// BrandIt: "From my templates", fourth set, part 2 (designs 22–42).
import { esc, lines, img, list, R, P, rows, mk, ph, hr, qr, lk, DK, LT, OB } from './kit11.js?v=50';

const S = '.bi-ad[class*=" bi-k-"]';
const css = (s) => s.replace(/&/g, S).replace(/,(?=\.[a-z])/g, ',' + S + ' ');
const DIAG = (c = '') => `<svg class="k-sym ${c}" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 4l12 12M16 6v10H6"/></svg>`;
const TICK = '<svg class="k-sym nb-ok" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#2f80ff"/><path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
const SOC = '<span class="nb-soc"><i>X</i><i>in</i><i>◆</i></span>';

export const more14bTemplates = [
  // 22 · a gym card in black: a photo on top, three wide words set in steps, small notes and the mark
  { id: 'k-sweat-card', name: 'Every drop', cat: 'Sport', look: lk('#0c0c0c', '#ffffff', '#ffffff', 'wide', 'grotesk'), art: DK,
    fields: { a: 'EVERY', b: 'SINGLE', c: 'DROP', d: 'OF', e: 'SWEAT', note: 'Magnesium for every\nhard session.', side: 'MADE FOR\nMOMENTUM' },
    html: (f, im, b) => `<div class="k n22">${ph(im, 'n22-p', 'grey')}<div class="k-r">${P(f.a, 'dsp n22-w')}${P(f.b, 'dsp n22-w')}</div><div class="k-r m">${P(f.note, 't0 mu')}${P(f.c, 'dsp n22-w')}${P(f.d, 'dsp n22-w')}</div>${P(f.e, 'dsp n22-w')}<div class="k-g"></div><div class="k-r e">${P(f.side, 't1 b')}${mk(b, 'n22-mk')}</div></div>` },

  // 23 · a rust card with one wordmark in the middle and small labels around it
  { id: 'k-edge-word', name: 'Wordmark on rust', cat: 'Brand identity', look: lk('#8c3a20', '#f4e6dc', '#f4e6dc', 'grotesk', 'grotesk'),
    fields: { top: '[ WHO ARE WE ]', word: 'EDGE®', sub: 'Marketing agency', l: 'Since 2019', r: 'Prague · Berlin' },
    html: (f) => `<div class="k n23">${P(f.top, 't0 cn')}<div class="k-g"></div>${P(f.word, 'n23-w cn')}${P(f.sub, 't0 cn mu')}<div class="k-g"></div><div class="k-r">${P(f.l, 't0')}${P(f.r, 't0 rt')}</div></div>` },

  // 24 · a pale card: an object in the middle with WHY on the left and US on the right, a short note below
  { id: 'k-why-us', name: 'Why us', cat: 'Editorial', look: lk('#ece9e3', '#1a1a1a', '#1a1a1a', 'grotesk', 'grotesk'), art: OB,
    fields: { a: 'WHY', b: 'US', note: 'Choose edge — where every idea\nbecomes a visible result.' },
    html: (f, im) => `<div class="k n24"><div class="k-g"></div><div class="n24-m">${P(f.a, 'n24-w')}${ph(im, 'n24-p')}${P(f.b, 'n24-w')}</div><div class="k-g"></div>${P(f.note, 't0 cn')}</div>` },

  // 25 · a figure in orange light: a mark, Get started, three huge words in steps and a line at the foot
  { id: 'k-build-future', name: 'Build your future', cat: 'Bold photo', look: lk('#e2501a', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { cta: 'Get started', a: 'BUILD', b: 'YOUR', c: 'FUTURE', foot: 'From startups to enterprises,\nwe create technology that moves businesses forward.' },
    html: (f, im, b) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(226,80,26,.35),rgba(0,0,0,.05) 40%,rgba(0,0,0,.55))"></div><div class="k n25"><div class="k-r m">${mk(b, 'n25-mk')}<div class="k-r m n25-cta">${P(f.cta, 't1')}${DIAG('n25-ar')}</div></div><div class="k-g"></div>${P(f.a, 'dsp n25-w')}${P(f.b, 'dsp n25-w n25-in')}${P(f.c, 'dsp n25-w n25-in2')}<div class="k-g"></div>${P(f.foot, 't1 cn')}</div>` },

  // 26 · a white sheet framed by a photo: a two-line heading, one word on the right, a paragraph and a cut-out
  { id: 'k-framed-note', name: 'Framed note', cat: 'Editorial', look: lk('#ffffff', '#151515', '#151515', 'tight', 'grotesk'), art: OB, slots: ['Cut-out'],
    fields: { head: 'Analysis of the', word: 'target audience', side: 'Telegram channel\n@north_design', body: 'Your audience is not an abstract “people from the internet”. It is real visitors of your site who are potential buyers of your product or service.', body2: 'How to run the analysis — read it in the channel.', foot: 'Telegram channel\n@north_design', year: '2026' },
    html: (f, im, b, c, ims = []) => `${img(im, '')}<div class="k n26"><div class="n26-s"><div class="k-r">${P(f.head, 'n26-h')}${P(f.side, 't0 rt')}</div>${P(f.word, 'n26-w rt')}<div class="n26-b">${P(f.body, 't0')}${P(f.body2, 't0 b')}</div><div class="k-g"></div><div class="k-r e n26-ft">${P(f.foot, 't0')}${P(f.year, 't0')}</div>${ph(ims[0] || im, 'n26-cut')}</div></div>` },

  // 27 · a white poster: three tiny columns, one huge word, and a photo filling the lower half
  { id: 'k-word-photo-half', name: 'Word over photo', cat: 'Swiss', look: lk('#f4f4f2', '#0d0d0d', '#0d0d0d', 'condensed', 'grotesk'), art: OB,
    fields: { a: 'Studio North — a magazine for slow days. We write about the things that last longer than a season.', b: 'Issue 12\nSpring 2026', c: 'Printed in Prague\n120 pages', word: 'NOW' },
    html: (f, im) => `<div class="k n27"><div class="n27-c">${P(f.a, 't0')}${P(f.b, 't0')}${P(f.c, 't0 rt')}</div>${P(f.word, 'dsp up cn n27-w')}${ph(im, 'n27-p')}</div>` },

  // 28 · a profile card on a soft blue blur: a tagline, the mark, the name with a tick, a short bio and the numbers
  { id: 'k-profile-dark', name: 'Profile card', cat: 'Brand identity', look: lk('#0a0d18', '#ffffff', '#2f80ff', 'grotesk', 'grotesk'),
    fields: { tag: 'SHAPING ICONIC ●● BRAND IMAGES.', name: 'North Studio', handle: '@northstudio', bio: 'Shaping iconic brand images.\nLogo & Brand ● Since 2021', stats: '188 Following    119 Followers', link: 'bento.me/north' },
    html: (f, im, b) => `<i class="n28-bg"></i><div class="k n28"><div class="n28-c"><div class="n28-t">${P(f.tag, 't0 b cn')}</div><div class="n28-d"><div class="k-r e"><span class="n28-lg">${mk(b, '')}</span>${SOC}<span class="nb-fol">Follow</span></div><div class="k-r m n28-nm">${P(f.name, 't3 b')}${TICK}</div>${P(f.handle, 't0 mu')}${P(f.bio, 't0')}${P(f.stats, 't0')}${P(f.link, 't0 ac')}</div></div></div>` },

  // 29 · a profile card with a cover photo: the round logo over the edge, Follow, the name, bio, numbers and link
  { id: 'k-profile-cover', name: 'Profile with cover', cat: 'Brand identity', look: lk('#d9d9d9', '#111111', '#2f80ff', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Veloura', handle: '@veloura', bio: 'AI-powered SaaS platform that delivers smart automation services to help businesses streamline workflows and scale faster.', stats: '500 Following    221.7K Followers', link: 'veloura.com', top: 'Logo & Visual Design', mail: 'hello@veloura.com' },
    html: (f, im, b) => `<i class="n29-bg"></i><div class="k n29"><div class="k-r">${P(f.top, 't0 mu')}${P(f.mail, 't0 mu rt')}</div><div class="k-g"></div><div class="n29-c">${ph(im, 'n29-cv', 'grey')}<div class="n29-d"><div class="k-r e"><span class="n29-lg">${mk(b, '')}</span><div class="k-r m">${SOC}<span class="nb-fol">Follow</span></div></div><div class="k-r m n28-nm">${P(f.name, 't3 b')}${TICK}</div>${P(f.handle, 't0 mu')}${P(f.bio, 't0')}${P(f.stats, 't0')}${P(f.link, 't0 ac')}</div></div><div class="k-g"></div><div class="k-r">${P(f.top, 't0 mu')}${P(f.mail, 't0 mu rt')}</div></div>` },

  // 30 · a portrait with spec columns on both sides and a stencilled wordmark in the middle
  { id: 'k-spec-portrait', name: 'Spec portrait', cat: 'Fashion', look: lk('#2a3036', '#ffffff', '#ffffff', 'wide', 'grotesk', 'mono'), art: DK,
    fields: { l: 'ITEM:\nUNIT PRICE:\nQUANTITY:\nTOTAL:', lv: 'CLTH_W81\n$120\n200\n$24000', r: 'OUTBREAK\nCH 03 1\nSPEC. 0903', word: 'FRAGILE\nBASE', r2: 'CHROME ALLOY\nCH 03 1\nSPEC. 0903', ed: 'LIMITED EDITION\nFIRST DROP' },
    html: (f, im) => `${img(im, '')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.35))"></div><div class="k n30"><div class="k-g"></div><div class="k-r m"><div class="k-r">${P(f.l, 'mono n30-s')}${P(f.lv, 'mono n30-s')}</div>${P(f.word, 'dsp up cn n30-w')}<div class="k-r">${P(f.r, 'mono n30-s')}${P(f.r2, 'mono n30-s')}</div></div>${P(f.ed, 'mono n30-s')}<div class="k-g"></div></div>` },

  // 31 · a portrait on grey: a big two-word title, the second word light, and a diagonal tape band over the corner
  { id: 'k-spotlight-tape', name: 'Spotlight tape', cat: 'Bold photo', look: lk('#3a3a3a', '#ffffff', '#e9e46a', 'wide', 'grotesk'), art: DK,
    fields: { a: 'CLIENT', b: 'SPOTLIGHT', tape: 'NEW CASE STUDY · NEW CASE STUDY · NEW CASE STUDY · NEW CASE STUDY', foot: 'north.studio', small: 'How a small brand\nturned into a story.' },
    html: (f, im) => `${img(im, 'grey')}<div class="k-sh" style="background:linear-gradient(180deg,rgba(0,0,0,.45),rgba(0,0,0,0) 40%,rgba(0,0,0,.4))"></div><div class="k n31"><p class="dsp cn n31-h">${esc(f.a)}<br><span class="n31-l">${esc(f.b)}</span></p><div class="k-g"></div><div class="k-r e">${P(f.small, 't0')}${P(f.foot, 't0 rt')}</div></div><p class="n31-tape">${esc(f.tape)}</p>` },

  // 32 · a dark card: an uppercase line with two small photos set into the words like pills
  { id: 'k-inline-photos', name: 'Photos in the line', cat: 'Professional', look: lk('#232323', '#f2f2f2', '#f2f2f2', 'wide', 'grotesk'), art: LT, slots: ['Pill 2'],
    fields: { a: 'LET YOUR', b: 'BRAND', c: 'STORY', d: 'TAKE CENTER', e: 'STAGE', top: 'BRAND STRATEGY', foot: 'north.studio' },
    html: (f, im, b, c, ims = []) => `<div class="k n32">${P(f.top, 't0 mu')}<div class="k-g"></div>${P(f.a, 'dsp cn n32-w')}<div class="n32-r">${P(f.b, 'dsp n32-w')}${ph(im, 'n32-p', 'grey')}${P(f.c, 'dsp n32-w')}</div>${P(f.d, 'dsp cn n32-w')}<div class="n32-r">${P(f.e, 'dsp n32-w')}${ph(ims[0] || im, 'n32-p', 'grey')}</div><div class="k-g"></div>${P(f.foot, 't0 rt mu')}</div>` },

  // 33 · a black services invoice: the studio in brackets, a big Services title, the table and a big #001
  { id: 'k-services-invoice', name: 'Services invoice', cat: 'Documents', look: lk('#000000', '#ffffff', '#ffffff', 'tight', 'tight', 'mono'),
    fields: { head: '[North Studio] Invoice', a: '[15th July 2026]\n[Client Name]', b: '[Due Date] N/A', title: 'Services', items: 'Project Item #1 · 1 · $2000 · $2000\nProject Item #2 · 1 · $1500 · $1500\nProject Item #3 · 2 · $400 · $800', tot: 'Subtotal · $4300\nTaxes · $0.00\nTotal Price · $4300', num: '#001', pay: 'Payment\n[Bank Transfer]\nCZ65 0800 0000 1920', terms: 'Terms &\nConditions', tt: 'Payment within 14 days. Late payments add 2% per month. All work stays the property of the studio until paid.' },
    html: (f) => `<div class="k n33"><div class="k-g"></div>${P(f.head, 'n33-h')}<div class="k-r">${P(f.a, 't0 b')}${P(f.b, 't0 b rt')}</div>${P(f.title, 'n33-t')}${rows(f.items, 4, 't0 ln')}${rows(f.tot, 2, 't0 n33-tot')}${P(f.num, 'n33-t')}<div class="k-r">${P(f.pay, 't0')}${P(f.terms, 't0 b rt')}${P(f.tt, 't0 n33-tt')}</div><div class="k-g"></div></div>` },

  // 34 · a black poster: two big words set in steps and two violet gradient bars that make a shape
  { id: 'k-gradient-bars', name: 'Gradient bars', cat: 'Gradient', look: lk('#000000', '#ffffff', '#6a4cff', 'grotesk', 'grotesk', 'mono', '#7b5cff', '#1b1240'),
    fields: { a: 'Fast', b: 'Order', note: 'Lightning fast order\nwith our top notch\nliquidity providers', brand: 'Solitone', site: 'solitone.com' },
    html: (f) => `<div class="k n34">${P(f.a, 'n34-w')}<div class="k-r">${'<span></span>'}${P(f.b, 'n34-w')}</div><div class="k-r">${'<span></span>'}${P(f.note, 't0 n34-n')}</div><div class="n34-bars"><i class="n34-l"></i><i class="n34-r"></i></div><div class="k-r e">${P('⚡ ' + f.brand, 't2 b')}${P(f.site, 't0')}</div></div>` },

  // 35 · a white invoice in the middle of the dark, blue light coming from both sides and four blue words in the corners
  { id: 'k-glow-invoice', name: 'Invoice in the light', cat: 'Documents', look: lk('#000000', '#1b4dff', '#1b4dff', 'condensed', 'grotesk', 'mono'),
    fields: { a: 'Free', b: 'Centered', c: 'Invoice', d: 'Template', co: 'North Inc.\nCode: 123456789\nTax ID: CZ1000123456789\nRiver St. 22, Prague', items: 'Hourly design services · 10 · $80 · $800\nHourly development · 5 · $80 · $400', tot: 'Subtotal · $1200\nTax 0% · $0\nTotal · $1200', foot: 'hello@north.app · +420 777 123 456' },
    html: (f, im, b) => `<i class="n35-glow"></i><div class="k n35"><div class="k-r">${P(f.a, 'dsp n35-c')}${P(f.b, 'dsp n35-c rt')}</div><div class="k-g n35-m"><div class="n35-p"><span class="n35-mk">${mk(b, '')}</span>${P(f.co, 't0 cn')}${rows(f.items, 4, 't0 ln n35-tb')}${rows(f.tot, 2, 't0 n35-tot')}<div class="k-g"></div>${P(f.foot, 't0 cn mu')}</div></div><div class="k-r e">${P(f.c, 'dsp n35-c')}${P(f.d, 'dsp n35-c rt')}</div></div>` },

  // 36 · a logistics poster: a title, the mark, a wordmark and a landscape cut by a big N shape
  { id: 'k-n-cut', name: 'Letter cut photo', cat: 'Professional', look: lk('#0b0b0b', '#ffffff', '#e3231b', 'grotesk', 'grotesk'), art: OB,
    fields: { label: 'LOGISTICS\nNETWORK', head: 'Smart Logistics\nNetwork', word: 'NEXCUBE.' },
    html: (f, im, b) => `<div class="k n36"><div class="k-r">${P(f.label, 't0')}${P(f.head, 'n36-h rt')}</div><div class="k-g"></div><div class="k-r m">${mk(b, 'n36-mk')}${P(f.word, 't1 b')}<i class="n36-sq"></i></div><div class="k-g"></div>${ph(im, 'n36-p')}</div>` },

  // 37 · a black lab card: a blue dot and a four-line insight, small labels at the foot
  { id: 'k-lab-insight', name: 'Lab insight', cat: 'Data & stats', look: lk('#0c0c0c', '#ffffff', '#2f80ff', 'grotesk', 'grotesk'),
    fields: { n: '01', head: 'From Data\nto Actionable\nMolecular\nInsights', a: 'LEARN MORE', b: 'NORTHLAB.COM' },
    html: (f) => `<div class="k n37">${P(f.n, 't0 mu')}<p class="n37-h"><i class="n37-dot"></i>${lines(f.head)}</p><div class="k-g"></div><div class="k-r">${P(f.a, 't0')}${P(f.b, 't0 rt')}</div></div>` },

  // 38 · a black lab list: three short points, each led by a small blue pill
  { id: 'k-lab-list', name: 'Lab points', cat: 'Professional', look: lk('#0c0c0c', '#ffffff', '#2f80ff', 'grotesk', 'grotesk'),
    fields: { n: '02', items: 'Accurate testing supported by controlled workflows and consistent laboratory standards.\nValidated methods and advanced technologies ensure reliable and repeatable results.\nBuilt to deliver precision, efficiency and confidence across every analysis.', a: 'LEARN MORE', b: 'NORTHLAB.COM' },
    html: (f) => `<div class="k n38">${P(f.n, 't0 mu')}<div class="k-g"></div><p class="n38-l">${list(f.items).map((x) => `<span><i></i>${esc(x)}</span>`).join('')}</p><div class="k-g"></div><div class="k-r">${P(f.a, 't0')}${P(f.b, 't0 rt')}</div></div>` },

  // 39 · a serum: a photo on one side, a black panel with the name, a subtitle and two columns of text
  { id: 'k-serum-spec', name: 'Serum sheet', cat: 'Fashion', look: lk('#000000', '#ffffff', '#3a7bff', 'grotesk', 'grotesk'), art: DK,
    fields: { name: 'Blue Therapy', sub: 'ACCELERATED SERUM', a: 'A concentrated serum built around marine extracts. It calms, repairs and restores the skin barrier overnight.', b: 'Apply two drops each evening on clean skin. Suitable for every skin type. 30 ml, made in France.', brand: 'NORTHERM', foot: 'Advanced repairing care inspired by the ocean.' },
    html: (f, im) => `<div class="k n39">${ph(im, 'n39-p')}<div class="n39-d">${P(f.name, 'n39-t')}${P(f.sub, 't0 b')}<div class="k-g"></div><div class="n39-cols">${P(f.a, 't0')}${P(f.b, 't0')}</div><div class="k-g"></div><div class="k-r e">${P(f.brand, 't1 b')}${P(f.foot, 't0 rt n39-f')}</div></div></div>` },

  // 40 · huge light words cascading down a blue gradient, each with a tiny number, the brand in a corner
  { id: 'k-word-cascade', name: 'Numbered cascade', cat: 'Gradient', look: lk('#071a4a', '#cfe0ff', '#cfe0ff', 'tight', 'grotesk', 'mono', '#2f6bff', '#020b22'),
    fields: { a: 'The', b: 'healing', c: 'power', d: 'of', e: 'life', g: 'plankton', brand: 'NORTHERM', sub: 'Blue Therapy\nAccelerated serum' },
    html: (f) => `<i class="n40-bg"></i><div class="k n40">${[['a', 1, ''], ['b', 2, 'rt'], ['c', 3, ''], ['d', 0, 'rt n40-up'], ['e', 4, ''], ['g', 5, 'rt']].map(([k, n, c]) => `<p class="n40-w ${c}">${esc(f[k])}${n ? `<sup>(0${n})</sup>` : ''}</p>`).join('')}<div class="k-g"></div><div class="k-r e"><span></span><div class="k-c">${P(f.brand, 't1 b rt')}${P(f.sub, 't0 rt')}</div></div></div>` },

  // 41 · tiles of photos and numbers: a headline tile, a big 20+, a percentage, a circle and a statement
  { id: 'k-energy-tiles', name: 'Energy tiles', cat: 'Data & stats', look: lk('#000000', '#ffffff', '#6fc3ff', 'grotesk', 'grotesk'), art: DK, slots: ['Tile 2', 'Tile 3'],
    fields: { head: 'Clean energy,\nsmarter cities', n: '20+', nb: 'Lower lifetime cost, faster rollout and measurable carbon reductions.', p: '85%', claim: 'Built for reliability\nin every environment.', c: 'Generate.\nStore.\nOptimize.', brand: 'Vertis' },
    html: (f, im, b, c, ims = []) => `<div class="k n41"><div class="n41-g"><div class="n41-t n41-a">${img(im, '')}${P(f.head, 't2 n41-ov')}${P('∴ ' + f.brand, 't2 b n41-br')}</div><div class="n41-t n41-n">${P(f.n, 'n41-big')}${P(f.nb, 't0 up')}</div><div class="n41-t n41-b">${img(ims[0] || im, 'grey')}${P(f.claim, 't1 n41-ov')}</div><div class="n41-t n41-p">${P(f.p, 'n41-mid')}</div><div class="n41-t n41-c"><i class="n41-ring"></i>${P(f.c, 't1')}</div><div class="n41-t n41-d">${img(ims[1] || im, '')}</div></div></div>` },

  // 42 · a portrait in black and white with a single line of spaced words across the middle
  { id: 'k-word-line', name: 'Word line', cat: 'Bold photo', look: lk('#2c2c2c', '#ffffff', '#ffffff', 'grotesk', 'grotesk'), art: DK,
    fields: { line: 'EXCELLENCE IS A HABIT THAT REQUIRES EFFORT EVERYWHERE' },
    html: (f, im) => `${img(im, 'grey')}<div class="k n42"><div class="k-g"></div><p class="n42-l">${String(f.line).split(/\s+/).filter(Boolean).map((w) => `<span>${esc(w)}</span>`).join('')}</p><div class="k-g"></div></div>` },
];

export const more14bCss = css(`
& .nb-ok{width:min(3.6cqw,2.7cqh);height:auto}
& .nb-soc{display:flex;gap:calc(var(--u)*1.2);font-size:min(2.2cqw,1.6cqh);font-weight:700;margin-left:auto}
& .nb-soc i{font-style:normal}
& .nb-fol{display:inline-block;padding:.5em 1.4em;border-radius:99px;background:currentColor;font-size:min(2.2cqw,1.6cqh);font-weight:600;margin-left:calc(var(--u)*1.6)}
& .n22{gap:calc(var(--u)*.6)}
& .n22-p{flex:0 0 44%;margin:calc(var(--m)*-1) calc(var(--m)*-1) calc(var(--u)*2)}
& .n22-w{font-size:min(8.6cqw,6.4cqh);font-weight:700;letter-spacing:-.05em;line-height:.86}
& .n22-mk{font-size:min(5cqw,3.6cqh)}
& .n23-w{font-size:min(14cqw,10cqh);font-weight:400;letter-spacing:-.04em;line-height:1}
& .n24-m{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*2)}
& .n24-w{font-size:min(6cqw,4.4cqh);font-weight:500;letter-spacing:.02em}
& .n24-p{width:min(44cqw,32cqh);aspect-ratio:3/4;flex:none;border-radius:calc(var(--u)*1)}
& .n25-mk{font-size:min(6cqw,4.4cqh)}
& .n25-cta{gap:calc(var(--u)*1);margin-left:auto}
& .n25-ar{width:min(4cqw,3cqh);height:auto}
& .n25-w{font-size:min(15.5cqw,11cqh);font-weight:700;letter-spacing:-.02em;line-height:.88;color:#fff}
& .n25-in{margin-left:22%}
& .n25-in2{margin-left:9%}
& .n26{padding:min(7cqw,5.4cqh)}
& .n26-s{flex:1;background:#fff;color:#151515;padding:min(6cqw,4.4cqh);display:flex;flex-direction:column;gap:calc(var(--u)*1.8);position:relative;overflow:hidden;min-height:0}
& .n26-h{font-size:min(7.4cqw,5.4cqh);font-weight:400;letter-spacing:-.05em;line-height:.9;max-width:60%}
& .n26-w{font-size:min(7.4cqw,5.4cqh);font-weight:400;letter-spacing:-.05em;line-height:.9}
& .n26-b{max-width:50%;display:flex;flex-direction:column;gap:calc(var(--u)*1.4);margin-top:calc(var(--u)*2)}
& .n26-cut{position:absolute;right:-4%;bottom:-2%;width:46%;height:58%;border-radius:40% 40% 0 0}
& .n27{gap:calc(var(--u)*1)}
& .n27-c{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:calc(var(--u)*2)}
& .n27-w{font-size:min(44cqw,30cqh);line-height:.78;letter-spacing:-.02em;margin:calc(var(--u)*2) 0 calc(var(--u)*-3);position:relative;z-index:2}
& .n27-p{flex:1;min-height:0;margin:0 calc(var(--m)*-.5) calc(var(--m)*-.5)}
& .n28-bg{position:absolute;inset:0;z-index:1;background:radial-gradient(60% 50% at 0% 70%,#c9d6ff,transparent 70%),radial-gradient(40% 60% at 100% 40%,#3a5cff,transparent 70%),#05060c;filter:blur(calc(var(--u)*1))}
& .n28{justify-content:center;align-items:center}
& .n28-c{width:min(84cqw,66cqh);border-radius:calc(var(--u)*3);overflow:hidden;box-shadow:0 calc(var(--u)*4) calc(var(--u)*8) rgba(0,0,0,.5)}
& .n28-t{background:#f3f3f3;color:#111;padding:calc(var(--u)*6) calc(var(--u)*3)}
& .n28-d{background:#0b0b0b;color:#fff;padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .n28-lg{display:grid;place-items:center;width:min(12cqw,9cqh);aspect-ratio:1;border-radius:calc(var(--u)*1.8);background:#fff;color:#111;margin-top:calc(var(--u)*-7.5);border:max(2px,calc(var(--u)*.4)) solid #0b0b0b;font-size:min(4.4cqw,3.2cqh)}
& .n28-d .nb-fol{background:#fff;color:#111}
& .n28-nm{justify-content:flex-start;gap:calc(var(--u)*1)}
& .n29-bg{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,#f2f2f2,#bdbdbd)}
& .n29-c{align-self:center;width:min(84cqw,66cqh);border-radius:calc(var(--u)*3.4);overflow:hidden;background:#fff;color:#111;box-shadow:0 calc(var(--u)*4) calc(var(--u)*8) rgba(0,0,0,.25)}
& .n29-cv{height:min(30cqw,22cqh)}
& .n29-d{padding:calc(var(--u)*2.6);display:flex;flex-direction:column;gap:calc(var(--u)*1)}
& .n29-lg{display:grid;place-items:center;width:min(14cqw,10.5cqh);aspect-ratio:1;border-radius:50%;background:#111;color:#fff;margin-top:calc(var(--u)*-8);border:max(2px,calc(var(--u)*.5)) solid #fff;font-size:min(4.4cqw,3.2cqh)}
& .n29-d .nb-fol{background:#111;color:#fff}
& .n30-s{font-size:min(2cqw,1.5cqh);line-height:1.35;color:#fff;text-transform:uppercase}
& .n30-w{font-size:min(6cqw,4.4cqh);font-weight:800;line-height:.9;color:#fff}
& .n31-h{font-size:min(10cqw,7cqh);font-weight:700;line-height:.9;letter-spacing:-.02em;color:#fff;margin-top:12%}
& .n31-l{font-weight:300}
& .n31-tape{position:absolute;z-index:6;left:-20%;right:-20%;top:76%;rotate:-14deg;margin:0;padding:.55em 0;background:var(--accent);color:#111;font-family:var(--ftv);font-weight:700;font-size:min(2.4cqw,1.8cqh);letter-spacing:.06em;white-space:nowrap;overflow:hidden;text-align:center}
& .n32{text-align:center}
& .n32-w{font-size:min(7.6cqw,5.6cqh);font-weight:700;line-height:1;letter-spacing:-.02em}
& .n32-r{display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*1.6);margin:calc(var(--u)*.6) 0}
& .n32-p{width:min(14cqw,10cqh);height:min(6.6cqw,4.8cqh);border-radius:99px;flex:none}
& .n33{gap:calc(var(--u)*1.6);padding-left:16%;padding-right:16%}
& .n33-h{font-size:min(4.4cqw,3.2cqh);font-weight:700;letter-spacing:-.02em}
& .n33-t{font-size:min(7.4cqw,5.4cqh);font-weight:700;letter-spacing:-.03em;line-height:1}
& .n33-tot{max-width:46%;align-self:flex-end}
& .n33-tt{max-width:40%}
& .n34{gap:0}
& .n34-w{font-size:min(17cqw,12cqh);font-weight:500;letter-spacing:-.05em;line-height:.9}
& .n34-n{max-width:36%;margin-top:calc(var(--u)*1)}
& .n34-bars{flex:1;min-height:0;position:relative;margin:calc(var(--u)*3) 0}
& .n34-bars i{position:absolute;bottom:0;width:38%;background:linear-gradient(180deg,var(--g1),var(--g2))}
& .n34-l{left:0;top:30%}
& .n34-r{right:0;top:0;height:auto}
& .n34-r{top:12%;bottom:22%!important}
& .n35-glow{position:absolute;inset:0;z-index:1;background:radial-gradient(40% 30% at 0% 50%,#3b6dff,transparent 70%),radial-gradient(40% 30% at 100% 50%,#3b6dff,transparent 70%),conic-gradient(from 90deg at 0% 50%,transparent 60deg,rgba(80,130,255,.55) 90deg,transparent 120deg),conic-gradient(from 270deg at 100% 50%,transparent 60deg,rgba(80,130,255,.55) 90deg,transparent 120deg),#000}
& .n35-c{font-size:min(9cqw,6.4cqh);line-height:.9;color:var(--accent)}
& .n35-m{display:flex;align-items:center;justify-content:center}
& .n35-p{width:min(64cqw,46cqh);height:94%;background:#fff;color:#111;padding:calc(var(--u)*3);display:flex;flex-direction:column;gap:calc(var(--u)*2);box-shadow:0 0 calc(var(--u)*6) rgba(80,130,255,.5)}
& .n35-mk{align-self:center;font-size:min(4cqw,3cqh)}
& .n35-tot{max-width:52%;align-self:flex-end}
& .n36-h{font-size:min(5.4cqw,4cqh);line-height:1.05;letter-spacing:-.02em}
& .n36-mk{font-size:min(9cqw,6.6cqh)}
& .n36-sq{display:block;width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);background:var(--accent)}
& .n36-p{flex:0 0 52%;margin:0 calc(var(--m)*-1) calc(var(--m)*-1);clip-path:polygon(0 0,32% 0,100% 62%,100% 100%,68% 100%,0 38%)}
& .n37-h{font-size:min(7cqw,5.2cqh);font-weight:500;letter-spacing:-.03em;line-height:1;margin-top:calc(var(--u)*3)}
& .n37-dot{display:inline-block;width:.62em;height:.62em;border-radius:50%;background:var(--accent);margin-right:.18em;vertical-align:.02em}
& .n38-l{display:grid;gap:calc(var(--u)*3);font-size:min(3.6cqw,2.7cqh);line-height:1.25}
& .n38-l span{display:grid;grid-template-columns:auto 1fr;gap:calc(var(--u)*2);align-items:start}
& .n38-l i{display:block;width:calc(var(--u)*5);height:calc(var(--u)*2.4);border-radius:99px;background:var(--accent);margin-top:.15em}
& .n39{flex-direction:row;padding:0;gap:0}
& .n39-p{flex:0 0 50%}
& .n39-d{flex:1;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*1.2);min-width:0}
& .n39-t{font-size:min(6cqw,4.4cqh);font-weight:500;letter-spacing:-.03em;line-height:1}
& .n39-cols{display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*2)}
& .n39-f{max-width:55%}
& .n40-bg{position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,var(--g2),var(--g1) 45%,#0a1530 100%);}
& .n40{gap:0}
& .n40-w{font-size:min(20cqw,14cqh);font-weight:300;letter-spacing:-.06em;line-height:.86;color:var(--ink)}
& .n40-w sup{font-size:.1em;letter-spacing:0;vertical-align:1.4em;margin-left:.3em;font-family:var(--fmv)}
& .n40-up{margin-top:-.86em;align-self:flex-end;width:fit-content}
& .n26-ft{justify-content:flex-start;gap:calc(var(--u)*3)}
& .n41-g{flex:1;display:grid;grid-template-columns:1.3fr 1fr 1fr;grid-template-rows:1.2fr 1fr 1fr;gap:calc(var(--u)*1.2);min-height:0}
& .n41-t{position:relative;overflow:hidden;border-radius:calc(var(--u)*1);padding:calc(var(--u)*1.8);display:flex;flex-direction:column;justify-content:space-between;background:#0d1a2c}
& .n41-a{grid-column:span 2}
& .n41-n{background:linear-gradient(180deg,#1d6fff,#0b2b7a)}
& .n41-b{grid-row:span 2}
& .n41-p{background:linear-gradient(180deg,#9fd8ff,#2a7bd8);color:#0b1a3a}
& .n41-c{grid-row:span 2;background:#06121f;align-items:center;justify-content:center;text-align:center}
& .n41-ov{position:relative;z-index:3;color:#fff}
& .n41-br{position:relative;z-index:3;color:#fff;align-self:flex-end}
& .n41-big{font-size:min(8cqw,6cqh);letter-spacing:-.04em;line-height:.9}
& .n41-mid{font-size:min(7cqw,5cqh);letter-spacing:-.04em;margin-left:auto}
& .n41-ring{position:absolute;inset:12%;border-radius:50%;background:radial-gradient(circle,transparent 58%,#3aa0ff 62%,transparent 72%);z-index:0}
& .n41-c p{position:relative;z-index:2}
& .n42-l{display:flex;justify-content:space-between;gap:calc(var(--u)*1);font-size:min(2cqw,1.5cqh);letter-spacing:.06em;color:#fff}
`);
