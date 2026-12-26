// Đếm ngón tay bằng camera (MediaPipe Hands chạy ngay trên máy, không gửi hình đi đâu).
const TAY = { on: false, dang: false, so: null, ok: false, loi: '', moi() {} };
{
  const D = (L, a, b) => Math.hypot(L[a].x - L[b].x, (L[a].y - L[b].y) * .75);
  const dem = L => {                                                    // số ngón duỗi của một bàn tay
    const co = D(L, 0, 9) || .1;
    let n = [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([t, p]) => D(L, 0, t) > D(L, 0, p) * 1.1).length;
    if (D(L, 4, 17) > D(L, 3, 17) * 1.06 && D(L, 4, 5) > co * .5) n++;
    return n;
  };
  const laOK = L => { const co = D(L, 0, 9) || .1; return D(L, 4, 8) < co * .3 && [[12, 10], [16, 14], [20, 18]].every(([t, p]) => D(L, 0, t) > D(L, 0, p) * 1.08); };
  TAY.dem = dem; TAY.laOK = laOK;
  const NOI = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
  let hands, luong;
  const nap = src => new Promise((ok, loi) => { const s = document.createElement('script'); s.src = src; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => loi(new Error('Không tải được bộ nhận diện tay')); document.head.append(s); });
  const ve = ds => { const c = document.getElementById('camve'), x = c.getContext('2d'); x.clearRect(0, 0, 320, 240); x.lineWidth = 4; x.strokeStyle = '#ffc62b'; x.lineJoin = 'round'; for (const L of ds) for (const n of NOI) { x.beginPath(); n.forEach((i, k) => x[k ? 'lineTo' : 'moveTo'](L[i].x * 320, L[i].y * 240)); x.stroke(); } };
  TAY.bat = async () => {
    if (TAY.on || TAY.dang) return TAY.on;
    TAY.dang = true; TAY.loi = '';
    const v = document.getElementById('vid');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error(), { name: 'NotAllowedError' });
      luong = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      v.srcObject = luong; v.play().catch(() => {});                    // iPhone đôi khi không trả lời play() nên không chờ
      if (!hands) {
        const goc = new URL('tay/', document.baseURI).href;
        if (!window.Hands) await nap(goc + 'hands.js');
        hands = new window.Hands({ locateFile: f => goc + (TAY.doiTen ? TAY.doiTen(f) : f) });
        hands.setOptions({ maxNumHands: 2, modelComplexity: 0, minDetectionConfidence: .6, minTrackingConfidence: .5 });
        hands.onResults(r => { const ds = r.multiHandLandmarks || []; TAY.ok = ds.some(laOK); TAY.so = ds.length ? ds.reduce((s, L) => s + dem(L), 0) : null; ve(ds); TAY.moi(); });
        await Promise.race([hands.initialize(), new Promise((_, l) => setTimeout(() => l(new Error('Tải bộ nhận diện tay quá lâu')), 45000))]);
      }
      TAY.on = true; vong(); return true;
    } catch (e) {
      TAY.loi = e.name === 'NotAllowedError' ? 'Chưa dùng được camera ở đây. Con mở bằng Chrome hoặc Safari và bấm Cho phép camera nhé.' : e.name === 'NotFoundError' ? 'Máy này không có camera.' : (e.message || 'Không bật được camera.');
      TAY.tat(); return false;
    } finally { TAY.dang = false; }
  };
  const vong = async () => { const v = document.getElementById('vid'); while (TAY.on) { if (v.readyState >= 2 && !document.hidden) { try { await hands.send({ image: v }); } catch (e) { TAY.loi = 'Bộ nhận diện tay bị lỗi, con dùng nút bấm nhé.'; TAY.tat(); TAY.moi(); return; } } await new Promise(r => setTimeout(r, 60)); } };
  TAY.tat = () => { luong?.getTracks().forEach(t => t.stop()); luong = null; TAY.on = false; TAY.so = null; TAY.ok = false; };
}
