/* Web game "Đền Diễn xướng hầu đồng" — SẢNH: người chơi đi trong sân, tới cửa từng đền bấm OK để vào thẳng giá hầu đó
   (cảnh chiếu đỏ như live, chơi bằng pl/gg.js). Bảng xếp hạng góc trái. 01/12/2026 anh Linh.
   Máy tính: mũi tên / WASD đi, Space hoặc Enter vào đền. Điện thoại: nút trên màn hình (?nut=0 để ẩn). Tên: ?ten=Tên */
(function () {
  const TEN = ((window.PL_NV && PL_NV.ten) || Q.get('ten') || 'Người chơi').slice(0, 20), NUT = Q.get('nut') !== '0';
  /* mỗi điểm trên sân là cửa một đền → một giá hầu */
  const DEN_GIA = { cua: ['tamtoa', 'Điện Tam Toà Thánh Mẫu'], lauco: ['codoi2', 'Đền Cô Đôi'], laucau: ['caube', 'Đền Cậu Bé'], cochin: ['cochin', 'Đền Cô Chín'], sontrang: ['cosau', 'Đền Cô Sáu Sơn Trang'], saple: ['ongbay', 'Đền Ông Hoàng Bảy'], hoama: ['quannhat', 'Đền Quan Lớn Đệ Nhất'], huong: ['chaube', 'Đền Chầu Bé'] };
  Object.entries(DEN_GIA).forEach(([k, v]) => { if (KHU[k]) KHU[k].ten = v[1]; }); delete KHU.tudo;
  const THAM = '&live=1&sim=0&cc=1&cl=1&bo=2&eu=0&hm=0&cd2=1&qg=1&chua=1&mau=1&gia=0&cnm=1&cmd=2&ra=60&cn=0&caudoi=0';
  const S = { tb: null }; let p = null;
  const phim = {}, nutDown = {};
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); phim[k] = 1; if (k === ' ' || k === 'enter') { vaoDen(); e.preventDefault(); } if (k.startsWith('arrow')) e.preventDefault(); });
  addEventListener('keyup', e => { phim[e.key.toLowerCase()] = 0; });
  const dk = () => { let x = 0, y = 0; if (phim.arrowleft || phim.a || nutDown.l) x -= 1; if (phim.arrowright || phim.d || nutDown.r) x += 1; if (phim.arrowup || phim.w || nutDown.u) y -= 1; if (phim.arrowdown || phim.s || nutDown.d) y += 1; const n = Math.hypot(x, y) || 1; return [x / n, y / n, !!(x || y)]; };
  const datTB = (s, giay) => { S.tb = { s, het: performance.now() + (giay || 3) * 1000 }; };
  function gan() { if (!p) return null; let best = null, bd = 1e9; Object.entries(KHU).forEach(([k, v]) => { if (!DEN_GIA[k]) return; const d = Math.hypot(p.x - v.diem[0], p.y - v.diem[1]); if (d < 120 && d < bd) { bd = d; best = k; } }); if (Math.hypot(p.x - N.chanBac[0], p.y - N.chanBac[1]) < 130) best = 'cua'; return best; }
  function vaoDen() { const k = gan(); if (!k) { datTB('Đi tới cửa một đền rồi bấm OK để vào'); return; } const [id, ten] = DEN_GIA[k]; datTB('Đang vào ' + ten + '…', 5); location.href = '../?game=1&ds=' + id + '&dau=' + id + THAM + '&ten=' + encodeURIComponent(TEN); }
  function dieuKhien() { if (!p) return; const [vx, vy, co] = dk(); if (co) { const nx = Math.max(110, Math.min(1010, p.x + vx * 60)), ny = Math.max(300, Math.min(1385, p.y + vy * 60)); p.wp = [[nx, ny]]; p.diKhien = 1; } else if (p.diKhien) { p.wp = []; p.diKhien = 0; } }
  function loiOngTu() { HUONG_DAN.length = 0; const k = gan(); if (k) HUONG_DAN.push('Con bấm OK để vào ' + DEN_GIA[k][1]); else HUONG_DAN.push('Chào ' + TEN + ', con chọn một đền để vào dự giá hầu', 'Trong mỗi đền: trả lời câu hỏi, làm nhiệm vụ, nhặt lộc'); }
  let BXH_CHUNG = null; fetch('../pl/bxh.json?t=' + Date.now()).then(r => r.json()).then(j => { if (j && j.url) return fetch(j.url + '?top=6&t=' + Date.now()).then(r => r.json()).then(d => { if (Array.isArray(d)) BXH_CHUNG = d; }); }).catch(() => {});
  function bxh() { let b = {}; try { b = JSON.parse(localStorage.getItem('pl_bxh') || '{}'); } catch (e) {} const ds = (BXH_CHUNG ? BXH_CHUNG.map(r => [r.ten, r]) : Object.entries(b).sort((a, c) => c[1].diem - a[1].diem)).slice(0, 6), x = 8, y = 96, w = 186, h = 26 + Math.max(1, ds.length) * 15;
    hop(x, y, w, h, 10, 'rgba(40,8,6,.86)'); g.strokeStyle = '#e6b552'; g.lineWidth = 1; g.beginPath(); g.roundRect(x, y, w, h, 10); g.stroke(); chu('🏆 Bảng xếp hạng', x + w / 2, y + 12, 9.5, '#ffe39a', { f: SERIF, w: 800 });
    if (!ds.length) chu('Chưa có ai chơi', x + w / 2, y + 30, 9, '#e8d8c0'); ds.forEach(([n, r], i) => { chu((i + 1) + '. ' + n, x + 10, y + 30 + i * 15, 9, n === TEN ? '#9fe0a8' : '#fff1d6', { a: 'left', w: 800 }); chu(r.diem + 'đ · ' + r.phong + ' đền', x + w - 8, y + 30 + i * 15, 8.5, '#f6dc96', { a: 'right' }); }); }
  function goiY() { const k = gan(); let s = k ? '⛩ Bấm OK (Space): vào ' + DEN_GIA[k][1] : ''; if (S.tb && performance.now() < S.tb.het) s = S.tb.s; if (!s) return; g.font = `800 11px ${UI}`; const w = g.measureText(s).width + 28; hop(270 - w / 2, 860, w, 26, 13, 'rgba(20,6,4,.85)'); chu(s, 270, 873, 11, '#ffe39a', { w: 800 }); }
  if (NUT) { const st = document.createElement('style'); st.textContent = '.gn{position:fixed;z-index:9;width:58px;height:58px;border-radius:50%;border:2px solid #e6b552;background:rgba(60,10,8,.75);color:#ffe39a;font:800 22px sans-serif;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}'; document.head.appendChild(st);
    const mk = (txt, css, down, up) => { const b = document.createElement('div'); b.className = 'gn'; b.textContent = txt; b.style.cssText = css; const on = e => { e.preventDefault(); down(); }, off = e => { e.preventDefault(); up && up(); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); document.body.appendChild(b); };
    [['▲', 'u', 'left:72px;bottom:136px'], ['▼', 'd', 'left:72px;bottom:16px'], ['◀', 'l', 'left:12px;bottom:76px'], ['▶', 'r', 'left:132px;bottom:76px']].forEach(([t, k, c]) => mk(t, c, () => nutDown[k] = 1, () => nutDown[k] = 0));
    mk('OK', 'right:20px;bottom:60px;width:76px;height:76px;font-size:20px', vaoDen); }
  { const b = document.createElement('div'); b.textContent = '👘 Trang phục'; b.style.cssText = 'position:fixed;z-index:9;right:10px;top:10px;padding:8px 12px;border-radius:16px;border:2px solid #e6b552;background:rgba(60,10,8,.8);color:#ffe39a;font:800 13px sans-serif;cursor:pointer'; b.onclick = () => window.PL_MO_TAO && PL_MO_TAO(); if (!window.PL_TAO_MO) document.body.appendChild(b); }
  window.GAME = {
    khung() { if (window.PL_TAO_MO) return false; if (!p && CN.meta && CN.img.nam && CN.img.nu) { if (window.PL_NV) REC[TEN] = Object.assign(REC[TEN] || {}, { sx: PL_NV.gt, ao: PL_NV.nv.ao, nv: Object.assign({}, (REC[TEN] || {}).nv, PL_NV.nv) }); /* trang phục chọn ở màn tạo nhân vật (pl/tao.js) */ p = tao(TEN, false); p.sx = (window.PL_NV && PL_NV.gt) || p.sx; p.player = true; p.x = N.cong[0]; p.y = N.cong[1] - 60; p.wp = []; p.dir = p.d = 0; datTB('Đi tới cửa đền nào, bấm OK để vào đền đó', 5); } dieuKhien(); loiOngTu(); return false; },
    veHUD() { bxh(); goiY(); }
  };
})();
