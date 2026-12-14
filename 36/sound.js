// TÌM VỀ CỬA ĐỀN — Audio Engine (SFX + 4-Realm Vietnamese Pentatonic Temple BGM)
// 100% copyright-safe for TikTok LIVE (zero DMCA mute!), supports custom per-temple MP3 via q.bgmUrl

class GameSound {
  constructor() {
    this.ctx = null;
    this.enabled = true;      // Master SFX
    this.bgmEnabled = true;   // Background temple music
    this.currentTheme = null;
    this.currentBgmUrl = null;
    this.bgmTimer = null;
    this.step = 0;
    this.audioEl = null;
    // 11/12 (anh Linh): chế độ nhạc nền — 'ma' = nhạc kể chuyện ma (mặc định), 'den' = nhạc riêng từng đền của anh Tú
    // 'truyen' = nhạc chầu văn các giá (14/12, mặc định; trước là truyện ma) · 'ma' = nhạc rùng rợn tự tạo · 'den' = nhạc từng đền
    this.mode = 'truyen';
    this.truyenEl = null;
    this.drone = null;
    // Âm lượng nhạc nền (nhân), chỉnh từ bảng điều khiển: 0.5 → 4
    this.bgmVol = 2;
    this.bgmBus = null;

    this.THEMES = {
      ke_chuyen_ma: {
        name: 'Nhạc kể chuyện ma',
        tempoMs: 900,
        // Nốt đàn thưa, giọng thứ u ám (A3 C4 E4 F4 B3 ... có nhiều khoảng lặng)
        melody: [220.0, 0, 261.63, 0, 329.63, 349.23, 0, 0, 246.94, 0, 220.0, 0, 0, 207.65, 0, 0,
                 220.0, 0, 329.63, 0, 311.13, 0, 261.63, 0, 246.94, 0, 0, 0, 174.61, 0, 164.81, 0],
        wave: 'triangle',
        perc: 'ma',
        vol: 0.07
      },
      thien_phu: {
        name: 'Điệu Đàn Tranh Thiên Phủ',
        tempoMs: 460,
        // C5 D5 E5 G5 A5 C6 (warm ceremonial pentatonic)
        melody: [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 880.0, 783.99],
        wave: 'triangle',
        perc: 'woodblock',
        vol: 0.042
      },
      thoai_phu: {
        name: 'Điệu Sáo Nước Thoải Phủ',
        tempoMs: 560,
        // Flowing gentle river flute (A4 C5 D5 E5 G5 A5)
        melody: [440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 0, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 392.0],
        wave: 'sine',
        perc: 'chime',
        vol: 0.048
      },
      nhac_phu: {
        name: 'Điệu Xá Rừng Xanh Nhạc Phủ',
        tempoMs: 360,
        // Lively highland Chau Van / Dan Tinh rhythm (D5 E5 G5 A5 B5 D6)
        melody: [587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 783.99, 880.0, 987.77, 880.0, 783.99, 659.25, 587.33, 783.99, 659.25, 587.33],
        wave: 'triangle',
        perc: 'phach',
        vol: 0.038
      },
      dia_phu: {
        name: 'Điệu Đàn Nguyệt & Chuông Địa Phủ',
        tempoMs: 520,
        // Dignified royal court / Ong Hoang Muoi / Den Hung (G4 A4 C5 D5 E5 G5)
        melody: [392.0, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 392.0, 523.25, 587.33, 783.99, 659.25, 587.33, 523.25, 392.0],
        wave: 'triangle',
        perc: 'bell',
        vol: 0.044
      }
    };
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _bus() {
    const ctx = this._ensureCtx(); if (!ctx) return null;
    if (!this.bgmBus) { this.bgmBus = ctx.createGain(); this.bgmBus.connect(ctx.destination); }
    this.bgmBus.gain.value = this.bgmVol;
    return this.bgmBus;
  }
  setBgmVol(v) {
    this.bgmVol = Math.max(0.5, Math.min(4, Math.round(v * 100) / 100));
    if (this.bgmBus) this.bgmBus.gain.value = this.bgmVol;
    if (this.truyenEl) this.truyenEl.volume = this._truyenVol();
  }
  _truyenVol() { return Math.min(1, 0.45 * this.bgmVol); }

  // 14/12 anh Linh: nhạc nền = nhạc chầu văn các giá (chauvan.js), full bài, bắt đầu từ Quan Đệ Nhất theo trình tự
  // bảng điều khiển đền, hết vòng lặp lại. Vẫn giữ timeline như truyện cũ: nhớ vị trí mỗi giây, tải lại trang phát tiếp đúng chỗ,
  // bảng điều khiển tua / dừng / phát lại từ đầu (t là giây tính trên cả danh sách).
  _pl() { if (!this._plc) { const L = window.CHAU_VAN || []; let c = 0; this._plc = L.map(r => { const o = { g: r[0], b: r[1], src: r[2], d: r[3], s: c }; c += r[3]; return o; }); this._plDur = c; } return this._plc; }
  _plFind(t) { const L = this._pl(); if (!L.length) return { i: 0, off: 0 }; t = ((t % this._plDur) + this._plDur) % this._plDur; let i = L.length - 1; while (i > 0 && L[i].s > t) i--; return { i, off: t - L[i].s }; }
  _savedT() { try { return Number(localStorage.getItem('h36_chauvan_t')) || 0; } catch (_) { return 0; } }
  _saveT(t) { try { localStorage.setItem('h36_chauvan_t', String(Math.floor(t))); } catch (_) {} }
  _curT() { const a = this.truyenEl, L = this._pl(); if (!a || !this.truyenReady || !L[this._plI]) return this._savedT(); return L[this._plI].s + (a.currentTime || 0); }
  _plLoad(i, off) {
    const L = this._pl(); if (!L.length) return;
    i = ((i % L.length) + L.length) % L.length; this._plI = i;
    let a = this._plNext && this._plNextI === i ? this._plNext : null; this._plNext = null;
    if (this.truyenEl) { try { this.truyenEl.onended = null; this.truyenEl.pause(); } catch (_) {} }
    if (!a) { a = new Audio(L[i].src); a.preload = 'auto'; }
    a.volume = this._truyenVol(); this.truyenReady = false;
    const vao = () => { if (off > 0.5) try { a.currentTime = Math.min(off, (a.duration || L[i].d) - 1); } catch (_) {} this.truyenReady = true; };
    if (a.readyState >= 1) vao(); else a.addEventListener('loadedmetadata', vao, { once: true });
    a.onended = () => this._plLoad(this._plI + 1, 0);
    this.truyenEl = a;
    // tải sẵn bài kế tiếp để chuyển bài liền mạch
    const j = (i + 1) % L.length; this._plNextI = j; this._plNext = new Audio(L[j].src); this._plNext.preload = 'auto';
    if (!this.truyenUserPaused) a.play().catch(() => {});
  }
  _playTruyen() {
    if (this.truyenEl) { if (this.truyenEl.paused && !this.truyenUserPaused) this.truyenEl.play().catch(() => {}); return; }
    const t = this.pendingSeek != null ? this.pendingSeek : this._savedT(); this.pendingSeek = null;
    const f = this._plFind(t); this._plLoad(f.i, f.off);
    clearInterval(this._truyenSave);
    this._truyenSave = setInterval(() => { if (this.truyenEl && this.truyenReady && !this.truyenEl.paused) this._saveT(this._curT()); }, 1000);
  }
  _stopTruyen() {
    if (!this.truyenEl) return;
    try { if (this.truyenReady) this._saveT(this._curT()); this.truyenEl.onended = null; this.truyenEl.pause(); } catch (_) {}
    clearInterval(this._truyenSave); this._plNext = null;
    this.truyenEl = null;
  }
  truyenInfo() {
    const L = this._pl(), a = this.truyenEl, t = Math.floor(this._curT()), f = this._plFind(t), r = L[f.i] || {};
    return { on: !!a && this.mode === 'truyen', t, dur: Math.floor(this._plDur || 0), paused: !a || a.paused, userPaused: !!this.truyenUserPaused,
      gia: r.g || '', buoc: r.b || '', bai: f.i + 1, soBai: L.length, giaList: this._giaList() };
  }
  _giaList() { if (!this._gl) { this._gl = []; for (const r of this._pl()) if (!this._gl.length || this._gl[this._gl.length - 1][0] !== r.g) this._gl.push([r.g, Math.floor(r.s)]); } return this._gl; }
  truyenSeek(t) {
    t = Math.max(0, Number(t) || 0); if (this._plDur) t = t % this._plDur;
    this._saveT(t);
    if (this.truyenEl) { const f = this._plFind(t); if (f.i === this._plI && this.truyenReady) { try { this.truyenEl.currentTime = f.off; } catch (_) {} } else this._plLoad(f.i, f.off); }
    else this.pendingSeek = t;
  }
  truyenJump(d) { this.truyenSeek(this._curT() + (Number(d) || 0)); }
  truyenToggle() {
    const a = this.truyenEl;
    if (!a) { this.truyenUserPaused = false; return 'start'; }
    if (a.paused) { this.truyenUserPaused = false; a.play().catch(() => {}); }
    else { this.truyenUserPaused = true; a.pause(); if (this.truyenReady) this._saveT(this._curT()); }
    return 'ok';
  }

  _tone(freq, duration, type = 'sine', vol = 0.08, delay = 0, dest = null) {
    if (!this.enabled || !freq) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(dest || ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  // Soft plucked / flute BGM note
  _bgmNote(freq, duration, type, vol, percStyle, stepIdx) {
    if (!this.bgmEnabled || !this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (freq > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      // Gentle vibrato for flute/water theme
      if (type === 'sine') {
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      } else {
        // Plucked Dan Tranh / Dan Nguyet envelope
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      }
      osc.connect(gain);
      gain.connect(this._bus() || ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    }

    // Subtle traditional percussion pulse on downbeats
    if (percStyle === 'phach' && stepIdx % 2 === 0) {
      this._tone(stepIdx % 4 === 0 ? 1150 : 920, 0.05, 'triangle', 0.018, 0, this._bus());
    } else if (percStyle === 'woodblock' && stepIdx % 4 === 0) {
      this._tone(780, 0.06, 'sine', 0.018, 0, this._bus());
    } else if (percStyle === 'bell' && stepIdx % 8 === 0) {
      this._tone(261.63, 1.3, 'sine', 0.025, 0, this._bus());
      this._tone(523.25, 0.9, 'sine', 0.014, 0, this._bus());
    } else if (percStyle === 'ma') {
      if (stepIdx % 16 === 4) this._tone(98.0, 3.2, 'sine', 0.06, 0, this._bus());          // chuông trầm xa
      if (stepIdx % 32 === 20) this._wind(4.5);                                  // gió rít
      if (stepIdx % 32 === 9) { this._tone(1760, 0.5, 'sine', 0.012, 0, this._bus()); this._tone(1864.7, 0.5, 'sine', 0.01, 0.03, this._bus()); } // tiếng leng keng lạnh
    } else if (percStyle === 'chime' && stepIdx % 8 === 0) {
      this._tone(1318.5, 0.65, 'sine', 0.014, 0, this._bus());
    }
  }

  // Gió rít: nhiễu trắng qua bộ lọc, to dần rồi nhỏ dần
  _wind(dur) {
    if (!this.bgmEnabled || !this.enabled) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime, n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 6;
    f.frequency.setValueAtTime(380, now); f.frequency.linearRampToValueAtTime(900, now + dur * 0.5); f.frequency.linearRampToValueAtTime(420, now + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + dur * 0.45); g.gain.linearRampToValueAtTime(0.0001, now + dur);
    src.connect(f); f.connect(g); g.connect(this._bus() || ctx.destination); src.start(now); src.stop(now + dur + 0.05);
  }

  // Tiếng ù trầm chạy liên tục bên dưới (2 nốt lệch nhau một chút, phập phồng chậm)
  _startDrone() {
    if (this.drone) return;
    const ctx = this._ensureCtx(); if (!ctx) return;
    const now = ctx.currentTime, out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, now); out.gain.linearRampToValueAtTime(0.07, now + 2);
    const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 0.025;
    lfo.connect(lg); lg.connect(out.gain);
    const oscs = [55, 55.6, 82.4].map(fq => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = fq; o.connect(out); o.start(now); return o; });
    out.connect(this._bus() || ctx.destination); lfo.start(now);
    this.drone = { out, oscs: oscs.concat([lfo]) };
  }
  _stopDrone() {
    if (!this.drone) return;
    const ctx = this.ctx, d = this.drone; this.drone = null;
    try { const now = ctx.currentTime; d.out.gain.cancelScheduledValues(now); d.out.gain.setValueAtTime(d.out.gain.value, now); d.out.gain.linearRampToValueAtTime(0.0001, now + 0.8);
      d.oscs.forEach(o => o.stop(now + 0.9)); } catch (_) {}
  }

  setMode(mode, currentQuestion = null) {
    this.mode = ['truyen', 'ma', 'den'].includes(mode) ? mode : 'truyen';
    this.stopMusic();
    if (this.bgmEnabled && this.enabled && currentQuestion) this.playTempleMusic(currentQuestion);
  }

  getThemeInfo(question) {
    if (this.mode === 'truyen') { const i = this.truyenInfo(); return { key: 'truyen', name: 'Nhạc chầu văn' + (i.gia ? ': ' + i.gia : '') }; }
    if (this.mode === 'ma') return { key: 'ke_chuyen_ma', ...this.THEMES.ke_chuyen_ma };
    const key = (question && question.musicTheme) || this._inferTheme(question);
    return { key, ...(this.THEMES[key] || this.THEMES.thien_phu) };
  }

  _inferTheme(q) {
    if (!q) return 'thien_phu';
    const s = Number(q.stage) || 1;
    if (s === 2) return 'thoai_phu';
    if (s === 3) return 'nhac_phu';
    if (s === 4) return 'dia_phu';
    return 'thien_phu';
  }

  playTempleMusic(question) {
    if (!this.bgmEnabled || !this.enabled) {
      this.stopMusic();
      return this.getThemeInfo(question);
    }

    if (this.mode === 'truyen') {
      if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
      this._stopDrone();
      this._playTruyen();
      this.currentTheme = 'truyen';
      return this.getThemeInfo(question);
    }
    this._stopTruyen();
    // Option 1: Custom MP3/OGG per temple if provided in questions_bank.json ("bgmUrl")
    if (this.mode === 'den' && question && question.bgmUrl) {
      if (this.currentBgmUrl !== question.bgmUrl) {
        this.stopMusic();
        this.currentBgmUrl = question.bgmUrl;
        this.audioEl = new Audio(question.bgmUrl);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.28;
        this.audioEl.play().catch(() => {});
      }
      return this.getThemeInfo(question);
    }

    // Option 2: Built-in 4-Realm Vietnamese Pentatonic Synth (zero copyright risk!)
    const info = this.getThemeInfo(question);
    if (this.currentTheme === info.key && this.bgmTimer) return info;

    this.stopMusic();
    this.currentTheme = info.key;
    this.step = 0;

    const tick = () => {
      if (!this.bgmEnabled || !this.enabled) return;
      const t = this.THEMES[this.currentTheme] || this.THEMES.thien_phu;
      const freq = t.melody[this.step % t.melody.length];
      this._bgmNote(freq, (t.tempoMs / 1000) * 1.45, t.wave, t.vol, t.perc, this.step);
      this.step += 1;
    };

    if (info.key === 'ke_chuyen_ma') this._startDrone();
    tick();
    this.bgmTimer = setInterval(tick, info.tempoMs);
    return info;
  }

  stopMusic() {
    this._stopDrone();
    this._stopTruyen();
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.audioEl) {
      try { this.audioEl.pause(); this.audioEl.currentTime = 0; } catch (_) {}
      this.audioEl = null;
    }
    this.currentTheme = null;
    this.currentBgmUrl = null;
  }

  setBgmEnabled(flag, currentQuestion = null) {
    this.bgmEnabled = Boolean(flag);
    if (this.bgmEnabled && currentQuestion) {
      this.playTempleMusic(currentQuestion);
    } else if (!this.bgmEnabled) {
      this.stopMusic();
    }
  }

  // === SFX ===
  playNewQuestion() {
    this._tone(523.25, 0.45, 'sine', 0.075, 0);
    this._tone(783.99, 0.55, 'triangle', 0.055, 0.08);
  }
  playReveal() {
    this._tone(659.25, 0.25, 'sine', 0.06, 0);
    this._tone(880.0, 0.35, 'sine', 0.055, 0.07);
  }
  playWin() {
    this._tone(523.25, 0.28, 'triangle', 0.08, 0);
    this._tone(659.25, 0.3, 'triangle', 0.08, 0.09);
    this._tone(783.99, 0.36, 'triangle', 0.085, 0.18);
    this._tone(1046.5, 0.6, 'sine', 0.08, 0.27);
  }
  playTick() {
    this._tone(440, 0.07, 'sine', 0.035, 0);
  }
  playTimeUp() {
    this._tone(392.0, 0.35, 'sine', 0.06, 0);
    this._tone(329.63, 0.5, 'sine', 0.06, 0.14);
  }
}

window.GameSound = new GameSound();
