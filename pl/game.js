/* Web game "Đền Diễn xướng hầu đồng" — người chơi (streamer) điều khiển 1 nhân vật đi trong sân đền, ông từ giao nhiệm vụ,
   vào phòng trong điện: trả lời câu hỏi, nhặt lộc. 01/12/2026 anh Linh. Chạy ở /pl (dùng lại sân đền /bd).
   Điều khiển: máy tính — phím mũi tên / WASD đi, Space hoặc Enter làm lễ / vào cửa, 1-2-3 chọn đáp án.
   Điện thoại — nút trên màn hình (thêm ?nut=0 để ẩn nút). Tên nhân vật: ?ten=Tên */
(function () {
  const TEN = (Q.get('ten') || 'Người chơi').slice(0, 20), NUT = Q.get('nut') !== '0';
  const VIEC = {
    saple: ['Sắp lễ', 'Ra nhà Sắp Lễ sắp một mâm: hương, hoa, quả'],
    huong: ['Thắp hương', 'Thắp hương ở đỉnh hương giữa sân trước khi lễ các ban'],
    lauco: ['Lễ Lầu Cô', 'Dâng lễ Lầu Cô, nơi thờ các Thánh Cô'],
    laucau: ['Lễ Lầu Cậu', 'Dâng lễ Lầu Cậu, nơi thờ các Thánh Cậu'],
    cochin: ['Lễ Lầu Cô Chín', 'Dâng lễ Lầu Cô Chín'],
    sontrang: ['Lễ Ban Sơn Trang', 'Dâng lễ Ban Sơn Trang, nơi thờ Chúa Sơn Trang'],
    hoama: ['Hoá mã', 'Ra lò hoá mã hoá vàng mã']
  };
  const THU_TU = ['saple', 'huong', 'lauco', 'laucau', 'cochin', 'sontrang', 'hoama'];
  /* Câu hỏi mẫu — thay bằng bộ Q&A của chị Quỳnh khi có file */
  const PHONG = {
    tamtoa: { ten: 'Phòng Tam Toà Thánh Mẫu', anh: '../bg-dien.jpg', hoi: [
      ['Tín ngưỡng thờ Mẫu Tam phủ của người Việt được UNESCO ghi danh năm nào?', ['2013', '2016', '2019'], 1],
      ['Tam toà Thánh Mẫu gồm Mẫu Thượng Thiên, Mẫu Thượng Ngàn và…', ['Mẫu Thoải', 'Mẫu Âu Cơ', 'Mẫu Liễu'], 0],
      ['Mẫu Thượng Ngàn cai quản miền nào?', ['Sông nước', 'Núi rừng', 'Bầu trời'], 1]] }
  };
  const S = { room: null, ph: '', hoiI: 0, dung: 0, chon: -1, chonT: 0, loc: [], nhat: 0, locT: 0, thongBao: null, vao: 0 };
  let p = null, anhPhong = {};
  const phim = {}, nutDown = {};
  addEventListener('keydown', e => { phim[e.key.toLowerCase()] = 1; if ([' ', 'enter'].includes(e.key.toLowerCase())) { hanhDong(); e.preventDefault(); } if (/^[123]$/.test(e.key)) traLoi(+e.key - 1); if (e.key.startsWith('Arrow')) e.preventDefault(); });
  addEventListener('keyup', e => { phim[e.key.toLowerCase()] = 0; });
  const dk = () => { let x = 0, y = 0; if (phim.arrowleft || phim.a || nutDown.l) x -= 1; if (phim.arrowright || phim.d || nutDown.r) x += 1; if (phim.arrowup || phim.w || nutDown.u) y -= 1; if (phim.arrowdown || phim.s || nutDown.d) y += 1; const n = Math.hypot(x, y) || 1; return [x / n, y / n, !!(x || y)]; };
  const datTB = (s, giay) => { S.thongBao = { s, het: performance.now() + (giay || 3) * 1000 }; };
  const daLam = k => (rec(TEN).tham || []).includes(k);
  const viecTiep = () => THU_TU.find(k => !daLam(k));
  function gan() { if (!p) return null; let best = null, bd = 1e9; Object.entries(KHU).forEach(([k, v]) => { if (k === 'tudo') return; const d = Math.hypot(p.x - v.diem[0], p.y - v.diem[1]); if (d < 110 && d < bd) { bd = d; best = { k, ten: v.ten }; } }); if (Math.hypot(p.x - N.chanBac[0], p.y - N.chanBac[1]) < 130) best = { k: 'cua', ten: 'vào trong điện' }; return best; }
  function hanhDong() { if (!p) return; if (S.room) { if (S.ph === 'hoi') return; return; } const o = gan(); if (!o) { datTB('Đi tới gần một nơi lễ rồi bấm Lễ'); return; }
    if (o.k === 'cua') { vaoPhong('tamtoa'); return; } if (p.act) return; lamLe(p, o.k); }
  function traLoi(i) { if (!S.room || S.ph !== 'hoi' || S.chon >= 0) return; const q = PHONG[S.room].hoi[S.hoiI]; S.chon = i; S.chonT = performance.now(); if (i === q[2]) S.dung++; }
  function vaoPhong(id) { S.room = id; S.ph = 'hoi'; S.hoiI = 0; S.dung = 0; S.chon = -1; S.loc = []; S.nhat = 0; S.vao = performance.now(); roiHang(p); p.act = null; p.x = 560; p.y = 1250; p.wp = []; p.dir = p.d = 4; }
  function raSan() { S.room = null; S.ph = ''; p.x = N.chanBac[0]; p.y = N.chanBac[1] + 90; p.wp = []; datTB('Đã ra sân đền'); }
  function taoLoc() { const k = ['🌸', '🍊', '🍑', '🧧', '🌺']; for (let i = 0; i < 14; i++) S.loc.push({ x: 160 + Math.random() * 800, y: 700 + Math.random() * 600, e: k[i % k.length], t: performance.now() + i * 900 }); }
  function dieuKhien(dt) { if (!p) return; const [vx, vy, co] = dk(); if (co) { if (p.act) { roiHang(p); p.act = null; } const nx = Math.max(110, Math.min(1010, p.x + vx * 60)), ny = Math.max(S.room ? 640 : 300, Math.min(1385, p.y + vy * 60)); p.wp = [[nx, ny]]; p.diKhien = 1; } else if (p.diKhien) { p.wp = []; p.diKhien = 0; } }
  /* ông từ nói nhiệm vụ */
  function loiOngTu() { HUONG_DAN.length = 0; if (S.room) { const ph = PHONG[S.room]; if (S.ph === 'hoi') HUONG_DAN.push('Con trả lời ' + ph.hoi.length + ' câu hỏi về ' + ph.ten.replace('Phòng ', '')); else if (S.ph === 'loc') HUONG_DAN.push('Cô đang tung lộc, con đi nhặt lộc nhé'); else HUONG_DAN.push('Con đã xong ' + ph.ten + '. Đi xuống cửa dưới để ra sân'); return; }
    const k = viecTiep(); if (!k) { HUONG_DAN.push('Con đã lễ đủ các ban. Mời con lên bậc, vào trong điện'); return; } const r = rec(TEN); if (KHU[k] && KHU[k].kieu === 'le' && !r.mam) HUONG_DAN.push('Nhiệm vụ: ' + VIEC[k][1], 'Con ra nhà Sắp Lễ lấy mâm lễ trước nhé'); else HUONG_DAN.push('Nhiệm vụ: ' + VIEC[k][1]); }
  function nhiemVu(t) { const x = 8, y = 96, w = 176; const ds = S.room ? null : THU_TU; const h = S.room ? 56 : 22 + THU_TU.length * 15; hop(x, y, w, h, 10, 'rgba(40,8,6,.86)'); g.strokeStyle = '#e6b552'; g.lineWidth = 1; g.beginPath(); g.roundRect(x, y, w, h, 10); g.stroke();
    chu(S.room ? '📜 ' + PHONG[S.room].ten : '📜 Nhiệm vụ của ông từ', x + w / 2, y + 11, 9.5, '#ffe39a', { f: SERIF, w: 800 });
    if (S.room) { chu('Trả lời đúng: ' + S.dung + '/' + PHONG[S.room].hoi.length, x + w / 2, y + 28, 9, '#fff1d6', { w: 700 }); chu('Lộc đã nhặt: ' + S.nhat, x + w / 2, y + 43, 9, '#fff1d6', { w: 700 }); return; }
    const tiep = viecTiep(); ds.forEach((k, i) => { const xong = daLam(k); g.textAlign = 'left'; chu((xong ? '✅ ' : k === tiep ? '▶ ' : '▫ ') + VIEC[k][0], x + 12, y + 28 + i * 15, 9, xong ? '#9fe0a8' : k === tiep ? '#ffe39a' : '#e8d8c0', { w: 700, a: 'left' }); }); }
  function goiY() { const o = !S.room && gan(); let s = ''; if (o) s = o.k === 'cua' ? '⬆ Bấm Lễ (Space) để ' + o.ten : '🙏 Bấm Lễ (Space): ' + (KHU[o.k].kieu === 'saple' ? 'Sắp lễ' : KHU[o.k].kieu === 'huong' ? 'Thắp hương' : KHU[o.k].kieu === 'hoama' ? 'Hoá mã' : 'Lễ ' + o.ten); if (p && p.act && p.act.t != null) s = '🙏 Đang ' + (VIEC[p.act.khu] ? VIEC[p.act.khu][0].toLowerCase() : 'lễ') + '…'; if (S.thongBao && performance.now() < S.thongBao.het) s = S.thongBao.s; if (!s) return; g.font = `800 11px ${UI}`; const w = g.measureText(s).width + 28; hop(270 - w / 2, 860, w, 26, 13, 'rgba(20,6,4,.85)'); chu(s, 270, 873, 11, '#ffe39a', { w: 800 }); }
  /* ---- phòng ---- */
  function vePhong(t, dt) { const ph = PHONG[S.room], im = anhPhong[S.room]; g.fillStyle = '#1a0604'; g.fillRect(0, 0, W, H); if (im) { const k = Math.max(W / im.width, H / im.height); g.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); }
    g.fillStyle = 'rgba(10,2,0,.25)'; g.fillRect(0, 0, W, H); try { veDong(270, 470, .5, t, dt); } catch (e) {} veOngTu(t);
    const now = performance.now();
    if (S.ph === 'loc') { S.loc.forEach(l => { if (l.an || now < l.t) return; const [x, y] = P(l.x, l.y), roi = Math.min(1, (now - l.t) / 600); g.font = '22px serif'; g.textAlign = 'center'; g.fillText(l.e, x, y - 40 * (1 - roi)); if (p && Math.hypot(p.x - l.x, (p.y - l.y) * 1.3) < 55 && roi >= 1) { l.an = 1; S.nhat++; } }); if (now - S.locT > 16000 || S.loc.every(l => l.an)) { S.ph = 'xong'; datTB('Nhặt được ' + S.nhat + ' lộc', 4); } }
    veNguoi(p, t, dt);
    if (S.ph === 'hoi') veHoi(); if (S.ph === 'xong' && p.y > 1340) raSan();
    chu('⬇ Cửa ra sân', 270, 948, 9, '#fff1d6', { w: 700 }); }
  function veHoi() { const ph = PHONG[S.room], q = ph.hoi[S.hoiI], x = 30, y = 560, w = 480; hop(x, y, w, 170, 14, 'rgba(60,10,8,.94)'); g.strokeStyle = '#f2cf72'; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, 170, 14); g.stroke();
    chu('Câu ' + (S.hoiI + 1) + '/' + ph.hoi.length + ' · ông từ hỏi', 270, y + 16, 10, '#f6dc96', { w: 700 });
    { g.font = `800 13px ${SERIF}`; const tu = q[0].split(' '), dong = []; let d = ''; tu.forEach(wd => { const th = d ? d + ' ' + wd : wd; if (g.measureText(th).width > w - 40) { dong.push(d); d = wd; } else d = th; }); dong.push(d); dong.forEach((s, i) => chu(s, 270, y + 38 + i * 17, 13, '#ffe39a', { f: SERIF, w: 800 })); }
    q[1].forEach((o, i) => { const bx = x + 16 + i * 152, by = y + 112, dung = S.chon >= 0 && i === q[2], sai = S.chon === i && i !== q[2]; hop(bx, by, 144, 40, 10, dung ? '#2f7d3a' : sai ? '#8a1a12' : 'rgba(255,240,210,.12)'); chu((i + 1) + '. ' + o, bx + 72, by + 20, 11, '#fff6d6', { w: 800 }); });
    if (S.chon >= 0 && performance.now() - S.chonT > 1800) { S.chon = -1; S.hoiI++; if (S.hoiI >= ph.hoi.length) { S.ph = 'loc'; S.locT = performance.now(); taoLoc(); datTB('Đúng ' + S.dung + '/' + ph.hoi.length + ' câu. Cô tung lộc, đi nhặt lộc nào!', 4); } } }
  /* ---- nút cho điện thoại ---- */
  if (NUT) { const st = document.createElement('style'); st.textContent = '.gn{position:fixed;z-index:9;width:58px;height:58px;border-radius:50%;border:2px solid #e6b552;background:rgba(60,10,8,.75);color:#ffe39a;font:800 22px sans-serif;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}'; document.head.appendChild(st);
    const mk = (txt, css, down, up) => { const b = document.createElement('div'); b.className = 'gn'; b.textContent = txt; b.style.cssText = css; const on = e => { e.preventDefault(); down(); }, off = e => { e.preventDefault(); up && up(); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); document.body.appendChild(b); return b; };
    [['▲', 'u', 'left:72px;bottom:136px'], ['▼', 'd', 'left:72px;bottom:16px'], ['◀', 'l', 'left:12px;bottom:76px'], ['▶', 'r', 'left:132px;bottom:76px']].forEach(([t, k, c]) => mk(t, c, () => nutDown[k] = 1, () => nutDown[k] = 0));
    mk('Lễ', 'right:20px;bottom:60px;width:76px;height:76px;font-size:20px', hanhDong);
  }
  /* chạm thẳng vào ô đáp án (điện thoại) hoặc bấm chuột */
  cv.addEventListener('pointerdown', e => { if (!S.room || S.ph !== 'hoi') return; const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; for (let i = 0; i < 3; i++) { const bx = 46 + i * 152, by = 672; if (x >= bx && x <= bx + 144 && y >= by && y <= by + 40) traLoi(i); } });
  /* ---- móc vào vòng vẽ của sân đền ---- */
  window.GAME = {
    khung(t, dt) { if (!p && CN.meta) { p = tao(TEN, false); p.player = true; p.x = N.cong[0]; p.y = N.cong[1] - 60; p.wp = []; p.dir = p.d = 0; datTB('Dùng nút mũi tên để đi, bấm Lễ để làm lễ', 5); }
      dieuKhien(dt); loiOngTu(); if (!S.room) return false; vePhong(t, dt); nhiemVu(t); goiY(); return true; },
    veHUD(t) { nhiemVu(t); goiY(); }
  };
  Object.entries(PHONG).forEach(([k, v]) => { const i = new Image(); i.onload = () => anhPhong[k] = i; i.src = v.anh; });
})();
