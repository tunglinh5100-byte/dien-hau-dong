/* Chế độ chơi trong từng giá hầu (trang chính ?game=1&ds=<giá>) — 01/12/2026 anh Linh.
   Người chơi điều khiển 1 nhân vật đi trên chiếu đỏ phía dưới sập: trả lời câu hỏi của ông từ, làm nhiệm vụ riêng của giá,
   nhặt lộc lúc cô phát lộc. Người xem live tương tác: "vỏ chuối" thả bẫy (nhặt phải trừ điểm), "nhanh" giúp chạy nhanh,
   "x2" nhân đôi lộc phòng này, thả tim giúp chạy nhanh. Hết giá (xe giá) hiện bảng điểm rồi về sân chọn đền. */
(function () {
  let ctx, drawPerson, buocDangLe, GIA, X = null; const nhan = o => { if (o) ({ ctx, drawPerson, buocDangLe, GIA, X } = o); };
  const Q = new URLSearchParams(location.search), TEN = (Q.get('ten') || 'Người chơi').slice(0, 20), NUT = Q.get('nut') !== '0';
  const W = 540, H = 960, SERIF = '"Noto Serif","Times New Roman",serif', UI = '"Segoe UI","Noto Sans",Arial,sans-serif';
  const gid = () => { try { return GIA().id; } catch (e) { return ''; } }, gten = () => { try { return GIA().ten; } catch (e) { return ''; } };
  /* ---- câu hỏi: tạm câu mẫu, thay bằng bộ của chị Quỳnh ---- */
  const HOI_CHUNG = [
    ['Tín ngưỡng thờ Mẫu Tam phủ của người Việt được UNESCO ghi danh năm nào?', ['2013', '2016', '2019'], 1],
    ['Tam toà Thánh Mẫu gồm Mẫu Thượng Thiên, Mẫu Thượng Ngàn và…', ['Mẫu Thoải', 'Mẫu Âu Cơ', 'Mẫu Liễu'], 0],
    ['Mẫu Thượng Ngàn cai quản miền nào?', ['Sông nước', 'Núi rừng', 'Bầu trời'], 1],
    ['Người hát văn trong một canh hầu gọi là gì?', ['Cung văn', 'Hầu dâng', 'Thủ nhang'], 0],
    ['Người giúp việc cho thanh đồng khi thay khăn áo gọi là gì?', ['Cung văn', 'Hầu dâng', 'Ông từ'], 1],
    ['Mẫu Thoải cai quản miền nào?', ['Núi rừng', 'Sông nước', 'Bầu trời'], 1],
    ['Mẫu Thượng Thiên thường mặc áo màu gì?', ['Đỏ', 'Xanh', 'Trắng'], 0],
    ['Mẫu Thượng Ngàn thường mặc áo màu gì?', ['Trắng', 'Đỏ', 'Xanh'], 2],
    ['Mẫu Thoải thường mặc áo màu gì?', ['Trắng', 'Vàng', 'Tím'], 0],
    ['Tứ phủ gồm Thiên phủ, Địa phủ, Thoải phủ và…', ['Nhạc phủ', 'Hải phủ', 'Vân phủ'], 0],
    ['Đền thờ Ông Hoàng Bảy nổi tiếng ở đâu?', ['Đền Bảo Hà (Lào Cai)', 'Đền Sòng (Thanh Hoá)', 'Phủ Dầy (Nam Định)'], 0],
    ['Thánh Mẫu Liễu Hạnh được thờ chính ở đâu?', ['Đền Bảo Hà', 'Phủ Dầy (Nam Định)', 'Đền Bắc Lệ'], 1],
    ['Đền Bắc Lệ (Lạng Sơn) gắn với giá nào?', ['Cậu Bé', 'Chầu Bé', 'Cô Chín'], 1],
    ['Cô Chín Sòng Sơn gắn với vùng đất nào?', ['Thanh Hoá', 'Lào Cai', 'Hà Giang'], 0],
    ['Nhạc cụ chính của cung văn khi hát văn là gì?', ['Đàn bầu', 'Đàn nguyệt', 'Đàn tranh'], 1],
    ['Ông Hoàng Mười gắn với tỉnh nào?', ['Nghệ An', 'Quảng Ninh', 'Bắc Ninh'], 0]];
  const HOI = { /* id giá: [[câu, [3 đáp án], số thứ tự đúng]] — điền từ file của chị Quỳnh */ };
  let HOI_DS = null; const cauTiep = () => { if (!HOI_DS) HOI_DS = (HOI[gid()] || []).concat(HOI_CHUNG.slice().sort(() => Math.random() - .5)); return HOI_DS.shift(); };
  /* ---- nhiệm vụ riêng mỗi giá ---- */
  const NV = {
    caube: { kieu: 'oan', ten: 'Oẳn tù tì với Cậu' },
    tamtoa: { kieu: 'mau', ten: 'Dâng áo đúng màu từng Toà Mẫu' },
    codoi2: { kieu: 'hung', ten: 'Hái hoa rừng dâng Cô', tot: ['🌸', '🌼', '🌺'], xau: ['🐝'] },
    cosau: { kieu: 'hung', ten: 'Hái nấm, rau rừng Sơn Trang', tot: ['🍄', '🌿', '🍠'], xau: ['🐍'] },
    cochin: { kieu: 'simon', ten: 'Múa quạt theo Cô' },
    ongbay: { kieu: 'thutu', ten: 'Pha trà dâng Ông' },
    quannhat: { kieu: 'phanxa', ten: 'Luyện kiếm cùng Quan' },
    chaube: { kieu: 'canbang', ten: 'Giữ ngọn mồi không tắt' } };
  /* Tam toà: Mẫu Thượng Thiên áo đỏ, Mẫu Thượng Ngàn áo xanh, Mẫu Thoải áo trắng */
  const MAU3 = [['Mẫu Đệ Nhất Thượng Thiên', 0], ['Mẫu Đệ Nhị Thượng Ngàn', 1], ['Mẫu Đệ Tam Thoải Phủ', 2]], MAU_AO = ['🔴 Áo đỏ', '🟢 Áo xanh', '⚪ Áo trắng'];
  const TRA = ['Tráng ấm chén bằng nước sôi', 'Cho trà vào ấm', 'Rót nước sôi hãm trà', 'Rót trà ra chén dâng Ông'];
  const MUI = { arrowleft: '←', arrowup: '↑', arrowright: '→', arrowdown: '↓' };
  const NHIP = { ongbay: 'Rót rượu dâng Ông', ongmuoi: 'Rót rượu dâng Ông', ongbo: 'Rót rượu dâng Quan', cobo: 'Chèo thuyền theo nhịp', codoi2: 'Múa quạt theo nhịp', codoi: 'Múa quạt theo nhịp', cochin: 'Múa quạt theo nhịp', cosau: 'Múa quạt theo nhịp', cobe2: 'Múa quạt theo nhịp', tamtoa: 'Dâng hương đúng nhịp', chaube: 'Múa mồi theo nhịp', chaulu: 'Múa mồi theo nhịp' };
  const nvPhong = () => NV[gid()] || { kieu: 'nhip', ten: NHIP[gid()] || (/^quan/.test(gid()) ? 'Múa kiếm theo nhịp' : /^chua/.test(gid()) ? 'Múa quạt theo nhịp' : 'Dâng hương đúng nhịp') };
  /* ---- trạng thái ---- */
  const G = { ph: 'tudo', t0: performance.now(), q: null, chon: -1, chonT: 0, dung: 0, sai: 0, cauT: 0, soCau: 0, maDiem: 0, buoc: new Set(), nvXong: false, M: null, choang: 0, nv: null, loc: 0, bay: 0, x2: false, nhanhDen: 0, roi: [], tb: [], daLoc: false, daXe: false, ket: null, likes: 0, luot: {} };
  const P = { name: TEN, coat: '#c62a22', sex: 'nam', hairC: '#1c120c', x: 270, y: 1120, state: 'stand', pose: 'stand', seat: { x: 270, y: 1120, s: 1.3, lean: 0 }, wp: [], q: [], lv: 1 };
  try { window.__that && window.__that.add(TEN); } catch (e) {}
  /* trang phục chọn ở màn tạo nhân vật /pl (pl/tao.js) */ try { const nv = JSON.parse(localStorage.getItem('dm_nv') || 'null'), gt = localStorage.getItem('dm_gt'); if (gt) P.sex = gt === 'nam' ? 'nam' : 'nu'; if (nv) { if (nv.ao) { P.ao = nv.ao; P.coat = nv.ao; } const N = window.__NV; if (N) N[TEN] = Object.assign(N[TEN] || {}, { khan: nv.khan, toc: nv.toc, quan: nv.quan, giay: nv.giay, lung: nv.lung, quat: nv.quat, kieuToc: nv.kieuToc }); } } catch (e) {}
  const phim = {}, nut = {};
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); phim[k] = 1; if (G.ph === 'nv') nvPhim(k); if (k === ' ' || k === 'enter') { ok(); e.preventDefault(); } if (/^[1234]$/.test(k)) { if (G.q) { if (k !== '4') chon(+k - 1); } else if (G.ph === 'nv' && G.nv.kieu === 'thutu') nvChon(+k - 1); else if (k !== '4') chon(+k - 1); } if (k === 'escape') veSan(); if (k.startsWith('arrow')) e.preventDefault(); });
  addEventListener('keyup', e => { phim[e.key.toLowerCase()] = 0; });
  const tb = (s, c) => { G.tb.push({ s, c: c || '#ffe39a', t: performance.now() }); if (G.tb.length > 4) G.tb.shift(); };
  const scale = y => 1.3 * Math.min(1.45, .8 + (y - 640) / 260 * .32);
  /* ---- điều khiển ---- */
  function diChuyen(dt) { let x = 0, y = 0; if (phim.arrowleft || phim.a || nut.l) x--; if (phim.arrowright || phim.d || nut.r) x++; if (phim.arrowup || phim.w || nut.u) y--; if (phim.arrowdown || phim.s || nut.d) y++;
    if (G.q || performance.now() < G.choang || (G.ph === 'nv' && G.nv.kieu !== 'hung')) { x = 0; y = 0; } const n = Math.hypot(x, y); const sp = (performance.now() < G.nhanhDen ? 260 : 150) * dt;
    if (n) { P.x = Math.max(10, Math.min(530, P.x + x / n * sp)); P.y = Math.max(795, Math.min(1200, P.y + y / n * sp * .8)); P.state = 'walk'; P.pose = 'walk'; } else { P.state = 'stand'; P.pose = 'stand'; }
    P.seat.x = P.x; P.seat.y = P.y; P.seat.s = scale(P.y); }
  function ok() { if (G.ph === 'ket') { veSan(); return; } if (G.q) return; if (G.ph === 'nv' && G.nv.kieu === 'nhip') { nhipBam(); return; } maOK(); }
  function chon(i) { if (G.q) { if (G.chon < 0) traLoi(i); } else if (G.ph === 'nv' && G.nv.kieu === 'oan') oanChon(i); else if (G.ph === 'nv') nvChon(i); }
  function veSan() { luuDiem(); location.href = 'pl/?ten=' + encodeURIComponent(TEN); }
  /* ---- nhiệm vụ ---- */
  function batDauNV() { const v = nvPhong(); G.nv = Object.assign({}, v, { lan: 0, thang: 0, thua: 0, kq: [], t: performance.now(), diem: 0 }); G.ph = 'nv'; tb('Nhiệm vụ: ' + v.ten); const n = G.nv;
    if (n.kieu === 'mau') { n.ds = MAU3.slice().sort(() => Math.random() - .5); n.i = 0; }
    if (n.kieu === 'hung') { n.het = performance.now() + 22000; for (let i = 0; i < 16; i++) { const xau = i % 4 === 3; G.roi.push({ e: xau ? n.xau[0] : n.tot[i % n.tot.length], loai: xau ? 'nvxau' : 'nvtot', x0: 20 + Math.random() * 500, y0: 560, x: 20 + Math.random() * 500, y: 800 + Math.random() * 390, t: performance.now() + i * 1100, d: 800 }); } }
    if (n.kieu === 'simon') { n.vong = 0; simonMoi(); }
    if (n.kieu === 'thutu') { n.thu = [0, 1, 2, 3].sort(() => Math.random() - .5); n.buoc = 0; n.sai = 0; }
    if (n.kieu === 'phanxa') { n.dich = -1; n.trung = 0; n.luot = 0; n.tiep = performance.now() + 1200; }
    if (n.kieu === 'canbang') { n.goc = 0; n.v = 0; n.trong = 0; n.tong = 0; n.het = performance.now() + 12000; } }
  function xongNV(ghi) { const v = G.nv; if (v.xong) return; v.xong = 1; v.diem = Math.max(0, Math.round(v.diem)); setTimeout(() => { G.ph = 'tudo'; tb((ghi || 'Xong nhiệm vụ') + ': +' + v.diem + ' điểm', '#9fe0a8'); }, 900); }
  function simonMoi() { const v = G.nv, k = Object.keys(MUI); v.day = Array.from({ length: 3 + v.vong }, () => k[Math.floor(Math.random() * 4)]); v.nhap = 0; v.xem = performance.now(); }
  function nvPhim(k) { const v = G.nv; if (!v || v.xong) return; const now = performance.now();
    if (v.kieu === 'simon' && MUI[k]) { if (now - v.xem < v.day.length * 700 + 400) return; if (k === v.day[v.nhap]) { v.nhap++; if (v.nhap >= v.day.length) { v.diem += 10; tb('✨ Đúng điệu múa! +10', '#9fe0a8'); v.vong++; if (v.vong >= 3) xongNV('Múa quạt xong'); else simonMoi(); } } else { tb('Sai điệu rồi, xem lại nhé', '#ff9a9a'); v.vong++; if (v.vong >= 3) xongNV('Múa quạt xong'); else simonMoi(); } }
    if (v.kieu === 'phanxa') { const m = { arrowleft: 0, arrowup: 1, arrowright: 2, '1': 0, '2': 1, '3': 2 }[k]; if (m != null) nvChon(m); }
    if (v.kieu === 'canbang') { if (k === 'arrowleft') v.v -= .9; if (k === 'arrowright') v.v += .9; } }
  function nvChon(i) { const v = G.nv; if (!v || v.xong) return; const now = performance.now();
    if (v.kieu === 'mau') { if (v.cho && now < v.cho) return; const dung = i === v.ds[v.i][1]; if (dung) { v.diem += 10; tb('✅ Đúng! ' + v.ds[v.i][0] + ' mặc ' + MAU_AO[i].slice(3), '#9fe0a8'); } else tb('❌ ' + v.ds[v.i][0] + ' mặc ' + MAU_AO[v.ds[v.i][1]].slice(3), '#ff9a9a'); v.i++; v.cho = now + 1200; if (v.i >= 3) xongNV('Dâng áo xong'); }
    if (v.kieu === 'thutu') { if (i > 3) return; if (v.thu[i] === v.buoc) { v.buoc++; tb('✔ ' + TRA[v.thu[i]], '#9fe0a8'); if (v.buoc >= 4) { v.diem = Math.max(5, 25 - v.sai * 5); xongNV('Ông nhận chén trà'); } } else { v.sai++; tb('Chưa đúng thứ tự pha trà', '#ff9a9a'); } }
    if (v.kieu === 'phanxa') { if (v.dich < 0) return; if (i === v.dich) { v.trung++; v.diem += 3; tb('⚔ Trúng! +3', '#9fe0a8'); } else tb('Trượt', '#ff9a9a'); v.dich = -1; v.tiep = now + 500 + Math.random() * 600; } }
  function nvCapNhat(dt) { const v = G.nv, now = performance.now(); if (!v || v.xong || G.ph !== 'nv') return;
    if (v.kieu === 'hung' && now > v.het) { G.roi = G.roi.filter(r => !/^nv/.test(r.loai)); xongNV('Hái xong'); }
    if (v.kieu === 'phanxa') { if (v.dich < 0 && now > v.tiep) { if (v.luot >= 8) { xongNV('Luyện kiếm xong'); return; } v.dich = Math.floor(Math.random() * 3); v.luot++; v.han = now + 1300; } else if (v.dich >= 0 && now > v.han) { v.dich = -1; v.tiep = now + 400; tb('Chậm tay rồi', '#ff9a9a'); } }
    if (v.kieu === 'canbang') { v.v += (Math.random() - .5) * 4 * dt + v.goc * 1.4 * dt; v.v *= .985; v.goc = Math.max(-1, Math.min(1, v.goc + v.v * dt)); if (nut.l) v.v -= 2.5 * dt; if (nut.r) v.v += 2.5 * dt; if (phim.arrowleft) v.v -= 2.5 * dt; if (phim.arrowright) v.v += 2.5 * dt; v.tong += dt; if (Math.abs(v.goc) < .25) v.trong += dt; if (now > v.het) { v.diem = Math.round(25 * v.trong / Math.max(1, v.tong)); xongNV('Giữ mồi xong'); } } }
  const OAN = ['✌️ Kéo', '✊ Búa', '🖐 Bao'];
  function oanChon(i) { const v = G.nv; if (v.cho && performance.now() < v.cho) return; const c = Math.floor(Math.random() * 3), kq = i === c ? 'hoà' : (i - c + 3) % 3 === 1 ? 'thắng' : 'thua'; if (kq === 'thắng') v.thang++; if (kq === 'thua') v.thua++; v.kq.push([i, c, kq]); v.cho = performance.now() + 1500; tb('Bạn ' + OAN[i] + ' · Cậu ' + OAN[c] + ' → ' + kq, kq === 'thắng' ? '#9fe0a8' : kq === 'thua' ? '#ff9a9a' : '#ffe39a'); if (v.thang >= 2 || v.thua >= 2 || v.kq.length >= 5) { v.diem = v.thang >= 2 ? 20 : 5; setTimeout(() => { tb(v.thang >= 2 ? '🎉 Thắng Cậu! +20 điểm' : 'Cậu thắng rồi! +5 điểm vì đã chơi'); G.ph = 'tudo'; }, 1500); } }
  function nhipBam() { const v = G.nv; if (v.cho && performance.now() < v.cho) return; const k = (Math.sin((performance.now() - v.t) / 420) + 1) / 2, trung = Math.abs(k - .5) < .12; v.lan++; if (trung) v.diem += 10; v.kq.push(trung); v.cho = performance.now() + 600; tb(trung ? '✨ Đúng nhịp! +10' : 'Lệch nhịp rồi', trung ? '#9fe0a8' : '#ff9a9a'); if (v.lan >= 3) setTimeout(() => { G.ph = 'tudo'; tb('Xong nhiệm vụ: +' + v.diem + ' điểm'); }, 700); }
  /* ---- lộc rơi & đồ người xem thả ---- */
  const LOC = ['🌸', '🍊', '🍑', '🧧', '🌺', '🍌'.replace('🍌', '🍐')], BAY = ['🍌', '🪨', '🧦'];
  function thaLoc(n) { if (MP.on && !MP.leader) return; const ds = []; for (let i = 0; i < n; i++) ds.push({ e: LOC[Math.floor(Math.random() * LOC.length)], loai: 'loc', x0: 270 + (Math.random() - .5) * 120, y0: 640, x: 20 + Math.random() * 500, y: 800 + Math.random() * 390, t: performance.now() + i * 350, d: 900 + Math.random() * 500 }); MP.roi(ds); }
  function thaBay(ai) { MP.roi([{ e: BAY[Math.floor(Math.random() * BAY.length)], loai: 'bay', ai, x0: Math.random() < .5 ? -20 : 560, y0: 700, x: 30 + Math.random() * 480, y: 820 + Math.random() * 360, t: performance.now(), d: 900 }]); }
  function capNhatRoi() { const now = performance.now(); G.roi = G.roi.filter(r => { if (now < r.t + r.d) return true; if (now > r.t + r.d + 25000) return false; if (Math.hypot(P.x - r.x, (P.y - r.y) * 1.4) < 46) { if (r.loai === 'cau') { if (G.q || G.ph === 'ket') return true; MP.gui('nhat', { rid: r.rid }); moCau(); return false; } MP.gui('nhat', { rid: r.rid }); if (r.loai === 'nvtot') { G.nv.diem += 3; tb('+3 ' + r.e, '#9fe0a8'); } else if (r.loai === 'nvxau') { G.nv.diem -= 3; tb('Ôi ' + r.e + ' −3', '#ff9a9a'); } else if (r.loai === 'loc') { const k = G.x2 ? 2 : 1; G.loc += k; tb('+' + k + ' lộc ' + r.e); } else { G.bay++; tb('😵 Nhặt phải ' + r.e + (r.ai ? ' của ' + r.ai : '') + ' −5', '#ff9a9a'); } return false; } return true; }); }
  function veRoi() { const now = performance.now(); G.roi.forEach(r => { if (now < r.t) return; const k = Math.min(1, (now - r.t) / r.d), x = r.x0 + (r.x - r.x0) * k, y = r.y0 + (r.y - r.y0) * k - Math.sin(k * Math.PI) * 120, s = 26 * (.7 + .3 * scale(y) / 1.6); ctx.save(); ctx.font = s + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (k >= 1 && (r.loai === 'loc' || r.loai === 'cau')) { ctx.globalAlpha = .35 + .2 * Math.sin(now / 200); ctx.beginPath(); ctx.ellipse(x, y + 8, 16, 5, 0, 0, 7); ctx.fillStyle = '#ffe39a'; ctx.fill(); ctx.globalAlpha = 1; } ctx.fillText(r.e, x, y); ctx.restore(); }); }
  /* ---- người xem live (TikFinity) ---- */
  (function ws() { let w; try { w = new WebSocket('ws://localhost:21213/'); } catch (e) { return setTimeout(ws, 15000); } w.onmessage = ev => { try { const j = JSON.parse(ev.data), t = String(j.event || j.type || '').toLowerCase(), d = j.data || {}; const ai = String(d.nickname || d.uniqueId || '').slice(0, 20); if (!ai) return; if (t.includes('chat')) nguoiXem(ai, String(d.comment || '')); else if (t.includes('like')) { G.likes += +(d.likeCount || d.count || 1); if (G.likes >= 50) { G.likes = 0; G.nhanhDen = performance.now() + 6000; tb('❤️ Thả tim đủ 50: người chơi chạy nhanh 6 giây'); } } } catch (e) {} }; w.onclose = () => setTimeout(ws, 15000); w.onerror = () => {}; })();
  const bo = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  function nguoiXem(ai, c) { const n = bo(c), now = performance.now(); if (G.ph === 'ket') return; if (G.luot[ai] && now - G.luot[ai] < 15000) return; let lam = false;
    if (/vo chuoi|chuoi|tha bay|cuc da|hon da/.test(n)) { thaBay(ai); tb('🍌 ' + ai + ' thả bẫy xuống chiếu', '#ffb38a'); lam = true; }
    else if (/chay nhanh|nhanh len|tang toc/.test(n)) { G.nhanhDen = now + 6000; tb('⚡ ' + ai + ' giúp người chơi chạy nhanh'); lam = true; }
    else if (/\bx2\b|nhan doi|gap doi/.test(n) && !G.x2) { G.x2 = ai; tb('✨ ' + ai + ' nhân đôi lộc phòng này!'); lam = true; }
    if (lam) G.luot[ai] = now; }
  /* ---- điểm & bảng xếp hạng ---- */
  const diem = () => G.loc + G.dung * 10 + (G.nv ? G.nv.diem : 0) + G.maDiem - G.bay * 5;
  /* bảng xếp hạng chung trên Google Sheet (pl/bxh.json có url Apps Script); chưa có url thì chỉ lưu trên máy */
  let BXH_URL = '', BXH_CHUNG = null; fetch('pl/bxh.json?t=' + Date.now()).then(r => r.json()).then(j => { BXH_URL = (j && j.url) || ''; taiBXH(); }).catch(() => {});
  function taiBXH() { if (!BXH_URL) return; fetch(BXH_URL + '?top=8&t=' + Date.now()).then(r => r.json()).then(d => { if (Array.isArray(d)) BXH_CHUNG = d; }).catch(() => {}); }
  function luuDiem() { if (G.daLuu) return; if (BXH_URL) { try { fetch(BXH_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ten: TEN, gia: gid(), giaTen: gten(), diem: diem(), loc: G.loc, dung: G.dung, nhiemVu: (G.nv ? G.nv.diem : 0) + G.maDiem, bay: G.bay, nguon: location.host }) }).then(() => setTimeout(taiBXH, 2500)); } catch (e) {} } try { const b = JSON.parse(localStorage.getItem('pl_bxh') || '{}'), r = b[TEN] || { diem: 0, loc: 0, dung: 0, phong: 0 }; r.diem += diem(); r.loc += G.loc; r.dung += G.dung; r.phong += 1; r.t = Date.now(); b[TEN] = r; localStorage.setItem('pl_bxh', JSON.stringify(b)); } catch (e) {} }
  /* ---- vẽ chữ ---- */
  function hop(x, y, w, h, r, c) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); }
  function chu(s, x, y, size, c, o = {}) { ctx.font = `${o.w || 700} ${size}px ${o.f || UI}`; ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = c; ctx.fillText(s, x, y); }
  function the(y, h) { hop(26, y, 488, h, 14, 'rgba(60,10,8,.95)'); ctx.strokeStyle = '#f2cf72'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(26, y, 488, h, 14); ctx.stroke(); }
  function xuong(s, w, size) { ctx.font = `800 ${size}px ${SERIF}`; const tu = s.split(' '), dong = []; let d = ''; tu.forEach(wd => { const th = d ? d + ' ' + wd : wd; if (ctx.measureText(th).width > w) { dong.push(d); d = wd; } else d = th; }); dong.push(d); return dong; }
  const O3 = i => [42 + i * 154, 0, 148, 42];
  function veHoi() { const q = G.q, y = 540, con = Math.max(0, 15 - (performance.now() - q.t) / 1000); the(y, 196);
    { const cx = 486, cy = y + 30, r = 20; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * con / 15); ctx.closePath(); ctx.fillStyle = con < 5 ? '#e0503a' : '#e6b552'; ctx.fill(); chu(String(Math.ceil(con)), cx, cy + 1, 16, '#fff', { w: 900 }); }
    chu('📜 Ông từ hỏi · câu ' + G.soCau, 250, y + 18, 11, '#f6dc96'); xuong(q.c[0], 420, 14).forEach((t2, i) => chu(t2, 250, y + 44 + i * 19, 14, '#ffe39a', { f: SERIF, w: 800 }));
    q.c[1].forEach((o, i) => { const [bx] = O3(i), by = y + 120, dung = G.chon >= 0 && i === q.c[2], sai = G.chon === i && i !== q.c[2]; hop(bx, by, 148, 46, 10, dung ? '#2f7d3a' : sai ? '#8a1a12' : 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + o, bx + 74, by + 23, o.length > 16 ? 10 : 12, '#fff6d6', { w: 800 }); });
    chu(G.chon >= 0 ? '' : 'Bấm 1 · 2 · 3 hoặc chạm vào đáp án', 270, y + 182, 10, '#e8d0b0');
    if (G.chon < 0 && con <= 0) traLoi(-1); if (G.chon !== -1 && performance.now() - G.chonT > 1500) { G.q = null; G.chon = -1; } }
  function veNV() { const v = G.nv, y = 590; if (v.kieu === 'hung') { const now2 = performance.now(); hop(70, 500, 400, 52, 12, 'rgba(60,10,8,.9)'); chu(v.ten + ' · còn ' + Math.max(0, Math.ceil((v.het - now2) / 1000)) + 's · ' + v.diem + ' điểm', 270, 514, 12, '#ffe39a', { f: SERIF, w: 800 }); chu('Nhặt ' + v.tot.join(' ') + ' (+3) · tránh ' + v.xau.join('') + ' (−3)', 270, 536, 10.5, '#fff1d6', { w: 700 }); return; } the(y, 150); chu('Nhiệm vụ của giá: ' + v.ten, 270, y + 18, 13, '#ffe39a', { f: SERIF, w: 800 });
    const now = performance.now();
    if (v.kieu === 'mau') { const m = v.ds[Math.min(v.i, 2)]; chu('Toà nào mặc áo màu gì? ' + m[0], 270, y + 42, 11.5, '#fff1d6', { w: 800 }); MAU_AO.forEach((o, i) => { const [bx] = O3(i); hop(bx, y + 62, 148, 46, 10, 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + o, bx + 74, y + 85, 13, '#fff6d6', { w: 800 }); }); chu('Câu ' + Math.min(v.i + 1, 3) + '/3 · +' + v.diem + ' điểm', 270, y + 130, 11, '#f6dc96'); return; }
    if (v.kieu === 'hung') { chu('Đi khắp chiếu nhặt ' + v.tot.join(' ') + ' (+3), tránh ' + v.xau.join('') + ' (−3)', 270, y + 46, 11, '#fff1d6', { w: 800 }); chu('Còn ' + Math.max(0, Math.ceil((v.het - now) / 1000)) + ' giây · ' + v.diem + ' điểm', 270, y + 80, 14, '#ffe39a', { w: 800 }); return; }
    if (v.kieu === 'simon') { const xem = now - v.xem < v.day.length * 700 + 400; chu(xem ? 'Nhớ điệu múa quạt của Cô…' : 'Bấm lại đúng thứ tự bằng phím mũi tên', 270, y + 42, 11, '#fff1d6'); const k = xem ? Math.floor((now - v.xem) / 700) : -1; v.day.forEach((d, i) => { const bx = 270 - v.day.length * 30 + i * 60; hop(bx, y + 62, 52, 52, 10, xem ? (i === k ? 'rgba(242,207,114,.9)' : 'rgba(255,240,210,.1)') : i < v.nhap ? 'rgba(47,125,58,.9)' : 'rgba(255,240,210,.14)'); chu(xem ? (i === k ? MUI[d] : '·') : i < v.nhap ? MUI[d] : '?', bx + 26, y + 88, 24, '#fff6d6', { w: 800 }); }); chu('Vòng ' + Math.min(v.vong + 1, 3) + '/3 · +' + v.diem + ' điểm', 270, y + 132, 11, '#f6dc96'); return; }
    if (v.kieu === 'thutu') { chu('Chọn bước tiếp theo (bấm số)', 270, y + 38, 11, '#fff1d6'); v.thu.forEach((s2, i) => { const bx = 36 + (i % 2) * 236, by = y + 52 + Math.floor(i / 2) * 40, xong = s2 < v.buoc; hop(bx, by, 228, 34, 9, xong ? 'rgba(47,125,58,.9)' : 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + TRA[s2], bx + 114, by + 17, 10.5, '#fff6d6', { w: 700 }); }); chu('Sai ' + v.sai + ' lần', 270, y + 140, 10, '#f6dc96'); return; }
    if (v.kieu === 'phanxa') { chu('Kiếm hiện ở đâu bấm nhanh ở đó: ← ↑ → (hoặc 1 2 3)', 270, y + 40, 11, '#fff1d6'); for (let i = 0; i < 3; i++) { const [bx] = O3(i); hop(bx, y + 58, 148, 56, 12, v.dich === i ? 'rgba(242,207,114,.92)' : 'rgba(255,240,210,.12)'); chu(v.dich === i ? '⚔️' : ['←', '↑', '→'][i], bx + 74, y + 86, v.dich === i ? 28 : 18, '#fff6d6', { w: 800 }); } chu('Lượt ' + v.luot + '/8 · trúng ' + v.trung + ' · +' + v.diem + ' điểm', 270, y + 132, 11, '#f6dc96'); return; }
    if (v.kieu === 'canbang') { chu('Giữ ngọn mồi thẳng: bấm ← → để cân lại', 270, y + 40, 11, '#fff1d6'); hop(70, y + 92, 400, 8, 4, 'rgba(255,255,255,.18)'); hop(270 - 50, y + 90, 100, 12, 6, 'rgba(242,207,114,.6)'); const fx = 270 + v.goc * 190; chu('🔥', fx, y + 72, 30, '#fff', { w: 800 }); chu('Còn ' + Math.max(0, Math.ceil((v.het - now) / 1000)) + ' giây · giữ thẳng ' + Math.round(100 * v.trong / Math.max(.01, v.tong)) + '%', 270, y + 128, 11, '#f6dc96'); return; }
    if (v.kieu === 'oan') { chu('Chọn: 1 Kéo · 2 Búa · 3 Bao (thắng 2 ván là qua)', 270, y + 42, 10.5, '#fff1d6'); OAN.forEach((o, i) => { const [bx] = O3(i); hop(bx, y + 62, 148, 46, 10, 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + o, bx + 74, y + 85, 13, '#fff6d6', { w: 800 }); }); chu('Thắng ' + v.thang + ' · Thua ' + v.thua, 270, y + 130, 11, '#f6dc96'); }
    else { chu('Bấm Space / nút OK khi vạch vào ô vàng (3 lần)', 270, y + 42, 10.5, '#fff1d6'); const k = (Math.sin((performance.now() - v.t) / 420) + 1) / 2; hop(60, y + 66, 420, 20, 10, 'rgba(255,255,255,.15)'); hop(60 + 420 * .38, y + 66, 420 * .24, 20, 6, 'rgba(242,207,114,.8)'); hop(60 + 420 * k - 3, y + 60, 6, 32, 3, '#fff'); chu('Lần ' + v.lan + '/3 · +' + v.diem + ' điểm', 270, y + 118, 11, '#f6dc96'); } }
  function veHUD() {
    chu('Người xem bình luận: "vỏ chuối" thả bẫy · "chạy nhanh" · "x2" nhân đôi lộc', 270, 948, 8.5, '#fff1d6', { w: 700 });
    const now = performance.now(); G.tb = G.tb.filter(m => now - m.t < 3500); G.tb.forEach((m, i) => { ctx.font = `800 11px ${UI}`; const w = ctx.measureText(m.s).width + 24; hop(270 - w / 2, 520 - i * 26, w, 22, 11, 'rgba(20,6,4,.82)'); chu(m.s, 270, 531 - i * 26, 11, m.c, { w: 800 }); }); }
  function veKet() { const y = 300; the(y, 360); chu('🏮 Tổng kết ' + gten(), 270, y + 24, 16, '#ffe39a', { f: SERIF, w: 800 });
    [['Lộc nhặt được', G.loc + (G.x2 ? ' (đã x2)' : '')], ['Trả lời đúng', G.dung + '/' + G.soCau + ' câu × 10'], ['Nhiệm vụ', (G.nv ? G.nv.diem : 0) + ' điểm'], ['Dâng mã, hoá mã', G.maDiem + ' điểm'], ['Nhặt phải bẫy', G.bay + ' × −5'], ['Điểm phòng này', diem()]].forEach(([a, b], i) => { chu(a, 80, y + 64 + i * 22, 12, '#fff1d6', { a: 'left' }); chu(String(b), 460, y + 64 + i * 22, 12, '#ffe39a', { a: 'right', w: 800 }); });
    chu('🏆 Bảng xếp hạng', 270, y + 190, 13, '#ffe39a', { f: SERIF, w: 800 }); let b = {}; try { b = JSON.parse(localStorage.getItem('pl_bxh') || '{}'); } catch (e) {} (BXH_CHUNG ? BXH_CHUNG.map(r => [r.ten, r]) : Object.entries(b).sort((a, c) => c[1].diem - a[1].diem)).slice(0, 5).forEach(([n, r], i) => { chu((i + 1) + '. ' + n, 80, y + 214 + i * 20, 11.5, n === TEN ? '#9fe0a8' : '#fff1d6', { a: 'left', w: 800 }); chu(r.diem + ' điểm · ' + r.loc + ' lộc · ' + r.dung + ' đúng', 460, y + 214 + i * 20, 10.5, '#f6dc96', { a: 'right' }); });
    chu('Bấm Space / OK để về sân chọn đền khác', 270, y + 340, 11, '#fff1d6'); }
  /* ---- 01/12 15:00 anh Linh: câu hỏi rơi trên chiếu (lúc thỉnh, thay khăn áo), cứ 20 giây 1 cuộn; nhặt được thì có 15 giây trả lời ---- */
  const BUOC_HOI = /^(thinh\w*|tungkhan|thayao\d*|nghe\d*|gio\d*|ngoi\d*b?|vai\d)$/;
  function thaCau() { if (MP.on && !MP.leader) return; const c = cauTiep(); if (!c) return; MP.roi([{ e: '📜', loai: 'cau', c, x0: 270 + (Math.random() - .5) * 100, y0: 640, x: 50 + Math.random() * 440, y: 830 + Math.random() * 330, t: performance.now(), d: 1100 }]); tb('📜 Ông từ thả câu hỏi xuống chiếu, nhặt đi con!'); noiOT('Có câu hỏi rơi trên chiếu, con chạy ra nhặt đi!'); }
  function moCau() { const r = G.roi.find(r => r.loai === 'cau' && Math.hypot(P.x - r.x, (P.y - r.y) * 1.4) < 46); if (!r) return; G.q = { c: r.c, t: performance.now(), rid: r.rid }; G.chon = -1; G.soCau++; }
  function traLoi(i) { const q = G.q; if (!q || G.chon !== -1) return; G.chon = i < 0 ? -2 : i; G.chonT = performance.now(); if (i === q.c[2]) { G.dung++; tb('✅ Đúng rồi! +10 điểm', '#9fe0a8'); noiOT('Giỏi lắm, đúng rồi con!'); } else { G.sai++; tb(i < 0 ? '⏰ Hết 15 giây · đáp án: ' + q.c[1][q.c[2]] : '❌ Chưa đúng · đáp án: ' + q.c[1][q.c[2]], '#ff9a9a'); } }
  /* ---- vẽ nhân vật vẽ sẵn (cnm) riêng cho ông từ và người chơi khác: không phụ thuộc cài đặt con nhang của trang live ---- */
  const RV = { meta: null, img: {}, tint: new Map() };
  fetch('cnm/meta.json?v=9').then(r => r.json()).then(m => { RV.meta = m; ['nu', 'nam', 'nuA', 'namA', 'nuK', 'namK', 'nuT', 'namT', 'nuU', 'namU', 'nuG', 'namG', 'nuL', 'namL', 'nuQ', 'namQ'].forEach(k => { const im = new Image(); im.src = 'cnm/' + k + '.webp?v=9'; RV.img[k] = im; }); }).catch(() => {});
  function rvLop(x, a, hex) { if (!a || !a.naturalWidth || !hex) return; const c = document.createElement('canvas'); c.width = a.naturalWidth; c.height = a.naturalHeight; const q = c.getContext('2d'); q.drawImage(a, 0, 0); q.globalCompositeOperation = 'multiply'; q.fillStyle = hex; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = 'destination-in'; q.drawImage(a, 0, 0); x.drawImage(c, 0, 0); }
  function rvAnh(sx, nv) { const k = sx + JSON.stringify(nv); let c = RV.tint.get(k); if (c) return c; const b = RV.img[sx]; if (!b || !b.naturalWidth || !['A', 'K', 'T', 'U', 'G'].every(m => RV.img[sx + m] && RV.img[sx + m].complete)) return null; c = document.createElement('canvas'); c.width = b.naturalWidth; c.height = b.naturalHeight; const q = c.getContext('2d'); q.drawImage(b, 0, 0);
    rvLop(q, RV.img[sx + 'A'], nv.ao); rvLop(q, RV.img[sx + 'K'], nv.khan); rvLop(q, RV.img[sx + 'T'], nv.toc); rvLop(q, RV.img[sx + 'U'], nv.quan); rvLop(q, RV.img[sx + 'G'], nv.giay); rvLop(q, RV.img[sx + 'L'], nv.lung); if (RV.tint.size > 40) RV.tint.delete(RV.tint.keys().next().value); RV.tint.set(k, c); return c; }
  const RV_HUONG = ['front', 'fr', 'right', 'br', 'back', 'bl', 'left', 'fr'];
  function veNguoi(o, t, huong) { const sx = o.sex === 'nam' ? 'nam' : 'nu', M = RV.meta && RV.meta[sx], src = M && rvAnh(sx, o.nv || {}); if (!src) return false; const dx = o.x - (o._px == null ? o.x : o._px), dy = o.y - (o._py == null ? o.y : o._py), mv = Math.hypot(dx, dy); o._px = o.x; o._py = o.y;
    if (mv > .3) { o._d = ((Math.round(Math.atan2(dx, dy) / (Math.PI / 4)) % 8) + 8) % 8; o._mt = t; o._wd = (o._wd || 0) + mv; } const di = o._mt != null && t - o._mt < .2; let d = huong != null && !di ? huong : (o._d == null ? 0 : o._d), key = RV_HUONG[d], mir = d === 7;
    if (di && d !== 0 && d !== 4) { key = 'w' + (Math.floor(o._wd / 8) % 4); mir = d >= 5; } const O = RV.meta.order, r = M.rects[key] || M.rects.front, idx = O.indexOf(M.rects[key] ? key : 'front'), kk = 2 * (.88 + .24 * (o.y - 795) / 405), sc = 70 / RV.meta.standH * kk, dw = r[2] * sc, dh = r[3] * sc, bob = di ? Math.abs(Math.sin(o._wd * .4)) * 3 : Math.sin(t * 1.8 + o.x) * .6;
    ctx.save(); ctx.translate(o.x, o.y); ctx.globalAlpha = .28; ctx.beginPath(); ctx.ellipse(0, 2, dw * .4, dw * .1, 0, 0, 7); ctx.fillStyle = '#000'; ctx.fill(); ctx.globalAlpha = 1; ctx.translate(0, -bob); if (mir) ctx.scale(-1, 1); ctx.drawImage(src, idx * M.cw + r[0], r[1], r[2], r[3], -dw / 2, -dh, dw, dh); ctx.restore();
    chu(o.name, o.x, o.y - dh - 6, 12, '#fff6d6', { w: 800 }); return true; }
  /* ---- ông từ đứng đầu chiếu bên phải: hướng dẫn, khen ---- */
  const OT = { name: 'Ông từ', sex: 'nam', x: 492, y: 808, nv: { ao: '#5b3a24', khan: '#28232a', toc: '#28232a', quan: '#efede6', giay: '#28232a' } }, OT_NOI = { s: '', t: 0 };
  function noiOT(s) { OT_NOI.s = s; OT_NOI.t = performance.now(); }
  function veOT(t) { veNguoi(OT, t, 0);
    const now = performance.now(); if (OT_NOI.s && now - OT_NOI.t < 6000) { ctx.font = `800 13px ${UI}`; const dong = []; let d = ''; OT_NOI.s.split(' ').forEach(w => { const th = d ? d + ' ' + w : w; if (ctx.measureText(th).width > 210) { dong.push(d); d = w; } else d = th; }); dong.push(d); const w = 230, h = 16 + dong.length * 17, x = OT.x - w + 22, y = OT.y - 150 - h; hop(x, y, w, h, 10, 'rgba(255,248,230,.96)'); ctx.beginPath(); ctx.moveTo(OT.x - 6, y + h); ctx.lineTo(OT.x + 6, y + h); ctx.lineTo(OT.x + 2, y + h + 10); ctx.fill(); dong.forEach((l, i) => chu(l, x + w / 2, y + 16 + i * 17, 13, '#5a1a10', { w: 800 })); } }
  /* ---- bảng điểm trên đầu nhân vật ---- */
  function veDiemDau() { const k = 2 * (.88 + .24 * (P.y - 795) / 405), y = P.y - 84 * k, s = '⭐ ' + diem() + '  🧧 ' + G.loc + '  ✅ ' + G.dung; ctx.font = `800 11px ${UI}`; const w = ctx.measureText(s).width + 18; hop(P.x - w / 2, y - 10, w, 20, 10, 'rgba(60,10,8,.88)'); ctx.strokeStyle = '#e6b552'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(P.x - w / 2, y - 10, w, 20, 10); ctx.stroke(); chu(s, P.x, y + 1, 11, '#ffe39a', { w: 800 }); if (performance.now() < G.nhanhDen) chu('⚡', P.x + w / 2 + 8, y, 13, '#fff'); }
  /* ---- dâng mã & hoá mã (giá có mã trong tab Mã dâng của chị Quỳnh) ---- */
  const VUNG_DANG = [150, 818], LO_X = [470, 1000], HD_NHA = [[90, 598], [470, 598]];
  function maKhoiDong() { if (G.M || !X) return; const id = X.MA_GIA[gid()]; G.M = { ph: id ? 'cho' : 'khong', dung: id, ds: [], mang: null, va: null, t: performance.now() }; if (!id) return;
    if (X.MA.ph === 'xuong') { X.MA.ph = ''; [2, 3].forEach((k, j) => { const h = X.HAU_DANG[k]; if (h && h.x != null) { h.x = HD_NHA[j][0]; h.y = HD_NHA[j][1]; if (h.seat) { h.seat.x = h.x; h.seat.y = h.y; } h.mang = false; h.maToi = false; } }); } /* game tự lo dâng mã: hầu dâng chưa bê mã lên */
    const khac = X.MA_HANG.map((m, i) => i + 1).filter(n => n !== id).sort(() => Math.random() - .5).slice(0, 3), ds = [id].concat(khac).sort(() => Math.random() - .5);
    const cho = [[110, 950], [230, 1080], [360, 930], [300, 1170], [90, 1130], [420, 1110]].sort(() => Math.random() - .5);
    G.M.ds = ds.map((n, i) => ({ n, x: cho[i][0], y: cho[i][1], x0: cho[i][0], y0: cho[i][1] })); if (MP.cho_ma) { MP.nhanMa(MP.cho_ma); MP.cho_ma = null; } }
  function maGan() { return G.M && G.M.ds.filter(m => !m.boc && !m.mat && !m.khac).sort((a, b) => Math.hypot(P.x - a.x, P.y - a.y) - Math.hypot(P.x - b.x, P.y - b.y))[0]; }
  function maOK() { const M = G.M; if (!M) return; const now = performance.now();
    if (M.ph === 'dang' && !M.mang) { const m = maGan(); if (m && Math.hypot(P.x - m.x, (P.y - m.y) * 1.3) < 60) { m.boc = true; M.mang = m; MP.gui('boc', { n: m.n }); tb('Đã nhấc ' + X.MA_TEN[m.n - 1] + ', mang lên đặt cạnh sập'); } else tb('Lại gần một mã rồi bấm OK để nhấc lên'); return; }
    if (M.ph === 'dang' && M.mang && Math.hypot(P.x - VUNG_DANG[0], P.y - VUNG_DANG[1]) < 70) { datMa(); return; }
    if (M.ph === 'hoa' && !M.mang && Math.hypot(P.x - VUNG_DANG[0], P.y - VUNG_DANG[1]) < 70 && X.MA.dat === X.MA.idx) { X.MA.dat = null; M.mang = { n: M.dung, hoa: true }; tb('Đã nhấc mã, mang ra lò hoá mã 🔥'); return; }
    if (M.ph === 'hoa' && M.mang && M.mang.hoa && Math.hypot(P.x - LO_X[0], P.y - LO_X[1]) < 70) { hoaXong(true); return; } }
  function datMa() { const M = G.M, m = M.mang; M.mang = null; if (m.n === M.dung) { m.mat = true; X.MA.dat = X.MA.idx; G.maDiem += 20; MP.gui('dang', {}); M.ph = 'xong_dang'; tb('🙏 Dâng đúng mã! +20 điểm', '#9fe0a8'); noiOT('Con dâng đúng ' + X.MA_TEN[m.n - 1] + ' cho ngài rồi, giỏi lắm!'); }
    else { G.maDiem -= 5; M.ph = 'va'; m.boc = false; m.x = P.x + 30; m.y = P.y + 10; M.va = { t: performance.now(), sai: m }; MP.gui('tra', { n: m.n }); tb('😱 Dâng nhầm ' + X.MA_TEN[m.n - 1] + '! −5', '#ff9a9a'); noiOT('Nhầm mã rồi con ơi! Mã của giá này là ' + X.MA_TEN[M.dung - 1] + '.'); } }
  function hoaXong(minh) { const M = G.M; M.mang = null; M.ph = 'xong'; M.lua = performance.now(); try { X.MA.dat = null; X.hoaMa(null); } catch (e) { try { X.MA_DA_HOA.add(X.MA.idx); } catch (e2) {} } if (minh) { G.maDiem += 15; MP.gui('hoa', {}); tb('🔥 Hoá mã dâng ngài! +15 điểm', '#9fe0a8'); noiOT('Con hoá mã chu đáo lắm, ngài chứng cho rồi!'); } else noiOT('Hầu dâng đã mang mã đi hoá thay con.'); }
  function maCapNhat(b) { const M = G.M; if (!M || M.ph === 'khong') return; const now = performance.now();
    if (M.ph === 'cho' && b && !/^thinh/.test(b)) { M.ph = 'dang'; M.t = now; tb('🐎 Đến lúc dâng mã! Nhặt đúng mã của giá mang lên cạnh sập', '#ffe39a'); noiOT('Đến lúc dâng mã rồi! Con chọn đúng mã của ' + gten() + ', bấm OK nhấc lên, mang tới ô vàng cạnh sập.'); }
    if (M.ph === 'dang' && (now - M.t > 75000 || /^(khaiquang|dangnhang)$/.test(b))) { if (M.mang) { M.mang.boc = false; M.mang = null; } M.ph = 'hd_mang'; X.MA.ph = 'xuong'; noiOT('Hầu dâng mang mã lên thay con nhé.'); }
    if (M.ph === 'va') { const e = (now - M.va.t) / 1000, hd = [X.HAU_DANG[2], X.HAU_DANG[3]]; G.choang = now + 400;
      hd.forEach((h, j) => { if (!h) return; const tx = P.x + (j ? 46 : -46), ty = P.y + 4; if (e < 2.2) { const k = Math.min(1, e / 1.6), sx = HD_NHA[j][0], sy = HD_NHA[j][1]; h.x = sx + (tx - sx) * k; h.y = sy + (ty - sy) * k; h.state = 'walk'; h.pose = 'walk'; } else if (e < 4) { h.x = tx; h.y = ty; h.state = 'stand'; h.pose = 'stand'; } });
      if (e > 2.2 && !M.va.bop) { M.va.bop = 1; tb('👋 Bốp! Hầu dâng 3 vả', '#ff9a9a'); } if (e > 3 && M.va.bop === 1) { M.va.bop = 2; tb('👋 Bốp! Hầu dâng 4 vả', '#ff9a9a'); }
      if (e >= 4) { hd.forEach((h, j) => { if (h && h.seat) { h.seat.x = HD_NHA[j][0]; h.seat.y = HD_NHA[j][1]; } }); M.va.sai.x = M.va.sai.x0; M.va.sai.y = M.va.sai.y0; M.ph = 'hd_mang'; X.MA.ph = 'xuong'; } }
    if (M.ph === 'hd_mang' || M.ph === 'xong_dang') { if (M.ph === 'hd_mang' && X.MA.dat === X.MA.idx) M.ds.forEach(m => { if (m.n === M.dung) m.mat = true; }); if (X.MA.dat === X.MA.idx && G.buoc.has('kq') && b && !/^(khaiquang|dangnhang)$/.test(b) || (X.MA.dat === X.MA.idx && b === 'mua')) { M.ph = 'hoa'; M.t = now; tb('🔥 Sau khai quang: mang mã ra lò hoá mã!', '#ffe39a'); noiOT('Khai quang xong rồi, con ra cạnh sập nhấc mã, mang ra lò hoá mã nhé!'); } }
    if (M.ph === 'hoa' && now - M.t > 60000 && !M.mang) { X.MA.ph = 'hoa_xuong'; M.ph = 'hd_hoa'; noiOT('Hầu dâng mang mã đi hoá thay con nhé.'); }
    if (M.ph === 'hd_hoa' && X.MA.chay) { M.ph = 'xong'; } }
  function veMaGame(t) { const M = G.M; if (!M || M.ph === 'khong' || !X) return; const now = performance.now();
    if (M.ph === 'dang' || (M.mang && M.mang.hoa) || M.ph === 'hoa') { const [x, y] = M.ph === 'dang' ? VUNG_DANG : (M.mang ? LO_X : VUNG_DANG); ctx.save(); ctx.globalAlpha = .45 + .25 * Math.sin(t * 5); ctx.beginPath(); ctx.ellipse(x, y, 58, 20, 0, 0, 7); ctx.fillStyle = '#ffd34d'; ctx.fill(); ctx.restore(); chu(M.ph === 'dang' ? '⬆ Đặt mã dâng ngài' : M.mang ? '🔥 Lò hoá mã' : '⬆ Nhấc mã đi hoá', x, y + 30, 10, '#fff6d6', { w: 800 }); }
    if (M.ph === 'hoa' || (M.lua && now - M.lua < 5000) || M.ph === 'hd_hoa') { const [x, y] = LO_X; ctx.save(); ctx.translate(x, y); ctx.scale(1.5, 1.5); hop(-30, -46, 60, 50, 6, '#7a2a18'); hop(-36, -54, 72, 10, 4, '#a8502a'); hop(-14, -30, 28, 30, 4, '#2a0905'); ctx.font = (M.lua && now - M.lua < 5000 ? 46 : 22) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('🔥', Math.sin(t * 9) * 2, -24 - (M.lua && now - M.lua < 5000 ? 20 : 0)); ctx.restore(); }
    M.ds.forEach(m => { if (m.mat || m.boc || m.khac) return; const [, c, y2] = X.MA_HANG[m.n - 1], k = 1.1 * (.9 + .25 * (m.y - 800) / 400), nh = Math.max(0, Math.sin(t * 4 + m.n)); ctx.save(); ctx.translate(m.x, m.y - nh * 5); ctx.scale(k, k); try { X.veMa(c, y2); } catch (e) {} ctx.restore(); if (M.ph === 'dang' && maGan() === m && Math.hypot(P.x - m.x, (P.y - m.y) * 1.3) < 60) chu('OK: nhấc', m.x, m.y + 18, 10, '#ffe39a', { w: 800 }); });
    if (M.mang) { const it = X.MA_HANG[M.mang.n - 1], k2 = 2 * (.88 + .24 * (P.y - 795) / 405); ctx.save(); ctx.translate(P.x, P.y - 100 * k2); ctx.scale(.9, .9); try { X.veMa(it[1], it[2]); } catch (e) {} ctx.restore(); }
    if (M.ph === 'va' && M.va.bop) { const e = (now - M.va.t) / 1000; if (e < 4) { ctx.save(); ctx.font = '34px serif'; ctx.textAlign = 'center'; ctx.globalAlpha = Math.max(.55, 1 - ((e - 2.2) % .8) / .8); ctx.fillText('👋', P.x + (M.va.bop === 1 ? -26 : 26), P.y - 120); ctx.font = '900 22px ' + UI; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#9c1c12'; ctx.lineWidth = 4; ctx.strokeText('BỐP!', P.x, P.y - 160); ctx.fillText('BỐP!', P.x, P.y - 160); ctx.restore(); } } }
  /* ---- 01/12 anh Linh: nhiều người chơi cùng một đền (Supabase Realtime, chung dự án với website daomau) — ai nhanh người ấy được ---- */
  const MP = { on: false, leader: true, id: Math.random().toString(36).slice(2, 10), t0: Date.now(), ban: {}, ch: null, cho_ma: null, sent: 0, rid: 0,
    gui(loai, d) { if (!this.on || !this.ch) return; try { this.ch.send({ type: 'broadcast', event: 'g', payload: Object.assign({ l: loai, by: this.id, ten: TEN }, d) }); } catch (e) {} },
    roi(ds) { const now = performance.now(); ds.forEach(r => { r.rid = r.rid || this.id + '_' + (++this.rid); G.roi.push(r); }); if (this.on) this.gui('roi', { ds: ds.map(r => Object.assign({}, r, { t: r.t - now })) }); },
    nhanMa(ds) { if (!G.M || !G.M.ds.length) { this.cho_ma = ds; return; } G.M.ds = ds.map(m => ({ n: m.n, x: m.x, y: m.y, x0: m.x, y0: m.y })); },
    nhan(d) { const now = performance.now(), M = G.M;
      if (d.l === 'p') { let o = this.ban[d.by]; if (!o) { o = this.ban[d.by] = { name: d.ten, sex: d.gt, x: d.x, y: d.y, state: 'stand', pose: 'stand', seat: { x: d.x, y: d.y, s: 1, lean: 0 }, wp: [], q: [], lv: 2 }; tb('🙋 ' + d.ten + ' vào cùng đền', '#9fe0a8'); }
        Object.assign(o, { name: d.ten, sex: d.gt === 'nam' ? 'nam' : 'nu', nv: Object.assign({ ao: '#2a62b8', khan: '#28232a', toc: '#28232a', quan: '#efede6', giay: '#28232a' }, d.nv || {}), tx: d.x, ty: d.y, diem: d.d, mang: d.m, seen: now }); return; }
      if (d.l === 'roi') { d.ds.forEach(r => { if (!G.roi.some(v => v.rid === r.rid)) G.roi.push(Object.assign({}, r, { t: now + r.t })); }); return; }
      if (d.l === 'nhat') { const r = G.roi.find(v => v.rid === d.rid); G.roi = G.roi.filter(v => v.rid !== d.rid); if (r && r.loai === 'cau') tb('📜 ' + d.ten + ' nhặt được câu hỏi trước', '#ffb38a'); if (G.q && G.q.rid === d.rid && G.chon === -1 && now - G.q.t < 400) { G.q = null; G.soCau--; } return; }
      if (d.l === 'ma?' && this.leader && M && M.ds.length) { this.gui('ma', { ds: M.ds.map(m => ({ n: m.n, x: m.x0, y: m.y0 })) }); return; }
      if (d.l === 'ma' && !this.leader) { this.nhanMa(d.ds); return; }
      if (!M || M.ph === 'khong') return;
      if (d.l === 'boc') { const m = M.ds.find(v => v.n === d.n); if (m) m.khac = d.by; if (M.mang && M.mang.n === d.n && !M.mang.hoa) { M.mang = null; } return; }
      if (d.l === 'tra') { const m = M.ds.find(v => v.n === d.n); if (m) m.khac = null; return; }
      if (d.l === 'dang' && (M.ph === 'cho' || M.ph === 'dang')) { if (M.mang) { M.mang.boc = false; M.mang = null; } M.ds.forEach(m => { if (m.n === M.dung) m.mat = true; }); X.MA.dat = X.MA.idx; M.ph = 'xong_dang'; tb('🐎 ' + d.ten + ' đã dâng đúng mã trước', '#ffb38a'); noiOT(d.ten + ' nhanh tay dâng đúng mã rồi!'); return; }
      if (d.l === 'hoa' && /^(hoa|xong_dang|hd_mang)$/.test(M.ph)) { M.mang = null; M.ph = 'xong'; M.lua = now; try { X.MA.dat = null; X.hoaMa(null); } catch (e) {} tb('🔥 ' + d.ten + ' đã hoá mã trước', '#ffb38a'); noiOT(d.ten + ' hoá mã nhanh quá!'); } },
    batDau() { if (this.ch || /[?&]mp=0/.test(location.search) || !gid()) return; this.ch = 1; const s2 = document.createElement('script'); s2.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'; s2.onerror = () => {};
      s2.onload = () => { try { const sb = window.supabase.createClient('https://buqoemwqduyeqlkjrkul.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1cW9lbXdxZHV5ZXFsa2pya3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDQ1NDgsImV4cCI6MjExMTU4MDU0OH0.CEgyBmLLinA4at0_oDuFfbnrv_cxHWeA8odaTMkCaD4');
        const ch = sb.channel('pl-' + gid(), { config: { broadcast: { self: false }, presence: { key: this.id } } }); this.ch = ch;
        ch.on('broadcast', { event: 'g' }, ({ payload }) => { try { this.nhan(payload); } catch (e) {} });
        ch.on('presence', { event: 'sync' }, () => { const st = ch.presenceState(), ds = Object.values(st).map(a => a[0]).filter(Boolean); const cu = this.leader; this.leader = !ds.some(v => v.t0 < this.t0 || (v.t0 === this.t0 && v.id < this.id)); Object.keys(this.ban).forEach(k => { if (!st[k]) { const o = this.ban[k]; delete this.ban[k]; if (o) tb('👋 ' + o.name + ' rời đền'); } }); if (this.leader && G.M && G.M.ds.length) this.gui('ma', { ds: G.M.ds.map(m => ({ n: m.n, x: m.x0, y: m.y0 })) }); });
        ch.subscribe(async st => { if (st === 'SUBSCRIBED') { this.on = true; try { await ch.track({ id: this.id, ten: TEN, t0: this.t0 }); } catch (e) {} this.gui('ma?', {}); } }); } catch (e) { this.ch = null; } };
      document.head.appendChild(s2); },
    capNhat() { if (!this.on) return; const now = performance.now(), dang = Math.abs(P.x - (this.lx || 0)) + Math.abs(P.y - (this.ly || 0)) > 1; if (now - this.sent > (dang ? 180 : 1500)) { this.sent = now; this.lx = P.x; this.ly = P.y; let nv = null; try { nv = JSON.parse(localStorage.getItem('dm_nv') || 'null'); } catch (e) {} this.gui('p', { x: Math.round(P.x), y: Math.round(P.y), d: diem(), m: G.M && G.M.mang ? G.M.mang.n : 0, gt: P.sex, nv }); }
      Object.values(this.ban).forEach(o => { const dx = o.tx - o.x, dy = o.ty - o.y, d = Math.hypot(dx, dy); if (d > 1) { o.x += dx * .2; o.y += dy * .2; } if (now - o.seen > 20000) delete this.ban[Object.keys(this.ban).find(k => this.ban[k] === o)]; }); },
    ve(t) { Object.values(this.ban).sort((a, b) => a.y - b.y).forEach(o => { const k = 2 * (.88 + .24 * (o.y - 795) / 405); veNguoi(o, t, 4);
      if (o.mang && X) { const it = X.MA_HANG[o.mang - 1]; if (it) { ctx.save(); ctx.translate(o.x, o.y - 118 * k); ctx.scale(.9, .9); try { X.veMa(it[1], it[2]); } catch (e) {} ctx.restore(); } }
      const s3 = '⭐ ' + (o.diem || 0), y = o.y - 100 * k; ctx.font = `800 10px ${UI}`; const w = ctx.measureText(s3).width + 14; hop(o.x - w / 2, y - 9, w, 18, 9, 'rgba(20,40,70,.85)'); chu(s3, o.x, y + 1, 10, '#cfe6ff', { w: 800 }); }); } };
  /* ---- vòng chính ---- */
  let last = performance.now();
  window.GG = {
    ve(t, o) { nhan(o); const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; maKhoiDong(); MP.batDau(); MP.capNhat(); diChuyen(dt); nvCapNhat(dt); capNhatRoi(); veRoi(); veMaGame(t); veOT(t); MP.ve(t); { const k = 2 * (.88 + .24 * (P.y - 795) / 405); ctx.save(); ctx.translate(P.x, P.y); ctx.scale(k, k); ctx.translate(-P.x, -P.y); try { drawPerson(P, t); } catch (e) {} ctx.restore(); veDiemDau(); } /* 01/12 anh Linh: người chơi to ~200%, dùng nhân vật vẽ sẵn như con nhang */
      const b = (() => { try { return buocDangLe() || ''; } catch (e) { return ''; } })();
      if (b) G.buoc.add(b); if (/^(khaiquang|dangnhang)$/.test(b)) G.buoc.add('kq');
      if (G.ph !== 'ket' && BUOC_HOI.test(b) && !G.roi.some(r => r.loai === 'cau') && !G.q && now - G.cauT > (G.cauT ? 20000 : 5000)) { G.cauT = now; thaCau(); } /* 20 giây 1 câu, câu đầu sau 5 giây */
      if (!G.daChao && now - G.t0 > 1500) { G.daChao = 1; noiOT('Chào ' + TEN + '! Lúc thỉnh và thay khăn áo sẽ có câu hỏi rơi xuống chiếu, con chạy ra nhặt nhé.'); }
      maCapNhat(b);
      if (!G.nvXong && G.ph === 'tudo' && !G.q && ((G.M && G.M.ph === 'xong') || (G.M && G.M.ph === 'khong' && G.buoc.size > 0 && !BUOC_HOI.test(b) && now - G.t0 > 30000) || now - G.t0 > 420000)) { G.nvXong = true; batDauNV(); noiOT('Giờ đến nhiệm vụ riêng của ' + gten() + ': ' + nvPhong().ten + '!'); }
      if (/^(phatloc|tungloc|tungloc2|banloc|tientung|loctung|locqua|phatlixi|loc)$/.test(b) && !G.daLoc) { G.daLoc = true; thaLoc(14); tb('🎁 Cô phát lộc! Đi nhặt lộc nào'); setTimeout(() => thaLoc(10), 9000); }
      if (/^(segia0|segia|xegia)$/.test(b)) G.daXe = true; else if (G.daXe && G.ph !== 'ket') { G.ph = 'ket'; luuDiem(); }
      if (G.ph !== 'ket' && !G.daLoc && now - G.t0 > 240000 && Q.get('locsom') !== '0') { G.daLoc = true; thaLoc(14); tb('🎁 Cô ban lộc! Đi nhặt lộc nào'); } },
    G, P, MP, ok, maOK, thaLoc, thaBay, nguoiXem, batDauNV, hud(t, o) { nhan(o); veHUD(); if (G.ph === 'ket') veKet(); else if (G.q) veHoi(); else if (G.ph === 'nv') veNV(); }
  };
  /* ---- chạm / nút điện thoại ---- */
  const cv = document.querySelector('canvas');
  cv && cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; for (let i = 0; i < 3; i++) { const [bx] = O3(i); if (x >= bx && x <= bx + 148) { if (G.q && y >= 660 && y <= 706) chon(i); if (G.ph === 'nv' && /^(oan|mau|phanxa)$/.test(G.nv.kieu) && y >= 648 && y <= 704) chon(i); } } if (G.ph === 'nv' && G.nv.kieu === 'thutu') { for (let i = 0; i < 4; i++) { const bx = 36 + (i % 2) * 236, by = 642 + Math.floor(i / 2) * 40; if (x >= bx && x <= bx + 228 && y >= by && y <= by + 34) nvChon(i); } } if (G.ph === 'nv' && G.nv.kieu === 'nhip') ok(); if (G.ph === 'ket') ok(); });
  if (NUT) { const st = document.createElement('style'); st.textContent = '.gn{position:fixed;z-index:99;width:58px;height:58px;border-radius:50%;border:2px solid #e6b552;background:rgba(60,10,8,.75);color:#ffe39a;font:800 22px sans-serif;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}'; document.head.appendChild(st);
    const mk = (txt, css, down, up) => { const b = document.createElement('div'); b.className = 'gn'; b.textContent = txt; b.style.cssText = css; const on = e => { e.preventDefault(); down(); }, off = e => { e.preventDefault(); up && up(); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); document.body.appendChild(b); };
    [['▲', 'u', 'left:72px;bottom:136px'], ['▼', 'd', 'left:72px;bottom:16px'], ['◀', 'l', 'left:12px;bottom:76px'], ['▶', 'r', 'left:132px;bottom:76px']].forEach(([t, k, c]) => mk(t, c, () => { nut[k] = 1; if (G.ph === 'nv') nvPhim({ u: 'arrowup', d: 'arrowdown', l: 'arrowleft', r: 'arrowright' }[k]); }, () => nut[k] = 0));
    mk('OK', 'right:20px;bottom:60px;width:76px;height:76px;font-size:20px', ok); mk('⌂', 'right:20px;top:20px;width:44px;height:44px;font-size:20px', veSan); }
})();
