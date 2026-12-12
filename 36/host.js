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
    recentFeed: [], // recent matched/chat log for admin monitor
    // 11/12 (anh Linh): 'host' = gom bình luận, Quỳnh bấm "Chốt 10 giây" mới tìm người đúng sớm nhất; 'auto' = ai đúng trước là chốt luôn
    judgeMode: 'host',
    answerLog: [],      // bình luận của câu hiện tại: { user, t, correct }
    chotEndsAt: 0,
    session: null       // phiên live hiện tại (để không lặp câu + báo cáo)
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
    if ((' ' + norm + ' ').includes(' ' + c + ' ')) return true;
    // 12/12: khán giả hay gõ dính liền "baoha", "denbaoha", "tamphu" -> so sau khi bỏ khoảng trắng
    const cc = c.replace(/ /g, ''), nc = norm.replace(/ /g, '');
    if (cc.length < 5) return nc === cc;
    return nc === cc || nc.includes(cc);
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
  // ================= PHIÊN LIVE: chọn câu không lặp, đan xen dạng câu, thống kê =================
  const REPORT_TOPIC = 'linhxo-36cuaden-baocao';
  const SESSION_LEN = 36;
  const STAGE_POINTS = { 1: 100, 2: 150, 3: 160, 4: 200 };
  const TYPE_GROUP = { rebus: 'hinh', cloud: 'may', tray: 'so', verse: 'chu' };
  const TYPE_RULE = {
    rebus: '🖼️ NHÌN HÌNH ĐOÁN TÊN · 💬 GÕ ĐÁP ÁN VÀO BÌNH LUẬN · ❤️ THẢ TIM MỞ CHỮ',
    cloud: '❤️ THẢ TIM THỔI TAN MÂY MỞ TRANH · 💬 GÕ TÊN ĐỀN ĐOÁN NGAY',
    tray: '🔢 ĐOÁN SỐ · GÕ SỐ 1–6 CHỈ MÓN SAI TRONG MÂM LỄ',
    verse: '✍️ ĐIỀN CHỮ CÒN THIẾU · 💬 GÕ VÀO BÌNH LUẬN'
  };
  const today = () => new Date().toLocaleDateString('sv-SE');
  const qidOf = q => q.qid || ('q' + q.id);
  function loadJSON(k, d) { try { return JSON.parse(localStorage.getItem(k) || '') || d; } catch (_) { return d; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

  // Đan xen: mỗi dạng câu rải đều theo vị trí lý tưởng, rồi tách các câu cùng dạng đứng liền nhau
  const groupOf = q => q.numeric ? 'so' : (TYPE_GROUP[q.type] || q.type);
  function interleave(list) {
    const groups = {};
    list.forEach(q => { const g = groupOf(q); (groups[g] = groups[g] || []).push(q); });
    const L = list.length, placed = [];
    Object.values(groups).forEach(arr => arr.forEach((q, k) => placed.push({ q, pos: (k + 0.5) / arr.length * L + Math.random() * 0.6 })));
    placed.sort((a, b) => a.pos - b.pos);
    const out = placed.map(p => p.q);
    const g = groupOf;
    for (let i = 1; i < out.length; i++) {
      if (g(out[i]) !== g(out[i - 1])) continue;
      for (let j = i + 1; j < out.length; j++) {
        if (g(out[j]) !== g(out[i - 1]) && (j + 1 >= out.length || g(out[i]) !== g(out[j + 1]) || true)) { const t = out[i]; out[i] = out[j]; out[j] = t; break; }
      }
    }
    return out;
  }

  // ===== 12/12 (theo chị Quỳnh): KHÔNG cố định 36 câu/phiên. Cả kho được xáo thành 1 VÒNG dài;
  // phiên nào dừng ở câu 48 thì phiên sau chơi tiếp từ câu 49, tới hết kho mới xáo vòng mới.
  // Bản đồ 36 điểm = 1 CHẶNG; qua điểm 36 thì sang chặng tiếp.
  const CHANG = 36;
  const chang = i => Math.floor(i / CHANG) + 1;
  const local = i => i % CHANG;
  function decorate(ordered) {
    return ordered.map((q, i) => {
      const li = local(i);
      const stage = Math.min(4, Math.floor(li / 9) + 1);
      const topic = String(q.topic || '')
        .replace(/\s*·?\s*Chốt Miền \d+\s*·?/i, ' ·').replace(/x2 Điểm\s*·\s*/i, '')
        .replace(/Điểm\s*\d+/i, 'Câu ' + (i + 1)).replace(/·\s*·/g, '·');
      return Object.assign({}, q, { id: i + 1, qid: qidOf(q), stage, topic, points: li === CHANG - 1 ? 300 : (STAGE_POINTS[stage] || 100) });
    });
  }
  function newRunOrder(pool) {
    // ưu tiên câu ít dùng lên trước, rồi đan xen dạng câu
    const usage = loadJSON('h36_usage', {});
    const cnt = q => (usage[qidOf(q)] || {}).count || 0;
    const sorted = pool.map(q => ({ q, c: cnt(q), x: Math.random() })).sort((a, b) => a.c - b.c || a.x - b.x).map(o => o.q);
    // rải đều từng dạng câu suốt cả vòng (đuổi hình / thả tim mở tranh ít câu vẫn xuất hiện đều đặn)
    return interleave(sorted).map(qidOf);
  }
  function loadRun(pool) {
    const byId = new Map(pool.map(q => [qidOf(q), q]));
    let run = loadJSON('h36_run', null);
    if (!run || !Array.isArray(run.order) || !run.order.length) run = { no: 1, order: newRunOrder(pool), pos: 0, start: today() };
    // bỏ câu đã bị xoá khỏi kho (giữ đúng vị trí đang chơi)
    const kept = [];
    let pos = run.pos;
    run.order.forEach((id, i) => { if (byId.has(id)) kept.push(id); else if (i < run.pos) pos--; });
    // câu mới thêm vào kho -> xáo rồi nối vào cuối vòng
    const have = new Set(kept);
    const added = pool.filter(q => !have.has(qidOf(q)));
    if (added.length) kept.push(...interleave(added.sort(() => Math.random() - 0.5)).map(qidOf));
    run.order = kept; run.pos = Math.max(0, Math.min(pos, kept.length));
    if (run.pos >= kept.length) run = { no: (run.no || 1) + 1, order: newRunOrder(pool), pos: 0, start: today() };
    saveJSON('h36_run', run);
    return { run, questions: decorate(run.order.map(id => byId.get(id))) };
  }
  function saveRunPos() { if (state.run) saveJSON('h36_run', state.run); }

  function startSession(freshRun = false) {
    if (freshRun) {
      const old = loadJSON('h36_run', null);
      saveJSON('h36_run', { no: ((old && old.no) || 1) + 1, order: newRunOrder(state.pool), pos: 0, start: today() });
    }
    const { run, questions } = loadRun(state.pool);
    state.run = run;
    state.bank = Object.assign({}, state.bankRaw, { questions });
    state.completedNodes.clear();
    for (let i = 0; i < run.pos; i++) state.completedNodes.add(i);
    state.session = {
      id: Date.now(), date: today(), start: new Date().toISOString(),
      opened: [], winners: 0, noWinner: 0, reported: false,
      startPos: run.pos, runNo: run.no, poolSize: state.pool.length
    };
    return run.pos;
  }

  function markOpened(q) {
    const s = state.session; if (!s || !q) return;
    const id = qidOf(q);
    if (s.opened.includes(id)) return;
    s.opened.push(id);
    const usage = loadJSON('h36_usage', {});
    const u = usage[id] || { count: 0, lastDate: '' };
    u.count += 1; u.lastDate = today();
    usage[id] = u; saveJSON('h36_usage', usage);
  }

  // Gửi báo cáo qua ntfy.sh (miễn phí) — Tường Vy đọc rồi mail cho Tú, Quỳnh
  function sendReport(obj) {
    const body = JSON.stringify(Object.assign({ app: 'tim-ve-cua-den' }, obj));
    try {
      if (navigator.sendBeacon && navigator.sendBeacon('https://ntfy.sh/' + REPORT_TOPIC, new Blob([body], { type: 'text/plain' }))) return;
    } catch (_) {}
    try { fetch('https://ntfy.sh/' + REPORT_TOPIC, { method: 'POST', body, keepalive: true }).catch(() => {}); } catch (_) {}
  }
  function reportSession() {
    const s = state.session;
    if (!s || s.reported || !s.opened.length) return;
    s.reported = true;
    const usage = loadJSON('h36_usage', {});
    const counts = {};
    s.opened.forEach(id => { counts[id] = (usage[id] || {}).count || 1; });
    const log = loadJSON('h36_sessions', []);
    log.push({ id: s.id, date: s.date, start: s.start, end: new Date().toISOString(), opened: s.opened, winners: s.winners });
    saveJSON('h36_sessions', log.slice(-60));
    const sessionsToday = log.filter(x => x.date === s.date).length;
    const left = state.run ? state.run.order.length - state.run.pos : 0;
    sendReport({ kind: 'phien', date: s.date, start: s.start, end: new Date().toISOString(), sessionNo: sessionsToday,
      opened: s.opened, counts, winners: s.winners, noWinner: s.noWinner, poolSize: s.poolSize,
      runNo: s.runNo, fromQ: s.startPos + 1, toQ: state.run ? state.run.pos : 0, leftInRun: left });
  }
  window.addEventListener('pagehide', reportSession);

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
    state.answerLog = [];
    state.chotEndsAt = 0;
    clearInterval(chotTick); clearTimeout(chotHandle);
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
      markOpened(q);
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
      // Hết cả kho: báo Tú/Quỳnh bổ sung, hiện Bảng Vàng; bấm Phiên live mới sẽ xáo vòng mới
      sendReport({ kind: 'het_cau', date: today(), poolSize: state.pool.length, runNo: state.run ? state.run.no : 1 });
      state.run.pos = state.bank.questions.length; saveRunPos();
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
      const targetNode = window.MAP36.NODES[local(nextIdx)];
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
    // Tim lúc đang ở bản đồ chỉ tính cho bảng "Top tim", không mở trước mây/chữ của câu chưa mở
    if (state.viewMode !== 'puzzle') { state.hearts = 0; render(); broadcastState(); return; }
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

    // Gửi lộc vào tủ ADELA (khi mang từ 2 lộc) — nhưng nếu bình luận là đáp án đúng thì ưu tiên đáp án
    const wantsDeposit = state.carriedBlessings >= 2 && /\b(gui tu|gui loc|tu adela|adela|cat loc)\b/.test(normComment);

    if (state.revealed || state.showFinal || state.viewMode !== 'puzzle') {
      if (wantsDeposit) { state.recentFeed[0].matched = true; depositToAdelaLocker(user); return; }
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
      if (q.numeric) {
        // Đoán số: bình luận chỉ chứa đúng 1 con số và con số đó đúng ("17", "ngày 17", "mùng 1" đều được)
        const nums = (normComment.match(/\d+/g) || []).map(x => String(Number(x)));
        matched = nums.length === 1 && nums[0] === String(Number(q.answer));
      } else {
        matched = candidates.some(c => c.length >= 2 && hasWord(normComment, c));
      }
    }

    if (wantsDeposit && !matched) {
      state.recentFeed[0].matched = true;
      depositToAdelaLocker(user);
      return;
    }
    if (state.judgeMode === 'host') {
      // Chỉ gom lại; Quỳnh bấm "Chốt 10 giây" mới tìm người đúng sớm nhất
      if (state.answerLog.length < 3000) state.answerLog.push({ user, t: Date.now(), correct: matched });
      state.recentFeed[0].matched = matched;
      renderJudgeBar();
      broadcastState();
      return;
    }
    if (matched) {
      state.recentFeed[0].matched = true;
      revealAnswer(user, false);
    } else {
      broadcastState();
    }
  }

  // ---- Chốt đáp án trong 10 giây ----
  let chotHandle = null, chotTick = null;
  function startChot(seconds = 10) {
    if (state.revealed || state.showFinal || state.viewMode !== 'puzzle' || state.chotEndsAt) return;
    state.chotEndsAt = Date.now() + seconds * 1000;
    window.GameSound.playReveal();
    renderJudgeBar(); broadcastState();
    chotTick = setInterval(() => {
      const left = Math.ceil((state.chotEndsAt - Date.now()) / 1000);
      if (left > 0 && left <= 5) window.GameSound.playTick();
      renderJudgeBar(); broadcastState();
    }, 1000);
    chotHandle = setTimeout(finishChot, seconds * 1000);
  }
  function finishChot() {
    clearInterval(chotTick); clearTimeout(chotHandle);
    const hit = state.answerLog.filter(a => a.correct).sort((a, b) => a.t - b.t)[0];
    state.chotEndsAt = 0;
    revealAnswer(hit ? hit.user : null, !hit);
  }
  function uniqueAnswerers() { return new Set(state.answerLog.map(a => a.user)).size; }
  let judgeBar = null;
  function renderJudgeBar() {
    if (!judgeBar) return;
    const show = state.viewMode === 'puzzle' && !state.revealed && !state.showFinal && state.judgeMode === 'host';
    judgeBar.style.display = show ? 'block' : 'none';
    if (!show) return;
    const n = uniqueAnswerers();
    if (state.chotEndsAt) {
      const left = Math.max(0, Math.ceil((state.chotEndsAt - Date.now()) / 1000));
      judgeBar.className = 'judge-bar chot';
      judgeBar.textContent = `⏳ CHỐT ĐÁP ÁN SAU ${left} GIÂY · ai chưa trả lời nhanh lên! · 💬 ${n} người đã trả lời`;
    } else {
      judgeBar.className = 'judge-bar';
      judgeBar.textContent = n ? `💬 ${n} người đã trả lời · người đúng SỚM NHẤT sẽ thắng khi Host chốt` : '💬 Gõ đáp án vào bình luận · người đúng sớm nhất thắng khi Host chốt';
    }
  }

  // --- Reveal Answer + 5s Cultural Fact Card ---
  function revealAnswer(winnerName = null, isTimeUp = false) {
    const q = currentQ();
    if (!q || state.revealed) return;
    stopTimer();
    clearInterval(chotTick); clearTimeout(chotHandle); state.chotEndsAt = 0;
    state.revealed = true;
    if (state.session) { if (winnerName) state.session.winners += 1; else state.session.noWinner += 1; }
    state.cloudsCleared = 4;
    const wasNew = !state.completedNodes.has(state.currentIndex);
    state.completedNodes.add(state.currentIndex);
    // tiến độ vòng chỉ tính câu đã có đáp án (câu mới mở mà tắt live thì lần sau chơi lại câu đó)
    if (state.run && state.currentIndex + 1 > state.run.pos) { state.run.pos = state.currentIndex + 1; saveRunPos(); }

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
    if (state.showFinal) { window.GameSound.playWin(); reportSession(); }
    render();
    broadcastState();
  }

  function resetAllScores(freshRun = false) {
    state.scores = {};
    state.carriedBlessings = 0;
    state.storedInAdela = 0;
    state.adelaModal = null;
    state.lastResult = null;
    state.recentFeed = [];
    // Phiên mới: gửi báo cáo phiên cũ, chơi tiếp từ câu đang dừng của vòng (freshRun = xáo lại từ đầu)
    reportSession();
    const pos = startSession(freshRun);
    loadQuestion(Math.min(pos, state.bank.questions.length - 1), false, 'map');
  }

  // --- TikFinity / Custom TikTok Live WebSocket Integration ---
  // 12/12: TỰ kết nối TikFinity khi mở game và tự nối lại mỗi 8 giây nếu rớt (trước đây phải bấm nút,
  // mà nút ở bảng điều khiển thì không tới được màn live -> bình luận không vào game)
  let wsWanted = true, wsRetry = null;
  function connectWS(url) {
    wsWanted = true;
    clearTimeout(wsRetry);
    if (ws) {
      const old = ws; ws = null;
      old.onclose = null;
      try { old.close(); } catch (_) {}
    }
    state.wsUrl = url || state.wsUrl || 'ws://localhost:21213/';
    try {
      const sock = new WebSocket(state.wsUrl);
      ws = sock;
      sock.onopen = () => {
        if (ws !== sock) return;
        state.wsConnected = true;
        state.wsLastEvent = 0;
        renderWSStatus();
        broadcastState();
      };
      sock.onclose = () => {
        if (ws !== sock) return;
        ws = null;
        state.wsConnected = false;
        renderWSStatus();
        broadcastState();
        if (wsWanted) wsRetry = setTimeout(() => connectWS(), 8000);
      };
      sock.onerror = () => {};
      sock.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          // TikFinity: { event: 'chat'|'like'|'gift'|..., data: {...} } — so khớp mềm như game Làm Dâu Trăm Họ
          const ev = String(msg.event || msg.type || '').toLowerCase();
          const d = msg.data || msg;
          const u = d.uniqueId || d.nickname || d.user || 'khan_gia';
          state.wsLastEvent = Date.now();
          if (ev.includes('chat') || ev.includes('comment')) {
            const text = d.comment || d.text || d.message || '';
            if (text) { state.wsChats = (state.wsChats || 0) + 1; handleIncomingComment(u, text); }
          } else if (ev.includes('like')) {
            addHearts(Number(d.likeCount || d.count || 1), u);
          } else if (ev.includes('gift')) {
            // Quà dạng chuỗi (hoa hồng bấm liên tục) bắn nhiều sự kiện: chỉ tính khi kết thúc chuỗi
            if (Number(d.giftType) === 1 && !d.repeatEnd) return;
            const n = Math.max(1, Number(d.repeatCount) || 1);
            addHearts(Math.max(50, Number(d.diamondCount || 1) * 25 * n), u);
          }
        } catch (_) {}
      };
    } catch (_) {
      ws = null;
      state.wsConnected = false;
      renderWSStatus();
      if (wsWanted) wsRetry = setTimeout(() => connectWS(), 10000);
    }
  }

  function disconnectWS() {
    wsWanted = false;
    clearTimeout(wsRetry);
    if (ws) {
      ws.onclose = null;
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
      <div class="word-lbl">${/^\d+$/.test(answer) ? `ĐÁP ÁN LÀ MỘT SỐ · ${totalLetters} CHỮ SỐ` : `Ô CHỮ ĐÁP ÁN · ${totalLetters} CHỮ CÁI (${words.length} TIẾNG)`}</div>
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
      el.puzzleBody.htmlCached = visualHtml + renderWordTiles(q.answer);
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

      el.puzzleBody.htmlCached = `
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

      el.puzzleBody.htmlCached = `<div class="verse-box">${linesHtml}</div>` + renderWordTiles(q.answer);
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

      el.puzzleBody.htmlCached = `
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
      el.leaderboardList.htmlCached = `
        <div class="lb-row top1"><span>🥇 Chưa có người ghi điểm</span><span class="lb-pts">0 đ</span></div>
        <div class="lb-row"><span>🥈 Gõ bình luận đoán ngay!</span><span class="lb-pts">0 đ</span></div>
        <div class="lb-row"><span>🥉 Thả tim để tan mây</span><span class="lb-pts">0 đ</span></div>`;
    } else {
      el.leaderboardList.htmlCached = byPoints.slice(0, 3).map((e, i) => `
        <div class="lb-row ${i === 0 ? 'top1' : ''}">
          <span>${medals[i]} ${e[0]}</span>
          <span class="lb-pts">${e[1].points} đ</span>
        </div>`).join('');
    }

    if (state.showFinal) {
      el.finalList.htmlCached = (byPoints.length ? byPoints.slice(0, 5) : [['Chưa có dữ liệu điểm', { points: 0 }]])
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

  // 12/12: gộp nhiều lần vẽ trong ~40ms thành 1 (tim/bình luận dồn dập không làm giật). Dùng setTimeout
  // chứ không dùng requestAnimationFrame vì nguồn Liên kết trong TikTok LIVE Studio có thể bị coi là ẩn.
  let renderPending = null;
  function render() {
    if (renderPending) return;
    renderPending = setTimeout(() => { renderPending = null; renderNow(); }, 40);
  }
  // Chỉ ghi lại HTML khi nội dung thật sự đổi (tránh vẽ lại bản đồ/hình ảnh mỗi lượt tim)
  function cacheHTML(node) {
    if (!node || node.__cached) return;
    node.__cached = true;
    Object.defineProperty(node, 'htmlCached', { set(v) { if (this.__h !== v) { this.__h = v; this.innerHTML = v; } } });
  }
  function renderNow() {
    if (!state.bank) return;
    const q = currentQ();
    const st = currentStageInfo();

    el.canvas.dataset.stage = String(st.id);
    el.canvas.classList.toggle('show-safe-guides', state.showSafeGuides);

    const seals = { 1: 'MIỀN 1<br>KHỞI HÀNH', 2: 'MIỀN 2<br>THOẢI PHỦ', 3: 'MIỀN 3<br>NHẠC PHỦ', 4: 'MIỀN 4<br>ĐỈNH THIÊNG' };
    el.sealBadge.htmlCached = seals[st.id] || '36<br>CỬA ĐỀN';
    el.sealBadge.style.fontSize = '11.5px';
    el.stagePill.textContent = `MIỀN ${st.id}/4 · ${st.name.toUpperCase()}`;
    el.questionCounter.textContent = `Câu ${state.currentIndex + 1}/${state.bank.questions.length} · Chặng ${chang(state.currentIndex)}`;
    if (el.musicBadge && window.GameSound && window.GameSound.getThemeInfo) {
      const mInfo = window.GameSound.getThemeInfo(q);
      el.musicBadge.textContent = window.GameSound.bgmEnabled ? `🎵 ${mInfo.name}` : '🔇 Tắt nhạc nền';
    }
    el.ruleStrip.textContent = state.viewMode === 'map'
      ? (state.carriedBlessings >= 3
          ? `🎒 NẶNG LỘC (${state.carriedBlessings} túi) · ĐI CHẬM RỒI! GÕ "GỬI TỦ ADELA" ĐỂ NHẸ BƯỚC!`
          : `🗺️ CHẶNG ${chang(state.currentIndex)} · ĐÃ VƯỢT ${state.run ? state.run.pos : 0}/${state.bank.questions.length} CÂU · GÕ "GỬI TỦ ADELA" KHI NẶNG LỘC!`)
      : (q.numeric ? '🔢 ĐOÁN SỐ · GÕ CON SỐ ĐÚNG VÀO BÌNH LUẬN' : (TYPE_RULE[q.type] || st.rule));
    el.topicBadge.textContent = q.topic;
    el.ptsBadge.textContent = `🏆 +${q.points} điểm nhanh nhất`;

    // Render 36-Node Map with live Blessing & ADELA Locker status
    if (window.MAP36 && el.map36Mount) {
      const base = state.currentIndex - local(state.currentIndex);
      const doneHere = new Set([...state.completedNodes].filter(i => i >= base && i < base + CHANG).map(i => i - base));
      el.map36Mount.htmlCached = window.MAP36.renderSVG(
        local(state.currentIndex),
        doneHere,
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
    el.roadmapMini.htmlCached = state.bank.stages.map(s => {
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
        : 'Chưa ai đoán trúng · Cùng ghi nhớ kiến thức!';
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
    renderJudgeBar();
  }

  // --- Sync with Admin Panel ---
  const HOST_ID = Math.random().toString(36).slice(2, 8);
  // 12/12: gộp gửi trạng thái sang bảng điều khiển tối đa ~6 lần/giây
  let bcPending = null;
  function broadcastState() {
    if (bcPending) return;
    bcPending = setTimeout(() => { bcPending = null; broadcastNow(); }, 150);
  }
  function trimScores() {
    const all = Object.entries(state.scores);
    if (all.length <= 20) return state.scores;
    const keep = new Map();
    all.slice().sort((a, b) => b[1].points - a[1].points).slice(0, 15).forEach(([k, v]) => keep.set(k, v));
    all.slice().sort((a, b) => b[1].likes - a[1].likes).slice(0, 5).forEach(([k, v]) => keep.set(k, v));
    return Object.fromEntries(keep);
  }
  let listSentAt = 0, listKey = '';
  function listDue() {
    const k = state.bank ? state.bank.questions.length + ':' + (state.run ? state.run.no : 0) : '';
    if (k !== listKey || Date.now() - listSentAt > 3000) { listKey = k; listSentAt = Date.now(); return true; }
    return false;
  }
  function broadcastNow() {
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
        truyen: window.GameSound.truyenInfo ? window.GameSound.truyenInfo() : null,
        musicName: (window.GameSound && window.GameSound.getThemeInfo) ? window.GameSound.getThemeInfo(currentQ()).name : '',
        hearts: state.hearts,
        heartTarget: state.heartTarget,
        cloudsCleared: state.cloudsCleared,
        hintLevel: state.hintLevel,
        scores: trimScores(),
        wsUrl: state.wsUrl,
        wsConnected: state.wsConnected,
        recentFeed: state.recentFeed.slice(0, 12),
        hostId: HOST_ID,
        judgeMode: state.judgeMode,
        wsChats: state.wsChats || 0,
        wsLastEvent: state.wsLastEvent || 0,
        answerers: uniqueAnswerers(),
        chotLeft: state.chotEndsAt ? Math.max(0, Math.ceil((state.chotEndsAt - Date.now()) / 1000)) : 0,
        sessionList: listDue() ? state.bank.questions.map(q => q.answerText || q.answer) : null,
        sessionInfo: state.run ? { poolSize: state.pool.length, pos: state.run.pos, runNo: state.run.no, opened: state.session ? state.session.opened.length : 0, startPos: state.session ? state.session.startPos : 0 } : null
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
        const base = state.currentIndex - local(state.currentIndex);
        const idx = Math.min(state.bank.questions.length - 1, base + (Number(cmd.stage) - 1) * 9);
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
      case 'CHOT_10S': startChot(10); break;
      case 'RESET_RUN': resetAllScores(true); break;
      case 'JUDGE_MODE': state.judgeMode = state.judgeMode === 'host' ? 'auto' : 'host'; renderJudgeBar(); broadcastState(); break;
      case 'BGM_VOL':
        window.GameSound.setBgmVol(window.GameSound.bgmVol + (Number(cmd.step) || 0));
        if (window.GameSound.bgmEnabled && window.GameSound.enabled) window.GameSound.playTempleMusic(currentQ());
        broadcastState();
        break;
      case 'TRUYEN_SEEK':
      case 'TRUYEN_JUMP':
      case 'TRUYEN_TOGGLE':
      case 'TRUYEN_RESTART': {
        const gs = window.GameSound;
        // điều khiển truyện thì tự chuyển sang chế độ truyện + bật nhạc nền
        if (gs.mode !== 'truyen') gs.setMode('truyen', null);
        if (!gs.bgmEnabled) gs.bgmEnabled = true;
        if (cmd.action === 'TRUYEN_SEEK') gs.truyenSeek(cmd.t);
        else if (cmd.action === 'TRUYEN_JUMP') gs.truyenJump(cmd.d);
        else if (cmd.action === 'TRUYEN_RESTART') { gs.truyenUserPaused = false; gs.truyenSeek(0); }
        else if (gs.truyenToggle() === 'start') startBgm();
        if (!gs.truyenEl && !gs.truyenUserPaused) startBgm();
        render(); broadcastState();
        break;
      }
      case 'BGM_MODE':
        { const order = ['truyen', 'ma', 'den']; window.GameSound.setMode(order[(order.indexOf(window.GameSound.mode) + 1) % 3], state.viewMode === 'puzzle' ? currentQ() : null); }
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
    window.open('dk/', 'dhdd_admin', 'width=1020,height=780');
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
    // Kho câu = toàn bộ; mỗi phiên chọn 36 câu chưa dùng trong ngày, đan xen dạng câu
    ['puzzleBody', 'map36Mount', 'roadmapMini', 'leaderboardList', 'finalList', 'sealBadge'].forEach(k => cacheHTML(el[k]));
    state.bankRaw = state.bank;
    state.pool = state.bank.questions.slice();
    const resumePos = startSession();
    judgeBar = document.createElement('div');
    judgeBar.className = 'judge-bar';
    el.hintBox.parentNode.insertBefore(judgeBar, el.hintBox);
    // Optional URL param ?q=11&mode=puzzle&done=5&guides=0 for instant testing / OBS clean mode
    const params = new URLSearchParams(window.location.search);
    if (params.get('guides') === '0') state.showSafeGuides = false;
    const doneCount = Number(params.get('done')) || 0;
    for (let i = 0; i < doneCount; i++) state.completedNodes.add(i);
    const startIdx = params.get('q') ? Math.max(0, Number(params.get('q')) - 1) : Math.min(resumePos, state.bank.questions.length - 1);
    const startMode = params.get('mode') === 'puzzle' ? 'puzzle' : 'map';
    loadQuestion(startIdx, false, startMode);
    if (params.get('ws') !== '0') connectWS(params.get('wsurl') || 'ws://localhost:21213/');
    // 11/12: nhạc nền chạy ngay từ màn bản đồ (trước chỉ bắt đầu khi mở cửa đền)
    startBgm();
  }

  setInterval(() => { const gs = window.GameSound; if (gs && gs.truyenEl && !gs.truyenEl.paused) broadcastState(); }, 1000);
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
