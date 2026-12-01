/* Chế độ chơi trong từng giá hầu (trang chính ?game=1&ds=<giá>) — 01/12/2026 anh Linh.
   Người chơi điều khiển 1 nhân vật đi trên chiếu đỏ phía dưới sập: trả lời câu hỏi của ông từ, làm nhiệm vụ riêng của giá,
   nhặt lộc lúc cô phát lộc. Người xem live tương tác: "vỏ chuối" thả bẫy (nhặt phải trừ điểm), "nhanh" giúp chạy nhanh,
   "x2" nhân đôi lộc phòng này, thả tim giúp chạy nhanh. Hết giá (xe giá) hiện bảng điểm rồi về sân chọn đền. */
(function () {
  let ctx, drawPerson, buocDangLe, GIA; const nhan = o => { if (o) ({ ctx, drawPerson, buocDangLe, GIA } = o); };
  const Q = new URLSearchParams(location.search), TEN = (Q.get('ten') || 'Người chơi').slice(0, 20), NUT = Q.get('nut') !== '0';
  const W = 540, H = 960, SERIF = '"Noto Serif","Times New Roman",serif', UI = '"Segoe UI","Noto Sans",Arial,sans-serif';
  const gid = () => { try { return GIA().id; } catch (e) { return ''; } }, gten = () => { try { return GIA().ten; } catch (e) { return ''; } };
  /* ---- câu hỏi: tạm câu mẫu, thay bằng bộ của chị Quỳnh ---- */
  const HOI_CHUNG = [
    ['Tín ngưỡng thờ Mẫu Tam phủ của người Việt được UNESCO ghi danh năm nào?', ['2013', '2016', '2019'], 1],
    ['Tam toà Thánh Mẫu gồm Mẫu Thượng Thiên, Mẫu Thượng Ngàn và…', ['Mẫu Thoải', 'Mẫu Âu Cơ', 'Mẫu Liễu'], 0],
    ['Mẫu Thượng Ngàn cai quản miền nào?', ['Sông nước', 'Núi rừng', 'Bầu trời'], 1],
    ['Người hát văn trong một canh hầu gọi là gì?', ['Cung văn', 'Hầu dâng', 'Thủ nhang'], 0],
    ['Người giúp việc cho thanh đồng khi thay khăn áo gọi là gì?', ['Cung văn', 'Hầu dâng', 'Ông từ'], 1]];
  const HOI = { /* id giá: [[câu, [3 đáp án], số thứ tự đúng]] — điền từ file của chị Quỳnh */ };
  const hoiPhong = () => { const ds = HOI[gid()] || HOI_CHUNG; return ds.slice(0, 3); };
  /* ---- nhiệm vụ riêng mỗi giá ---- */
  const NV = { caube: { kieu: 'oan', ten: 'Oẳn tù tì với Cậu' } };
  const NHIP = { ongbay: 'Rót rượu dâng Ông', ongmuoi: 'Rót rượu dâng Ông', ongbo: 'Rót rượu dâng Quan', cobo: 'Chèo thuyền theo nhịp', codoi2: 'Múa quạt theo nhịp', codoi: 'Múa quạt theo nhịp', cochin: 'Múa quạt theo nhịp', cosau: 'Múa quạt theo nhịp', cobe2: 'Múa quạt theo nhịp', tamtoa: 'Dâng hương đúng nhịp', chaube: 'Múa mồi theo nhịp', chaulu: 'Múa mồi theo nhịp' };
  const nvPhong = () => NV[gid()] || { kieu: 'nhip', ten: NHIP[gid()] || (/^quan/.test(gid()) ? 'Múa kiếm theo nhịp' : /^chua/.test(gid()) ? 'Múa quạt theo nhịp' : 'Dâng hương đúng nhịp') };
  /* ---- trạng thái ---- */
  const G = { ph: 'cho', t0: performance.now(), hoi: [], hi: 0, chon: -1, chonT: 0, dung: 0, nv: null, loc: 0, bay: 0, x2: false, nhanhDen: 0, roi: [], tb: [], daLoc: false, daXe: false, ket: null, likes: 0, luot: {} };
  const P = { name: TEN, nhan: TEN, coat: '#c62a22', sex: 'nam', hairC: '#1c120c', x: 270, y: 1120, state: 'stand', pose: 'stand', seat: { x: 270, y: 1120, s: 1.3, lean: 0 }, wp: [], q: [], lv: 1 };
  try { window.__that && window.__that.add(TEN); } catch (e) {}
  const phim = {}, nut = {};
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); phim[k] = 1; if (k === ' ' || k === 'enter') { ok(); e.preventDefault(); } if (/^[123]$/.test(k)) chon(+k - 1); if (k === 'escape') veSan(); if (k.startsWith('arrow')) e.preventDefault(); });
  addEventListener('keyup', e => { phim[e.key.toLowerCase()] = 0; });
  const tb = (s, c) => { G.tb.push({ s, c: c || '#ffe39a', t: performance.now() }); if (G.tb.length > 4) G.tb.shift(); };
  const scale = y => 1.3 * Math.min(1.45, .8 + (y - 640) / 260 * .32);
  /* ---- điều khiển ---- */
  function diChuyen(dt) { let x = 0, y = 0; if (phim.arrowleft || phim.a || nut.l) x--; if (phim.arrowright || phim.d || nut.r) x++; if (phim.arrowup || phim.w || nut.u) y--; if (phim.arrowdown || phim.s || nut.d) y++;
    if (/^(hoi|nv)$/.test(G.ph)) { x = 0; y = 0; } const n = Math.hypot(x, y); const sp = (performance.now() < G.nhanhDen ? 260 : 150) * dt;
    if (n) { P.x = Math.max(10, Math.min(530, P.x + x / n * sp)); P.y = Math.max(795, Math.min(1200, P.y + y / n * sp * .8)); P.state = 'walk'; P.pose = 'walk'; } else { P.state = 'stand'; P.pose = 'stand'; }
    P.seat.x = P.x; P.seat.y = P.y; P.seat.s = scale(P.y); }
  function ok() { if (G.ph === 'ket') { veSan(); return; } if (G.ph === 'nv' && G.nv.kieu === 'nhip') nhipBam(); }
  function chon(i) { if (G.ph === 'hoi' && G.chon < 0) { G.chon = i; G.chonT = performance.now(); if (i === G.hoi[G.hi][2]) { G.dung++; tb('✅ Đúng! +10 điểm', '#9fe0a8'); } else tb('❌ Chưa đúng', '#ff9a9a'); } else if (G.ph === 'nv' && G.nv.kieu === 'oan') oanChon(i); }
  function veSan() { luuDiem(); location.href = 'pl/?ten=' + encodeURIComponent(TEN); }
  /* ---- nhiệm vụ ---- */
  function batDauNV() { const v = nvPhong(); G.nv = Object.assign({}, v, { lan: 0, thang: 0, thua: 0, kq: [], t: performance.now(), diem: 0 }); G.ph = 'nv'; tb('Nhiệm vụ: ' + v.ten); }
  const OAN = ['✌️ Kéo', '✊ Búa', '🖐 Bao'];
  function oanChon(i) { const v = G.nv; if (v.cho && performance.now() < v.cho) return; const c = Math.floor(Math.random() * 3), kq = i === c ? 'hoà' : (i - c + 3) % 3 === 1 ? 'thắng' : 'thua'; if (kq === 'thắng') v.thang++; if (kq === 'thua') v.thua++; v.kq.push([i, c, kq]); v.cho = performance.now() + 1500; tb('Bạn ' + OAN[i] + ' · Cậu ' + OAN[c] + ' → ' + kq, kq === 'thắng' ? '#9fe0a8' : kq === 'thua' ? '#ff9a9a' : '#ffe39a'); if (v.thang >= 2 || v.thua >= 2 || v.kq.length >= 5) { v.diem = v.thang >= 2 ? 20 : 5; setTimeout(() => { tb(v.thang >= 2 ? '🎉 Thắng Cậu! +20 điểm' : 'Cậu thắng rồi! +5 điểm vì đã chơi'); G.ph = 'tudo'; }, 1500); } }
  function nhipBam() { const v = G.nv; if (v.cho && performance.now() < v.cho) return; const k = (Math.sin((performance.now() - v.t) / 420) + 1) / 2, trung = Math.abs(k - .5) < .12; v.lan++; if (trung) v.diem += 10; v.kq.push(trung); v.cho = performance.now() + 600; tb(trung ? '✨ Đúng nhịp! +10' : 'Lệch nhịp rồi', trung ? '#9fe0a8' : '#ff9a9a'); if (v.lan >= 3) setTimeout(() => { G.ph = 'tudo'; tb('Xong nhiệm vụ: +' + v.diem + ' điểm'); }, 700); }
  /* ---- lộc rơi & đồ người xem thả ---- */
  const LOC = ['🌸', '🍊', '🍑', '🧧', '🌺', '🍌'.replace('🍌', '🍐')], BAY = ['🍌', '🪨', '🧦'];
  function thaLoc(n) { for (let i = 0; i < n; i++) G.roi.push({ e: LOC[Math.floor(Math.random() * LOC.length)], loai: 'loc', x0: 270 + (Math.random() - .5) * 120, y0: 640, x: 20 + Math.random() * 500, y: 800 + Math.random() * 390, t: performance.now() + i * 350, d: 900 + Math.random() * 500 }); }
  function thaBay(ai) { G.roi.push({ e: BAY[Math.floor(Math.random() * BAY.length)], loai: 'bay', ai, x0: Math.random() < .5 ? -20 : 560, y0: 700, x: 30 + Math.random() * 480, y: 820 + Math.random() * 360, t: performance.now(), d: 900 }); }
  function capNhatRoi() { const now = performance.now(); G.roi = G.roi.filter(r => { if (now < r.t + r.d) return true; if (now > r.t + r.d + 25000) return false; if (Math.hypot(P.x - r.x, (P.y - r.y) * 1.4) < 34) { if (r.loai === 'loc') { const k = G.x2 ? 2 : 1; G.loc += k; tb('+' + k + ' lộc ' + r.e); } else { G.bay++; tb('😵 Nhặt phải ' + r.e + (r.ai ? ' của ' + r.ai : '') + ' −5', '#ff9a9a'); } return false; } return true; }); }
  function veRoi() { const now = performance.now(); G.roi.forEach(r => { if (now < r.t) return; const k = Math.min(1, (now - r.t) / r.d), x = r.x0 + (r.x - r.x0) * k, y = r.y0 + (r.y - r.y0) * k - Math.sin(k * Math.PI) * 120, s = 26 * (.7 + .3 * scale(y) / 1.6); ctx.save(); ctx.font = s + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (k >= 1 && r.loai === 'loc') { ctx.globalAlpha = .35 + .2 * Math.sin(now / 200); ctx.beginPath(); ctx.ellipse(x, y + 8, 16, 5, 0, 0, 7); ctx.fillStyle = '#ffe39a'; ctx.fill(); ctx.globalAlpha = 1; } ctx.fillText(r.e, x, y); ctx.restore(); }); }
  /* ---- người xem live (TikFinity) ---- */
  (function ws() { let w; try { w = new WebSocket('ws://localhost:21213/'); } catch (e) { return setTimeout(ws, 15000); } w.onmessage = ev => { try { const j = JSON.parse(ev.data), t = String(j.event || j.type || '').toLowerCase(), d = j.data || {}; const ai = String(d.nickname || d.uniqueId || '').slice(0, 20); if (!ai) return; if (t.includes('chat')) nguoiXem(ai, String(d.comment || '')); else if (t.includes('like')) { G.likes += +(d.likeCount || d.count || 1); if (G.likes >= 50) { G.likes = 0; G.nhanhDen = performance.now() + 6000; tb('❤️ Thả tim đủ 50: người chơi chạy nhanh 6 giây'); } } } catch (e) {} }; w.onclose = () => setTimeout(ws, 15000); w.onerror = () => {}; })();
  const bo = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  function nguoiXem(ai, c) { const n = bo(c), now = performance.now(); if (G.ph === 'ket') return; if (G.luot[ai] && now - G.luot[ai] < 15000) return; let lam = false;
    if (/vo chuoi|chuoi|tha bay|cuc da|hon da/.test(n)) { thaBay(ai); tb('🍌 ' + ai + ' thả bẫy xuống chiếu', '#ffb38a'); lam = true; }
    else if (/chay nhanh|nhanh len|tang toc/.test(n)) { G.nhanhDen = now + 6000; tb('⚡ ' + ai + ' giúp người chơi chạy nhanh'); lam = true; }
    else if (/\bx2\b|nhan doi|gap doi/.test(n) && !G.x2) { G.x2 = ai; tb('✨ ' + ai + ' nhân đôi lộc phòng này!'); lam = true; }
    if (lam) G.luot[ai] = now; }
  /* ---- điểm & bảng xếp hạng ---- */
  const diem = () => G.loc + G.dung * 10 + (G.nv ? G.nv.diem : 0) - G.bay * 5;
  function luuDiem() { if (G.daLuu) return; G.daLuu = 1; try { const b = JSON.parse(localStorage.getItem('pl_bxh') || '{}'), r = b[TEN] || { diem: 0, loc: 0, dung: 0, phong: 0 }; r.diem += diem(); r.loc += G.loc; r.dung += G.dung; r.phong += 1; r.t = Date.now(); b[TEN] = r; localStorage.setItem('pl_bxh', JSON.stringify(b)); } catch (e) {} }
  /* ---- vẽ chữ ---- */
  function hop(x, y, w, h, r, c) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = c; ctx.fill(); }
  function chu(s, x, y, size, c, o = {}) { ctx.font = `${o.w || 700} ${size}px ${o.f || UI}`; ctx.textAlign = o.a || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = c; ctx.fillText(s, x, y); }
  function the(y, h) { hop(26, y, 488, h, 14, 'rgba(60,10,8,.95)'); ctx.strokeStyle = '#f2cf72'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(26, y, 488, h, 14); ctx.stroke(); }
  function xuong(s, w, size) { ctx.font = `800 ${size}px ${SERIF}`; const tu = s.split(' '), dong = []; let d = ''; tu.forEach(wd => { const th = d ? d + ' ' + wd : wd; if (ctx.measureText(th).width > w) { dong.push(d); d = wd; } else d = th; }); dong.push(d); return dong; }
  const O3 = i => [42 + i * 154, 0, 148, 42];
  function veHoi() { const q = G.hoi[G.hi], y = 560; the(y, 176); chu('Ông từ hỏi · câu ' + (G.hi + 1) + '/' + G.hoi.length, 270, y + 16, 10, '#f6dc96'); xuong(q[0], 440, 13).forEach((s, i) => chu(s, 270, y + 40 + i * 17, 13, '#ffe39a', { f: SERIF, w: 800 }));
    q[1].forEach((o, i) => { const [bx] = O3(i), by = y + 120, dung = G.chon >= 0 && i === q[2], sai = G.chon === i && i !== q[2]; hop(bx, by, 148, 42, 10, dung ? '#2f7d3a' : sai ? '#8a1a12' : 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + o, bx + 74, by + 21, 11.5, '#fff6d6', { w: 800 }); });
    if (G.chon >= 0 && performance.now() - G.chonT > 1600) { G.chon = -1; G.hi++; if (G.hi >= G.hoi.length) { tb('Trả lời đúng ' + G.dung + '/' + G.hoi.length + ' câu'); batDauNV(); } } }
  function veNV() { const v = G.nv, y = 590; the(y, 150); chu('Nhiệm vụ của giá: ' + v.ten, 270, y + 18, 13, '#ffe39a', { f: SERIF, w: 800 });
    if (v.kieu === 'oan') { chu('Chọn: 1 Kéo · 2 Búa · 3 Bao (thắng 2 ván là qua)', 270, y + 42, 10.5, '#fff1d6'); OAN.forEach((o, i) => { const [bx] = O3(i); hop(bx, y + 62, 148, 46, 10, 'rgba(255,240,210,.14)'); chu((i + 1) + '. ' + o, bx + 74, y + 85, 13, '#fff6d6', { w: 800 }); }); chu('Thắng ' + v.thang + ' · Thua ' + v.thua, 270, y + 130, 11, '#f6dc96'); }
    else { chu('Bấm Space / nút OK khi vạch vào ô vàng (3 lần)', 270, y + 42, 10.5, '#fff1d6'); const k = (Math.sin((performance.now() - v.t) / 420) + 1) / 2; hop(60, y + 66, 420, 20, 10, 'rgba(255,255,255,.15)'); hop(60 + 420 * .38, y + 66, 420 * .24, 20, 6, 'rgba(242,207,114,.8)'); hop(60 + 420 * k - 3, y + 60, 6, 32, 3, '#fff'); chu('Lần ' + v.lan + '/3 · +' + v.diem + ' điểm', 270, y + 118, 11, '#f6dc96'); } }
  function veHUD() { const x = 356, y = 170; hop(x, y, 176, 92, 10, 'rgba(40,8,6,.86)'); chu('🎮 ' + TEN, x + 88, y + 12, 10, '#ffe39a', { w: 800 }); chu(gten(), x + 88, y + 27, 9, '#f6dc96', { f: SERIF });
    chu('Lộc: ' + G.loc + (G.x2 ? ' (x2)' : '') + ' · Đúng: ' + G.dung, x + 88, y + 45, 9.5, '#fff1d6'); chu('Bẫy: ' + G.bay + ' · Điểm: ' + diem(), x + 88, y + 60, 9.5, '#fff1d6'); if (performance.now() < G.nhanhDen) chu('⚡ Đang chạy nhanh', x + 88, y + 77, 9, '#9fe0a8'); else chu('Esc: về sân chọn đền', x + 88, y + 77, 8.5, '#c8b8a0');
    chu('Người xem bình luận: "vỏ chuối" thả bẫy · "chạy nhanh" · "x2" nhân đôi lộc', 270, 948, 8.5, '#fff1d6', { w: 700 });
    const now = performance.now(); G.tb = G.tb.filter(m => now - m.t < 3500); G.tb.forEach((m, i) => { ctx.font = `800 11px ${UI}`; const w = ctx.measureText(m.s).width + 24; hop(270 - w / 2, 520 - i * 26, w, 22, 11, 'rgba(20,6,4,.82)'); chu(m.s, 270, 531 - i * 26, 11, m.c, { w: 800 }); }); }
  function veKet() { const y = 300; the(y, 360); chu('🏮 Tổng kết ' + gten(), 270, y + 24, 16, '#ffe39a', { f: SERIF, w: 800 });
    [['Lộc nhặt được', G.loc + (G.x2 ? ' (đã x2)' : '')], ['Trả lời đúng', G.dung + ' câu × 10'], ['Nhiệm vụ', (G.nv ? G.nv.diem : 0) + ' điểm'], ['Nhặt phải bẫy', G.bay + ' × −5'], ['Điểm phòng này', diem()]].forEach(([a, b], i) => { chu(a, 80, y + 64 + i * 22, 12, '#fff1d6', { a: 'left' }); chu(String(b), 460, y + 64 + i * 22, 12, '#ffe39a', { a: 'right', w: 800 }); });
    chu('🏆 Bảng xếp hạng', 270, y + 190, 13, '#ffe39a', { f: SERIF, w: 800 }); let b = {}; try { b = JSON.parse(localStorage.getItem('pl_bxh') || '{}'); } catch (e) {} Object.entries(b).sort((a, c) => c[1].diem - a[1].diem).slice(0, 5).forEach(([n, r], i) => { chu((i + 1) + '. ' + n, 80, y + 214 + i * 20, 11.5, n === TEN ? '#9fe0a8' : '#fff1d6', { a: 'left', w: 800 }); chu(r.diem + ' điểm · ' + r.loc + ' lộc · ' + r.dung + ' đúng', 460, y + 214 + i * 20, 10.5, '#f6dc96', { a: 'right' }); });
    chu('Bấm Space / OK để về sân chọn đền khác', 270, y + 340, 11, '#fff1d6'); }
  /* ---- vòng chính ---- */
  let last = performance.now();
  window.GG = {
    ve(t, o) { nhan(o); const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; diChuyen(dt); capNhatRoi(); veRoi(); try { drawPerson(P, t); } catch (e) {}
      const b = (() => { try { return buocDangLe() || ''; } catch (e) { return ''; } })();
      if (G.ph === 'cho' && now - G.t0 > 6000) { G.hoi = hoiPhong(); G.hi = 0; G.ph = 'hoi'; tb('Ông từ có ' + G.hoi.length + ' câu hỏi cho ' + TEN); }
      if (/^(phatloc|tungloc|tungloc2|banloc|tientung|loctung|locqua|phatlixi|loc)$/.test(b) && !G.daLoc) { G.daLoc = true; thaLoc(14); tb('🎁 Cô phát lộc! Đi nhặt lộc nào'); setTimeout(() => thaLoc(10), 9000); }
      if (/^(segia0|segia|xegia)$/.test(b)) G.daXe = true; else if (G.daXe && G.ph !== 'ket') { G.ph = 'ket'; luuDiem(); }
      if (G.ph !== 'ket' && !G.daLoc && now - G.t0 > 240000 && Q.get('locsom') !== '0') { G.daLoc = true; thaLoc(14); tb('🎁 Cô ban lộc! Đi nhặt lộc nào'); } },
    G, thaLoc, thaBay, nguoiXem, hud(t, o) { nhan(o); veHUD(); if (G.ph === 'hoi') veHoi(); else if (G.ph === 'nv') veNV(); else if (G.ph === 'ket') veKet(); }
  };
  /* ---- chạm / nút điện thoại ---- */
  const cv = document.querySelector('canvas');
  cv && cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; for (let i = 0; i < 3; i++) { const [bx] = O3(i); if (x >= bx && x <= bx + 148) { if (G.ph === 'hoi' && y >= 680 && y <= 722) chon(i); if (G.ph === 'nv' && G.nv.kieu === 'oan' && y >= 652 && y <= 698) chon(i); } } if (G.ph === 'nv' && G.nv.kieu === 'nhip') ok(); if (G.ph === 'ket') ok(); });
  if (NUT) { const st = document.createElement('style'); st.textContent = '.gn{position:fixed;z-index:99;width:58px;height:58px;border-radius:50%;border:2px solid #e6b552;background:rgba(60,10,8,.75);color:#ffe39a;font:800 22px sans-serif;display:flex;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}'; document.head.appendChild(st);
    const mk = (txt, css, down, up) => { const b = document.createElement('div'); b.className = 'gn'; b.textContent = txt; b.style.cssText = css; const on = e => { e.preventDefault(); down(); }, off = e => { e.preventDefault(); up && up(); }; b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); document.body.appendChild(b); };
    [['▲', 'u', 'left:72px;bottom:136px'], ['▼', 'd', 'left:72px;bottom:16px'], ['◀', 'l', 'left:12px;bottom:76px'], ['▶', 'r', 'left:132px;bottom:76px']].forEach(([t, k, c]) => mk(t, c, () => nut[k] = 1, () => nut[k] = 0));
    mk('OK', 'right:20px;bottom:60px;width:76px;height:76px;font-size:20px', ok); mk('⌂', 'right:20px;top:20px;width:44px;height:44px;font-size:20px', veSan); }
})();
