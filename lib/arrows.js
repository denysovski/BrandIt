// Arrow designs for every arrow in a template: drawn pointing right in a 24 × 24 box, turned to the arrow's direction when used.
// Eight shafts × six heads, plus two solid shapes: fifty designs that read well from a small button to a poster.

const S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const shafts = [
  ['M3 12h16', 1.8],                                   // straight
  ['M1.5 12h17.5', 1.4],                               // long and thin
  ['M8 12h11', 2.4],                                   // short and bold
  ['M3 17c5 0 6-5 10-5h6', 1.8],                       // swoop
  ['M3 12c2-3 4 3 6 0s4 3 6 0 2-1.5 4 0', 1.6],         // wave
  ['M3 12h2.5M8 12h2.5M13 12h6', 1.8],                  // dashed
  ['M3 10.5h14M3 13.5h14', 1.5],                        // double
  ['M3 12h.01M6.5 12h.01M10 12h9', 2.2],                // dotted tail
];
const heads = [
  (w) => `<path d="M13 6l6 6-6 6" ${S} stroke-width="${w}"/>`,                                        // chevron
  (w) => `<path d="M14 7.5 19.5 12 14 16.5Z" ${S} stroke-width="${w}"/>`,                            // open triangle
  () => `<path d="M13.5 6.5 21 12l-7.5 5.5Z" fill="currentColor"/>`,                                  // solid triangle
  (w) => `<path d="M13 6.5 19 12" ${S} stroke-width="${w}"/>`,                                        // half barb
  (w) => `<path d="M15 8.5 19 12l-4 3.5" ${S} stroke-width="${w * 1.25}"/>`,                         // small bold chevron
  (w) => `<path d="M12 5.5c2 3 4.5 5 7 6.5-2.5 1.5-5 3.5-7 6.5" ${S} stroke-width="${w}"/>`,         // curved head
];
const combos = [];
shafts.forEach(([d, w]) => heads.forEach((h) => combos.push(`<path d="${d}" ${S} stroke-width="${w}"/>${h(w)}`)));
export const ARROWS = [
  ...combos,
  `<path d="M2 9.5h11V5l9 7-9 7v-4.5H2Z" fill="currentColor"/>`,                                         // block arrow
  `<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7 12h9M12.5 8.5 16 12l-3.5 3.5" ${S} stroke-width="1.8"/>`, // arrow in a ring
];

// unicode arrows a person types, and the way each one points (degrees from "right")
export const ARROW_CHARS = { '→': 0, '↗': -45, '↑': -90, '↖': -135, '←': 180, '↙': 135, '↓': 90, '↘': 45, '⌄': 90, '➔': 0, '➝': 0, '⟶': 0 };
export const ARROW_RE = /[→↗↑↖←↙↓↘⌄➔➝⟶]/g;

export const arrowSvg = (i, deg = 0, cls = 'bi-arw') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"${deg ? ` style="rotate:${deg}deg"` : ''}>${ARROWS[((i % ARROWS.length) + ARROWS.length) % ARROWS.length]}</svg>`;
