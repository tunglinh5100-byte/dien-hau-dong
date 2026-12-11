// Gentle Web Audio API sound effects (zero external MP3 dependencies, pleasant & non-jarring for 60-min live)
class GameSound {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  _ensureCtx() {
    if (!this.enabled) return null;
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
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Soft traditional temple bell chime when starting a new question
  playNewQuestion() {
    this._tone(523.25, 0.45, 'sine', 0.07, 0);
    this._tone(783.99, 0.55, 'triangle', 0.05, 0.08);
  }

  // Gentle breeze chime when a cloud layer clears or letter reveals
  playReveal() {
    this._tone(659.25, 0.25, 'sine', 0.06, 0);
    this._tone(880.0, 0.35, 'sine', 0.055, 0.07);
  }

  // Soft celebration chord when someone answers correctly
  playWin() {
    this._tone(523.25, 0.28, 'triangle', 0.08, 0);
    this._tone(659.25, 0.3, 'triangle', 0.08, 0.09);
    this._tone(783.99, 0.36, 'triangle', 0.085, 0.18);
    this._tone(1046.5, 0.6, 'sine', 0.08, 0.27);
  }

  // Subtle tick in last 5 seconds
  playTick() {
    this._tone(440, 0.07, 'sine', 0.035, 0);
  }

  // Soft low chime when time runs out
  playTimeUp() {
    this._tone(392.0, 0.35, 'sine', 0.06, 0);
    this._tone(329.63, 0.5, 'sine', 0.06, 0.14);
  }
}

window.GameSound = new GameSound();
