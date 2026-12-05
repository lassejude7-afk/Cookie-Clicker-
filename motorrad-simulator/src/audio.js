// Motorsound-Synthese mit WebAudio (kein Download nötig)
export class EngineAudio {
  constructor(spec) {
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.cyl = spec.cylinders || 2;
    this.mode = spec.sound || 'engine'; // engine | electric | pedal
    this.master = ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(ctx.destination);
    this.master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.6);

    // Motor: zwei Oszillatoren + Verzerrung + Tiefpass
    this.o1 = ctx.createOscillator(); this.o1.type = 'sawtooth';
    this.o2 = ctx.createOscillator(); this.o2.type = 'square';
    this.o3 = ctx.createOscillator(); this.o3.type = 'triangle';
    this.g1 = ctx.createGain(); this.g1.gain.value = 0.5;
    this.g2 = ctx.createGain(); this.g2.gain.value = 0.35;
    this.g3 = ctx.createGain(); this.g3.gain.value = 0.25;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = (i / 1023) * 2 - 1; curve[i] = Math.tanh(x * 2.6); }
    shaper.curve = curve;
    this.filter = ctx.createBiquadFilter(); this.filter.type = 'lowpass'; this.filter.Q.value = 3;
    this.engineGain = ctx.createGain(); this.engineGain.gain.value = this.mode === 'engine' ? 0.15 : 0;
    // Pulsieren (Zündfolge)
    this.lfo = ctx.createOscillator(); this.lfo.type = 'square';
    this.lfoGain = ctx.createGain(); this.lfoGain.gain.value = 0.06;
    this.lfo.connect(this.lfoGain); this.lfoGain.connect(this.engineGain.gain);

    this.o1.connect(this.g1); this.o2.connect(this.g2); this.o3.connect(this.g3);
    this.g1.connect(shaper); this.g2.connect(shaper); this.g3.connect(shaper);
    shaper.connect(this.filter); this.filter.connect(this.engineGain); this.engineGain.connect(this.master);

    // Fahrtwind / Reifen: Rauschen
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    this.noise = ctx.createBufferSource(); this.noise.buffer = buf; this.noise.loop = true;
    this.windFilter = ctx.createBiquadFilter(); this.windFilter.type = 'bandpass'; this.windFilter.frequency.value = 600; this.windFilter.Q.value = 0.5;
    this.windGain = ctx.createGain(); this.windGain.gain.value = 0;
    this.noise.connect(this.windFilter); this.windFilter.connect(this.windGain); this.windGain.connect(this.master);

    // Schotter/Gras-Geräusch
    this.gravelFilter = ctx.createBiquadFilter(); this.gravelFilter.type = 'highpass'; this.gravelFilter.frequency.value = 1500;
    this.gravelGain = ctx.createGain(); this.gravelGain.gain.value = 0;
    this.noise.connect(this.gravelFilter); this.gravelFilter.connect(this.gravelGain); this.gravelGain.connect(this.master);

    // Elektro-Surren
    this.e1 = ctx.createOscillator(); this.e1.type = 'sine';
    this.e2 = ctx.createOscillator(); this.e2.type = 'triangle';
    this.eGain = ctx.createGain(); this.eGain.gain.value = 0;
    const eg2 = ctx.createGain(); eg2.gain.value = 0.35;
    this.e1.connect(this.eGain); this.e2.connect(eg2); eg2.connect(this.eGain); this.eGain.connect(this.master);
    // Fahrrad: Freilauf-Klicken
    this.clickT = 0;

    [this.o1, this.o2, this.o3, this.lfo, this.noise, this.e1, this.e2].forEach((n) => n.start());
    this.muted = false;
  }

  update(rpm, throttle, speed, offroad) {
    const t = this.ctx.currentTime;
    if (this.mode !== 'engine') {
      const elec = this.mode === 'electric';
      this.e1.frequency.setTargetAtTime(120 + speed * 38, t, 0.05);
      this.e2.frequency.setTargetAtTime(240 + speed * 76, t, 0.05);
      this.eGain.gain.setTargetAtTime(elec ? 0.03 + throttle * 0.05 + Math.min(0.04, speed * 0.002) : 0, t, 0.08);
      this.windGain.gain.setTargetAtTime(Math.min(0.5, speed * speed * 0.00016), t, 0.1);
      this.windFilter.frequency.setTargetAtTime(400 + speed * 18, t, 0.1);
      this.gravelGain.gain.setTargetAtTime(offroad ? Math.min(0.25, speed * 0.015) : 0, t, 0.08);
      if (!elec && throttle < 0.1 && speed > 2 && t > this.clickT) { this.clickT = t + Math.max(0.035, 0.6 / speed); this._tick(0.012); }
      return;
    }
    const fire = (rpm / 60) * (this.cyl / 2); // Zündfrequenz
    const f = Math.max(18, fire);
    const tc = 0.03;
    this.o1.frequency.setTargetAtTime(f, t, tc);
    this.o2.frequency.setTargetAtTime(f * 0.5, t, tc);
    this.o3.frequency.setTargetAtTime(f * 2.01, t, tc);
    this.lfo.frequency.setTargetAtTime(Math.max(4, (rpm / 60) / 2), t, tc);
    this.filter.frequency.setTargetAtTime(300 + throttle * 1800 + rpm * 0.18, t, 0.05);
    this.engineGain.gain.setTargetAtTime(0.1 + throttle * 0.14, t, 0.05);
    this.windGain.gain.setTargetAtTime(Math.min(0.5, speed * speed * 0.00012), t, 0.1);
    this.windFilter.frequency.setTargetAtTime(400 + speed * 18, t, 0.1);
    this.gravelGain.gain.setTargetAtTime(offroad ? Math.min(0.25, speed * 0.012) : 0, t, 0.08);
  }

  coin() {
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square';
    o.frequency.setValueAtTime(988, t);
    o.frequency.setValueAtTime(1319, t + 0.07);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + 0.32);
  }

  _tick(vol) {
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square'; o.frequency.value = 3200;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.015);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.02);
  }

  beep(freq) {
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square'; o.frequency.value = freq;
    g.gain.setValueAtTime(0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + (freq > 600 ? 0.6 : 0.25));
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.65);
  }

  crash() {
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = this.noise.buffer;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t); src.stop(t + 0.85);
  }

  setMuted(m) {
    this.muted = m;
    this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.05);
  }

  stop() {
    try { this.ctx.close(); } catch (e) { /* egal */ }
  }
}
