// runs inside the studio page (?audit). window.__va.render(cands, format) -> text boxes
window.__va = {
  async render(cands, format) {
    const B = window.__bi; let box = document.getElementById('va-box');
    if (!box) { box = document.createElement('div'); box.id = 'va-box'; document.body.appendChild(box);
      const st = document.createElement('style'); st.textContent = `#va-box{position:absolute;left:0;top:0;z-index:2147483000;display:grid;grid-template-columns:repeat(8,216px);gap:12px;padding:12px;background:#808080;width:max-content}
#va-box .va-c{width:216px} #va-box.hide [data-n], #va-box.hide [data-n] *{-webkit-text-stroke:0!important;text-shadow:none!important;text-decoration-color:transparent!important;-webkit-text-fill-color:transparent!important}
#va-box *{animation:none!important;transition:none!important}`; document.head.appendChild(st); }
    box.classList.remove('hide');
    box.innerHTML = cands.map((c, i) => { B.shuf.photo[c.id] = c.photo || undefined; B.shuf.slots[c.id] = c.slots || undefined; B.shuf.pal[c.id] = c.pal; if (c.sat != null) B.shuf.fx[c.id] = { sat: c.sat }; else delete B.shuf.fx[c.id];
      return `<div class="va-c" data-i="${i}">${B.ad(c.id, { format })}</div>`; }).join('');
    const imgs = [...box.querySelectorAll('img')];
    await Promise.all(imgs.map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; setTimeout(r, 8000); })));
    await Promise.all(imgs.map((im) => im.decode?.().catch(() => 0)));
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    box.querySelectorAll('.ad').forEach((a) => { try { B.fitAd(a); } catch {} });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const o = box.getBoundingClientRect(), out = [];
    box.querySelectorAll('.va-c').forEach((card) => {
      const i = +card.dataset.i, ad = card.querySelector('.ad'), ar = ad.getBoundingClientRect();
      const w = document.createTreeWalker(ad, NodeFilter.SHOW_TEXT); const seen = new Map();
      while (w.nextNode()) { const n = w.currentNode; if (!n.nodeValue.trim()) continue; const el = n.parentElement; if (!el.closest('[data-n]') || el.closest('[aria-hidden="true"]')) continue;
        if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); const rs = [...rg.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
        if (!rs.length) continue;
        let e = el, op = 1; while (e && e !== ad) { op *= +getComputedStyle(e).opacity; e = e.parentElement; }
        const cs = getComputedStyle(el);
        const it = seen.get(el) || { i, color: cs.webkitTextFillColor && cs.webkitTextFillColor !== cs.color && !/rgba\(0, 0, 0, 0\)/.test(cs.webkitTextFillColor) ? cs.webkitTextFillColor : cs.color, clip: cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text', op, fs: parseFloat(cs.fontSize), txt: n.nodeValue.trim().slice(0, 30), rects: [] };
        for (const r of rs) { const x0 = Math.max(r.left, ar.left), y0 = Math.max(r.top, ar.top), x1 = Math.min(r.right, ar.right), y1 = Math.min(r.bottom, ar.bottom); if (x1 - x0 > 1 && y1 - y0 > 1) it.rects.push([x0 - o.left, y0 - o.top, x1 - o.left, y1 - o.top]); }
        seen.set(el, it); }
      out.push(...[...seen.values()].filter((x) => x.rects.length));
    });
    return out;
  },
  hide() { document.getElementById('va-box').classList.add('hide'); },
};
