// Synthetisierte Sounds (WebAudio): Elektromotor-Surren, Fahrtwind, Effekte
export class Sound {
  constructor() { this.ctx = null; this.enabled = true; }

  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = 0.6; this.master.connect(ctx.destination);

    // Motor: zwei Oszillatoren -> Tiefpass
    this.motorGain = ctx.createGain(); this.motorGain.gain.value = 0;
    this.motorFilter = ctx.createBiquadFilter(); this.motorFilter.type = 'lowpass'; this.motorFilter.frequency.value = 1200; this.motorFilter.Q.value = 4;
    this.osc1 = ctx.createOscillator(); this.osc1.type = 'sawtooth';
    this.osc2 = ctx.createOscillator(); this.osc2.type = 'triangle';
    this.osc1.connect(this.motorFilter); this.osc2.connect(this.motorFilter);
    this.motorFilter.connect(this.motorGain); this.motorGain.connect(this.master);
    this.osc1.start(); this.osc2.start();

    // Wind / Abrollgeräusch: Rauschen -> Bandpass
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    this.noiseBuf = buf;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 500; this.windFilter.Q.value = 0.6;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    src.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.master);
    src.start();
  }

  update(speed, throttle, vmax) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const r = Math.min(1.2, speed / vmax);
    const f = 90 + speed * 38;
    this.osc1.frequency.setTargetAtTime(f, t, 0.05);
    this.osc2.frequency.setTargetAtTime(f * 2.01, t, 0.05);
    this.motorFilter.frequency.setTargetAtTime(500 + r * 2200, t, 0.1);
    const mg = (speed > 0.2 ? 0.025 + 0.05 * Math.abs(throttle) * (0.3 + r) : 0.0) * (this.enabled ? 1 : 0);
    this.motorGain.gain.setTargetAtTime(mg, t, 0.08);
    this.windFilter.frequency.setTargetAtTime(300 + speed * 30, t, 0.2);
    this.windGain.gain.setTargetAtTime(this.enabled ? Math.min(0.5, speed * speed * 0.0012) : 0, t, 0.2);
  }

  beep(freq = 880, dur = 0.12, type = 'sine', vol = 0.2) {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }

  cash() { this.beep(1320, 0.09, 'square', 0.08); setTimeout(() => this.beep(1760, 0.18, 'square', 0.08), 80); }

  crash() {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(1.2, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t); src.stop(t + 0.7);
    this.beep(90, 0.35, 'sine', 0.5);
  }
}
