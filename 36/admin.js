(function () {
  const SYNC_CHANNEL = 'dhdd_live_sync_v1';
  const channel = ('BroadcastChannel' in window) ? new BroadcastChannel(SYNC_CHANNEL) : null;

  const el = {
    hostSyncBadge: document.getElementById('hostSyncBadge'),
    stStage: document.getElementById('stStage'),
    stQuestion: document.getElementById('stQuestion'),
    stTime: document.getElementById('stTime'),
    stHearts: document.getElementById('stHearts'),
    stBlessings: document.getElementById('stBlessings'),
    btnDepositAdela: document.getElementById('btnDepositAdela'),
    ansTopic: document.getElementById('ansTopic'),
    ansMain: document.getElementById('ansMain'),
    ansHints: document.getElementById('ansHints'),
    ansFact: document.getElementById('ansFact'),
    btnPlayPause: document.getElementById('btnPlayPause'),
    btnToggleGuides: document.getElementById('btnToggleGuides'),
    btnToggleAutoNext: document.getElementById('btnToggleAutoNext'),
    btnToggleBgm: document.getElementById('btnToggleBgm'),
    btnToggleSound: document.getElementById('btnToggleSound'),
    wsUrlInput: document.getElementById('wsUrlInput'),
    wsStatusPill: document.getElementById('wsStatusPill'),
    jumpSelect: document.getElementById('jumpSelect'),
    winnerInput: document.getElementById('winnerInput'),
    simUser: document.getElementById('simUser'),
    simText: document.getElementById('simText'),
    feedList: document.getElementById('feedList'),
    adminScores: document.getElementById('adminScores')
  };

  function send(action, extra = {}) {
    const payload = { action, ...extra, _t: Date.now() + Math.random() };
    if (channel) channel.postMessage(payload);
    try { localStorage.setItem('dhdd_cmd', JSON.stringify(payload)); } catch (_) {}
    if (window.H36Net) window.H36Net.pubCmd(payload);
  }

  function populateJumpSelect(bank) {
    if (!bank || !bank.questions) return;
    el.jumpSelect.innerHTML = bank.questions.map((q, idx) =>
      `<option value="${idx}">Câu ${String(idx + 1).padStart(2, '0')} [Chặng ${q.stage}] — ${q.answerText || q.answer}</option>`
    ).join('');
  }

  function renderAdmin(s) {
    if (!s || !s.question) return;
    el.hostSyncBadge.textContent = '🟢 Đã đồng bộ màn /host';
    el.hostSyncBadge.classList.add('ok');

    el.stStage.textContent = `Miền ${s.stage.id}/4 · ${s.stage.name}`;
    el.stQuestion.textContent = `Điểm ${s.currentIndex + 1}/${s.totalQuestions} (Mở ${s.completedCount || 0}/36)`;
    el.stTime.textContent = `⏱ 00:${String(s.timeLeft).padStart(2, '0')}`;
    el.stHearts.textContent = `❤️ ${s.hearts}/${s.heartTarget}`;
    const carried = s.carriedBlessings || 0;
    const stored = s.storedInAdela || 0;
    if (el.stBlessings) {
      el.stBlessings.textContent = `🎒 ${carried} lộc${carried >= 3 ? ' (Chậm!)' : ''} · 📦 ADELA: ${stored}`;
    }
    if (el.btnDepositAdela) {
      el.btnDepositAdela.textContent = carried > 0
        ? `📦 Gửi ${carried} phần Lộc vào Tủ ADELA (Nhẹ bước đi nhanh!)`
        : `📦 Gửi Lộc vào Tủ ADELA (Hiện đang nhẹ: 0 lộc)`;
    }

    const q = s.question;
    el.ansTopic.textContent = q.topic;
    el.ansMain.textContent = q.answerText || q.answer;
    el.ansHints.innerHTML = `<b>Gợi ý 1:</b> ${q.hint1}<br><b>Gợi ý 2:</b> ${q.hint2}`;
    el.ansFact.textContent = `📖 Tích 5s: ${q.fact}`;

    el.btnPlayPause.textContent = s.viewMode === 'map'
      ? '🚪 Mở Cửa Đền Hiện Tại & Đếm giờ'
      : (s.paused ? '▶ Tiếp tục đếm giờ' : '⏸ Tạm dừng giao lưu');
    const btnMap = document.getElementById('btnToggleMap');
    if (btnMap) btnMap.textContent = s.viewMode === 'map' ? '🗺️ Đang ở Bản Đồ 36 Điểm (Bấm mở Đền)' : '🗺️ Thu gọn về Bản Đồ 36 Điểm';
    el.btnToggleGuides.textContent = s.showSafeGuides ? '📐 Khung Safe Zone: ĐANG HIỆN' : '📐 Khung Safe Zone: ĐÃ ẨN (Sạch live)';
    el.btnToggleAutoNext.textContent = s.autoNext ? '🔁 Tự chuyển câu sau 6.5s: BẬT' : '🔁 Tự chuyển câu sau 6.5s: TẮT';
    if (el.btnToggleBgm) el.btnToggleBgm.textContent = s.bgmEnabled ? `🎵 Nhạc đền: BẬT (${s.musicName || 'Ngũ cung'})` : '🔇 Nhạc nền đền: TẮT';
    el.btnToggleSound.textContent = s.soundEnabled ? '🔊 Hiệu ứng âm thanh: BẬT' : '🔇 Hiệu ứng âm thanh: TẮT';

    // 11/12: không ghi đè ô chọn câu khi Quỳnh vừa chọn (trạng thái cập nhật mỗi giây làm ô nhảy về câu cũ)
    if (document.activeElement !== el.jumpSelect && Date.now() - (window.__jumpTouched || 0) > 8000) {
      el.jumpSelect.value = String(s.currentIndex);
    }
    document.querySelectorAll('[data-stage]').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.stage) === s.stage.id);
    });

    el.wsStatusPill.textContent = s.wsConnected
      ? `🟢 Đã nối TikFinity (${s.wsUrl})`
      : '⚪ Chưa kết nối TikFinity (Đang chạy chế độ Admin tay)';

    // Feed
    if (s.recentFeed && s.recentFeed.length) {
      el.feedList.innerHTML = s.recentFeed.map(item => `
        <div class="feed-item ${item.matched ? 'matched' : ''}">
          <div><span class="feed-user">${item.user}</span>${item.text}</div>
          <button class="btn-primary btn-mini" onclick="window.__awardUser('${item.user.replace(/'/g, '')}')">Chốt thắng</button>
        </div>`).join('');
    } else {
      el.feedList.innerHTML = `<div style="font-size:13px;color:var(--muted);padding:10px 4px;">Chưa có bình luận nào.</div>`;
    }

    // Scores
    const sorted = Object.entries(s.scores || {}).sort((a, b) => b[1].points - a[1].points);
    if (sorted.length) {
      el.adminScores.innerHTML = sorted.slice(0, 10).map(([u, sc], i) => `
        <div class="feed-item">
          <div><b>#${i + 1} ${u}</b> <small style="color:#6e5946;">(${sc.likes} tim)</small></div>
          <div style="font-weight:900;color:#187a4e;">${sc.points} đ</div>
        </div>`).join('');
    } else {
      el.adminScores.innerHTML = `<div style="font-size:13px;color:var(--muted);padding:8px 4px;">Chưa có điểm.</div>`;
    }
  }

  window.__awardUser = (user) => {
    send('REVEAL_WIN', { winner: user });
  };

  if (channel) {
    channel.onmessage = (evt) => {
      if (evt.data && evt.data.type === 'STATE_UPDATE') {
        renderAdmin(evt.data.state);
      }
    };
  }
  if (window.H36Net) window.H36Net.onState(renderAdmin);
  window.addEventListener('storage', (e) => {
    if (e.key === 'dhdd_last_state' && e.newValue) {
      try { renderAdmin(JSON.parse(e.newValue)); } catch (_) {}
    }
  });
  try {
    const cached = localStorage.getItem('dhdd_last_state');
    if (cached) renderAdmin(JSON.parse(cached));
  } catch (_) {}

  // Bind buttons
  document.getElementById('btnOpenHost').onclick = () => window.open('index.html', 'dhdd_host', 'width=480,height=860');
  document.getElementById('btnPlayPause').onclick = () => send('TOGGLE_PAUSE');
  document.getElementById('btnNextQ').onclick = () => send('TRAVEL_NEXT');
  document.getElementById('btnToggleMap').onclick = () => send('TOGGLE_MAP');
  document.getElementById('btnHintCloud').onclick = () => send('HINT_OR_CLOUD');
  document.getElementById('btnAdd25').onclick = () => send('ADD_HEARTS', { amount: 25, user: '@phong_live' });
  document.getElementById('btnAdd100').onclick = () => send('ADD_HEARTS', { amount: 100, user: '@phong_live' });
  if (el.btnDepositAdela) el.btnDepositAdela.onclick = () => send('DEPOSIT_ADELA');
  document.getElementById('btnToggleGuides').onclick = () => send('TOGGLE_GUIDES');
  document.getElementById('btnToggleAutoNext').onclick = () => send('TOGGLE_AUTONEXT');
  if (el.btnToggleBgm) el.btnToggleBgm.onclick = () => send('TOGGLE_BGM');
  document.getElementById('btnToggleSound').onclick = () => send('TOGGLE_SOUND');
  document.getElementById('btnFinalPodium').onclick = () => send('SHOW_FINAL');
  document.getElementById('btnResetScores').onclick = () => {
    if (confirm('Xóa toàn bộ bảng điểm để bắt đầu buổi live mới?')) send('RESET_SCORES');
  };

  document.getElementById('btnAwardWin').onclick = () => {
    const w = el.winnerInput.value.trim();
    send('REVEAL_WIN', { winner: w || null });
    el.winnerInput.value = '';
  };
  el.winnerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('btnAwardWin').click();
  });

  document.querySelectorAll('[data-stage]').forEach(btn => {
    btn.onclick = () => send('GOTO_STAGE', { stage: Number(btn.dataset.stage) });
  });
  el.jumpSelect.addEventListener('change', () => { window.__jumpTouched = Date.now(); });
  document.getElementById('btnJumpQ').onclick = () => {
    window.__jumpTouched = 0;
    send('GOTO_Q', { index: Number(el.jumpSelect.value), autoStart: false });
  };

  document.getElementById('btnWsConnect').onclick = () => send('WS_CONNECT', { url: el.wsUrlInput.value.trim() });
  document.getElementById('btnWsDisconnect').onclick = () => send('WS_DISCONNECT');

  document.getElementById('btnSimSend').onclick = () => {
    const u = el.simUser.value.trim() || '@khan_gia';
    const t = el.simText.value.trim();
    if (!t) return;
    send('SIM_COMMENT', { user: u, text: t });
    el.simText.value = '';
  };
  el.simText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') document.getElementById('btnSimSend').click();
  });

  // Init bank dropdown & request host state
  if (window.QUESTIONS_BANK) populateJumpSelect(window.QUESTIONS_BANK);
  fetch('questions_bank.json').then(r => r.json()).then(populateJumpSelect).catch(() => {});

  send('REQUEST_STATE');
  setInterval(() => {
    if (!el.hostSyncBadge.classList.contains('ok')) send('REQUEST_STATE');
  }, 1500);
})();
