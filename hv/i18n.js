/* Học viện Tín ngưỡng — 3 ngôn ngữ (Tiếng Việt · 中文 · English). 30/12 anh Linh.
   Trang gốc viết tiếng Việt; lớp này dịch chữ trên trang, chữ vẽ trên canvas và câu đọc giọng nói
   theo từ điển hv/i18n-en.js, hv/i18n-zh.js (khoá = câu tiếng Việt, số → {0},{1}…, tên giá → {g0}…). */
(function () {
  const Q = new URLSearchParams(location.search);
  let L = (Q.get('lang') || localStorage.getItem('hv_lang') || 'vi').toLowerCase();
  if (!['vi', 'en', 'zh'].includes(L)) L = 'vi';
  if (Q.get('lang')) try { localStorage.setItem('hv_lang', L); } catch (e) {}
  const GHI = Q.has('i18nthu');                       /* chế độ gom câu chưa dịch (dùng khi cập nhật từ điển) */
  const I = window.I18N = { lang: L, D: {}, G: {}, miss: new Map(), tr, set: l => { try { localStorage.setItem('hv_lang', l); } catch (e) {} const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString(); } };
  document.documentElement.lang = L === 'zh' ? 'zh-CN' : L;
  if (L !== 'vi') document.write(`<script src="i18n-${L}.js?v=2"><\/script>`);
  if (L === 'vi' && !GHI) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => nutNgonNgu()); else nutNgonNgu(); return; }

  const VN = /[A-Za-zÀ-ỹĐđ]/;
  const OUT = new Set();
  const nho = new Map();
  function giaRe() {
    if (I._gr !== undefined) return I._gr;
    const ds = Object.keys(I.G).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return I._gr = ds.length ? new RegExp(ds.join('|'), 'g') : null;
  }
  /* tách phần lõi chữ ra khỏi ký hiệu / emoji ở đầu và cuối */
  function loi(s) {
    let a = 0, b = s.length;
    while (a < b && !VN.test(s[a]) && !/[0-9{[]/.test(s[a])) a++;
    while (b > a && !VN.test(s[b - 1]) && !/[0-9.!?…)\]}%"”]/.test(s[b - 1])) b--;
    return [s.slice(0, a), s.slice(a, b), s.slice(b)];
  }
  function chuanHoa(c) {
    const so = [], gi = [];
    let k = c.replace(/\s+/g, ' ').replace(/(?<!\.)\.\.(?!\.)/g, '.');
    const gr = giaRe();
    if (gr) k = k.replace(gr, m => `{g${gi.push(m) - 1}}`);
    k = k.replace(/\{g\d+\}|\d+(?:[.,]\d+)?/g, m => m[0] === '{' ? m : `{${so.push(m) - 1}}`);
    return [k, so, gi];
  }
  function dien(t, so, gi) {
    return t.replace(/\{(\d+)\}/g, (m, i) => so[i] != null ? so[i] : m).replace(/\{g(\d+)\}/g, (m, i) => gi[i] != null ? (I.G[gi[i]] || gi[i]) : m);
  }
  function traCau(c) {                                    /* một đoạn đã bỏ ký hiệu đầu/cuối */
    const [k, so, gi] = chuanHoa(c);
    if (I.D[k] != null) return dien(I.D[k], so, gi);
    for (const p of [':', '.']) if (I.D[k + p] != null) return dien(I.D[k + p], so, gi).replace(/[:.：。]\s*$/, '');
    if (I.G[c] != null) return I.G[c];
    return null;
  }
  function tr(s) {
    if (s == null) return s;
    s = String(s);
    if (L === 'vi' && !GHI) return s;
    if (!VN.test(s) || OUT.has(s) || !/[À-ỹĐđ]/.test(s) && I.D[s.trim()] == null && I.D[s.trim().replace(/[.:]$/, '')] == null) return s;
    if (nho.has(s)) return nho.get(s);
    const [dau, c, cuoi] = loi(s);
    if (!c || !VN.test(c)) return s;
    let r = traCau(c);
    if (r == null) {
      /* dịch từng câu nếu cả đoạn chưa có */
      const ps = c.split(/(?<=[.!?…:;])\s+|\s+(?=[—–]\s)|(?<=\s[—–])\s+|\s*\n\s*/);
      if (ps.length > 1) {
        let du = true; const o = ps.map(p => { const [a, x, b] = loi(p); if (!x || !VN.test(x)) return p; const t = traCau(x); if (t == null) { du = false; ghi(x); return p; } return a + t + b; });
        r = o.join(L === 'zh' ? '' : ' ');
        if (!du) r = manh(r);
      } else { ghi(c); r = manh(c); if (r === c) r = null; }
    }
    const ra = r == null ? s : dau + r + cuoi;
    if (r != null) OUT.add(ra);
    if (nho.size > 6000) nho.clear();
    nho.set(s, ra);
    return ra;
  }
  /* còn sót tiếng Việt: thay từng mảnh câu đã biết (dài trước) */
  let MR = null;
  function manh(s) {
    if (!VN.test(s)) return s;
    if (MR === null) { const ks = Object.keys(I.D).filter(k => k.length >= 2 && !/[{[]/.test(k)).sort((a, b) => b.length - a.length); MR = ks.length ? new RegExp('(?<![A-Za-zÀ-ỹĐđ])(' + ks.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-zÀ-ỹĐđ])', 'g') : /$^/; }
    return s.replace(MR, m => I.D[m]);
  }
  function ghi(c) { if (!GHI) return; const [k] = chuanHoa(c); I.miss.set(k, (I.miss.get(k) || 0) + 1); }

  /* ---------- DOM ---------- */
  const INL = new Set(['B', 'I', 'EM', 'STRONG', 'SPAN', 'SMALL', 'BR', 'A', 'U', 'CODE', 'SUP', 'SUB', 'KBD', 'MARK', 'S']);
  const BO = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'NOSCRIPT']);
  const xong = new WeakMap();
  function chiInline(el) { for (const c of el.children) if (!INL.has(c.tagName) || c.children.length && [...c.children].some(x => x.tagName !== 'BR')) return false; return true; }
  function coChuTrucTiep(el) { for (const n of el.childNodes) if (n.nodeType === 3 && VN.test(n.nodeValue)) return true; return false; }
  function mo(n) { return n.nodeType === 1 && (n.tagName === 'BR' || !/[A-Za-zÀ-ỹĐđ]{2}/.test(n.textContent)); }
  function dichCum(el) {
    /* cụm chữ có thẻ in đậm… ở giữa: dịch cả cụm như chữ thường (bỏ tô đậm ở bản dịch); giữ nguyên huy hiệu/ký hiệu ở đầu, cuối */
    const ns = [...el.childNodes];
    if (ns.some(n => n.nodeType === 1 && n.id)) return false;
    let a = 0, b = ns.length;
    while (a < b && (mo(ns[a]) || ns[a].nodeType === 3 && !ns[a].nodeValue.trim())) a++;
    while (b > a && (mo(ns[b - 1]) || ns[b - 1].nodeType === 3 && !ns[b - 1].nodeValue.trim())) b--;
    const giua = ns.slice(a, b);
    if (!giua.some(n => n.nodeType === 1)) return false;
    const goc = giua.map(n => n.nodeType === 1 && n.tagName === 'BR' ? '\n' : n.textContent).join('');
    if (OUT.has(goc)) return true;
    const t = tr(goc);
    if (t === goc) return false;
    OUT.add(t);
    const tn = document.createTextNode((ns[a - 1] && ns[a - 1].nodeType === 1 ? ' ' : '') + t + (ns[b] && ns[b].nodeType === 1 ? ' ' : ''));
    el.insertBefore(tn, giua[0]); for (const n of giua) el.removeChild(n);
    xong.set(el, el.innerHTML);
    return true;
  }
  function dichNut(n) { const v = n.nodeValue; if (!VN.test(v) || OUT.has(v)) return; const t = tr(v); if (t !== v) { OUT.add(t); n.nodeValue = t; } }
  function dichThuocTinh(el) { for (const a of ['placeholder', 'title', 'aria-label']) { const v = el.getAttribute && el.getAttribute(a); if (v && VN.test(v)) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } } }
  function duyet(el) {
    if (!el || BO.has(el.tagName) || el.id === 'i18nNut') return;
    dichThuocTinh(el);
    if (coChuTrucTiep(el) && chiInline(el) && el.children.length) { if (xong.get(el) === el.innerHTML) return; if (dichCum(el) || GHI) return; }
    for (const n of [...el.childNodes]) { if (n.nodeType === 3) dichNut(n); else if (n.nodeType === 1) duyet(n); }
  }
  let hang = new Set(), henGio = 0;
  function xuLy() { henGio = 0; const ds = hang; hang = new Set(); for (const el of ds) if (el.isConnected) duyet(el); }
  function batDau() {
    duyet(document.body);
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') { const p = m.target.parentElement; if (p) hang.add(p); }
        else if (m.type === 'attributes') hang.add(m.target);
        else { for (const n of m.addedNodes) { if (n.nodeType === 1) hang.add(n); else if (n.nodeType === 3 && n.parentElement) hang.add(n.parentElement); } }
      }
      /* dịch ngay trong cùng nhịp để chữ tiếng Việt không kịp hiện */
      xuLy();
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title'] });
    if (document.title) document.title = tr(document.title);
    nutNgonNgu();
  }
  /* ---------- canvas ---------- */
  const P = CanvasRenderingContext2D.prototype;
  for (const f of ['fillText', 'strokeText', 'measureText']) { const g = P[f]; P[f] = function (t, ...a) { return g.call(this, typeof t === 'string' ? tr(t) : t, ...a); }; }
  /* ---------- nút đổi ngôn ngữ ---------- */
  function nutNgonNgu() {
    if (document.getElementById('i18nNut')) return;
    const d = document.createElement('div'); d.id = 'i18nNut';
    d.innerHTML = [['vi', 'VI'], ['zh', '中文'], ['en', 'EN']].map(([k, n]) => `<button data-l="${k}" class="${k === L ? 'on' : ''}">${n}</button>`).join('');
    d.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.l !== L) I.set(b.dataset.l); };
    const st = document.createElement('style');
    st.textContent = '#i18nNut{position:fixed;top:calc(env(safe-area-inset-top) + 8px);right:10px;z-index:30;display:flex;gap:2px;background:rgba(40,6,6,.85);border:1px solid #d4a64a;border-radius:20px;padding:2px}#i18nNut button{border:0;background:none;color:#f0dcc0;font:800 12px "Be Vietnam Pro",sans-serif;padding:5px 9px;border-radius:16px;cursor:pointer}#i18nNut button.on{background:#d4a64a;color:#3a0808}';
    document.head.appendChild(st); document.body.appendChild(d);
  }
  I.nut = nutNgonNgu;
  /* giọng đọc: mã ngôn ngữ cho Google TTS / giọng máy */
  I.tl = L === 'zh' ? 'zh-CN' : L === 'en' ? 'en' : 'vi';
  I.voiceLang = L === 'zh' ? /^zh/i : L === 'en' ? /^en/i : /^vi/i;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau); else batDau();
})();
