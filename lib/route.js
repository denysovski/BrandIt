// A running route drawn from a seed (the dice in the editor): it starts and ends at the template's own points,
// bends 4 to 8 times, and every point and curve handle stays inside the box, so it never crosses the edges.
export function routePts(seed, { w, h, a, b, pad = 6 }) {
  let s = seed >>> 0 || 1;
  const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = 3 + Math.floor(r() * 4), P = [a];
  for (let i = 1; i < n; i++) {
    const k = i / n, x = a[0] + (b[0] - a[0]) * k + (r() - .5) * (w / n) * .5, y = a[1] + (b[1] - a[1]) * k + (r() - .5) * h * .42;
    P.push([Math.max(pad, Math.min(w - pad, x)), Math.max(pad, Math.min(h - pad, y))]);
  }
  P.push(b);
  return P;
}
export function smoothD(P, w, h, pad = 2) {
  const cx = (v) => Math.max(pad, Math.min(w - pad, v)), cy = (v) => Math.max(pad, Math.min(h - pad, v)), f = (v) => +v.toFixed(2);
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    d += ` C${f(cx(p1[0] + (p2[0] - p0[0]) / 6))} ${f(cy(p1[1] + (p2[1] - p0[1]) / 6))} ${f(cx(p2[0] - (p3[0] - p1[0]) / 6))} ${f(cy(p2[1] - (p3[1] - p1[1]) / 6))} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}
// a closed loop route (a run that ends where it started), inside a w × h box
export function loopD(seed, w, h, pad = 6) {
  let s = seed >>> 0 || 1;
  const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const n = 7 + Math.floor(r() * 6), cx = w / 2, cy = h / 2, rx = w / 2 - pad, ry = h / 2 - pad, a0 = r() * Math.PI * 2;
  const P = Array.from({ length: n }, (_, i) => { const a = a0 + (i / n) * Math.PI * 2 + (r() - .5) * .5, k = .45 + r() * .55; return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]; });
  const f = (v) => +v.toFixed(2), cl = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += ` C${f(cl(p1[0] + (p2[0] - p0[0]) / 6, 1, w - 1))} ${f(cl(p1[1] + (p2[1] - p0[1]) / 6, 1, h - 1))} ${f(cl(p2[0] - (p3[0] - p1[0]) / 6, 1, w - 1))} ${f(cl(p2[1] - (p3[1] - p1[1]) / 6, 1, h - 1))} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + 'Z';
}
