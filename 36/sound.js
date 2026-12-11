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

    this.THEMES = {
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

  _tone(freq, duration, type = 'sine', vol = 0.08, delay = 0) {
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
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    }

    // Subtle traditional percussion pulse on downbeats
    if (percStyle === 'phach' && stepIdx % 2 === 0) {
      this._tone(stepIdx % 4 === 0 ? 1150 : 920, 0.05, 'triangle', 0.018, 0);
    } else if (percStyle === 'woodblock' && stepIdx % 4 === 0) {
      this._tone(780, 0.06, 'sine', 0.018, 0);
    } else if (percStyle === 'bell' && stepIdx % 8 === 0) {
      this._tone(261.63, 1.3, 'sine', 0.025, 0);
      this._tone(523.25, 0.9, 'sine', 0.014, 0);
    } else if (percStyle === 'chime' && stepIdx % 8 === 0) {
      this._tone(1318.5, 0.65, 'sine', 0.014, 0);
    }
  }

  getThemeInfo(question) {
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

    // Option 1: Custom MP3/OGG per temple if provided in questions_bank.json ("bgmUrl")
    if (question && question.bgmUrl) {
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

    tick();
    this.bgmTimer = setInterval(tick, info.tempoMs);
    return info;
  }

  stopMusic() {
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
