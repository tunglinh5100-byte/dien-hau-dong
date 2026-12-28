/* 28/12/2026 — Đi lễ cuối năm: nối Bảng điều khiển ↔ Màn live qua MQTT công cộng (HiveMQ, miễn phí),
   giống game Làm Dâu Trăm Họ (/ship). Nhờ vậy màn live mở trong TikTok LIVE Studio
   và bảng điều khiển mở trên Chrome / điện thoại vẫn điều khiển được nhau
   (BroadcastChannel cũ chỉ chạy khi cả 2 cùng 1 trình duyệt). */
(function () {
  const Q = new URLSearchParams(location.search);
  const KENH = Q.get('dk') || 'linhxo-dile-k8p3';
  const MQ = Q.get('mq') || 'wss://broker.hivemq.com:8884/mqtt';
  const T_LENH = 'dl/' + KENH + '/lenh', T_TT = 'dl/' + KENH + '/tt';
  const cmdFns = [], stFns = [];
  let cl = null, ok = false, lastSt = '', stTimer = null, pending = null;
  try {
    if (window.mqtt) {
      cl = mqtt.connect(MQ, { clientId: 'dl-' + Math.random().toString(36).slice(2, 9), reconnectPeriod: 2500, connectTimeout: 8000, keepalive: 30, clean: true });
      cl.on('connect', () => { ok = true; cl.subscribe([T_LENH, T_TT]); });
      cl.on('close', () => { ok = false; });
      cl.on('message', (topic, buf) => {
        let m; try { m = JSON.parse(buf.toString()); } catch (_) { return; }
        if (topic === T_LENH) cmdFns.forEach(f => { try { f(m); } catch (_) {} });
        else if (topic === T_TT) stFns.forEach(f => { try { f(m); } catch (_) {} });
      });
    }
  } catch (_) {}
  function flushState() {
    stTimer = null;
    if (!cl || !ok || !pending) return;
    const s = JSON.stringify(pending); pending = null;
    if (s === lastSt) return;
    lastSt = s;
    cl.publish(T_TT, s, { qos: 0, retain: true });
  }
  window.DLNet = {
    kenh: KENH,
    connected: () => ok,
    onCmd(f) { cmdFns.push(f); },
    onState(f) { stFns.push(f); },
    // MQTT là kênh chính; mất MQTT thì gửi dự phòng qua ntfy.sh (bản free giới hạn số tin/ngày nên chỉ dùng khi cần)
    pubCmd(m) {
      if (cl && ok) { cl.publish(T_LENH, JSON.stringify(m), { qos: 0 }); return 'mqtt'; }
      fetch('https://ntfy.sh/' + KENH, { method: 'POST', body: JSON.stringify(m) }).catch(() => {});
      return 'ntfy';
    },
    listenNtfy() {
      (function ntfy() {
        try {
          const es = new EventSource('https://ntfy.sh/' + KENH + '/sse');
          es.onmessage = e => { try { const m = JSON.parse(JSON.parse(e.data).message || '{}'); cmdFns.forEach(f => { try { f(m); } catch (_) {} }); } catch (_) {} };
          es.onerror = () => { es.close(); setTimeout(ntfy, 15000); };
        } catch (_) {}
      })();
    },
    // gom trạng thái tối đa ~4 lần/giây để không dồn tin
    pubState(st) { pending = st; if (!stTimer) stTimer = setTimeout(flushState, 250); }
  };
})();
