// Synthetische Sounds (WebAudio) – keine Dateien nötig
export class Audio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }
  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return;
    }
    const c = this.ctx;
    this.master = c.createGain();
    this.master.gain.value = 0.5;
    this.master.connect(c.destination);
    // Motor
    this.engOsc = c.createOscillator();
    this.engOsc.type = 'sawtooth';
    this.engOsc2 = c.createOscillator();
    this.engOsc2.type = 'square';
    this.engFilter = c.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.frequency.value = 400;
    this.engGain = c.createGain();
    this.engGain.gain.value = 0;
    this.engOsc.connect(this.engFilter);
    this.engOsc2.connect(this.engFilter);
    this.engFilter.connect(this.engGain).connect(this.master);
    this.engOsc.start();
    this.engOsc2.start();
    // Rauschen (Wind, Wellen, Rotor)
    const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noise = c.createBufferSource();
    this.noise.buffer = buf;
    this.noise.loop = true;
    this.noiseFilter = c.createBiquadFilter();
    this.noiseFilter.type = 'bandpass';
    this.noiseFilter.frequency.value = 600;
    this.noiseGain = c.createGain();
    this.noiseGain.gain.value = 0;
    this.noise.connect(this.noiseFilter).connect(this.noiseGain).connect(this.master);
    this.noise.start();
    // Sirene
    this.sirOsc = c.createOscillator();
    this.sirOsc.type = 'triangle';
    this.sirGain = c.createGain();
    this.sirGain.gain.value = 0;
    this.sirOsc.connect(this.sirGain).connect(this.master);
    this.sirOsc.start();
  }
  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }
  // kind: none | car | scooter | boat | heli | fly | swim
  update(kind, speed, maxSpeed, sirenVol, windAmt) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const r = Math.min(1, Math.abs(speed) / (maxSpeed || 1));
    let eg = 0, ef = 50, nf = 500, ng = 0;
    if (kind === 'car') {
      const gear = r * 4;
      const inGear = gear - Math.floor(gear);
      ef = 45 + inGear * 70 + r * 50;
      eg = 0.12;
    } else if (kind === 'scooter') {
      ef = 180 + r * 500;
      eg = 0.03;
    } else if (kind === 'boat') {
      ef = 40 + r * 90;
      eg = 0.12;
      ng = 0.08 + r * 0.15;
      nf = 800;
    } else if (kind === 'heli') {
      ef = 22;
      eg = 0.18;
      ng = 0.2;
      nf = 300;
    }
    ng += windAmt * 0.25;
    if (windAmt > 0) nf = 900;
    this.engOsc.frequency.setTargetAtTime(ef, t, 0.05);
    this.engOsc2.frequency.setTargetAtTime(ef * 0.5, t, 0.05);
    this.engFilter.frequency.setTargetAtTime(kind === 'scooter' ? 2000 : 300 + r * 900, t, 0.1);
    this.engGain.gain.setTargetAtTime(this.enabled ? eg : 0, t, 0.1);
    this.noiseFilter.frequency.setTargetAtTime(nf, t, 0.1);
    this.noiseGain.gain.setTargetAtTime(this.enabled ? ng : 0, t, 0.2);
    if (kind === 'heli') {
      // Rotor-Wummern
      this.noiseGain.gain.setValueAtTime(this.enabled ? ng * (0.5 + 0.5 * Math.abs(Math.sin(t * 25))) : 0, t);
    }
    const sirF = Math.floor(t * 1.5) % 2 ? 660 : 880;
    this.sirOsc.frequency.setTargetAtTime(sirF, t, 0.01);
    this.sirGain.gain.setTargetAtTime(this.enabled ? sirenVol * 0.06 : 0, t, 0.1);
  }
  beep(freq, dur = 0.12, type = 'sine', vol = 0.2, delay = 0) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }
  cash() {
    this.beep(1320, 0.1, 'square', 0.08);
    this.beep(1760, 0.25, 'square', 0.08, 0.08);
  }
  horn() {
    this.beep(400, 0.35, 'sawtooth', 0.1);
    this.beep(500, 0.35, 'sawtooth', 0.08);
  }
  crash() {
    this.beep(80, 0.3, 'sawtooth', 0.3);
    this.beep(140, 0.2, 'square', 0.15);
  }
  alarm() {
    for (let i = 0; i < 4; i++) this.beep(i % 2 ? 900 : 700, 0.2, 'square', 0.1, i * 0.22);
  }
  ui() {
    this.beep(880, 0.06, 'sine', 0.1);
  }
}
