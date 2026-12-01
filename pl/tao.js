/* Web game: màn TẠO NHÂN VẬT khi mới vào /pl (01/12/2026 anh Linh).
   Giống website daomau.adela.com.vn: đăng nhập Google (Supabase, chỉ chạy trên tên miền daomau) rồi đặt tên, chọn giới tính,
   màu áo / khăn / tóc / quần / giày / thắt lưng / quạt, kiểu tóc. Xem trước nhân vật xoay 4 hướng + dáng ngồi cầm quạt.
   Lưu vào máy: dm_ten, dm_gt (chung khoá với website daomau) và dm_nv (trang phục). Trong đền (pl/gg.js) đọc lại để vẽ đúng.
   Mở lại: nút "👘 Trang phục" trên sân, hoặc thêm ?doi=1 vào link. */
(function () {
  const MAU = [['Đỏ', '#c4232b'], ['Vàng', '#e3b21f'], ['Xanh lá', '#2f8a3c'], ['Xanh dương', '#2a62b8'], ['Xanh ngọc', '#25b3a6'], ['Tím', '#7b3fa8'], ['Hồng', '#e8679a'], ['Cam', '#e57b22'], ['Nâu', '#7a4a2a'], ['Trắng', '#efede6'], ['Kem', '#e9d8b4'], ['Bạc', '#b9bec8'], ['Xám', '#7d7f86'], ['Đen', '#28232a']];
  const PHAN = [['ao', 'Áo'], ['khan', 'Khăn'], ['toc', 'Tóc'], ['quan', 'Quần'], ['giay', 'Giày'], ['lung', 'Thắt lưng'], ['quat', 'Quạt']];
  const MAC = { nu: { ao: '#c4232b', khan: '#c4232b', toc: '#28232a', quan: '#efede6', giay: '#28232a', lung: '#e3b21f', quat: '#e3b21f', kieuToc: 'bui' },
    nam: { ao: '#2a62b8', khan: '#28232a', toc: '#28232a', quan: '#efede6', giay: '#28232a', lung: '#e3b21f', quat: '#c4232b', kieuToc: 'bui' } };
  const Q0 = new URLSearchParams(location.search), DAOMAU = /daomau\.adela\.com\.vn$/.test(location.hostname);
  const doc = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  let NVL = null; try { NVL = JSON.parse(doc('dm_nv') || 'null'); if (NVL) NVL.kieuToc = 'bui'; } catch (e) {}
  const CO = !!(NVL && doc('dm_ten')) && Q0.get('doi') !== '1';
  /* hồ sơ đã có → dùng ngay cho sân và trong đền */
  window.PL_NV = CO ? { ten: doc('dm_ten').slice(0, 20), gt: doc('dm_gt') === 'nam' ? 'nam' : 'nu', nv: NVL } : null;
  window.PL_TAO_MO = !CO;
  window.PL_MO_TAO = () => { const u = new URL(location.href); u.searchParams.set('doi', '1'); location.href = u.toString(); };
  if (CO) return;

  let GT = doc('dm_gt') === 'nam' ? 'nam' : 'nu', NV = Object.assign({}, MAC[GT], NVL || {}, { kieuToc: 'bui' }), /* 01/12 góp ý chị Quỳnh: đi lễ mặc áo dài thì tóc búi gọn, chỉ chọn màu tóc */ PH = 'ao', USER = null, SB = null;
  const st = document.createElement('style');
  st.textContent = `#tao{position:fixed;inset:0;z-index:50;background:radial-gradient(ellipse at top,#5a120c,#1d0503 70%);color:#fff1d6;font:14px "Segoe UI","Noto Sans",Arial,sans-serif;display:flex;justify-content:center;overflow:auto}
#tao .k{width:min(100%,460px);padding:14px 16px 24px;box-sizing:border-box}
#tao h2{font:800 20px "Noto Serif","Times New Roman",serif;color:#ffe39a;text-align:center;margin:4px 0 2px}
#tao .ph{text-align:center;color:#e8d0b0;font-size:12px;margin-bottom:8px}
#tao canvas{display:block!important;position:static!important;height:auto!important;transform:none!important;margin:0 auto;width:100%;max-width:360px;aspect-ratio:3/2;border-radius:14px;background:radial-gradient(ellipse at 50% 80%,#7d2a1c,#3a0c07 70%);border:1px solid #c99a45}
#tao .h{font-weight:800;color:#ffe39a;margin:12px 0 6px;font-size:13px}
#tao input{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #c99a45;background:#2a0905;color:#fff6e0;font-size:16px}
#tao .r{display:flex;flex-wrap:wrap;gap:6px}
#tao .c{padding:7px 11px;border-radius:18px;border:1px solid #c99a45;background:rgba(255,230,180,.08);color:#fff1d6;cursor:pointer;font-size:13px;font-weight:700;white-space:nowrap}
#tao .c.on{background:#e6b552;color:#3a0c07}
#tao #t-ph{flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px}
#tao input.sai{border:2px solid #ff6b5a;box-shadow:0 0 0 3px rgba(255,107,90,.25)}
#tao .m{width:34px;height:34px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;padding:0}
#tao .m.on{border:3px solid #ffe39a;box-shadow:0 0 0 2px #3a0c07,0 0 10px #ffe39a}
#tao .vao{display:block;width:100%;margin-top:16px;padding:13px;border:0;border-radius:12px;background:linear-gradient(#f2cf72,#c99a45);color:#3a0c07;font:800 17px "Noto Serif",serif;cursor:pointer}
#tao .gg{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:10px;border-radius:10px;border:0;background:#fff;color:#333;font-weight:700;cursor:pointer}
#tao .nho{font-size:11px;color:#d9c3a3;text-align:center;margin-top:6px}#tao .nho a{color:#ffe39a}
#tao .loi{color:#ffb3a8;font-size:12px;text-align:center;margin-top:6px}`;
  document.head.appendChild(st);
  const el = document.createElement('div'); el.id = 'tao';
  el.innerHTML = `<div class="k"><h2>🏮 Tạo nhân vật</h2><div class="ph">Diễn xướng hầu đồng · chọn người đi lễ của bạn</div>
  <div id="t-dn" hidden><div class="h">Đăng nhập</div><button class="gg" id="t-gg"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Tiếp tục với Google</button>
  <div class="nho" id="t-email"></div><div class="loi" id="t-loi" hidden></div></div>
  <canvas id="t-cv" width="540" height="360"></canvas>
  <div class="h">Tên nhân vật</div><input id="t-ten" maxlength="20" placeholder="Tên hiện trên đầu nhân vật"><div class="loi" id="t-tenloi" hidden>Bạn nhập tên nhân vật trước đã nhé</div>
  <div class="h">Giới tính</div><div class="r" id="t-gt"></div>
  <div class="h">Trang phục</div><div class="r" id="t-ph"></div><div class="r" id="t-mau" style="margin-top:10px"></div>
  <div class="nho" style="text-align:left">Tóc búi gọn trong khăn khi đi lễ, chọn màu tóc ở mục Tóc.</div>
  <button class="vao" id="t-vao">Vào sân đền ⛩</button>
  <div class="nho">Trang phục lưu trên máy này, đổi lại bằng nút 👘 trên sân đền.</div></div>`;
  document.body.appendChild(el);
  const $ = id => document.getElementById(id), o = $('t-ten');
  o.value = (doc('dm_ten') || Q0.get('ten') || '').slice(0, 20);
  const nut = (cha, txt, on, f) => { const b = document.createElement('button'); b.className = 'c' + (on ? ' on' : ''); b.textContent = txt; b.onclick = f; cha.appendChild(b); return b; };
  function ve() {
    const g = $('t-gt'); g.innerHTML = ''; [['nu', 'Nữ · áo dài khăn vấn'], ['nam', 'Nam · áo the khăn xếp']].forEach(([k, t]) => nut(g, t, GT === k, () => { GT = k; ve(); })); /* 01/12 góp ý anh Tú: đổi nam/nữ giữ nguyên màu đã chọn */
    const p = $('t-ph'); p.innerHTML = ''; PHAN.forEach(([k, t]) => nut(p, t, PH === k, () => { PH = k; ve(); }));
    const m = $('t-mau'); m.innerHTML = ''; MAU.forEach(([t, h]) => { const b = document.createElement('button'); b.className = 'm' + (NV[PH] === h ? ' on' : ''); b.style.background = h; b.title = t; b.onclick = () => { NV[PH] = h; ve(); }; m.appendChild(b); });
  }
  ve();
  /* xem trước: đứng xoay 4 hướng (bên trái) + ngồi cầm quạt, thắt lưng (bên phải) */
  const cv = $('t-cv'), q = cv.getContext('2d'), XOAY = ['front', 'right', 'back', 'left'];
  function veNguoi(key, x, y, cao, t) { const M = CN.meta && CN.meta[GT]; if (!M || !CN.img[GT] || typeof anh !== 'function') return false; const O = CN.meta.order, r = M.rects[key] || M.rects.front, idx = O.indexOf(M.rects[key] ? key : 'front');
    const nv = { toc: NV.toc, quan: NV.quan, giay: NV.giay, lung: NV.lung, quat: NV.quat }, src = anh(GT, NV.ao, nv, NV.khan), k = cao / CN.meta.standH, dw = r[2] * k, dh = r[3] * k;
    q.save(); q.translate(x, y); q.globalAlpha = .3; q.beginPath(); q.ellipse(0, 0, dw * .4, dw * .1, 0, 0, 7); q.fillStyle = '#000'; q.fill(); q.globalAlpha = 1;
    q.translate(0, -Math.sin(t * 1.8) * 1.2); q.drawImage(src, idx * M.cw + r[0], r[1], r[2], r[3], -dw / 2, -dh, dw, dh);
    const HT = { back: .6, br: .6, bl: .6, sitQ: .55 }[key]; if (HT) { const by = -dh * (HT > .58 ? .755 : .69), br = dw * (key === 'sitQ' ? .075 : .1); q.beginPath(); q.ellipse(key === 'sitQ' ? -dw * .05 : 0, by - (key === 'sitQ' ? dh * .03 : 0), br, br * .82, 0, 0, 7); q.fillStyle = NV.toc; q.fill(); q.strokeStyle = 'rgba(0,0,0,.25)'; q.lineWidth = 1.2; q.stroke(); } /* tóc búi gọn sau gáy */
    q.restore(); return true; }
  (function lap() { if (!document.getElementById('tao')) return; const t = performance.now() / 1000; q.clearRect(0, 0, 540, 360);
    const ok = veNguoi(XOAY[Math.floor(t / 1.4) % 4], 175, 330, 270, t); if (ok) { veNguoi('sitQ', 400, 320, 230, t);
      q.font = '700 15px "Segoe UI",Arial'; q.textAlign = 'center'; q.fillStyle = '#ffe39a'; q.fillText(o.value.trim() || 'Tên của bạn', 175, 40); q.font = '12px "Segoe UI",Arial'; q.fillStyle = '#e8d0b0'; q.fillText('Ngồi chiếu: thắt lưng + quạt', 400, 40); }
    else { q.font = '14px Arial'; q.textAlign = 'center'; q.fillStyle = '#e8d0b0'; q.fillText('Đang tải nhân vật…', 270, 180); }
    requestAnimationFrame(lap); })();
  /* đăng nhập Google: dùng chung tài khoản với website daomau.adela.com.vn (chỉ có hiệu lực trên tên miền đó) */
  if (DAOMAU) { $('t-dn').hidden = false; const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = async () => { try { SB = window.supabase.createClient('https://buqoemwqduyeqlkjrkul.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1cW9lbXdxZHV5ZXFsa2pya3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDQ1NDgsImV4cCI6MjExMTU4MDU0OH0.CEgyBmLLinA4at0_oDuFfbnrv_cxHWeA8odaTMkCaD4');
      const { data } = await SB.auth.getSession(); USER = data && data.session ? data.session.user : null; } catch (e) {}
      if (USER) { const m = USER.user_metadata || {}; $('t-gg').hidden = true; $('t-email').textContent = '✓ Đã đăng nhập: ' + (USER.email || ''); if (!o.value) o.value = (m.full_name || m.name || '').slice(0, 20); } };
    document.head.appendChild(s);
    $('t-gg').onclick = async () => { const loi = () => { $('t-loi').textContent = 'Chưa đăng nhập được, bạn thử lại sau ít phút nhé.'; $('t-loi').hidden = false; }; if (!SB) return loi(); const u = new URL(location.href); u.searchParams.set('doi', '1'); const { error } = await SB.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: u.toString() } }); if (error) loi(); }; }
  $('t-vao').onclick = () => { const ten = o.value.trim().replace(/\s+/g, ' ').slice(0, 20); if (!ten) { o.value = ''; o.classList.add('sai'); $('t-tenloi').hidden = false; o.focus(); return; }
    try { localStorage.setItem('dm_ten', ten); localStorage.setItem('dm_gt', GT); localStorage.setItem('dm_nv', JSON.stringify(NV)); } catch (e) {}
    const u = new URL(location.href); u.searchParams.delete('doi'); u.searchParams.set('ten', ten); location.href = u.toString(); };
  o.addEventListener('input', () => { o.classList.remove('sai'); $('t-tenloi').hidden = true; }); o.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') $('t-vao').click(); });
})();
