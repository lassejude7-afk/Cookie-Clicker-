// Fahrmodus: Physik, Steuerung, Kamera, HUD
import * as THREE from 'three';
import { World, ROAD_HALF } from './world.js';
import { createBikeModel } from './bikeModel.js';
import { EngineAudio } from './audio.js';
import { clamp, damp, smoothstep, formatTime, formatCoins } from './util.js';

const G = 9.81;
const $ = (id) => document.getElementById(id);

export class Ride {
  constructor(renderer, spec, settings, callbacks) {
    this.renderer = renderer;
    this.spec = spec;
    this.settings = settings;
    this.cb = callbacks;
    this.world = new World(renderer, settings.time, settings.quality);
    this.scene = this.world.scene;
    this.camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 25000);
    renderer.toneMappingExposure = this.world.exposure;

    // Motorrad aufbauen
    this.model = createBikeModel(spec);
    const W = this.model.dims.W;
    this.root = new THREE.Group();
    this.leanG = new THREE.Group();
    this.pitchG = new THREE.Group();
    this.pitchG.position.z = -W / 2;
    this.model.group.position.z = W / 2;
    this.root.add(this.leanG); this.leanG.add(this.pitchG); this.pitchG.add(this.model.group);
    this.scene.add(this.root);

    // Scheinwerfer
    this.headlight = new THREE.SpotLight(0xfff1d6, settings.time === 'night' ? 260 : 0, 90, 0.42, 0.45, 1.4);
    this.headlight.castShadow = false;
    this.model.headlightAnchor.add(this.headlight);
    const tgt = new THREE.Object3D(); tgt.position.set(0, -2.2, 20);
    this.model.headlightAnchor.add(tgt);
    this.headlight.target = tgt;
    if (settings.time === 'night') {
      const glow = new THREE.PointLight(0xffe2b0, 4, 6, 2);
      this.model.headlightAnchor.add(glow);
    }

    // Physik
    const m = spec.kg + 80;
    const P = spec.ps * 735.5 * 0.9;
    const vmax = spec.top / 3.6;
    const crr = 0.015;
    this.phys = {
      m, P, vmax, crr,
      cda: Math.max(0.15, (P - crr * m * G * vmax) / (0.5 * 1.2 * vmax ** 3)),
      gearTop: Array.from({ length: spec.gears }, (_, i) => vmax * 1.02 * Math.pow((i + 1) / spec.gears, 0.75)),
      maxLean: (spec.lean * Math.PI) / 180,
      leanRate: clamp(7.5 - spec.kg / 70, 2.4, 6.5),
    };
    this.state = { x: 0, z: 0, heading: 0, v: 0, lean: 0, steer: 0, pitch: 0, pitchV: 0, rpm: 1200, gear: 1, shiftT: 0, throttle: 0, idx: 0, lateral: 0, offroad: false, crashT: 0 };
    this.resetToTrack(true);

    this.input = { gas: 0, brake: 0, left: 0, right: 0, rear: 0, wheelie: 0 };
    this.keys = new Set();
    this.camMode = settings.camera ?? 0;
    this.camPos = new THREE.Vector3();
    this.camInit = false;
    this.fov = 62;

    // Wertung
    this.earned = 0;
    this.distance = 0;
    this.distAcc = 0;
    this.speedAcc = 0;
    this.wheelieAcc = 0;
    this.wheelieTime = 0;
    this.lap = { start: null, best: settings.bestLap ?? Infinity, cps: new Set(), count: 0, last: Infinity };
    this.time = 0;
    this.paused = false;
    this.topSpeed = 0;

    try { this.audio = new EngineAudio(spec); if (settings.muted) this.audio.setMuted(true); } catch (e) { this.audio = null; }

