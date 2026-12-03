/* 03/12/2026 anh Linh – ĐIỀU KHIỂN TỪ XA cho web game (sân đền /pl, các đền, Việc đền /lua).
   Lý do: chụp cửa sổ Chrome lên live bị mờ (cửa sổ nhỏ phóng to). Cách mới: game chạy nét trong nguồn "Liên kết" của TikTok LIVE Studio (1080×1920),
   chủ live điều khiển bằng trang /xa (trên Chrome hoặc điện thoại): phím và chạm được gửi qua Supabase Realtime (kênh 'xa-<mã>').
   Mở game một lần với ?xa=<mã> thì máy (nguồn Liên kết) nhớ mã cho mọi trang sau; ?xa=0 để tắt. */
(function () {
  const q = new URLSearchParams(location.search); let ma = q.get('xa');
  try { if (ma === '0') { localStorage.removeItem('xa_ma'); ma = null; } else if (ma) localStorage.setItem('xa_ma', ma); else ma = localStorage.getItem('xa_ma'); } catch (e) {}
  if (!ma) return;
  /* nhãn nhỏ góc dưới trái 10 giây để biết trang game đã bật điều khiển từ xa chưa */
  const NH = document.createElement('div'); NH.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;background:rgba(20,6,4,.9);color:#ffe39a;border:2px solid #e6b552;border-radius:10px;padding:6px 10px;font:800 14px sans-serif;pointer-events:none';
  const hienNhan = t => { NH.textContent = t; if (!NH.isConnected) (document.body || document.documentElement).appendChild(NH); clearTimeout(NH._t); NH._t = setTimeout(() => NH.remove(), 10000); };
  if (document.body) hienNhan('🎮 Mã ' + ma + ': đang nối…'); else addEventListener('DOMContentLoaded', () => hienNhan('🎮 Mã ' + ma + ': đang nối…'));
  const giu = {}, dich = () => (document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body);
  const phim = (type, k) => { const o = { key: k, code: k === ' ' ? 'Space' : k.length === 1 ? (/[0-9]/.test(k) ? 'Digit' + k : 'Key' + k.toUpperCase()) : k, bubbles: true, cancelable: true }; dich().dispatchEvent(new KeyboardEvent(type, o)); };
  function vong(x, y) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:' + (x - 20) + 'px;top:' + (y - 20) + 'px;width:40px;height:40px;border-radius:50%;border:4px solid #ffe39a;z-index:2147483647;pointer-events:none;transition:transform .4s,opacity .4s'; document.body.appendChild(d); requestAnimationFrame(() => { d.style.transform = 'scale(1.8)'; d.style.opacity = '0'; }); setTimeout(() => d.remove(), 450); }
  function cham(nx, ny) { const x = nx * innerWidth, y = ny * innerHeight, el = document.elementFromPoint(x, y); vong(x, y); if (!el) return; const o = { clientX: x, clientY: y, bubbles: true, cancelable: true, pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1, view: window };
    el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new MouseEvent('mousedown', o));
    setTimeout(() => { const u = Object.assign({}, o, { buttons: 0 }); el.dispatchEvent(new PointerEvent('pointerup', u)); el.dispatchEvent(new MouseEvent('mouseup', u)); el.dispatchEvent(new MouseEvent('click', u)); if (/^(BUTTON|A|SELECT|INPUT)$/.test(el.tagName)) el.focus && el.focus(); }, 70); }
  let ch = null; const gui = p => { try { ch && ch.send({ type: 'broadcast', event: 'x', payload: Object.assign({ tu: 'game' }, p) }); } catch (e) {} };
  function nhan(d) { if (!d || d.tu !== 'dk') return;
    if (d.t === 'k') { if (d.d) { if (!giu[d.k]) phim('keydown', d.k); giu[d.k] = performance.now(); } else if (giu[d.k]) { delete giu[d.k]; phim('keyup', d.k); } }
    else if (d.t === 'c') cham(d.x, d.y);
    else if (d.t === 'txt') { /* gõ chữ từ trang điều khiển vào ô đang chọn (vd tên nhân vật), nếu chưa chọn ô thì vào ô nhập đầu tiên đang hiện */
      let el = document.activeElement; if (!el || !/^(INPUT|TEXTAREA)$/.test(el.tagName)) el = [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]),textarea')].find(e => e.offsetParent !== null);
      if (!el) return; el.focus(); const set = Object.getOwnPropertyDescriptor(el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value').set; set.call(el, d.thay ? d.s : el.value + d.s); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); if (d.enter) el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', bubbles: true })); }
    else if (d.t === 'hoi') { HOI = d.anh === false ? 0 : performance.now(); gui({ t: 'o', url: location.pathname + location.search, w: innerWidth, h: innerHeight }); } }
  /* 03/12 anh Linh: bấm chuột mò khó → gửi ảnh thu nhỏ màn game (1 lần/giây) + vị trí các nút, ô nhập để trang /xa vẽ lại trong khung dọc. Chỉ gửi khi trang /xa đang mở */
  let HOI = 0; const AW = 180, AH = 320, ac = document.createElement('canvas'); ac.width = AW; ac.height = AH; const ag = ac.getContext('2d');
  function chup() { if (!ch || performance.now() - HOI > 10000) return; try { ag.fillStyle = '#000'; ag.fillRect(0, 0, AW, AH); const sx = AW / innerWidth, sy = AH / innerHeight;
      document.querySelectorAll('canvas').forEach(c => { if (c === ac) return; const r = c.getBoundingClientRect(); if (r.width < 50 || r.height < 50 || getComputedStyle(c).visibility === 'hidden') return; try { ag.drawImage(c, r.left * sx, r.top * sy, r.width * sx, r.height * sy); } catch (e) {} });
      const nut = []; document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[data-g],[role=button]').forEach(e => { const r = e.getBoundingClientRect(); if (r.width < 6 || r.height < 6 || r.bottom < 0 || r.top > innerHeight || !e.offsetParent && getComputedStyle(e).position !== 'fixed') return; const st = getComputedStyle(e); if (st.visibility === 'hidden' || +st.opacity === 0) return; nut.push([+(r.left / innerWidth).toFixed(3), +(r.top / innerHeight).toFixed(3), +(r.width / innerWidth).toFixed(3), +(r.height / innerHeight).toFixed(3), (e.value && e.tagName === 'INPUT' ? '✎ ' + e.value : (e.innerText || e.placeholder || e.getAttribute('aria-label') || '')).trim().replace(/\s+/g, ' ').slice(0, 24)]); });
      gui({ t: 'anh', img: ac.toDataURL('image/jpeg', .5), nut: nut.slice(0, 60) }); } catch (e) {} }
  setInterval(chup, 3000); /* 03/12 20h39: live bị đơ → ảnh thu nhỏ 3 giây/lần thay vì 1 giây, và chỉ khi trang /xa đang hiện */
  setInterval(() => { const n = performance.now(); for (const k in giu) if (n - giu[k] > 1500) { delete giu[k]; phim('keyup', k); } }, 300); /* mất tín hiệu thì tự nhả phím */
  /* 03/12 21h05 anh Linh: live bị "nhân vật không di chuyển" – kênh Supabase rớt (CHANNEL_ERROR) không tự nối lại → tự nối lại: lỗi/đóng kênh hoặc 12 giây không nghe trang /xa hỏi thăm thì dựng lại kết nối mới */
  let sb = null, NOI_T = 0, SAN = false, NGHE = 0;
  const URL_SB = 'https://buqoemwqduyeqlkjrkul.supabase.co', KEY_SB = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1cW9lbXdxZHV5ZXFsa2pya3VsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMDQ1NDgsImV4cCI6MjExMTU4MDU0OH0.CEgyBmLLinA4at0_oDuFfbnrv_cxHWeA8odaTMkCaD4';
  function noiLai(ly) { if (performance.now() - NOI_T < 4000) return; console.warn('xa: nối lại (' + ly + ')'); try { if (ch && sb) sb.removeChannel(ch); } catch (e) {} try { sb && sb.realtime && sb.realtime.disconnect(); } catch (e) {} ch = null; sb = null; SAN = false; NGHE = 0; setTimeout(batDau, 800); }
  const batDau = () => { try { NOI_T = performance.now(); sb = window.supabase.createClient(URL_SB, KEY_SB, { realtime: { params: { eventsPerSecond: 20 } } }); const kenh = sb.channel('xa-' + ma, { config: { broadcast: { self: false } } }); ch = kenh;
    kenh.on('broadcast', { event: 'x' }, ({ payload }) => { NGHE = performance.now(); try { nhan(payload); } catch (e) {} });
    kenh.subscribe(st => { if (kenh !== ch) return; if (st === 'SUBSCRIBED') { SAN = true; NGHE = performance.now(); if (!batDau.lan) hienNhan('🎮 Mã ' + ma + ': ✅ đã sẵn sàng điều khiển'); batDau.lan = 1; gui({ t: 'o', url: location.pathname + location.search, w: innerWidth, h: innerHeight }); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') noiLai(st); }); } catch (e) { console.warn('xa: lỗi ' + e.message); setTimeout(batDau, 3000); } };
  setInterval(() => { if (!ch) return; const n = performance.now(); if (!SAN && n - NOI_T > 10000) noiLai('chưa vào kênh'); else if (SAN && NGHE && n - NGHE > 12000) noiLai('12 giây không nghe /xa'); }, 3000);
  if (window.supabase && window.supabase.createClient) batDau(); else { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2'; s.onload = batDau; s.onerror = () => hienNhan('🎮 Mã ' + ma + ': ❌ không tải được thư viện kết nối'); document.head.appendChild(s); }
})();
