/* ==========================================================================
   ĐUỔI HÌNH ĐOÁN ĐỀN — HOST GAME ENGINE (4 Stages · 60-Min Show)
   Supports: BroadcastChannel sync with /admin + TikFinity WebSocket (ws://localhost:21213)
   ========================================================================== */

(function () {
  const SYNC_CHANNEL = 'dhdd_live_sync_v1';
  // 11/12 (anh Linh): bỏ đồng hồ đếm ngược 45s — câu để mở tới khi có người đúng hoặc Quỳnh bấm mở đáp án.
  // timeLeft giờ là SỐ GIÂY ĐÃ TRÔI QUA của câu (đếm lên), chỉ dùng để tự mở gợi ý thong thả.
  const QUESTION_DURATION = 0;
  const HINT1_AT = 60, HINT2_AT = 120, MORE_EVERY = 60;
  const REVEAL_PAUSE_MS = 6500; // 6.5s cultural fact pause before auto-next (optional)

  const state = {
    bank: null,
    viewMode: 'map', // 'map' (36-Node Journey Map) | 'puzzle' (Active Temple Challenge)
    completedNodes: new Set(),
    carriedBlessings: 0, // Lộc đang mang trên tay (>=3 đi chậm, >=5 đi rất chậm!)
    storedInAdela: 0,    // Lộc đã gửi gọn vào Tủ sắt ADELA giữa đường
    lastBlessingName: '',
    adelaModal: null,    // { sentCount, otp, totalStored } when showing ADELA Locker animation
    currentIndex: 0,
    timeLeft: QUESTION_DURATION,
    running: false,
    paused: true,
    revealed: false,
    showFinal: false,
    showSafeGuides: true,
    autoNext: false,
    hearts: 0,
    heartTarget: 100,
    cloudsCleared: 0, // 0..4 for Stage 2
    revealedLetterIndexes: [],
    hintLevel: 0, // 0 = locked, 1 = hint1, 2 = hint2
    scores: {}, // { '@user': { points: 0, likes: 0 } }
    lastResult: null,
    wsUrl: 'ws://localhost:21213/',
    wsConnected: false,
    recentFeed: [] // recent matched/chat log for admin monitor
  };

  let timerHandle = null;
  let autoNextHandle = null;
  let travelHandle = null;
  let ws = null;
  const channel = ('BroadcastChannel' in window) ? new BroadcastChannel(SYNC_CHANNEL) : null;

  // --- DOM Refs ---
  const el = {
    scaler: document.getElementById('stageScaler'),
    canvas: document.getElementById('gameCanvas'),
    map36Card: document.getElementById('map36Card'),
    map36Mount: document.getElementById('map36Mount'),
    puzzleCard: document.getElementById('puzzleCard'),
    sealBadge: document.getElementById('sealBadge'),
    stagePill: document.getElementById('stagePill'),
    questionCounter: document.getElementById('questionCounter'),
    musicBadge: document.getElementById('musicBadge'),
    timerCard: document.getElementById('timerCard'),
    timerText: document.getElementById('timerText'),
    timerSub: document.getElementById('timerSub'),
    ruleStrip: document.getElementById('ruleStrip'),
    topicBadge: document.getElementById('topicBadge'),
    ptsBadge: document.getElementById('ptsBadge'),
    puzzleBody: document.getElementById('puzzleBody'),
    hintBox: document.getElementById('hintBox'),
    hintTag: document.getElementById('hintTag'),
    hintText: document.getElementById('hintText'),
    heartGoalLabel: document.getElementById('heartGoalLabel'),
    heartCountText: document.getElementById('heartCountText'),
    heartFill: document.getElementById('heartFill'),
    revealOverlay: document.getElementById('revealOverlay'),
    adelaOverlay: document.getElementById('adelaOverlay'),
    adelaTitle: document.getElementById('adelaTitle'),
    adelaOtp: document.getElementById('adelaOtp'),
    ovKicker: document.getElementById('ovKicker'),
    ovAnswer: document.getElementById('ovAnswer'),
    ovWinner: document.getElementById('ovWinner'),
    ovBlessing: document.getElementById('ovBlessing'),
    ovFact: document.getElementById('ovFact'),
    ovNext: document.getElementById('ovNext'),
    finalOverlay: document.getElementById('finalOverlay'),
    finalList: document.getElementById('finalList'),
    leaderboardList: document.getElementById('leaderboardList'),
    topHeartUser: document.getElementById('topHeartUser'),
    lastKicker: document.getElementById('lastKicker'),
    lastAnswer: document.getElementById('lastAnswer'),
    lastWinner: document.getElementById('lastWinner'),
    lastFact: document.getElementById('lastFact'),
    roadmapMini: document.getElementById('roadmapMini'),
    wsDot: document.getElementById('wsDot'),
    wsLabel: document.getElementById('wsLabel')
  };

  // --- Vietnamese Text Normalizer (for forgiving TikTok LIVE chat matching) ---
  function normalizeVN(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // 11/12: so khớp theo TỪ nguyên vẹn (tránh "ba" ăn nhầm trong "bà ơi", "man" trong "mạnh");
  // đáp án ngắn <= 3 ký tự thì bình luận phải chỉ gồm đúng đáp án đó
  function hasWord(norm, c) {
    if (c.length <= 3) return norm === c || norm === ('so ' + c);
    return (' ' + norm + ' ').includes(' ' + c + ' ');
  }

  // --- Auto-scale 1080x1920 cleanly to any viewport / OBS Browser Source ---
  function fitViewport() {
    const sw = window.innerWidth / 1080;
    const sh = window.innerHeight / 1920;
    const scale = Math.min(sw, sh);
    el.scaler.style.transform = `scale(${scale})`;
  }
  window.addEventListener('resize', fitViewport);
  fitViewport();

  // --- Helpers ---
  function currentQ() {
    return state.bank ? state.bank.questions[state.currentIndex] : null;
  }

  function currentStageInfo() {
    const q = currentQ();
    if (!q || !state.bank) return null;
    return state.bank.stages.find(s => s.id === q.stage) || state.bank.stages[0];
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  function getLetterPositions(answer) {
    const chars = Array.from(answer);
    const idxs = [];
    chars.forEach((ch, i) => {
      if (ch !== ' ') idxs.push(i);
    });
    return idxs;
  }

  function revealOneLetter() {
    const q = currentQ();
    if (!q || q.type === 'tray' || q.type === 'cloud') return false;
    const positions = getLetterPositions(q.answer);
    const remaining = positions.filter(i => !state.revealedLetterIndexes.includes(i));
    if (remaining.length <= 1) return false; // leave at least 1 hidden before full answer
    // Prefer word-initial letters first for helpful natural hints
    const initials = remaining.filter(i => i === 0 || q.answer[i - 1] === ' ');
    const pool = initials.length ? initials : remaining;
    const pick = pool[0];
    state.revealedLetterIndexes.push(pick);
    window.GameSound.playReveal();
    render();
    broadcastState();
    return true;
  }

  // --- Load Question & Journey Travel Animation ---
  function loadQuestion(index, autoStart = false, mode = null) {
    if (!state.bank) return;
    clearTimeout(autoNextHandle);
    clearTimeout(travelHandle);
    const total = state.bank.questions.length;
    state.currentIndex = ((index % total) + total) % total;
    const q = currentQ();

    state.timeLeft = QUESTION_DURATION;
    state.revealed = false;
    state.showFinal = false;
    state.hearts = 0;
    state.cloudsCleared = 0;
    state.hintLevel = 0;
    state.revealedLetterIndexes = [];
    if (mode) state.viewMode = mode;

    if (q.type === 'cloud') {
      state.heartTarget = 400; // 4 milestones: 100 / 200 / 300 / 400
    } else {
      state.heartTarget = 100; // every 100 hearts reveals 1 letter or hint
      if ((q.type === 'rebus' || q.type === 'verse') && q.answer.replace(/\s/g, '').length >= 9) {
        state.revealedLetterIndexes = [0];
      }
    }

    state.paused = !autoStart;
    state.running = autoStart;
    if (autoStart) {
      state.viewMode = 'puzzle';
      window.GameSound.playNewQuestion();
      window.GameSound.playTempleMusic(q);
      startTimer();
    } else {
      stopTimer();
    }
    render();
    broadcastState();
  }

  // Smooth pilgrim travel on 36-Node Map -> then open next Temple Puzzle!
  function travelToNextTemple() {
    if (!state.bank) return;
    clearTimeout(autoNextHandle);
    clearTimeout(travelHandle);

    // If currently on map and current temple not yet completed, just enter current temple!
    if (state.viewMode === 'map' && !state.completedNodes.has(state.currentIndex)) {
      loadQuestion(state.currentIndex, true, 'puzzle');
      return;
    }

    const nextIdx = state.currentIndex + 1;
    if (nextIdx >= state.bank.questions.length) {
      state.viewMode = 'map';
      showFinalPodium(true);
      return;
    }

    // Step 1: Close puzzle & show the 36-Node Map with pilgrim at currentIndex
    stopTimer();
    state.revealed = false;
    state.showFinal = false;
    state.viewMode = 'map';
    render();
    broadcastState();

    // Step 2: Move pilgrim smoothly to nextIdx — SPEED DEPENDS ON CARRIED BLESSINGS!
    const speed = window.MAP36.getSpeedInfo(state.carriedBlessings);
    travelHandle = setTimeout(() => {
      state.currentIndex = nextIdx;
      window.GameSound.playReveal();
      const targetNode = window.MAP36.NODES[nextIdx];
      const pilgrim = document.getElementById('mapPilgrim');
      if (pilgrim && targetNode) {
        pilgrim.style.transitionDuration = `${speed.durationMs}ms`;
        pilgrim.style.transform = `translate(${targetNode.x}px, ${targetNode.y - 36}px)`;
      }
      // Step 3: After pilgrim arrives (longer if carrying heavy blessings!), open new Temple!
      travelHandle = setTimeout(() => {
        loadQuestion(nextIdx, true, 'puzzle');
      }, speed.durationMs + 250);
    }, 260);
  }

  let adelaTimer = null;
  function depositToAdelaLocker(byUser = null) {
    if (state.carriedBlessings <= 0) return;
    clearTimeout(adelaTimer);
    const sent = state.carriedBlessings;
    state.storedInAdela += sent;
    state.carriedBlessings = 0;
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    state.adelaModal = { sentCount: sent, otp, totalStored: state.storedInAdela, byUser };
    window.GameSound.playWin();
    render();
    broadcastState();
    adelaTimer = setTimeout(() => {
      state.adelaModal = null;
      render();
      broadcastState();
    }, 3600);
  }

  function toggleMapView() {
    clearTimeout(travelHandle);
    state.showFinal = false;
    if (state.viewMode === 'map') {
      state.viewMode = 'puzzle';
    } else {
      stopTimer();
      state.viewMode = 'map';
    }
    render();
    broadcastState();
  }

  function startTimer() {
    stopTimer();
    state.paused = false;
    state.running = true;
    timerHandle = setInterval(() => {
      if (state.paused || state.revealed || state.showFinal) return;
      state.timeLeft += 1;
      const t = state.timeLeft;
      // Gợi ý 1 sau 1 phút
      if (t === HINT1_AT && state.hintLevel < 1) {
        state.hintLevel = 1;
        window.GameSound.playReveal();
      }
      // Gợi ý 2 sau 2 phút, rồi cứ mỗi phút lộ thêm 1 chữ (hoặc tan 1 lớp mây) để live không chững
      if (t >= HINT2_AT && (t - HINT2_AT) % MORE_EVERY === 0) {
        if (state.hintLevel < 2) state.hintLevel = 2;
        const q = currentQ();
        if (q && q.type === 'cloud' && state.cloudsCleared < 3) {
          state.cloudsCleared += 1;
        } else {
          revealOneLetter();
        }
        window.GameSound.playReveal();
      }
      renderTimerOnly();
      renderHintBox();
      broadcastState();
    }, 1000);
    render();
    broadcastState();
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    state.paused = true;
    state.running = false;
  }

  function togglePause() {
    if (state.revealed || state.showFinal) return;
    if (state.paused) startTimer();
    else {
      stopTimer();
      render();
      broadcastState();
    }
  }

  // --- Hearts / Cloud Clearing / Letter Reveal ---
  function addHearts(amount, username = null) {
    if (state.revealed || state.showFinal) return;
    const n = Math.max(1, Number(amount) || 1);
    state.hearts += n;

    if (username) {
      const clean = username.startsWith('@') ? username : '@' + username;
      if (!state.scores[clean]) state.scores[clean] = { points: 0, likes: 0 };
      state.scores[clean].likes += n;
    }

    const q = currentQ();
    if (q && q.type === 'cloud') {
      const targetCleared = Math.min(4, Math.floor(state.hearts / 100));
      if (targetCleared > state.cloudsCleared) {
        state.cloudsCleared = targetCleared;
        if (state.cloudsCleared >= 2 && state.hintLevel < 1) state.hintLevel = 1;
        if (state.cloudsCleared >= 3 && state.hintLevel < 2) state.hintLevel = 2;
        window.GameSound.playReveal();
      }
    } else if (q && (q.type === 'rebus' || q.type === 'verse')) {
      if (state.hearts >= state.heartTarget) {
        state.hearts = 0;
        if (state.hintLevel < 1) {
          state.hintLevel = 1;
          window.GameSound.playReveal();
        } else {
          revealOneLetter();
        }
      }
    } else if (q && q.type === 'tray') {
      if (state.hearts >= state.heartTarget && state.hintLevel < 2) {
        state.hearts = 0;
        state.hintLevel += 1;
        window.GameSound.playReveal();
      }
    }

    render();
    broadcastState();
  }

  function triggerHintOrCloud() {
    const q = currentQ();
    if (!q || state.revealed) return;
    if (q.type === 'cloud') {
      if (state.cloudsCleared < 4) {
        state.cloudsCleared += 1;
        state.hearts = Math.max(state.hearts, state.cloudsCleared * 100);
        if (state.cloudsCleared >= 2 && state.hintLevel < 1) state.hintLevel = 1;
        if (state.cloudsCleared >= 3 && state.hintLevel < 2) state.hintLevel = 2;
        window.GameSound.playReveal();
      }
    } else {
      if (state.hintLevel < 1) {
        state.hintLevel = 1;
        window.GameSound.playReveal();
      } else if (!revealOneLetter() && state.hintLevel < 2) {
        state.hintLevel = 2;
        window.GameSound.playReveal();
      }
    }
    render();
    broadcastState();
  }

  // --- Check Comment Answer ---
  function handleIncomingComment(username, commentText) {
    const user = username ? (username.startsWith('@') ? username : '@' + username) : '@khan_gia';
    const text = String(commentText || '').trim();
    if (!text) return;

    state.recentFeed.unshift({ user, text, ts: Date.now(), matched: false });
    if (state.recentFeed.length > 25) state.recentFeed.pop();

    const normComment = normalizeVN(text);

    // Audience can trigger Roadside ADELA Smart Locker anytime pilgrim carries >= 2 blessings!
    if (state.carriedBlessings >= 2 && /\b(gui tu|gui loc|tu adela|adela|cat loc)\b/.test(normComment)) {
      state.recentFeed[0].matched = true;
      depositToAdelaLocker(user);
      return;
    }

    if (state.revealed || state.showFinal) {
      broadcastState();
      return;
    }

    const q = currentQ();
    if (!q) return;
    const candidates = [q.answer, ...(q.aliases || [])].map(normalizeVN).filter(Boolean);

    let matched = false;
    if (q.type === 'tray') {
      // Exact number match or alias phrase
      const exactNum = normComment === q.answer || new RegExp(`(^|\\s)(so\\s*)?${q.answer}(\\s|$)`).test(normComment);
      const aliasHit = candidates.some(c => c.length > 1 && !/^\d+$/.test(c) && hasWord(normComment, c));
      // chống "rải số" kiểu "1 2 3 4 5 6": bình luận chỉ được chứa đúng 1 con số
      const onlyOneNum = (normComment.match(/\d+/g) || []).length === 1;
      matched = (exactNum && onlyOneNum) || aliasHit;
    } else {
      matched = candidates.some(c => c.length >= 2 && hasWord(normComment, c));
    }

    if (matched) {
      state.recentFeed[0].matched = true;
      revealAnswer(user, false);
    } else {
      broadcastState();
    }
  }

  // --- Reveal Answer + 5s Cultural Fact Card ---
  function revealAnswer(winnerName = null, isTimeUp = false) {
    const q = currentQ();
    if (!q || state.revealed) return;
    stopTimer();
    state.revealed = true;
    state.cloudsCleared = 4;
    const wasNew = !state.completedNodes.has(state.currentIndex);
    state.completedNodes.add(state.currentIndex);

    // Temple grants a Blessing when departing after solving!
    state.lastBlessingName = window.MAP36.getBlessing(state.currentIndex);
    if (wasNew || winnerName) {
      state.carriedBlessings += 1;
    }

    let awardedPoints = q.points || 100;
    // Early bonus for Stage 2 if guessed while clouds still remain
    if (winnerName) {
      const clean = winnerName.startsWith('@') ? winnerName : '@' + winnerName;
      if (!state.scores[clean]) state.scores[clean] = { points: 0, likes: 0 };
      state.scores[clean].points += awardedPoints;
      state.lastResult = {
        questionNum: q.id,
        answer: q.answerText || q.answer,
        winner: clean,
        points: awardedPoints,
        fact: q.fact
      };
      window.GameSound.playWin();
    } else {
      state.lastResult = {
        questionNum: q.id,
        answer: q.answerText || q.answer,
        winner: null,
        points: 0,
        fact: q.fact
      };
      window.GameSound.playTimeUp();
    }

    // For tray mode, highlight the wrong item for 1.6s before showing overlay so viewers see it clearly
    render();
    broadcastState();

    if (state.autoNext) {
      clearTimeout(autoNextHandle);
      autoNextHandle = setTimeout(() => {
        travelToNextTemple();
      }, REVEAL_PAUSE_MS);
    }
  }

  function showFinalPodium(flag) {
    stopTimer();
    state.showFinal = Boolean(flag);
    if (state.showFinal) window.GameSound.playWin();
    render();
    broadcastState();
  }

  function resetAllScores() {
    state.scores = {};
    state.completedNodes.clear();
    state.carriedBlessings = 0;
    state.storedInAdela = 0;
    state.adelaModal = null;
    state.lastResult = null;
    state.recentFeed = [];
    loadQuestion(0, false, 'map');
  }

  // --- TikFinity / Custom TikTok Live WebSocket Integration ---
  function connectWS(url) {
    if (ws) {
      try { ws.close(); } catch (_) {}
      ws = null;
    }
    state.wsUrl = url || 'ws://localhost:21213/';
    try {
      ws = new WebSocket(state.wsUrl);
      ws.onopen = () => {
        state.wsConnected = true;
        renderWSStatus();
        broadcastState();
      };
      ws.onclose = () => {
        state.wsConnected = false;
        renderWSStatus();
        broadcastState();
      };
      ws.onerror = () => {
        state.wsConnected = false;
        renderWSStatus();
        broadcastState();
      };
      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          // TikFinity standard format: { event: 'chat'|'like'|'gift', data: {...} }
          const ev = msg.event || msg.type;
          const d = msg.data || msg;
          if (ev === 'chat' && (d.comment || d.text)) {
            const u = d.uniqueId || d.nickname || d.user || 'khan_gia';
            handleIncomingComment(u, d.comment || d.text);
          } else if (ev === 'like') {
            const u = d.uniqueId || d.nickname || d.user || null;
            const count = Number(d.likeCount || d.count || 1);
            addHearts(count, u);
          } else if (ev === 'gift') {
            // Gift boosts hearts generously!
            const u = d.uniqueId || d.nickname || d.user || null;
            const boost = Math.max(50, (Number(d.diamondCount || 1) * 25));
            addHearts(boost, u);
          }
        } catch (_) {}
      };
    } catch (_) {
      state.wsConnected = false;
      renderWSStatus();
    }
  }

  function disconnectWS() {
    if (ws) {
      try { ws.close(); } catch (_) {}
      ws = null;
    }
    state.wsConnected = false;
    renderWSStatus();
    broadcastState();
  }

  // --- Rendering ---
  function renderTimerOnly() {
    el.timerText.textContent = formatTime(state.timeLeft);
    el.timerCard.classList.toggle('urgent', state.timeLeft > 0 && state.timeLeft <= 10 && !state.paused);
    if (state.paused && !state.revealed) {
      el.timerSub.textContent = 'Đang tạm dừng';
    } else if (state.timeLeft > 25) {
      el.timerSub.textContent = 'Tự mở gợi ý ở 25s';
    } else if (state.timeLeft > 10) {
      el.timerSub.textContent = 'Tự mở thêm ở 10s';
    } else {
      el.timerSub.textContent = 'Sắp hết giờ!';
    }
  }

  function renderHintBox() {
    const q = currentQ();
    if (!q) return;
    if (state.hintLevel === 0) {
      el.hintBox.className = 'hint-box locked';
      el.hintTag.className = 'hint-tag gray';
      el.hintTag.textContent = '🔒 GỢI Ý';
      el.hintText.textContent = q.type === 'cloud'
        ? 'Thả đủ 200 tim để mở gợi ý đầu tiên · không giới hạn giờ, cứ thong thả đoán'
        : 'Cả phòng thả đủ tim để mở gợi ý · không giới hạn giờ, cứ thong thả đoán';
    } else if (state.hintLevel === 1) {
      el.hintBox.className = 'hint-box';
      el.hintTag.className = 'hint-tag green';
      el.hintTag.textContent = '✓ GỢI Ý 1';
      el.hintText.textContent = q.hint1;
    } else {
      el.hintBox.className = 'hint-box';
      el.hintTag.className = 'hint-tag';
      el.hintTag.textContent = '💡 GỢI Ý 2';
      el.hintText.textContent = `${q.hint1} · ${q.hint2}`;
    }
  }

  function renderWordTiles(answer) {
    const words = answer.split(' ');
    const totalLetters = answer.replace(/\s/g, '').length;
    const isCompact = totalLetters >= 11;
    let charIdx = 0;

    let html = `<div class="word-section">
      <div class="word-lbl">Ô CHỮ ĐÁP ÁN · ${totalLetters} CHỮ CÁI (${words.length} TIẾNG)</div>
      <div class="tile-groups">`;

    words.forEach((word, wIdx) => {
      html += `<div class="tile-group">`;
      for (const ch of Array.from(word)) {
        const isOpen = state.revealed || state.revealedLetterIndexes.includes(charIdx);
        html += `<div class="tile ${isCompact ? 'compact' : ''} ${isOpen ? 'open' : 'hidden'}">${isOpen ? ch : '?'}</div>`;
        charIdx++;
      }
      html += `</div>`;
      if (wIdx < words.length - 1) charIdx++; // account for space
    });

    html += `</div></div>`;
    return html;
  }

  function renderPuzzleBody() {
    const q = currentQ();
    if (!q) return;

    if (q.type === 'rebus') {
      let visualHtml = '';
      if (q.triptychImage) {
        visualHtml = `
          <div class="triptych-wrap">
            <img src="${q.triptychImage}" alt="Tranh gợi ý"/>
            <div class="plus-orb" style="left: 33.4%;">+</div>
            <div class="plus-orb" style="left: 66.6%;">+</div>
          </div>`;
      } else {
        const clues = q.clues || [];
        visualHtml = `<div class="clues-row">`;
        clues.forEach((key, i) => {
          const item = window.CULTURAL_ICONS[key] || window.CULTURAL_ICONS.cong_den;
          visualHtml += `<div class="clue-box">${item.svg}<div class="clue-cap">${item.label}</div></div>`;
          if (i < clues.length - 1) visualHtml += `<div class="plus-inline">+</div>`;
        });
        visualHtml += `</div>`;
      }
      el.puzzleBody.innerHTML = visualHtml + renderWordTiles(q.answer);
    }

    else if (q.type === 'cloud') {
      const mediaHtml = q.image
        ? `<img src="${q.image}" alt="Tranh cổng đền"/>`
        : (window.TEMPLE_SCENES[q.sceneKey] || window.TEMPLE_SCENES.hoang_muoi);

      const milestones = [100, 200, 300, 400];
      let cellsHtml = '';
      milestones.forEach((m, idx) => {
        const cleared = state.revealed || state.cloudsCleared > idx;
        const isNext = !cleared && state.cloudsCleared === idx;
        const remain = Math.max(0, m - state.hearts);
        cellsHtml += `
          <div class="cloud-cell ${cleared ? 'cleared' : 'locked'}">
            <div style="font-size:40px;">☁️</div>
            <div class="cloud-title">Lớp mây ${idx + 1}</div>
            <div class="cloud-req ${isNext ? 'next' : ''}">
              ${isNext ? `Còn ${remain} tim nữa tan!` : `Mở ở ${m} tim ❤️`}
            </div>
          </div>`;
      });

      el.puzzleBody.innerHTML = `
        <div class="painting-frame">
          ${mediaHtml}
          <div class="cloud-grid">${cellsHtml}</div>
        </div>`;
    }

    else if (q.type === 'verse') {
      const filled = state.revealed
        ? `<span class="verse-blank">${q.answer}</span>`
        : `<span class="verse-blank">? ? ?</span>`;
      const linesHtml = (q.verseLines || []).map(line => {
        const replaced = line.replace(/___(\s+___)*/g, filled);
        return `<div class="verse-line">${replaced}</div>`;
      }).join('');

      el.puzzleBody.innerHTML = `<div class="verse-box">${linesHtml}</div>` + renderWordTiles(q.answer);
    }

    else if (q.type === 'tray') {
      let itemsHtml = '';
      (q.items || []).forEach(it => {
        const art = window.CULTURAL_ICONS[it.icon] || window.CULTURAL_ICONS.trau_cau;
        const wrongClass = (state.revealed && it.isWrong) ? 'revealed-wrong' : '';
        itemsHtml += `
          <div class="tray-item ${wrongClass}">
            <div class="tray-num">${it.num}</div>
            ${art.svg}
            <div class="tray-name">${it.name}</div>
          </div>`;
      });

      el.puzzleBody.innerHTML = `
        <div class="tray-banner">
          <h3>${q.trayTitle}</h3>
          <p>${q.trayPrompt}</p>
        </div>
        <div class="tray-grid">${itemsHtml}</div>`;
    }
  }

  function renderLeaderboard() {
    const entries = Object.entries(state.scores);
    const byPoints = [...entries].sort((a, b) => b[1].points - a[1].points).filter(e => e[1].points > 0);
    const byLikes = [...entries].sort((a, b) => b[1].likes - a[1].likes).filter(e => e[1].likes > 0);

    el.topHeartUser.textContent = byLikes.length
      ? `❤️ Top tim: ${byLikes[0][0]} (${byLikes[0][1].likes})`
      : '❤️ Top tim: —';

    const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
    if (byPoints.length === 0) {
      el.leaderboardList.innerHTML = `
        <div class="lb-row top1"><span>🥇 Chưa có người ghi điểm</span><span class="lb-pts">0 đ</span></div>
        <div class="lb-row"><span>🥈 Gõ bình luận đoán ngay!</span><span class="lb-pts">0 đ</span></div>
        <div class="lb-row"><span>🥉 Thả tim để tan mây</span><span class="lb-pts">0 đ</span></div>`;
    } else {
      el.leaderboardList.innerHTML = byPoints.slice(0, 3).map((e, i) => `
        <div class="lb-row ${i === 0 ? 'top1' : ''}">
          <span>${medals[i]} ${e[0]}</span>
          <span class="lb-pts">${e[1].points} đ</span>
        </div>`).join('');
    }

    if (state.showFinal) {
      el.finalList.innerHTML = (byPoints.length ? byPoints.slice(0, 5) : [['Chưa có dữ liệu điểm', { points: 0 }]])
        .map((e, i) => `
          <div class="final-row ${i === 0 ? 'f1' : ''}">
            <span>${medals[i]} ${e[0]}</span>
            <span style="color:#ffe594;">${e[1].points} điểm</span>
          </div>`).join('');
    }
  }

  function renderWSStatus() {
    el.wsDot.classList.toggle('offline', !state.wsConnected);
    el.wsLabel.textContent = state.wsConnected ? 'TikTok LIVE Auto' : 'Chế độ Admin tay';
  }

  function render() {
    if (!state.bank) return;
    const q = currentQ();
    const st = currentStageInfo();

    el.canvas.dataset.stage = String(st.id);
    el.canvas.classList.toggle('show-safe-guides', state.showSafeGuides);

    const seals = { 1: 'MIỀN 1<br>KHỞI HÀNH', 2: 'MIỀN 2<br>THOẢI PHỦ', 3: 'MIỀN 3<br>NHẠC PHỦ', 4: 'MIỀN 4<br>ĐỈNH THIÊNG' };
    el.sealBadge.innerHTML = seals[st.id] || '36<br>CỬA ĐỀN';
    el.sealBadge.style.fontSize = '11.5px';
    el.stagePill.textContent = `MIỀN ${st.id}/4 · ${st.name.toUpperCase()}`;
    el.questionCounter.textContent = `Điểm ${String(state.currentIndex + 1).padStart(2, '0')} / ${state.bank.questions.length}`;
    if (el.musicBadge && window.GameSound && window.GameSound.getThemeInfo) {
      const mInfo = window.GameSound.getThemeInfo(q);
      el.musicBadge.textContent = window.GameSound.bgmEnabled ? `🎵 ${mInfo.name}` : '🔇 Tắt nhạc nền';
    }
    el.ruleStrip.textContent = state.viewMode === 'map'
      ? (state.carriedBlessings >= 3
          ? `🎒 NẶNG LỘC (${state.carriedBlessings} túi) · ĐI CHẬM RỒI! GÕ "GỬI TỦ ADELA" ĐỂ NHẸ BƯỚC!`
          : `🗺️ TÌM VỀ CỬA ĐỀN (36 ĐIỂM) · ĐÃ MỞ ${state.completedNodes.size}/36 ĐIỂM · GÕ "GỬI TỦ ADELA" KHI NẶNG LỘC!`)
      : st.rule;
    el.topicBadge.textContent = q.topic;
    el.ptsBadge.textContent = `🏆 +${q.points} điểm nhanh nhất`;

    // Render 36-Node Map with live Blessing & ADELA Locker status
    if (window.MAP36 && el.map36Mount) {
      el.map36Mount.innerHTML = window.MAP36.renderSVG(
        state.currentIndex,
        state.completedNodes,
        state.bank.questions,
        { carried: state.carriedBlessings, stored: state.storedInAdela }
      );
    }
    el.map36Card.classList.toggle('dimmed', state.viewMode !== 'map');
    el.puzzleCard.classList.toggle('hidden-panel', state.viewMode !== 'puzzle');

    renderTimerOnly();
    renderPuzzleBody();
    renderHintBox();

    // Heart progress
    const pct = Math.min(100, Math.round((state.hearts / state.heartTarget) * 100));
    el.heartFill.style.width = `${pct}%`;
    el.heartGoalLabel.textContent = q.type === 'cloud'
      ? `❤️ Sức gió thổi mây cả phòng (${state.cloudsCleared}/4 lớp đã tan)`
      : '❤️ Cả phòng thả tim để mở thêm gợi ý / chữ cái!';
    el.heartCountText.textContent = `${state.hearts} / ${state.heartTarget} tim`;

    // Roadmap mini
    el.roadmapMini.innerHTML = state.bank.stages.map(s => {
      const cls = s.id < st.id ? 'done' : (s.id === st.id ? 'active' : '');
      const mark = s.id < st.id ? ' ✓' : '';
      return `<div class="rm-chip ${cls}">${s.id} · ${s.name}${mark}</div>`;
    }).join('');

    // Last fact card
    if (state.lastResult) {
      el.lastKicker.textContent = `✓ VỪA GIẢI XONG · CÂU ${String(state.lastResult.questionNum).padStart(2, '0')}`;
      el.lastAnswer.textContent = state.lastResult.answer;
      el.lastWinner.textContent = state.lastResult.winner
        ? `Nhanh nhất: ${state.lastResult.winner} (+${state.lastResult.points}đ)`
        : 'Hết giờ · Cùng ghi nhớ kiến thức!';
      el.lastFact.textContent = state.lastResult.fact;
    }

    // Overlays (ADELA Deposit > Final Podium > Answer Reveal)
    if (state.adelaModal) {
      el.revealOverlay.classList.remove('visible');
      el.finalOverlay.classList.remove('visible');
      el.adelaOverlay.classList.add('visible');
      el.adelaTitle.textContent = `ĐÃ GỬI ${state.adelaModal.sentCount} PHẦN LỘC VÀO TỦ ADELA!`;
      el.adelaOtp.textContent = `🔐 Mã OTP giữ lộc: ${state.adelaModal.otp} · Kho Tủ ADELA: ${state.adelaModal.totalStored} lộc${state.adelaModal.byUser ? ` · Cảm ơn ${state.adelaModal.byUser}` : ''}`;
    } else if (state.showFinal) {
      el.adelaOverlay.classList.remove('visible');
      el.revealOverlay.classList.remove('visible');
      el.finalOverlay.classList.add('visible');
    } else if (state.revealed) {
      el.adelaOverlay.classList.remove('visible');
      el.finalOverlay.classList.remove('visible');
      el.revealOverlay.classList.add('visible');
      const r = state.lastResult;
      el.ovKicker.textContent = r && r.winner ? '✓ CHÍNH XÁC · CHÚC MỪNG!' : '⏰ HẾT GIỜ · ĐÁP ÁN CHUẨN';
      el.ovKicker.style.background = r && r.winner ? '#1ea866' : '#c97818';
      el.ovAnswer.textContent = q.answerText || q.answer;
      el.ovWinner.textContent = r && r.winner
        ? `🎉 Nhanh nhất: ${r.winner} (+${r.points} điểm)`
        : 'Cả nhà cùng ghi nhớ tích hay để qua câu tiếp nhé!';
      const spd = window.MAP36.getSpeedInfo(state.carriedBlessings);
      el.ovBlessing.textContent = `🎁 Ra về nhận lộc: ${state.lastBlessingName} · Đang mang ${state.carriedBlessings} túi (${spd.short})`;
      el.ovFact.textContent = q.fact;
      el.ovNext.textContent = state.carriedBlessings >= 3
        ? '🎒 Mang nhiều lộc quá sẽ đi chậm — Gõ "Gửi tủ ADELA" để cất lộc đi cho nhanh!'
        : (state.autoNext ? 'Tự động bước sang Cửa Đền tiếp theo sau vài giây...' : 'Chờ Host Quỳnh bấm bước sang Cửa Đền tiếp theo');
    } else {
      el.adelaOverlay.classList.remove('visible');
      el.revealOverlay.classList.remove('visible');
      el.finalOverlay.classList.remove('visible');
    }

    renderLeaderboard();
    renderWSStatus();
  }

  // --- Sync with Admin Panel ---
  function broadcastState() {
    const payload = {
      type: 'STATE_UPDATE',
      state: {
        viewMode: state.viewMode,
        completedCount: state.completedNodes.size,
        carriedBlessings: state.carriedBlessings,
        storedInAdela: state.storedInAdela,
        currentIndex: state.currentIndex,
        totalQuestions: state.bank ? state.bank.questions.length : 0,
        question: currentQ(),
        stage: currentStageInfo(),
        timeLeft: state.timeLeft,
        paused: state.paused,
        revealed: state.revealed,
        showFinal: state.showFinal,
        showSafeGuides: state.showSafeGuides,
        autoNext: state.autoNext,
        soundEnabled: window.GameSound.enabled,
        bgmEnabled: window.GameSound.bgmEnabled,
        bgmMode: window.GameSound.mode,
        bgmVol: window.GameSound.bgmVol,
        musicName: (window.GameSound && window.GameSound.getThemeInfo) ? window.GameSound.getThemeInfo(currentQ()).name : '',
        hearts: state.hearts,
        heartTarget: state.heartTarget,
        cloudsCleared: state.cloudsCleared,
        hintLevel: state.hintLevel,
        scores: state.scores,
        wsUrl: state.wsUrl,
        wsConnected: state.wsConnected,
        recentFeed: state.recentFeed.slice(0, 12)
      }
    };
    if (channel) channel.postMessage(payload);
    try { localStorage.setItem('dhdd_last_state', JSON.stringify(payload.state)); } catch (_) {}
    if (window.H36Net) window.H36Net.pubState(payload.state);
  }

  // 11/12: lệnh có thể tới bằng 3 đường (BroadcastChannel, localStorage, MQTT) -> chỉ chạy 1 lần
  const seenCmd = new Set();
  function handleCommand(cmd) {
    if (!cmd || !cmd.action) return;
    if (cmd._t != null) {
      if (seenCmd.has(cmd._t)) return;
      seenCmd.add(cmd._t);
      if (seenCmd.size > 300) seenCmd.delete(seenCmd.values().next().value);
    }
    switch (cmd.action) {
      case 'REQUEST_STATE': broadcastState(); break;
      case 'TOGGLE_MAP': toggleMapView(); break;
      case 'TRAVEL_NEXT': travelToNextTemple(); break;
      case 'DEPOSIT_ADELA': depositToAdelaLocker(cmd.user || null); break;
      case 'TOGGLE_PAUSE':
        if (state.viewMode === 'map') loadQuestion(state.currentIndex, true, 'puzzle');
        else togglePause();
        break;
      case 'NEXT_Q': travelToNextTemple(); break;
      case 'PREV_Q': loadQuestion(state.currentIndex - 1, false, 'map'); break;
      case 'GOTO_Q': loadQuestion(Number(cmd.index) || 0, Boolean(cmd.autoStart), cmd.mode || 'map'); break;
      case 'GOTO_STAGE': {
        const idx = state.bank.questions.findIndex(q => q.stage === Number(cmd.stage));
        if (idx >= 0) loadQuestion(idx, false, 'map');
        break;
      }
      case 'ADD_HEARTS': addHearts(cmd.amount || 50, cmd.user || null); break;
      case 'HINT_OR_CLOUD': triggerHintOrCloud(); break;
      case 'REVEAL_WIN': revealAnswer(cmd.winner || null, false); break;
      case 'SIM_COMMENT': handleIncomingComment(cmd.user || '@khan_gia', cmd.text || ''); break;
      case 'TOGGLE_GUIDES': state.showSafeGuides = !state.showSafeGuides; render(); broadcastState(); break;
      case 'TOGGLE_AUTONEXT': state.autoNext = !state.autoNext; render(); broadcastState(); break;
      case 'TOGGLE_SOUND':
        window.GameSound.enabled = !window.GameSound.enabled;
        if (!window.GameSound.enabled) window.GameSound.stopMusic();
        else if (window.GameSound.bgmEnabled) window.GameSound.playTempleMusic(currentQ());
        render();
        broadcastState();
        break;
      case 'BGM_VOL':
        window.GameSound.setBgmVol(window.GameSound.bgmVol + (Number(cmd.step) || 0));
        if (window.GameSound.bgmEnabled && window.GameSound.enabled) window.GameSound.playTempleMusic(currentQ());
        broadcastState();
        break;
      case 'BGM_MODE':
        window.GameSound.setMode(window.GameSound.mode === 'ma' ? 'den' : 'ma', state.viewMode === 'puzzle' ? currentQ() : null);
        if (state.viewMode !== 'puzzle' && window.GameSound.bgmEnabled && window.GameSound.enabled) window.GameSound.playTempleMusic(currentQ());
        render();
        broadcastState();
        break;
      case 'TOGGLE_BGM':
        window.GameSound.setBgmEnabled(!window.GameSound.bgmEnabled, currentQ());
        render();
        broadcastState();
        break;
      case 'SHOW_FINAL': showFinalPodium(!state.showFinal); break;
      case 'RESET_SCORES': resetAllScores(); break;
      case 'WS_CONNECT': connectWS(cmd.url); break;
      case 'WS_DISCONNECT': disconnectWS(); break;
    }
  }

  if (channel) {
    channel.onmessage = (evt) => handleCommand(evt.data);
  }
  if (window.H36Net) { window.H36Net.onCmd(handleCommand); window.H36Net.listenNtfy(); }
  window.addEventListener('storage', (e) => {
    if (e.key === 'dhdd_cmd' && e.newValue) {
      try { handleCommand(JSON.parse(e.newValue)); } catch (_) {}
    }
  });

  // --- Local Keyboard Shortcuts & Hover Buttons ---
  document.getElementById('btnOpenAdmin').addEventListener('click', () => {
    window.open('admin.html', 'dhdd_admin', 'width=1020,height=780');
  });
  document.getElementById('btnToggleGuides').addEventListener('click', () => {
    state.showSafeGuides = !state.showSafeGuides;
    render();
    broadcastState();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const k = e.key.toLowerCase();
    if (k === ' ') {
      e.preventDefault();
      if (state.viewMode === 'map') loadQuestion(state.currentIndex, true, 'puzzle');
      else togglePause();
    }
    else if (k === 'm') toggleMapView();
    else if (k === 'a') depositToAdelaLocker(null);
    else if (k === 'n') travelToNextTemple();
    else if (k === 'p') loadQuestion(state.currentIndex - 1, false, 'map');
    else if (k === 'h') addHearts(50, '@phong_live');
    else if (k === 'g') triggerHintOrCloud();
    else if (k === 'r') revealAnswer(null, false);
    else if (k === 's') { state.showSafeGuides = !state.showSafeGuides; render(); broadcastState(); }
  });

  // --- Init (Works both on Cloudflare Pages HTTP and direct local file://) ---
  async function init() {
    try {
      const res = await fetch('questions_bank.json');
      if (!res.ok) throw new Error('HTTP error');
      state.bank = await res.json();
    } catch (_) {
      if (window.QUESTIONS_BANK) {
        state.bank = window.QUESTIONS_BANK;
      }
    }
    if (!state.bank) {
      el.puzzleBody.innerHTML = `<div style="padding:36px;text-align:center;font-size:22px;color:#9c2019;font-weight:800;">
        Không tải được kho câu hỏi. Hãy kiểm tra lại thư mục data/.
      </div>`;
      return;
    }
    // Optional URL param ?q=11&mode=puzzle&done=5&guides=0 for instant testing / OBS clean mode
    const params = new URLSearchParams(window.location.search);
    if (params.get('guides') === '0') state.showSafeGuides = false;
    const doneCount = Number(params.get('done')) || 0;
    for (let i = 0; i < doneCount; i++) state.completedNodes.add(i);
    const startIdx = Math.max(0, (Number(params.get('q')) || 1) - 1);
    const startMode = params.get('mode') === 'puzzle' ? 'puzzle' : 'map';
    loadQuestion(startIdx, false, startMode);
    // 11/12: nhạc nền chạy ngay từ màn bản đồ (trước chỉ bắt đầu khi mở cửa đền)
    startBgm();
  }

  function startBgm() {
    const gs = window.GameSound;
    if (gs && gs.bgmEnabled && gs.enabled) gs.playTempleMusic(currentQ());
  }
  // Trình duyệt chặn tiếng khi chưa ai bấm vào trang: bấm/chạm 1 lần vào màn game là nhạc chạy
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, () => {
    const gs = window.GameSound; if (!gs) return;
    gs._ensureCtx(); startBgm();
  }, { passive: true }));

  init();
})();