    this._bindInput();
    this._buildMinimap();
    this._hudTick = 0;
    $('hud-bike').textContent = spec.name;
    $('hud-best').textContent = formatTime(this.lap.best);
    this.toast('Fahr los! Sammle Münzen 🪙 und fahr schnelle Runden.', 3500);
  }

  resetToTrack(first = false) {
    const w = this.world;
    const s = this.state;
    if (first) {
      s.x = w.startPos.x; s.z = w.startPos.z; s.heading = w.startHeading; s.idx = 0;
    } else {
      const n = w.nearest(s.x, s.z, s.idx);
      const t = w.track;
      s.x = t.px[n.index]; s.z = t.pz[n.index];
      s.heading = Math.atan2(t.tx[n.index], t.tz[n.index]);
      s.idx = n.index;
    }
    s.v = 0; s.lean = 0; s.pitch = 0; s.pitchV = 0; s.gear = 1; s.steer = 0;
  }

  // ---------- Eingabe ----------
  _bindInput() {
    this._kd = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'KeyC') this.cycleCamera();
      if (e.code === 'KeyR') { this.resetToTrack(); this.toast('Zurück auf die Strecke'); }
      if (e.code === 'KeyM') this.toggleMute();
      if (e.code === 'Escape' || e.code === 'KeyP') this.cb.onPause?.();
    };
    this._ku = (e) => this.keys.delete(e.code);
    addEventListener('keydown', this._kd);
    addEventListener('keyup', this._ku);
    this._blur = () => this.keys.clear();
    addEventListener('blur', this._blur);
    // Touch
    this.touch = {};
    this._touchHandlers = [];
    document.querySelectorAll('[data-touch]').forEach((el) => {
      const k = el.dataset.touch;
      const on = (e) => { e.preventDefault(); this.touch[k] = 1; el.classList.add('on'); };
      const off = (e) => { e.preventDefault(); this.touch[k] = 0; el.classList.remove('on'); };
      el.addEventListener('pointerdown', on); el.addEventListener('pointerup', off);
      el.addEventListener('pointerleave', off); el.addEventListener('pointercancel', off);
      this._touchHandlers.push([el, on, off]);
    });
  }

  _readInput(dt) {
    const k = this.keys, t = this.touch;
    let gas = k.has('KeyW') || k.has('ArrowUp') || t.gas ? 1 : 0;
    let brake = k.has('KeyS') || k.has('ArrowDown') || t.brake ? 1 : 0;
    let steer = (k.has('KeyD') || k.has('ArrowRight') || t.right ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') || t.left ? 1 : 0);
    let rear = k.has('Space') ? 1 : 0;
    let wheelie = k.has('ShiftLeft') || k.has('ShiftRight') || t.wheelie ? 1 : 0;
    // Gamepad
    const gp = navigator.getGamepads?.()[0];
    if (gp) {
      const ax = gp.axes[0] || 0;
      if (Math.abs(ax) > 0.12) steer = ax;
      gas = Math.max(gas, gp.buttons[7]?.value || 0, gp.buttons[0]?.pressed ? 1 : 0);
      brake = Math.max(brake, gp.buttons[6]?.value || 0);
      if (gp.buttons[1]?.pressed) rear = 1;
      if (gp.buttons[5]?.pressed) wheelie = 1;
    }
    const i = this.input;
    i.gas = damp(i.gas, gas, 10, dt);
    i.brake = damp(i.brake, brake, 12, dt);
    i.steer = damp(i.steer || 0, steer, steer === 0 ? 7 : 4.5, dt);
    i.rear = rear; i.wheelie = wheelie;
  }

  cycleCamera() {
    this.camMode = (this.camMode + 1) % 3;
    this.cb.onSetting?.('camera', this.camMode);
    this.toast(['Kamera: Verfolger', 'Kamera: Nah', 'Kamera: Helm'][this.camMode]);
  }

  toggleMute() {
    if (!this.audio) return;
    this.audio.setMuted(!this.audio.muted);
    this.cb.onSetting?.('muted', this.audio.muted);
    this.toast(this.audio.muted ? 'Ton aus' : 'Ton an');
  }

  // ---------- Physik ----------
  _physics(dt) {
    const s = this.state, p = this.phys, inp = this.input, spec = this.spec, w = this.world;
    if (s.crashT > 0) {
      s.crashT -= dt;
      s.v = damp(s.v, 0, 3, dt);
      if (s.crashT <= 0) { this.resetToTrack(); }
      inp.gas = 0;
    }
    const near = w.nearest(s.x, s.z, s.idx);
    s.idx = near.index; s.lateral = near.lateral;
    s.offroad = near.dist > ROAD_HALF + 1.1;
    const surfGrip = s.offroad ? 0.55 + spec.offroad * 0.45 : 1.0 - spec.offroad * 0.12;
    const grip = spec.grip * surfGrip;

    // Antrieb
    s.shiftT = Math.max(0, s.shiftT - dt);
    const v = s.v;
    const throttle = s.shiftT > 0 ? 0.1 : inp.gas;
    s.throttle = throttle;
    let F = 0;
    if (v >= -0.1) {
      const drive = (p.P * throttle) / Math.max(v, 2.5);
      const traction = grip * G * p.m * 0.78;
      F += Math.min(drive, traction);
    }
    // Widerstände
    const offDrag = s.offroad ? (1 - spec.offroad) * 0.09 + 0.02 : 0;
    F -= Math.sign(v) * (0.5 * 1.2 * p.cda * v * v + (p.crr + offDrag) * p.m * G);
    if (throttle < 0.05) F -= Math.sign(v) * p.m * 0.55; // Motorbremse
    // Bremsen
    const brakeDec = inp.brake * spec.brake * Math.min(1, grip) + inp.rear * 4.2;
    let a = F / p.m;
    if (v > 0.2) a -= brakeDec;
    else if (inp.brake > 0.5 && inp.gas < 0.1) a = (-2.2 - v) * 2; // langsam rückwärts
    else if (v < 0 && inp.brake < 0.5) a = -v * 3;
    // Gelände bremst Straßenmotorräder stark ein
    if (s.offroad) {
      const cap = (55 + spec.offroad * 110) / 3.6;
      if (s.v > cap) a = Math.min(a, -(2 + (s.v - cap) * 0.35) * (1 - spec.offroad * 0.5));
    }
    s.v += a * dt;
    if (inp.brake > 0.5 && inp.gas < 0.1) s.v = Math.max(s.v, -2.2);
    else if (s.v < 0 && v >= 0) s.v = 0;

    // Gänge & Drehzahl (automatisch)
    const gt = p.gearTop;
    const idle = spec.classId === 'cruiser' || spec.classId === 'chopper' ? 900 : 1300;
    if (spec.gears === 1) {
      s.gear = 1;
      const target = idle + (spec.redline - idle) * clamp(0.35 + Math.abs(s.v) / p.vmax * 0.6 + throttle * 0.15, 0, 1);
      s.rpm = damp(s.rpm, target, 6, dt);
    } else {
      if (s.gear < spec.gears && s.v > gt[s.gear - 1] * 0.96) { s.gear++; s.shiftT = 0.12; }
      else if (s.gear > 1 && s.v < gt[s.gear - 2] * 0.62) { s.gear--; s.shiftT = 0.08; }
      const ratio = clamp(Math.abs(s.v) / gt[s.gear - 1], 0, 1.02);
      let target = idle + (spec.redline - idle) * ratio;
      if (s.gear === 1 && s.v < 4) target = Math.max(target, idle + throttle * (spec.redline - idle) * 0.45);
      s.rpm = damp(s.rpm, target, 14, dt);
    }

    // Lenkung über Schräglage
    const vs = Math.abs(s.v);
    const maxLeanGrip = Math.atan(grip * 1.05);
    const maxLean = Math.min(p.maxLean, maxLeanGrip) * smoothstep(0.5, 9, vs);
    const leanTarget = inp.steer * maxLean;
    s.lean = damp(s.lean, leanTarget, p.leanRate, dt);
    const yawLean = (G * Math.tan(s.lean)) / Math.max(vs, 3);
    const lowSteer = inp.steer * 0.55 * (1 - smoothstep(2, 12, vs));
    const yawKin = (s.v * Math.tan(lowSteer)) / this.model.dims.W;
    const yawRate = yawLean * smoothstep(0.5, 6, vs) + yawKin;
    s.heading -= yawRate * dt;
    s.steer = damp(s.steer, lowSteer + inp.steer * 0.05, 10, dt);

    // Wheelie
    const pw = spec.ps / (spec.kg + 80);
    const canWheelie = pw > 0.12 && s.v > 1 && s.v < p.vmax * 0.8;
    let torque = -6 * s.pitch - 2.6 * s.pitchV; // Schwerkraft + Dämpfung
    if (inp.wheelie && inp.gas > 0.5 && canWheelie) torque += 9 * Math.min(1.6, pw * 2.2);
    if (inp.brake > 0.5) torque -= 6;
    s.pitchV += torque * dt;
    s.pitch += s.pitchV * dt;
    if (s.pitch < 0) { s.pitch = 0; s.pitchV = Math.max(0, s.pitchV); }
    if (s.pitch > 0.95) { s.pitch = 0.95; s.pitchV = Math.min(0, s.pitchV); }

    // Bewegen
    const fx = Math.sin(s.heading), fz = Math.cos(s.heading);
    const nx = s.x + fx * s.v * dt, nz = s.z + fz * s.v * dt;
    const hit = w.collide(nx, nz, 0.6);
    if (hit) {
      if (Math.abs(s.v) > 9) this.crash();
      else {
        s.v *= -0.25;
        const dx = s.x - hit.x, dz = s.z - hit.z, d = Math.hypot(dx, dz) || 1;
        s.x = hit.x + (dx / d) * (hit.r + 0.62);
        s.z = hit.z + (dz / d) * (hit.r + 0.62);
      }
    } else {
      s.x = nx; s.z = nz;
    }
    // Weltgrenze
    const r = Math.hypot(s.x, s.z);
    if (r > 1040) { s.x *= 1040 / r; s.z *= 1040 / r; s.v *= 0.5; this.toast('Ende der Welt – dreh um!'); }
    // Zu starke Schräglage im Gelände -> Sturz
    if (s.offroad && vs > 16 && Math.abs(s.lean) > maxLeanGrip * 0.98 && spec.offroad < 0.5 && Math.random() < dt * 0.6) this.crash();

    const dist = Math.abs(s.v) * dt;
    this.distance += dist;
    this.topSpeed = Math.max(this.topSpeed, s.v * 3.6);
  }

  crash() {
    if (this.state.crashT > 0) return;
    this.state.crashT = 1.6;
    this.state.v *= 0.3;
    this.audio?.crash();
    this.toast('💥 Sturz! Zurück auf die Strecke …', 1600);
    this.lap.start = null; this.lap.cps.clear();
  }

  // ---------- Wertung ----------
  _scoring(dt) {
    const s = this.state, w = this.world;
    // Münzen
    const got = w.updateCoins(dt, this.time, s.x, s.z);
    if (got) { const c = this.addCoins(got * 10); this.audio?.coin(); this.popup(`+${c} 🪙`); }
    // Strecke
    if (s.crashT <= 0) {
      this.distAcc += Math.abs(s.v) * dt;
      if (this.distAcc >= 100) { this.distAcc -= 100; this.addCoins(2); }
      if (s.v * 3.6 > 150) { this.speedAcc += dt * (s.v * 3.6 > 250 ? 2 : 1); if (this.speedAcc >= 1) { this.speedAcc -= 1; this.addCoins(1); } }
      if (s.pitch > 0.22) {
        this.wheelieTime += dt; this.wheelieAcc += dt;
        if (this.wheelieAcc >= 1) { this.wheelieAcc -= 1; this.popup(`Wheelie! +${this.addCoins(3)} 🪙`); }
      } else this.wheelieTime = 0;
    }
    // Rundenzeiten
    const N = w.track.N;
    const q = Math.floor((s.idx / N) * 4);
    if (this.lap.start !== null && q > 0) this.lap.cps.add(q);
    if (this.prevIdx !== undefined) {
      const crossed = this.prevIdx > N * 0.9 && s.idx < N * 0.1 && s.v > 0;
      if (crossed) {
        if (this.lap.start !== null && this.lap.cps.size >= 3) {
          const t = this.time - this.lap.start;
          this.lap.count++;
          this.lap.last = t;
          let bonus = 150;
          let msg = `Runde ${this.lap.count}: ${formatTime(t)}`;
          if (t < this.lap.best) { this.lap.best = t; bonus += 250; msg += ' – Bestzeit!'; this.cb.onBestLap?.(t); }
          bonus = this.addCoins(bonus);
          this.toast(`🏁 ${msg}  +${bonus} 🪙`, 3500);
        }
        this.lap.start = this.time; this.lap.cps.clear();
      }
    }
    this.prevIdx = s.idx;
  }

  addCoins(n) {
    n = Math.round(n * (this.settings.coinMult || 1));
    this.earned += n;
    this.cb.onCoins?.(n);
    return n;
  }

  // ---------- Kamera ----------
  _camera(dt) {
    const s = this.state, cam = this.camera;
    const fx = Math.sin(s.heading), fz = Math.cos(s.heading);
    const speedK = clamp(Math.abs(s.v) / 70, 0, 1);
    const targetFov = (this.camMode === 2 ? 70 : 60) + speedK * 16;
    this.fov = damp(this.fov, targetFov, 3, dt);
    cam.fov = this.fov; cam.updateProjectionMatrix();
    if (this.camMode === 2) {
      // Helmkamera
      this.root.updateMatrixWorld(true);
      const head = this.model.riderHead;
      const p = new THREE.Vector3(0, 0.05, 0.1);
      head.localToWorld(p);
      cam.position.copy(p);
      cam.rotation.set(-0.1 + s.pitch * 0.8, s.heading + Math.PI, s.lean * 0.75, 'YXZ');
      this.model.riderHead.visible = false;
      return;
    }
    this.model.riderHead.visible = true;
    const dist = this.camMode === 0 ? 5.6 + speedK * 1.4 : 3.6 + speedK * 0.6;
    const h = this.camMode === 0 ? 2.1 : 1.55;
    const want = new THREE.Vector3(s.x - fx * dist, h, s.z - fz * dist);
    if (!this.camInit) { this.camPos.copy(want); this.camInit = true; }
    this.camPos.x = damp(this.camPos.x, want.x, 6, dt);
    this.camPos.z = damp(this.camPos.z, want.z, 6, dt);
    this.camPos.y = damp(this.camPos.y, want.y, 4, dt);
    // Abstand halten
    const dx = this.camPos.x - s.x, dz = this.camPos.z - s.z;
    const d = Math.hypot(dx, dz);
    if (d > dist * 1.3) { this.camPos.x = s.x + (dx / d) * dist * 1.3; this.camPos.z = s.z + (dz / d) * dist * 1.3; }
    cam.position.copy(this.camPos);
    // Rütteln im Gelände / bei Highspeed
    const shake = (s.offroad ? 0.03 * (1 - this.spec.offroad * 0.7) * Math.min(1, Math.abs(s.v) / 15) : 0) + speedK * speedK * 0.006;
    cam.position.x += (Math.random() - 0.5) * shake;
    cam.position.y += (Math.random() - 0.5) * shake;
    cam.lookAt(s.x + fx * 2.5, 0.95 + s.pitch * 0.6, s.z + fz * 2.5);
    cam.rotateZ(s.lean * 0.18);
  }

  // ---------- Darstellung ----------
  _visual(dt) {
    const s = this.state, m = this.model;
    this.root.position.set(s.x, 0, s.z);
    this.root.rotation.y = s.heading;
    this.leanG.rotation.z = s.lean;
    this.pitchG.rotation.x = -s.pitch;
    m.steer.rotation.y = -s.steer;
    m.frontWheel.rotation.x += (s.v * dt) / m.dims.Rf;
    m.rearWheel.rotation.x += (s.v * dt) / m.dims.Rr;
    // Federung bei Gelände
    if (s.offroad && Math.abs(s.v) > 2) this.root.position.y = Math.sin(this.time * 40) * 0.012 * (1 - this.spec.offroad * 0.6);
    // Sturz-Effekt: umkippen
    if (s.crashT > 0) this.leanG.rotation.z = Math.sign(s.lean || 1) * Math.min(1.25, (1.6 - s.crashT) * 3);
    this.world.follow(s.x + Math.sin(s.heading) * 20, s.z + Math.cos(s.heading) * 20);
  }

  _hud(dt) {
    this._hudTick += dt;
    if (this._hudTick < 1 / 20) return;
    this._hudTick = 0;
    const s = this.state, spec = this.spec;
    const kmh = Math.abs(s.v) * 3.6;
    $('hud-speed').textContent = Math.round(kmh);
    $('hud-gear').textContent = s.v < -0.3 ? 'R' : (spec.gears === 1 ? 'A' : (kmh < 2 && s.throttle < 0.05 ? 'N' : s.gear));
    const r = clamp(s.rpm / spec.redline, 0, 1);
    $('hud-rpm-fill').style.width = (r * 100).toFixed(1) + '%';
    $('hud-rpm-fill').classList.toggle('red', r > 0.9);
    $('hud-rpm').textContent = Math.round(s.rpm / 100) * 100;
    $('hud-coins').textContent = '+' + formatCoins(this.earned);
    $('hud-lap').textContent = this.lap.start !== null ? formatTime(this.time - this.lap.start) : '--:--.---';
    $('hud-best').textContent = formatTime(this.lap.best);
    $('hud-last').textContent = formatTime(this.lap.last);
    $('hud-dist').textContent = (this.distance / 1000).toFixed(2) + ' km';
    $('hud-lean').textContent = Math.round(Math.abs(s.lean) * 180 / Math.PI) + '°';
    $('hud-surface').textContent = s.offroad ? 'Gelände' : 'Asphalt';
    $('hud-surface').classList.toggle('warn', s.offroad);
    this._drawMinimap();
  }

  _buildMinimap() {
    const c = $('minimap');
    const S = c.width;
    const t = this.world.track;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < t.N; i++) { minX = Math.min(minX, t.px[i]); maxX = Math.max(maxX, t.px[i]); minZ = Math.min(minZ, t.pz[i]); maxZ = Math.max(maxZ, t.pz[i]); }
    const pad = 14;
    const sc = (S - pad * 2) / Math.max(maxX - minX, maxZ - minZ);
    this.mm = { sc, ox: pad - minX * sc + ((S - pad * 2) - (maxX - minX) * sc) / 2, oz: pad - minZ * sc + ((S - pad * 2) - (maxZ - minZ) * sc) / 2 };
    const bg = document.createElement('canvas'); bg.width = bg.height = S;
    const g = bg.getContext('2d');
    g.lineJoin = 'round';
    const path = () => { g.beginPath(); for (let i = 0; i <= t.N; i++) { const k = i % t.N; const X = t.px[k] * sc + this.mm.ox, Y = t.pz[k] * sc + this.mm.oz; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } };
    path(); g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 7; g.stroke();
    path(); g.strokeStyle = '#e8e8e8'; g.lineWidth = 3.5; g.stroke();
    const X0 = t.px[0] * sc + this.mm.ox, Y0 = t.pz[0] * sc + this.mm.oz;
    g.fillStyle = '#ff6a1a'; g.fillRect(X0 - 4, Y0 - 4, 8, 8);
    this.mmBg = bg;
  }

  _drawMinimap() {
    const c = $('minimap'), g = c.getContext('2d'), s = this.state;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(this.mmBg, 0, 0);
    g.fillStyle = '#f5c300';
    for (const coin of this.world.coins) if (coin.active) g.fillRect(coin.x * this.mm.sc + this.mm.ox - 1, coin.z * this.mm.sc + this.mm.oz - 1, 2, 2);
    const X = s.x * this.mm.sc + this.mm.ox, Y = s.z * this.mm.sc + this.mm.oz;
    g.save(); g.translate(X, Y); g.rotate(-s.heading + Math.PI);
    g.fillStyle = '#ff3b30'; g.strokeStyle = '#fff'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -8); g.lineTo(5.5, 6); g.lineTo(0, 3); g.lineTo(-5.5, 6); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }

  toast(text, ms = 1800) {
    const el = $('hud-toast');
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => el.classList.remove('show'), ms);
  }

  popup(text) {
    const el = document.createElement('div');
    el.className = 'coin-pop';
    el.textContent = text;
    $('hud').appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  update(dt) {
    if (this.paused) { this.audio?.update(this.state.rpm * 0.5, 0, 0, false); return; }
    this.time += dt;
    this._readInput(dt);
    // Physik in kleinen Schritten
    const steps = Math.ceil(dt / (1 / 120));
    for (let i = 0; i < steps; i++) this._physics(dt / steps);
    this._scoring(dt);
    this._visual(dt);
    this._camera(dt);
    this._hud(dt);
    this.audio?.update(this.state.rpm, this.state.throttle, Math.abs(this.state.v), this.state.offroad);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  summary() {
    return { earned: this.earned, distance: this.distance, laps: this.lap.count, best: this.lap.best, topSpeed: this.topSpeed };
  }

  dispose() {
    removeEventListener('keydown', this._kd);
    removeEventListener('keyup', this._ku);
    removeEventListener('blur', this._blur);
    this._touchHandlers.forEach(([el, on, off]) => {
      el.removeEventListener('pointerdown', on); el.removeEventListener('pointerup', off);
      el.removeEventListener('pointerleave', off); el.removeEventListener('pointercancel', off);
      el.classList.remove('on');
    });
    this.audio?.stop();
    this.scene.remove(this.root);
    this.model.dispose();
    this.world.dispose();
  }
}
