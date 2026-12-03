// BrandIt: shared parts for the "From my templates" set (more11a/b/c). Every design there is a flow layout:
// rows and columns that grow and shrink with the format, so square, portrait, story and landscape all work.
import { esc, lines, img, L, logo } from './motion.js?v=50';
import { sym10 } from './more10.js?v=50';
export { esc, lines, img, L, logo, sym10 };

export const list = (s = '') => String(s).split(/\n/).filter((x) => x.trim() !== '');
export const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// one text block (each <p> is one layer in the editor)
export const P = (s, c = 't2', st = '') => `<p class="${c}"${st ? ` style="${st}"` : ''}>${lines(s)}</p>`;
// a table in one block: each line is a row, cells split by " · "
export const rows = (s, n = 3, c = '') => `<p class="k-rows c${n} ${c}">${list(s).map((r) => { const x = r.split(/\s*·\s*/); return R(n, (i) => `<span>${esc(x[i] || '')}</span>`); }).join('')}</p>`;
export const mk = (b, c = '', st = '') => `<p class="k-mk ${c}"${st ? ` style="${st}"` : ''}>${logo(b, b.name)}</p>`;
export const ph = (im, c = '', g = '', st = '') => `<div class="k-ph ${c}"${st ? ` style="${st}"` : ''}>${img(im, g)}</div>`;
export const bgp = (im, g = '', c = '') => `<div class="k-bg ${c}">${img(im, g)}</div>`;
export const hr = (c = '') => `<i class="k-hr ${c}" aria-hidden="true"></i>`;
export const bar = (c = '') => `<i class="k-bar ${c}" aria-hidden="true"></i>`;
export const sym = (k, c = '', st = '') => sym10(k, `k-sym ${c}`, st);
// a QR-like square of our own (decorative)
export const qr = (seed = 7, c = '') => {
  let s = seed * 9973, cells = '';
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const fin = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    const on = fin ? (x % 20 === 0 || y % 20 === 0 || x === 6 || y === 6 || x === 14 || y === 14 || (x > 1 && x < 5 && y > 1 && y < 5) || (x > 15 && x < 19 && y > 1 && y < 5) || (x > 1 && x < 5 && y > 15 && y < 19)) : rnd() > .52;
    if (on && !(fin && ((x === 6 && y > 6) || (y === 6 && x > 6) || (x === 14 && y > 6 && y < 14)))) cells += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg class="k-qr ${c}" viewBox="0 0 21 21" aria-hidden="true"><path d="${cells}" fill="currentColor"/></svg>`;
};
export const lk = (bg, ink, ac, fd = 'grotesk', ft = 'grotesk', fm = 'mono', g1, g2) => L(bg, ink, ac, g1 || ac, g2 || bg, fd, ft, fm);
export const DK = ['front', ['#111111', '#8a8a8a']], LT = ['front', ['#e8e6e2', '#3a3a3a']], OB = ['object', ['#ebe9e4', '#8a7a6a']];

export const kitCss = `
.bi-ad[class*=" bi-k-"] .k{position:absolute;inset:0;z-index:5;box-sizing:border-box;padding:var(--m);display:flex;flex-direction:column;gap:calc(var(--u)*2);font-family:var(--ftv);color:var(--ink)}
.bi-ad[class*=" bi-k-"] :where(.k p){margin:0;position:relative}
.bi-ad[class*=" bi-k-"] .k-r{display:flex;justify-content:space-between;align-items:flex-start;gap:calc(var(--u)*2)}
.bi-ad[class*=" bi-k-"] .k-r.e{align-items:flex-end}.bi-ad[class*=" bi-k-"] .k-r.m{align-items:center}
.bi-ad[class*=" bi-k-"] .k-c{display:flex;flex-direction:column;gap:calc(var(--u)*1.2);min-width:0}
.bi-ad[class*=" bi-k-"] .k-g{flex:1 1 0;min-height:0;position:relative}
.bi-ad[class*=" bi-k-"] .k-ph{position:relative;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .k-bg{position:absolute;inset:0;z-index:1;overflow:hidden;background:var(--g2)}
.bi-ad[class*=" bi-k-"] .k-sh{position:absolute;inset:0;z-index:2;pointer-events:none}
.bi-ad[class*=" bi-k-"] .t0{font-size:calc(var(--u)*1.25);line-height:1.3}
.bi-ad[class*=" bi-k-"] .t1{font-size:calc(var(--u)*1.5);line-height:1.3}
.bi-ad[class*=" bi-k-"] .t2{font-size:calc(var(--u)*1.95);line-height:1.28}
.bi-ad[class*=" bi-k-"] .t3{font-size:calc(var(--u)*2.6);line-height:1.2}
.bi-ad[class*=" bi-k-"] .t4{font-size:calc(var(--u)*3.6);line-height:1.12}
.bi-ad[class*=" bi-k-"] .t5{font-size:calc(var(--u)*5);line-height:1.04}
.bi-ad[class*=" bi-k-"] .up{text-transform:uppercase}
.bi-ad[class*=" bi-k-"] .dsp{font-family:var(--fdv);font-weight:600;letter-spacing:-.04em;line-height:.9}
.bi-ad[class*=" bi-k-"] .mono{font-family:var(--fmv);letter-spacing:0}
.bi-ad[class*=" bi-k-"] .b{font-weight:700}.bi-ad[class*=" bi-k-"] .md{font-weight:500}.bi-ad[class*=" bi-k-"] .lt{font-weight:300}
.bi-ad[class*=" bi-k-"] .ac{color:var(--accent)}.bi-ad[class*=" bi-k-"] .mu{opacity:.62}.bi-ad[class*=" bi-k-"] .cn{text-align:center}.bi-ad[class*=" bi-k-"] .rt{text-align:right}
.bi-ad[class*=" bi-k-"] .k-mk{font-family:var(--fdv);font-weight:700;font-size:calc(var(--u)*2.6);letter-spacing:-.02em;line-height:1;white-space:nowrap}
.bi-ad[class*=" bi-k-"] .k-mk .bi-logo{height:calc(var(--u)*3.2*var(--ls,1))}
.bi-ad[class*=" bi-k-"] .k-rows{display:grid;column-gap:calc(var(--u)*2);row-gap:calc(var(--u)*.55)}
.bi-ad[class*=" bi-k-"] .k-rows.c2{grid-template-columns:1fr auto}.bi-ad[class*=" bi-k-"] .k-rows.c3{grid-template-columns:1fr auto auto}.bi-ad[class*=" bi-k-"] .k-rows.c4{grid-template-columns:1fr auto auto auto}
.bi-ad[class*=" bi-k-"] .k-rows span{text-align:right}.bi-ad[class*=" bi-k-"] .k-rows.c2 span:nth-child(2n+1),.bi-ad[class*=" bi-k-"] .k-rows.c3 span:nth-child(3n+1),.bi-ad[class*=" bi-k-"] .k-rows.c4 span:nth-child(4n+1),.bi-ad[class*=" bi-k-"] .k-rows.c5 span:nth-child(5n+1){text-align:left}
.bi-ad[class*=" bi-k-"] .k-rows.ln span{padding-bottom:calc(var(--u)*.55);border-bottom:1px solid color-mix(in srgb,currentColor 22%,transparent)}
.bi-ad[class*=" bi-k-"] .k-rows.l span{text-align:left!important}
.bi-ad[class*=" bi-k-"] .k-hr{display:block;flex:none;height:max(1px,calc(var(--u)*.14));background:currentColor;opacity:.4}
.bi-ad[class*=" bi-k-"] .k-bar{display:block;flex:none;height:calc(var(--u)*4);width:calc(var(--u)*18);background:repeating-linear-gradient(90deg,currentColor 0 calc(var(--u)*.3),transparent 0 calc(var(--u)*.55),currentColor 0 calc(var(--u)*.7),transparent 0 calc(var(--u)*1.1),currentColor 0 calc(var(--u)*1.5),transparent 0 calc(var(--u)*1.75))}
.bi-ad[class*=" bi-k-"] .k-qr{display:block;flex:none;width:calc(var(--u)*7.5);height:calc(var(--u)*7.5)}
.bi-ad[class*=" bi-k-"] .k-sym{display:block;flex:none;fill:currentColor;position:relative;left:auto;top:auto;right:auto;bottom:auto;z-index:auto}
`;
