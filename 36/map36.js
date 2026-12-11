// 36-Point Sacred Temple Journey Map (4 Realms x 9 Nodes = 36 Points)
// Includes Temple Blessings (Ban Lộc), Weight Slowdown Mechanic, and 4 Roadside ADELA Smart Locker Stations!

window.MAP36 = (function () {
  const NODES = [
    // Realm 1 (1-9): Miền 1 Khởi Hành
    { id: 1, x: 76,  y: 620, realm: 1 },
    { id: 2, x: 184, y: 598, realm: 1 },
    { id: 3, x: 294, y: 620, realm: 1 },
    { id: 4, x: 404, y: 596, realm: 1 },
    { id: 5, x: 514, y: 618, realm: 1 },
    { id: 6, x: 624, y: 594, realm: 1 },
    { id: 7, x: 734, y: 614, realm: 1 },
    { id: 8, x: 844, y: 588, realm: 1 },
    { id: 9, x: 936, y: 538, realm: 1 },

    // Realm 2 (10-18): Miền 2 Thoải Phủ
    { id: 10, x: 874, y: 478, realm: 2 },
    { id: 11, x: 768, y: 454, realm: 2 },
    { id: 12, x: 658, y: 476, realm: 2 },
    { id: 13, x: 548, y: 452, realm: 2 },
    { id: 14, x: 438, y: 474, realm: 2 },
    { id: 15, x: 328, y: 450, realm: 2 },
    { id: 16, x: 218, y: 472, realm: 2 },
    { id: 17, x: 116, y: 440, realm: 2 },
    { id: 18, x: 74,  y: 380, realm: 2 },

    // Realm 3 (19-27): Miền 3 Nhạc Phủ
    { id: 19, x: 152, y: 326, realm: 3 },
    { id: 20, x: 262, y: 304, realm: 3 },
    { id: 21, x: 372, y: 326, realm: 3 },
    { id: 22, x: 482, y: 302, realm: 3 },
    { id: 23, x: 592, y: 324, realm: 3 },
    { id: 24, x: 702, y: 300, realm: 3 },
    { id: 25, x: 812, y: 320, realm: 3 },
    { id: 26, x: 912, y: 286, realm: 3 },
    { id: 27, x: 938, y: 224, realm: 3 },

    // Realm 4 (28-36): Miền 4 Đỉnh Thiêng
    { id: 28, x: 856, y: 176, realm: 4 },
    { id: 29, x: 748, y: 156, realm: 4 },
    { id: 30, x: 638, y: 178, realm: 4 },
    { id: 31, x: 528, y: 154, realm: 4 },
    { id: 32, x: 418, y: 176, realm: 4 },
    { id: 33, x: 308, y: 154, realm: 4 },
    { id: 34, x: 200, y: 172, realm: 4 },
    { id: 35, x: 268, y: 100, realm: 4 },
    { id: 36, x: 506, y: 82,  realm: 4 }
  ];

  // 4 Roadside ADELA Smart Locker Stations placed naturally along the 4 realms
  const ADELA_STATIONS = [
    { id: 1, x: 460, y: 644, label: 'Tủ ADELA · Miền 1' },
    { id: 2, x: 492, y: 500, label: 'Tủ ADELA · Miền 2' },
    { id: 3, x: 538, y: 350, label: 'Tủ ADELA · Miền 3' },
    { id: 4, x: 472, y: 202, label: 'Tủ ADELA · Miền 4' }
  ];

  const BLESSINGS = [
    'Oản lộc bình an',
    'Gói trầu cau duyên lành',
    'Cành lộc xanh thượng ngàn',
    'Bánh phu thê Phủ Dầy',
    'Chè sen thơm xứ Nghệ',
    'Quả đào tiên may mắn',
    'Hoa sen trắng thanh tịnh',
    'Túi muối gạo đủ đầy',
    'Trà mạn hương rừng',
    'Hộp oản vàng tài lộc',
    'Bánh chè lam ngọt lành',
    'Quả hồng đỏ hanh thông'
  ];

  const REALM_COLORS = {
    1: { fill: '#c93829' },
    2: { fill: '#2c8a9e' },
    3: { fill: '#23824c' },
    4: { fill: '#b87a14' }
  };

  function getBlessing(index) {
    return BLESSINGS[((Number(index) || 0) % BLESSINGS.length + BLESSINGS.length) % BLESSINGS.length];
  }

  function getSpeedInfo(carried) {
    const n = Number(carried) || 0;
    if (n >= 5) {
      return { durationMs: 4200, label: 'Rất nặng lộc · Đi siêu chậm!', short: 'Rất chậm 🐢', level: 'heavy' };
    }
    if (n >= 3) {
      return { durationMs: 2600, label: 'Nhiều lộc · Bước đi chậm lại!', short: 'Đi chậm', level: 'slow' };
    }
    return { durationMs: 1100, label: 'Nhẹ nhàng · Đi nhanh!', short: 'Đi nhanh ⚡', level: 'fast' };
  }

  function buildPathD() {
    let d = `M ${NODES[0].x} ${NODES[0].y}`;
    for (let i = 1; i < NODES.length; i++) {
      const prev = NODES[i - 1];
      const cur = NODES[i];
      const cx = (prev.x + cur.x) / 2;
      const cy = (prev.y + cur.y) / 2;
      d += ` Q ${prev.x} ${prev.y} ${cx} ${cy}`;
    }
    const last = NODES[NODES.length - 1];
    d += ` L ${last.x} ${last.y}`;
    return d;
  }

  function renderSVG(currentIndex, completedSet, questions, blessingState = null) {
    const curNode = NODES[Math.min(NODES.length - 1, Math.max(0, currentIndex))];
    const fullPath = buildPathD();
    const carried = blessingState ? (Number(blessingState.carried) || 0) : 0;
    const stored = blessingState ? (Number(blessingState.stored) || 0) : 0;
    const speed = getSpeedInfo(carried);
    const isHeavy = carried >= 3;

    let nodesHtml = '';
    NODES.forEach((n, idx) => {
      const isDone = completedSet.has(idx);
      const isCurrent = idx === currentIndex;
      const isFinal = n.id === 36;
      const rc = REALM_COLORS[n.realm];
      const r = isFinal ? 28 : (isCurrent ? 23 : 17);

      let fill = '#f6eedc';
      let stroke = '#b89f78';
      let textCol = '#6e573e';

      if (isDone) {
        fill = '#f2b830';
        stroke = '#fff4c4';
        textCol = '#5c2d06';
      } else if (isCurrent) {
        fill = rc.fill;
        stroke = '#ffe89e';
        textCol = '#ffffff';
      }

      const halo = isCurrent
        ? `<circle cx="${n.x}" cy="${n.y}" r="${r + 12}" fill="${rc.fill}" opacity="0.26" class="node-pulse"/>`
        : (isDone ? `<circle cx="${n.x}" cy="${n.y}" r="${r + 6}" fill="#f5c642" opacity="0.28"/>` : '');

      const finalCrown = isFinal
        ? `<g transform="translate(${n.x - 40}, ${n.y - 62})">
            <path d="M8 36 Q40 20 72 36 L62 18 Q40 10 18 18 Z" fill="#b83421" stroke="#f0cd75" stroke-width="2"/>
            <path d="M20 18 Q40 8 60 18 L52 6 Q40 1 28 6 Z" fill="#b83421" stroke="#f7dc8d" stroke-width="2"/>
            <circle cx="40" cy="3" r="4" fill="#ffe07a"/>
          </g>`
        : '';

      nodesHtml += `
        <g class="map-node ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''}" data-idx="${idx}">
          ${halo}
          ${finalCrown}
          <circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${isCurrent ? 4 : 2.5}"/>
          <text x="${n.x}" y="${n.y + 6}" text-anchor="middle" font-size="${isFinal ? 18 : (isCurrent ? 16 : 13.5)}" font-weight="900" fill="${textCol}" font-family="Be Vietnam Pro, sans-serif">
            ${isDone ? '✓' : n.id}
          </text>
        </g>`;
    });

    // 4 Roadside ADELA Smart Locker Stations (click directly in solo mode or highlights when heavy!)
    let stationsHtml = '';
    ADELA_STATIONS.forEach(st => {
      const glow = isHeavy
        ? `<ellipse cx="${st.x}" cy="${st.y}" rx="48" ry="26" fill="#22b872" opacity="0.26" class="node-pulse"/>`
        : '';
      stationsHtml += `
        <g class="adela-map-station" data-station="${st.id}" style="cursor:pointer;">
          ${glow}
          <image href="tu_adela.png" x="${st.x - 36}" y="${st.y - 24}" width="72" height="40" preserveAspectRatio="xMidYMid meet"/>
          <rect x="${st.x - 35}" y="${st.y + 13}" width="70" height="17" rx="8" fill="${isHeavy ? '#157a49' : 'rgba(34,24,16,0.82)'}" stroke="#f2cf7e" stroke-width="1.2"/>
          <text x="${st.x}" y="${st.y + 25}" text-anchor="middle" font-size="9.5" font-weight="900" fill="#fff7e0" font-family="Be Vietnam Pro, sans-serif">TỦ ADELA</text>
        </g>`;
    });

    // Pilgrim carrying visible blessing sack when carried > 0 + sweat drop & speech prompt when heavy!
    const sackScale = Math.min(1.35, 0.75 + carried * 0.14);
    const sackHtml = carried > 0
      ? `<g transform="translate(-17, 14) scale(${sackScale})">
           <circle cx="0" cy="0" r="11" fill="#d93b2b" stroke="#f7d67e" stroke-width="2"/>
           <path d="M-4 -10 L4 -10 L2 -14 L-2 -14 Z" fill="#f7d67e"/>
           <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="900" fill="#fff8dc" font-family="Be Vietnam Pro, sans-serif">${carried}</text>
         </g>`
      : '';

    const heavyBubble = isHeavy
      ? `<g transform="translate(0, -64)">
           <rect x="-82" y="-16" width="164" height="24" rx="12" fill="#b8241c" stroke="#ffe599" stroke-width="1.8"/>
           <text x="0" y="0" text-anchor="middle" font-size="11.5" font-weight="900" fill="#fff" font-family="Be Vietnam Pro, sans-serif">Nặng lộc! Gửi tủ ADELA!</text>
         </g>`
      : '';

    const pilgrimHtml = `
      <g id="mapPilgrim" style="transform: translate(${curNode.x}px, ${curNode.y - 36}px); transition: transform ${speed.durationMs}ms ${isHeavy ? 'linear' : 'cubic-bezier(0.34, 1.2, 0.64, 1)'};">
        <ellipse cx="0" cy="32" rx="18" ry="6" fill="#2c1d10" opacity="0.28"/>
        ${sackHtml}
        <path d="M-13 26 L-9 2 L9 2 L13 26 Z" fill="#b82820" stroke="#f5d47a" stroke-width="2"/>
        <path d="M-4 2 L4 2 L5 26 L-5 26 Z" fill="#f7e8c8"/>
        <circle cx="17" cy="13" r="6.5" fill="#ffe27a" stroke="#c97d12" stroke-width="1.8"/>
        <circle cx="0" cy="-9" r="13" fill="#ffe5cc" stroke="#8c5a38" stroke-width="1.8"/>
        <path d="M-13 -11 Q0 -24 13 -11 Q7 -16 0 -15 Q-7 -16 -13 -11 Z" fill="#2e1e16"/>
        <circle cx="-4.5" cy="-8" r="2" fill="#2e1e16"/>
        <circle cx="4.5" cy="-8" r="2" fill="#2e1e16"/>
        <path d="M-3 -3.5 Q0 -1 3 -3.5" stroke="#b54434" stroke-width="1.8" fill="none" stroke-linecap="round"/>
        <path d="M-20 -15 L0 -30 L20 -15 Q0 -11 -20 -15 Z" fill="#ebd08a" stroke="#9e742b" stroke-width="2"/>
        <polygon points="0,-39 -6,-47 6,-47" fill="#c9241e" stroke="#fff" stroke-width="1.5"/>
        ${heavyBubble}
      </g>`;

    const curQ = questions && questions[currentIndex] ? questions[currentIndex] : null;
    const statusBanner = curQ ? `📍 SẮP MỞ: ${curQ.topic}` : `📍 Điểm ${curNode.id}/36`;
    const speedCol = speed.level === 'heavy' ? '#ff9d8c' : (speed.level === 'slow' ? '#ffe082' : '#9cf0c6');

    return `
      <svg class="map36-svg" viewBox="0 0 1012 720" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7e6c0"/>
            <stop offset="28%" stop-color="#e3edd6"/>
            <stop offset="56%" stop-color="#cce2cf"/>
            <stop offset="78%" stop-color="#d5e8ec"/>
            <stop offset="100%" stop-color="#e9e1c5"/>
          </linearGradient>
        </defs>

        <rect width="1012" height="720" fill="url(#mSky)"/>
        <circle cx="506" cy="82" r="92" fill="#fff0ba" opacity="0.6"/>
        <path d="M0 155 Q190 88 410 135 T780 116 T1012 145 L1012 248 L0 248 Z" fill="#c3d9bc" opacity="0.58"/>
        <path d="M0 282 Q220 226 480 272 T1012 252 L1012 406 L0 406 Z" fill="#a7cca0" opacity="0.65"/>
        <path d="M0 418 Q260 392 520 432 T1012 414 L1012 522 Q740 542 480 502 T0 520 Z" fill="#a3d6df" opacity="0.72"/>
        <path d="M0 545 Q310 522 650 554 T1012 538 L1012 720 L0 720 Z" fill="#d7deb6" opacity="0.75"/>

        <g fill="#5b9158" opacity="0.55">
          <circle cx="920" cy="376" r="18"/><circle cx="944" cy="382" r="14"/>
          <circle cx="72" cy="285" r="20"/><circle cx="96" cy="292" r="15"/>
          <circle cx="888" cy="112" r="18"/><circle cx="912" cy="118" r="14"/>
        </g>

        <g font-family="Be Vietnam Pro, sans-serif" font-weight="800" font-size="14.5">
          <rect x="20" y="18" width="262" height="30" rx="15" fill="rgba(148,92,12,0.88)"/>
          <text x="151" y="38" text-anchor="middle" fill="#fff4cf">👑 MIỀN 4 · ĐỈNH THIÊNG (28–36)</text>

          <rect x="20" y="238" width="252" height="30" rx="15" fill="rgba(26,112,64,0.88)"/>
          <text x="146" y="258" text-anchor="middle" fill="#e2ffef">🌿 MIỀN 3 · NHẠC PHỦ (19–27)</text>

          <rect x="726" y="396" width="266" height="30" rx="15" fill="rgba(30,114,135,0.9)"/>
          <text x="859" y="416" text-anchor="middle" fill="#e6fbff">🌊 MIỀN 2 · THOẢI PHỦ (10–18)</text>

          <rect x="20" y="676" width="258" height="28" rx="14" fill="rgba(156,34,26,0.9)"/>
          <text x="149" y="695" text-anchor="middle" fill="#ffefd6">🏮 MIỀN 1 · KHỞI HÀNH (1–9)</text>

          <rect x="650" y="676" width="342" height="28" rx="14" fill="rgba(38,24,14,0.88)"/>
          <text x="821" y="695" text-anchor="middle" fill="#ffe5a3">🎁 Lộc trên tay: ${carried} · 📦 Tủ ADELA: ${stored}</text>
        </g>

        <path d="${fullPath}" fill="none" stroke="#b59465" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" opacity="0.55"/>
        <path d="${fullPath}" fill="none" stroke="#f7ebd2" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${fullPath}" fill="none" stroke="#d49c36" stroke-width="3.5" stroke-dasharray="9 9" stroke-linecap="round"/>

        ${stationsHtml}
        ${nodesHtml}
        ${pilgrimHtml}
      </svg>
      <div class="map-footer-bar">
        <span class="mf-cur">${statusBanner}</span>
        <span class="mf-hint" style="color:${speedCol};">🎒 ${carried} lộc (${speed.short}) · 📦 ADELA: ${stored}</span>
      </div>`;
  }

  return { NODES, ADELA_STATIONS, getBlessing, getSpeedInfo, renderSVG };
})();
