// Fahrmodus: Physik (Zweirad + Auto), Steuerung, Kamera, HUD, Rennen, Gegner (KI + online)
import * as THREE from 'three';
import { World, ROAD_HALF } from './world.js';
import { createVehicleModel } from './vehicleModel.js';
import { VEHICLES, physParams } from './vehicles.js';
import { trackById } from './tracks.js';
import { EngineAudio } from './audio.js';
import { clamp, damp, smoothstep, formatTime, formatCoins, mulberry32 } from './util.js';

const G = 9.81;
const $ = (id) => document.getElementById(id);
const BOT_NAMES = ['Blitz-Bernd', 'Turbo-Tina', 'Kurven-Kalle', 'Rasante Rita', 'Drift-Dieter', 'Speedy Sven', 'Nitro-Nina', 'Vollgas-Volker', 'Pedal-Paula', 'Zack-Zoe'];
export const RACE_PRIZES = [600, 350, 200];

// ---------- Fahrzeug-Rig (für Spieler, KI und Online-Spieler) ----------
function buildRig(spec, night) {
  const model = createVehicleModel(spec);
  const root = new THREE.Group(), leanG = new THREE.Group(), pitchG = new THREE.Group();
  const isCar = !!model.isCar;
  if (!isCar) { pitchG.position.z = -model.dims.W / 2; model.group.position.z = model.dims.W / 2; }
  root.add(leanG); leanG.add(pitchG); pitchG.add(model.group);
  if (night) {
    const l = new THREE.SpotLight(0xfff1d6, isCar ? 320 : 220, 90, 0.45, 0.45, 1.4);
    const tgt = new THREE.Object3D(); tgt.position.set(0, -2.2, 20);
    model.headlightAnchor.add(l, tgt); l.target = tgt;
  }
  return { spec, model, root, leanG, pitchG, isCar };
}

function poseRig(rig, x, z, h, lean, pitch, steer, v, dt, throttle) {
  rig.root.position.set(x, 0, z);
  rig.root.rotation.y = h;
  rig.leanG.rotation.z = lean;
  rig.pitchG.rotation.x = -pitch;
  const m = rig.model;
  if (rig.isCar) {
    for (const w of m.wheels) w.mesh.rotation.x += (v * dt) / w.R;
    for (const g of m.steerGroups) g.rotation.y = -steer;
  } else {
    m.steer.rotation.y = -steer;
    m.frontWheel.rotation.x += (v * dt) / m.dims.Rf;
    m.rearWheel.rotation.x += (v * dt) / m.dims.Rr;
    m.animate?.(dt, v, throttle);
  }
}

function nameTag(text, color = '#ffffff') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 96;
  const g = c.getContext('2d');
  g.font = 'bold 54px Segoe UI, Arial, sans-serif';
  const w = Math.min(500, g.measureText(text).width + 50);
  g.fillStyle = 'rgba(10,12,18,0.72)';
  g.beginPath(); g.roundRect((512 - w) / 2, 10, w, 76, 38); g.fill();
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 256, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false, transparent: true, fog: false }));
  sp.scale.set(2.6, 0.49, 1);
  sp.renderOrder = 10;
  return sp;
}

export class Ride {
  constructor(renderer, spec, settings, callbacks) {
    this.renderer = renderer;
    this.spec = spec;
    this.settings = settings;
    this.cb = callbacks;
    this.night = settings.time === 'night';
    this.world = new World(renderer, settings.time, settings.quality, settings.track);
    this.trackId = this.world.trackId;
    this.scene = this.world.scene;
    this.camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 25000);
    renderer.toneMappingExposure = this.world.exposure;

    this.rig = buildRig(spec, this.night);
    this.model = this.rig.model;
    this.isCar = this.rig.isCar;
    this.root = this.rig.root; this.leanG = this.rig.leanG; this.pitchG = this.rig.pitchG;
    this.scene.add(this.root);
    if (this.night) this.model.headlightAnchor.add(new THREE.PointLight(0xffe2b0, 4, 6, 2));

    const pp = physParams(spec);
    this.phys = {
      ...pp,
      gearTop: Array.from({ length: spec.gears }, (_, i) => pp.vmax * 1.02 * Math.pow((i + 1) / spec.gears, 0.75)),
      maxLean: ((spec.lean || 45) * Math.PI) / 180,
      leanRate: clamp(7.5 - spec.kg / 70, 2.4, 6.5),
    };
    this.state = { x: 0, z: 0, heading: 0, v: 0, lean: 0, steer: 0, pitch: 0, pitchV: 0, rpm: 1200, gear: 1, shiftT: 0, throttle: 0, idx: 0, lateral: 0, offroad: false, crashT: 0, acc: 0, yaw: 0 };
    this.resetToTrack(true);

    this.input = { gas: 0, brake: 0, steer: 0, rear: 0, wheelie: 0 };
    this.keys = new Set();
    this.camMode = settings.camera ?? 0;
    this.orbit = { yaw: 0, pitch: 0, zoom: 1, idle: 0, world: false };
    this.baseFog = this.scene.fog?.density;
    // Markierung über dem eigenen Fahrzeug (nur in der Weltansicht)
    this.beacon = new THREE.Mesh(new THREE.ConeGeometry(1, 2.4, 20), new THREE.MeshBasicMaterial({ color: 0xff6a1a, fog: false }));
    this.beacon.rotation.x = Math.PI;
    this.beacon.visible = false;
    this.scene.add(this.beacon);
    this.camPos = new THREE.Vector3();
    this.camInit = false;
    this.fov = 62;

    this.earned = 0;
    this.distance = 0;
    this.distAcc = 0; this.speedAcc = 0; this.wheelieAcc = 0;
    this.lap = { start: null, best: settings.bestLap ?? Infinity, cps: new Set(), count: 0, last: Infinity };
    this.time = 0;
    this.paused = false;
    this.topSpeed = 0;
    this.locked = false;
    this.bots = [];
    this.remotes = new Map();
    this.race = null;

    try { this.audio = new EngineAudio(spec); if (settings.muted) this.audio.setMuted(true); } catch (e) { this.audio = null; }

    this._bindInput();
    this._buildMinimap();
    this._hudTick = 0;
    $('hud-bike').textContent = spec.name;
    $('hud-best').textContent = formatTime(this.lap.best);
    $('hud-race').classList.add('hidden');
    $('race-results').classList.add('hidden');
    $('hud-countdown').textContent = '';
    if (settings.mode === 'level') this.startRace({ laps: 1, bots: 0, level: this.world.def.level || 1 });
    else if (settings.mode === 'race') this.startRace({ laps: settings.laps || 3, bots: settings.bots ?? 5 });
    else this.toast(`${this.world.def.name}: Fahr los! Sammle Münzen 🪙 und fahr schnelle Runden.`, 3500);
  }

  // ---------- Startplätze ----------
  gridPos(slot) {
    const t = this.world.track;
    const row = Math.floor(slot / 2), side = slot % 2 ? 1 : -1;
    const back = 12 + row * 11;
    const i = (t.N - Math.round(back / (t.length / t.N))) % t.N;
    const lat = side * 3;
    return { x: t.px[i] - t.tz[i] * lat, z: t.pz[i] + t.tx[i] * lat, h: Math.atan2(t.tx[i], t.tz[i]), idx: i, D: -back, lat };
  }

  resetToTrack(first = false) {
    const w = this.world, s = this.state, t = w.track;
    if (first) {
      s.x = w.startPos.x; s.z = w.startPos.z; s.heading = w.startHeading; s.idx = t.N - 15;
    } else {
      const n = w.nearest(s.x, s.z, s.idx);
      s.x = t.px[n.index]; s.z = t.pz[n.index];
      s.heading = Math.atan2(t.tx[n.index], t.tz[n.index]);
      s.idx = n.index;
    }
    s.v = 0; s.lean = 0; s.pitch = 0; s.pitchV = 0; s.gear = 1; s.steer = 0; s.yaw = 0;
  }

  // ---------- Rennen ----------
  startRace({ laps = 3, bots = 0, slot = null, total = null, raceId = null, online = false, level = null }) {
    // alte KI entfernen
    for (const b of this.bots) this.scene.remove(b.rig.root);
    this.bots = [];
    const mySlot = slot ?? bots;
    const g = this.gridPos(mySlot);
    const s = this.state;
    s.x = g.x; s.z = g.z; s.heading = g.h; s.idx = g.idx; s.v = 0; s.lean = 0; s.pitch = 0; s.crashT = 0;
    this.prevIdx = g.idx;
    this.lap.start = null; this.lap.cps.clear(); this.lap.count = 0; this.lap.last = Infinity;
    this.camInit = false;
    // KI-Gegner
    const rnd = mulberry32(Date.now() & 0xffff);
    const pool = VEHICLES.filter((v) => v.type === this.spec.type && v.id !== this.spec.id)
      .sort((a, b) => Math.abs(a.ps - this.spec.ps) - Math.abs(b.ps - this.spec.ps)).slice(0, 14);
    const names = BOT_NAMES.slice().sort(() => rnd() - 0.5);
    for (let k = 0; k < bots; k++) {
      const spec = pool[Math.floor(rnd() * pool.length)] || this.spec;
      const gp = this.gridPos(k);
      const rig = buildRig(spec, false);
      const tag = nameTag(names[k % names.length]);
      tag.position.y = rig.isCar ? 2.3 : 2.4;
      rig.root.add(tag);
      this.scene.add(rig.root);
      this.bots.push({ name: names[k % names.length], spec, rig, phys: physParams(spec), D: gp.D, lat: gp.lat, laneT: gp.lat, v: 0, skill: 0.88 + rnd() * 0.1, finished: null, steer: 0, lean: 0, x: gp.x, z: gp.z, h: gp.h });
    }
    this.race = { laps, phase: 'countdown', countdown: 4.2, t0: null, finished: null, place: null, online, raceId, total: total ?? bots + 1, paid: false, level };
    if (level) {
      // Zeitlimit passend zum Fahrzeug: langsame Fahrzeuge bekommen mehr Zeit
      const vmax = this.phys.vmax;
      const vAvg = Math.min(vmax * 0.55, 9 + vmax * 0.3) * (this.world.gripMul < 0.9 ? 0.85 : 1);
      this.race.limit = Math.round(this.world.track.length / vAvg * 1.45 + 12);
    }
    this.locked = true;
    $('hud-race').classList.remove('hidden');
    $('race-results').classList.add('hidden');
    $('hud-pos-l').textContent = level ? 'Level' : 'Platz';
    $('hud-lap-l').textContent = level ? 'Zeit' : 'Runde';
    this.toast(level ? `🎯 Level ${level}: Schaffe eine Runde in ${formatTime(this.race.limit).replace(/\.\d+$/, '')}!` : `🏁 Rennen: ${laps} Runden – mach dich bereit!`, 3000);
  }

  _raceUpdate(dt) {
    const r = this.race;
    if (!r) return;
    if (r.phase === 'countdown') {
      r.countdown -= dt;
      const n = Math.ceil(r.countdown - 0.2);
      const el = $('hud-countdown');
      const txt = n > 3 ? '' : n > 0 ? String(n) : 'LOS!';
      if (el.textContent !== txt) { el.textContent = txt; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); if (txt) this.audio?.beep(n > 0 ? 440 : 880); }
      if (r.countdown <= 0.2) { r.phase = 'running'; r.t0 = this.time; this.locked = false; }
      return;
    }
    if (r.phase === 'running' && r.countdown > -1) { r.countdown -= dt; if (r.countdown <= -1) $('hud-countdown').textContent = ''; }
    // Level: Zeitlimit
    if (r.level && r.finished === null && !r.failed && this.time - r.t0 > r.limit) {
      r.failed = true; this.locked = true;
      this.audio?.beep(220);
      this._showLevel(false);
      return;
    }
    if (r.level && r.finished === null && this.lap.count >= 1) {
      r.finished = this.lap.last;
      const t = r.finished, L = r.limit;
      r.stars = t < L * 0.62 ? 3 : t < L * 0.8 ? 2 : 1;
      const prize = this.addCoins(60 + r.level * 25 + r.stars * 50);
      r.prize = prize;
      this.cb.onLevelDone?.({ level: r.level, time: t, stars: r.stars });
      this._showLevel(true);
      return;
    }
    if (r.level) return;
    // Eigene Ziel-Durchfahrt
    if (r.finished === null && this.lap.count >= r.laps) {
      r.finished = this.time - r.t0;
      const st = this.standings();
      r.place = st.findIndex((p) => p.me) + 1;
      const prize = RACE_PRIZES[r.place - 1] ?? 100;
      if (!r.paid) { r.paid = true; const got = this.addCoins(r.total > 1 ? prize : 100); this.toast(`🏆 Platz ${r.place}! +${formatCoins(got)} 🪙`, 4000); }
      this.cb.onRaceFinished?.({ place: r.place, time: r.finished, total: st.length });
      this._showResults();
    }
    if (r.finished !== null) this._showResults(true);
  }

  myProgress() {
    const t = this.world.track;
    const sIdx = t.s[this.state.idx];
    if (this.lap.start === null) return sIdx - t.length;
    return this.lap.count * t.length + sIdx;
  }

  standings() {
    const r = this.race;
    const L = this.world.track.length;
    const list = [{ name: this.cb.playerName?.() || 'Du', me: true, prog: this.myProgress(), fin: r?.finished ?? null }];
    for (const b of this.bots) list.push({ name: b.name, prog: b.D, fin: b.finished });
    for (const rm of this.remotes.values()) {
      if (r?.online && rm.data.raceId === r.raceId) list.push({ name: rm.name, prog: rm.data.prog ?? -L, fin: rm.data.fin ?? null });
    }
    list.sort((a, b) => (a.fin !== null && b.fin !== null ? a.fin - b.fin : a.fin !== null ? -1 : b.fin !== null ? 1 : b.prog - a.prog));
    return list;
  }

  _showLevel(ok) {
    const r = this.race;
    $('race-results').classList.remove('hidden');
    $('race-results-title').textContent = ok ? `🎉 Level ${r.level} geschafft!` : `⏱️ Zeit abgelaufen!`;
    $('race-results-list').innerHTML = ok
      ? `<div class="stars">${'★'.repeat(r.stars)}<span>${'★'.repeat(3 - r.stars)}</span></div>
         <div class="rr"><span>⏱️</span><b>Deine Zeit</b><em>${formatTime(r.finished)}</em></div>
         <div class="rr"><span>🎯</span><b>Zeitlimit</b><em>${formatTime(r.limit)}</em></div>
         <div class="rr me"><span>🪙</span><b>Belohnung</b><em>+${formatCoins(r.prize)}</em></div>`
      : `<p class="muted">Du hattest ${formatTime(r.limit)} für eine Runde. Versuch's nochmal – oder nimm ein schnelleres Fahrzeug!</p>`;
    $('rr-next').classList.toggle('hidden', !ok || !this.cb.hasNextLevel?.(r.level));
    $('rr-retry').classList.remove('hidden');
    $('rr-continue').classList.add('hidden');
  }

  _showResults(refresh = false) {
    const el = $('race-results');
    if (!refresh) { el.classList.remove('hidden'); $('rr-next').classList.add('hidden'); $('rr-retry').classList.add('hidden'); $('rr-continue').classList.remove('hidden'); }
    if (refresh && (this._resT = (this._resT || 0) + 1) % 15) return;
    const st = this.standings();
    $('race-results-list').innerHTML = st.map((p, i) => `<div class="rr ${p.me ? 'me' : ''}"><span>${i + 1}.</span><b></b><em>${p.fin !== null ? formatTime(p.fin) : 'fährt noch …'}</em></div>`).join('');
    [...$('race-results-list').querySelectorAll('b')].forEach((b, i) => { b.textContent = st[i].name; });
    $('race-results-title').textContent = this.race.place ? `Platz ${this.race.place} von ${st.length}` : 'Ergebnis';
  }

  _bots(dt) {
    if (!this.bots.length) return;
    const t = this.world.track, L = t.length, N = t.N;
    const r = this.race;
    const go = r && r.phase !== 'countdown';
    for (const b of this.bots) {
      const p = b.phys, spec = b.spec;
      const Dm = ((b.D % L) + L) % L;
      const fi = (Dm / L) * N;
      const i0 = Math.floor(fi) % N, i1 = (i0 + 1) % N, f = fi - Math.floor(fi);
      // Kurven voraus
      const look = Math.ceil((b.v * 1.6 + 25) / (L / N));
      let kmax = 1e-4;
      for (let k = 0; k < look; k += 2) kmax = Math.max(kmax, Math.abs(t.curv[(i0 + k) % N]));
      const latG = Math.min(spec.grip * this.world.gripMul, spec.type === 'car' ? 9 : Math.tan(((spec.lean || 45) * Math.PI) / 180)) * 0.9 * b.skill;
      const vCorner = Math.sqrt((latG * G) / kmax);
      let vT = Math.min(p.vmax * b.skill, vCorner);
      if (b.finished !== null) vT *= 0.6;
      if (!go) vT = 0;
      let a;
      if (b.v < vT) a = Math.min(p.P / (p.m * Math.max(b.v, 3)), spec.grip * G * 0.7) - (0.6 * p.cda * b.v * b.v) / p.m;
      else a = -Math.min(spec.brake * 0.85, (b.v - vT) * 3 + 0.5);
      b.v = Math.max(0, b.v + a * dt);
      b.D += b.v * dt;
      if (r && b.finished === null && b.D >= r.laps * L) b.finished = this.time - r.t0;
      // Spur leicht wechseln
      if (Math.random() < dt * 0.15) b.laneT = (Math.random() - 0.5) * (ROAD_HALF * 1.1);
      b.lat = damp(b.lat, b.laneT, 0.6, dt);
      const px = t.px[i0] + (t.px[i1] - t.px[i0]) * f, pz = t.pz[i0] + (t.pz[i1] - t.pz[i0]) * f;
      const tx = t.tx[i0] + (t.tx[i1] - t.tx[i0]) * f, tz = t.tz[i0] + (t.tz[i1] - t.tz[i0]) * f;
      b.x = px - tz * b.lat; b.z = pz + tx * b.lat; b.h = Math.atan2(tx, tz);
      const k = t.curv[i0];
      const leanT = b.rig.isCar ? -clamp(b.v * b.v * k / G, -1, 1) * 0.05 : Math.atan(b.v * b.v * k / G);
      b.lean = damp(b.lean, leanT, 6, dt);
      b.steer = damp(b.steer, clamp(k * (b.rig.isCar ? 3 : 1.5), -0.5, 0.5), 6, dt);
      poseRig(b.rig, b.x, b.z, b.h, b.lean, 0, b.steer, b.v, dt, vT > b.v ? 1 : 0);
    }
  }

  // Online-Mitspieler (Daten kommen aus der Präsenz)
  setRemotes(list) {
    const seen = new Set();
    for (const p of list) {
      if (p.trk !== this.trackId || p.st !== 'ride') continue;
      const spec = VEHICLES[p.v];
      if (!spec) continue;
      seen.add(p.peer);
      let rm = this.remotes.get(p.peer);
      if (rm && rm.spec.id !== spec.id) { this.scene.remove(rm.rig.root); rm.rig.model.dispose(); rm = null; }
      if (!rm) {
        const rig = buildRig(spec, false);
        const tag = nameTag(p.name, '#ffd34d');
        tag.position.y = rig.isCar ? 2.3 : 2.4;
        rig.root.add(tag);
        this.scene.add(rig.root);
        rm = { peer: p.peer, spec, rig, name: p.name, x: p.x, z: p.z, h: p.h, lean: 0, data: p, recv: performance.now() };
        this.remotes.set(p.peer, rm);
      }
      if (rm.data !== p) { rm.data = p; rm.recv = performance.now(); }
      rm.name = p.name;
    }
    for (const [peer, rm] of this.remotes) if (!seen.has(peer)) { this.scene.remove(rm.rig.root); rm.rig.model.dispose(); this.remotes.delete(peer); }
  }

  _remotes(dt) {
    const now = performance.now();
    for (const rm of this.remotes.values()) {
      const d = rm.data;
      const age = Math.min(0.5, (now - rm.recv) / 1000);
      const tx = d.x + Math.sin(d.h) * d.s * age, tz = d.z + Math.cos(d.h) * d.s * age;
      if (Math.hypot(tx - rm.x, tz - rm.z) > 30) { rm.x = tx; rm.z = tz; rm.h = d.h; }
      rm.x = damp(rm.x, tx, 12, dt); rm.z = damp(rm.z, tz, 12, dt);
      let dh = d.h - rm.h; while (dh > Math.PI) dh -= 2 * Math.PI; while (dh < -Math.PI) dh += 2 * Math.PI;
      rm.h += dh * Math.min(1, dt * 12);
      rm.lean = damp(rm.lean, d.l || 0, 10, dt);
      poseRig(rm.rig, rm.x, rm.z, rm.h, rm.lean, d.p || 0, d.st2 || 0, d.s || 0, dt, 1);
    }
  }

  // Zustand für die Online-Präsenz
  publicState() {
    const s = this.state, r = this.race;
    const q = (v) => Math.round(v * 100) / 100;
    return {
      x: q(s.x), z: q(s.z), h: q(s.heading), l: q(this.leanG.rotation.z), p: q(s.pitch), s: q(s.v), st2: q(s.steer),
      trk: this.trackId, prog: Math.round(this.myProgress()), raceId: r?.online ? r.raceId : null, fin: r?.online && r.finished !== null ? q(r.finished) : null,
    };
  }

  // ---------- Eingabe ----------
  _bindInput() {
    this._kd = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (e.repeat) return;
      if (e.target?.tagName === 'INPUT') return;
      this.keys.add(e.code);
      if (e.code === 'KeyC') this.cycleCamera();
      if (e.code === 'KeyV') this.toggleWorldView();
      if (e.code === 'KeyX') this.resetView();
      if (e.code === 'KeyR' && !this.locked) { this.resetToTrack(); this.toast('Zurück auf die Strecke'); }
      if (e.code === 'KeyM') this.toggleMute();
      if (e.code === 'Escape' || e.code === 'KeyP') this.cb.onPause?.();
    };
    this._ku = (e) => this.keys.delete(e.code);
    addEventListener('keydown', this._kd);
    addEventListener('keyup', this._ku);
    this._blur = () => this.keys.clear();
    addEventListener('blur', this._blur);
    // Kamera drehen: Maus/Finger ziehen, Mausrad zoomen
    const cv = this.renderer.domElement;
    this._drag = null;
    this._pd = (e) => { if (e.button !== undefined && e.button > 2) return; this._drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; };
    this._pm = (e) => {
      const d = this._drag; if (!d || d.id !== e.pointerId) return;
      const o = this.orbit;
      o.yaw -= (e.clientX - d.x) * 0.006;
      o.pitch = clamp(o.pitch + (e.clientY - d.y) * 0.005, -0.35, 1.45);
      o.idle = 0;
      d.x = e.clientX; d.y = e.clientY;
    };
    this._pu = (e) => { if (this._drag && this._drag.id === e.pointerId) this._drag = null; };
    this._wh = (e) => { e.preventDefault(); const o = this.orbit; o.zoom = clamp(o.zoom * Math.exp(e.deltaY * 0.0012), 0.45, o.world ? 4 : 80); o.idle = 0; };
    cv.addEventListener('pointerdown', this._pd);
    addEventListener('pointermove', this._pm);
    addEventListener('pointerup', this._pu);
    addEventListener('pointercancel', this._pu);
    cv.addEventListener('wheel', this._wh, { passive: false });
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
    const gp = navigator.getGamepads?.()[0];
    if (gp) {
      const ax = gp.axes[0] || 0;
      if (Math.abs(ax) > 0.12) steer = ax;
      gas = Math.max(gas, gp.buttons[7]?.value || 0, gp.buttons[0]?.pressed ? 1 : 0);
      brake = Math.max(brake, gp.buttons[6]?.value || 0);
      if (gp.buttons[1]?.pressed) rear = 1;
      if (gp.buttons[5]?.pressed) wheelie = 1;
    }
    if (this.locked) { gas = 0; brake = 1; steer = 0; }
    const i = this.input;
    i.gas = damp(i.gas, gas, 10, dt);
    i.brake = damp(i.brake, brake, 12, dt);
    i.steer = damp(i.steer, steer, steer === 0 ? 7 : this.isCar ? 3.5 : 4.5, dt);
    i.rear = rear; i.wheelie = wheelie;
  }

  toggleWorldView() {
    const o = this.orbit;
    o.world = !o.world;
    o.zoom = 1; o.pitch = 0; o.yaw = 0;
    this.toast(o.world ? '🌍 Weltansicht – ziehen zum Drehen, Mausrad zum Zoomen (V zurück)' : 'Fahransicht', 2500);
  }

  resetView() {
    const o = this.orbit;
    o.yaw = 0; o.pitch = 0; o.zoom = 1; o.world = false;
    this.toast('Kamera zurückgesetzt');
  }

  cycleCamera() {
    this.orbit.yaw = 0; this.orbit.pitch = 0; this.orbit.zoom = 1; this.orbit.world = false;
    this.camMode = (this.camMode + 1) % 3;
    this.cb.onSetting?.('camera', this.camMode);
    this.toast(['Kamera: Verfolger', 'Kamera: Nah', this.isCar ? 'Kamera: Cockpit' : 'Kamera: Helm'][this.camMode]);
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
      if (s.crashT <= 0) this.resetToTrack();
      inp.gas = 0;
    }
    const near = w.nearest(s.x, s.z, s.idx);
    s.idx = near.index; s.lateral = near.lateral;
    s.offroad = near.dist > ROAD_HALF + 1.1;
    const surfGrip = s.offroad ? 0.55 + spec.offroad * 0.45 : 1.0 - spec.offroad * 0.12;
    const grip = spec.grip * surfGrip * w.gripMul;

    // Antrieb
    s.shiftT = Math.max(0, s.shiftT - dt);
    const v = s.v;
    const throttle = s.shiftT > 0 ? 0.1 : inp.gas;
    s.throttle = throttle;
    let F = 0;
    if (v >= -0.1) F += Math.min((p.P * throttle) / Math.max(v, 2.5), grip * G * p.m * p.tractionShare);
    const offDrag = s.offroad ? (1 - spec.offroad) * 0.09 + 0.02 : 0;
    F -= Math.sign(v) * (0.5 * 1.2 * p.cda * v * v + (p.crr + offDrag) * p.m * G);
    if (throttle < 0.05) F -= Math.sign(v) * p.m * (spec.type === 'bicycle' ? 0.05 : 0.55);
    const brakeDec = inp.brake * spec.brake * Math.min(1, grip) + inp.rear * (this.isCar ? 3 : 4.2);
    let a = F / p.m;
    if (v > 0.2) a -= brakeDec;
    else if (inp.brake > 0.5 && inp.gas < 0.1 && !this.locked) a = (-(this.isCar ? 5 : 2.2) - v) * 2;
    else if (v < 0 && inp.brake < 0.5 && inp.gas < 0.1) a = -v * 3;
    if (s.offroad) {
      const cap = (55 + spec.offroad * 110) / 3.6 * (spec.type === 'bicycle' ? 0.5 : 1);
      if (s.v > cap) a = Math.min(a, -(2 + (s.v - cap) * 0.35) * (1 - spec.offroad * 0.5));
    }
    s.acc = damp(s.acc, a, 4, dt);
    s.v += a * dt;
    if (inp.brake > 0.5 && inp.gas < 0.1) s.v = Math.max(s.v, this.isCar ? -5 : -2.2);
    else if (s.v < 0 && v >= 0) s.v = 0;
    if (this.locked || Math.abs(s.v) < 1e-4) s.v = this.locked ? 0 : s.v < 0 && inp.gas > 0.1 ? 0 : s.v;

    // Gänge & Drehzahl
    const gt = p.gearTop;
    const idle = spec.classId === 'cruiser' || spec.classId === 'chopper' ? 900 : 1100;
    if (spec.gears === 1) {
      s.gear = 1;
      const target = idle + (spec.redline - idle) * clamp(0.3 + Math.abs(s.v) / p.vmax * 0.6 + throttle * 0.15, 0, 1);
      s.rpm = damp(s.rpm, target, 6, dt);
    } else {
      if (s.gear < spec.gears && s.v > gt[s.gear - 1] * 0.96) { s.gear++; s.shiftT = this.isCar ? 0.15 : 0.12; }
      else if (s.gear > 1 && s.v < gt[s.gear - 2] * 0.62) { s.gear--; s.shiftT = 0.08; }
      const ratio = clamp(Math.abs(s.v) / gt[s.gear - 1], 0, 1.02);
      let target = idle + (spec.redline - idle) * ratio;
      if (s.gear === 1 && s.v < 4) target = Math.max(target, idle + throttle * (spec.redline - idle) * 0.45);
      s.rpm = damp(s.rpm, target, 14, dt);
    }

    const vs = Math.abs(s.v);
    if (this.isCar) {
      // Auto: Lenkwinkel, begrenzt durch Grip
      const maxSteer = 0.6 / (1 + (vs * vs) / 300);
      s.steer = damp(s.steer, inp.steer * maxSteer, 8, dt);
      let yaw = (s.v * Math.tan(s.steer)) / this.model.dims.W;
      const lim = (grip * G * (inp.rear ? 0.75 : 1)) / Math.max(vs, 1);
      const slide = Math.abs(yaw) > lim;
      if (slide) yaw = Math.sign(yaw) * lim;
      if (inp.rear && vs > 8) yaw *= 1.35; // Handbremse: Heck kommt
      s.yaw = damp(s.yaw, yaw, 9, dt);
      s.heading -= s.yaw * dt;
      const lat = s.v * s.yaw;
      s.lean = damp(s.lean, clamp(-lat / G, -1.2, 1.2) * 0.06, 6, dt);
      s.pitch = damp(s.pitch, clamp(s.acc / G, -1, 1) * 0.025, 6, dt);
      s.drift = slide || (inp.rear && vs > 8);
    } else {
      const maxLeanGrip = Math.atan(grip * 1.05);
      const maxLean = Math.min(p.maxLean, maxLeanGrip) * smoothstep(0.5, 9, vs);
      s.lean = damp(s.lean, inp.steer * maxLean, p.leanRate, dt);
      const yawLean = (G * Math.tan(s.lean)) / Math.max(vs, 3);
      const lowSteer = inp.steer * 0.55 * (1 - smoothstep(2, 12, vs));
      const yawKin = (s.v * Math.tan(lowSteer)) / this.model.dims.W;
      s.heading -= (yawLean * smoothstep(0.5, 6, vs) + yawKin) * dt;
      s.steer = damp(s.steer, lowSteer + inp.steer * 0.05, 10, dt);
      // Wheelie
      // Wheelie: mit allen Zweirädern (Motorrad, E-Scooter, Fahrrad) – Shift + Gas
      const pw = spec.ps / (spec.kg + 80);
      const canWheelie = s.v > 0.8 && s.crashT <= 0;
      let torque = -6 * s.pitch - 2.6 * s.pitchV;
      if (inp.wheelie && canWheelie) {
        // Gleichgewichtspunkt ~0.5–0.75 rad; mit Gas steiler, ohne Gas kippt es langsam zurück
        const k = 0.34 + Math.min(0.22, pw * 0.6) + inp.gas * 0.12;
        torque += 9 * k + (s.pitch < 0.05 ? 4 : 0);
      }
      if (inp.brake > 0.5) torque -= 6;
      s.pitchV += torque * dt;
      s.pitch += s.pitchV * dt;
      if (s.pitch < 0) { s.pitch = 0; s.pitchV = Math.max(0, s.pitchV); }
      if (s.pitch > 0.95) { s.pitch = 0.95; s.pitchV = Math.min(0, s.pitchV); }
      s.wheelieT = s.pitch > 0.22 ? (s.wheelieT || 0) + dt : 0;
      if (s.offroad && vs > 16 && Math.abs(s.lean) > maxLeanGrip * 0.98 && spec.offroad < 0.5 && Math.random() < dt * 0.6) this.crash();
    }

    // Bewegen + Kollision
    const fx = Math.sin(s.heading), fz = Math.cos(s.heading);
    const nx = s.x + fx * s.v * dt, nz = s.z + fz * s.v * dt;
    const rad = this.isCar ? 1.1 : 0.6;
    const hit = w.collide(nx, nz, rad);
    if (hit) {
      if (Math.abs(s.v) > 9) this.crash();
      else {
        s.v *= -0.25;
        const dx = s.x - hit.x, dz = s.z - hit.z, d = Math.hypot(dx, dz) || 1;
        s.x = hit.x + (dx / d) * (hit.r + rad + 0.02);
        s.z = hit.z + (dz / d) * (hit.r + rad + 0.02);
      }
    } else { s.x = nx; s.z = nz; }
    const r = Math.hypot(s.x, s.z);
    if (r > w.worldR) { s.x *= w.worldR / r; s.z *= w.worldR / r; s.v *= 0.5; this.toast('Ende der Welt – dreh um!'); }
    this.distance += Math.abs(s.v) * dt;
    this.topSpeed = Math.max(this.topSpeed, s.v * 3.6);
  }

  crash() {
    if (this.state.crashT > 0) return;
    this.state.crashT = this.isCar ? 1.2 : 1.6;
    this.state.v *= this.isCar ? -0.15 : 0.3;
    this.audio?.crash();
    this.toast(this.isCar ? '💥 Crash! Zurück auf die Strecke …' : '💥 Sturz! Zurück auf die Strecke …', 1600);
  }

  // ---------- Wertung ----------
  _scoring(dt) {
    const s = this.state, w = this.world;
    const got = w.updateCoins(dt, this.time, s.x, s.z);
    if (got) { const c = this.addCoins(got * 10); this.audio?.coin(); this.popup(`+${c} 🪙`); }
    if (s.crashT <= 0) {
      this.distAcc += Math.abs(s.v) * dt;
      if (this.distAcc >= 100) { this.distAcc -= 100; this.addCoins(2); }
      if (s.v * 3.6 > 150) { this.speedAcc += dt * (s.v * 3.6 > 250 ? 2 : 1); if (this.speedAcc >= 1) { this.speedAcc -= 1; this.addCoins(1); } }
      if (s.pitch > 0.22) {
        this.wheelieAcc += dt;
        if (this.wheelieAcc >= 1) { this.wheelieAcc -= 1; this.popup(`Wheelie! +${this.addCoins(3)} 🪙`); }
      }
      if (this.isCar && s.drift && Math.abs(s.v) > 12) {
        this.wheelieAcc += dt;
        if (this.wheelieAcc >= 1) { this.wheelieAcc -= 1; this.popup(`Drift! +${this.addCoins(3)} 🪙`); }
      }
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
          if (t < this.lap.best) { this.lap.best = t; bonus += 250; msg += ' – Bestzeit!'; this.cb.onBestLap?.(t, this.trackId); }
          bonus = this.addCoins(bonus);
          this.toast(`🏁 ${msg}  +${bonus} 🪙`, 3000);
        }
        if (this.lap.start === null || this.lap.cps.size >= 3) { this.lap.start = this.time; this.lap.cps.clear(); }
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
    const s = this.state, cam = this.camera, o = this.orbit;
    const fx = Math.sin(s.heading), fz = Math.cos(s.heading);
    const speedK = clamp(Math.abs(s.v) / 70, 0, 1);
    // ohne Ziehen dreht die Kamera nach ein paar Sekunden zurück hinter das Fahrzeug
    o.idle += dt;
    if (!this._drag && !o.world && o.idle > 2.5 && Math.abs(s.v) > 2) {
      o.yaw = damp(o.yaw, 0, 1.6, dt); o.pitch = damp(o.pitch, 0, 1.6, dt);
    }
    if (this.keys.has('KeyQ')) { o.yaw += dt * 1.8; o.idle = 0; }
    if (this.keys.has('KeyE')) { o.yaw -= dt * 1.8; o.idle = 0; }
    const head = this.model.riderHead;
    const fog = this.scene.fog;
    if (o.world) {
      // Weltansicht: ganze Strecke von oben, frei drehbar
      if (head) head.visible = true;
      const w = this.world, r = w.flatR;
      const D = r * 1.25 * o.zoom;
      const el = clamp(0.95 + o.pitch * 0.6, 0.25, 1.5);
      const yaw = o.yaw + Math.PI * 0.25;
      cam.fov = damp(cam.fov, 55, 4, dt); cam.updateProjectionMatrix();
      cam.position.set(Math.sin(yaw) * Math.cos(el) * D, Math.sin(el) * D + 20, Math.cos(yaw) * Math.cos(el) * D);
      cam.lookAt(0, 0, 0);
      if (fog && this.baseFog) fog.density = this.baseFog * 0.15;
      const bs = D * 0.012;
      this.beacon.visible = true;
      this.beacon.scale.setScalar(bs);
      this.beacon.position.set(s.x, 3 + bs * 1.4 + Math.sin(this.time * 4) * bs * 0.3, s.z);
      this.camInit = false;
      return;
    }
    this.beacon.visible = false;
    if (fog && this.baseFog) fog.density = this.baseFog / Math.max(1, Math.sqrt(o.zoom));
    this.fov = damp(this.fov, (this.camMode === 2 ? 70 : 60) + speedK * 16, 3, dt);
    cam.fov = this.fov; cam.updateProjectionMatrix();
    if (this.camMode === 2 && head) {
      this.root.updateMatrixWorld(true);
      const p = new THREE.Vector3(0, this.isCar ? 0.02 : 0.05, this.isCar ? 0.05 : 0.1);
      head.localToWorld(p);
      cam.position.copy(p);
      cam.rotation.set(-0.08 + s.pitch * 0.8 - o.pitch * 0.8, s.heading + Math.PI + o.yaw, s.lean * (this.isCar ? 0.5 : 0.75), 'YXZ');
      head.visible = false;
      return;
    }
    if (head) head.visible = true;
    const big = this.isCar ? (this.model.dims.L || 4.5) : 0;
    const dist = this.camMode === 0 ? (this.isCar ? 4 + big : 5.6) + speedK * 1.4 : (this.isCar ? 2.5 + big * 0.75 : 3.6) + speedK * 0.6;
    const h = this.camMode === 0 ? (this.isCar ? 2.7 : 2.1) : (this.isCar ? 2.0 : 1.55);
    const lookY = (this.isCar ? 1.1 : 0.95) + s.pitch * 0.6;
    const orbiting = Math.abs(o.yaw) > 0.02 || Math.abs(o.pitch) > 0.02 || Math.abs(o.zoom - 1) > 0.02;
    if (orbiting) {
      // frei um das Fahrzeug drehen
      const D = Math.hypot(dist, h - lookY) * o.zoom;
      const el = clamp(Math.atan2(h - lookY, dist) + o.pitch, -0.12, 1.5);
      const yaw = s.heading + Math.PI + o.yaw;
      cam.position.set(s.x + Math.sin(yaw) * Math.cos(el) * D, lookY + Math.sin(el) * D, s.z + Math.cos(yaw) * Math.cos(el) * D);
      const gy = this.world.heightAt(cam.position.x, cam.position.z) + 0.6;
      if (cam.position.y < gy) cam.position.y = gy;
      cam.lookAt(s.x, lookY, s.z);
      this.camPos.copy(cam.position);
      return;
    }
    const want = new THREE.Vector3(s.x - fx * dist, h, s.z - fz * dist);
    if (!this.camInit) { this.camPos.copy(want); this.camInit = true; }
    this.camPos.x = damp(this.camPos.x, want.x, 6, dt);
    this.camPos.z = damp(this.camPos.z, want.z, 6, dt);
    this.camPos.y = damp(this.camPos.y, want.y, 4, dt);
    const dx = this.camPos.x - s.x, dz = this.camPos.z - s.z;
    const d = Math.hypot(dx, dz);
    if (d > dist * 1.3) { this.camPos.x = s.x + (dx / d) * dist * 1.3; this.camPos.z = s.z + (dz / d) * dist * 1.3; }
    cam.position.copy(this.camPos);
    const shake = (s.offroad ? 0.03 * (1 - this.spec.offroad * 0.7) * Math.min(1, Math.abs(s.v) / 15) : 0) + speedK * speedK * 0.006;
    cam.position.x += (Math.random() - 0.5) * shake;
    cam.position.y += (Math.random() - 0.5) * shake;
    cam.lookAt(s.x + fx * 2.5, lookY, s.z + fz * 2.5);
    if (!this.isCar) cam.rotateZ(s.lean * 0.18);
  }

  _visual(dt) {
    const s = this.state;
    poseRig(this.rig, s.x, s.z, s.heading, s.lean, s.pitch, s.steer, s.v, dt, s.throttle);
    if (s.offroad && Math.abs(s.v) > 2) this.root.position.y = Math.sin(this.time * 40) * 0.012 * (1 - this.spec.offroad * 0.6);
    if (s.crashT > 0 && !this.isCar) this.leanG.rotation.z = Math.sign(s.lean || 1) * Math.min(1.25, (1.6 - s.crashT) * 3);
    this.world.follow(s.x + Math.sin(s.heading) * 20, s.z + Math.cos(s.heading) * 20);
  }

  _hud(dt) {
    this._hudTick += dt;
    if (this._hudTick < 1 / 20) return;
    this._hudTick = 0;
    const s = this.state, spec = this.spec;
    const kmh = Math.abs(s.v) * 3.6;
    $('hud-speed').textContent = Math.round(kmh);
    const electric = spec.electric || spec.type === 'bicycle';
    $('hud-gear').textContent = s.v < -0.3 ? 'R' : spec.type === 'bicycle' && !spec.electric ? '🚲' : electric ? 'E' : spec.gears === 1 ? 'A' : (kmh < 2 && s.throttle < 0.05 ? 'N' : s.gear);
    const r = electric ? s.throttle : clamp(s.rpm / spec.redline, 0, 1);
    $('hud-rpm-fill').style.width = (r * 100).toFixed(1) + '%';
    $('hud-rpm-fill').classList.toggle('red', r > 0.9);
    $('hud-rpm').textContent = electric ? Math.round(s.throttle * 100) + ' %' : Math.round(s.rpm / 100) * 100 + ' U/min';
    $('hud-coins').textContent = '+' + formatCoins(this.earned);
    $('hud-lap').textContent = this.lap.start !== null ? formatTime(this.time - this.lap.start) : '--:--.---';
    $('hud-best').textContent = formatTime(this.lap.best);
    $('hud-last').textContent = formatTime(this.lap.last);
    $('hud-dist').textContent = (this.distance / 1000).toFixed(2) + ' km';
    $('hud-lean').textContent = this.isCar ? (s.drift ? 'Drift!' : '–') : Math.round(Math.abs(s.lean) * 180 / Math.PI) + '°';
    $('hud-lean-label').textContent = this.isCar ? 'Grip' : 'Schräglage';
    $('hud-surface').textContent = s.offroad ? 'Gelände' : 'Asphalt';
    $('hud-surface').classList.toggle('warn', s.offroad);
    if (this.race?.level) {
      const r = this.race;
      $('hud-pos').textContent = r.level;
      const left = r.t0 === null ? r.limit : r.finished !== null ? r.limit - r.finished : Math.max(0, r.limit - (this.time - r.t0));
      $('hud-racelap').textContent = formatTime(left).replace(/\d\d$/, '');
      $('hud-racelap').classList.toggle('warn', left < 10);
      $('hud-standings').innerHTML = `<div><span>★</span><b>${formatTime(r.limit * 0.62)}</b></div><div><span>★★</span><b>${formatTime(r.limit * 0.8)}</b></div>`;
    } else if (this.race) {
      const st = this.standings();
      const me = st.findIndex((p) => p.me);
      $('hud-pos').textContent = `${me + 1}/${st.length}`;
      $('hud-racelap').textContent = `${Math.min(this.race.laps, this.lap.count + (this.lap.start !== null ? 1 : 0))}/${this.race.laps}`;
      const list = $('hud-standings');
      list.innerHTML = st.slice(0, 8).map((p, i) => `<div class="${p.me ? 'me' : ''}"><span>${i + 1}</span><b></b>${p.fin !== null ? '🏁' : ''}</div>`).join('');
      [...list.querySelectorAll('b')].forEach((b, i) => { b.textContent = st[i].name; });
    }
    this._drawMinimap();
  }

  _buildMinimap() {
    const c = $('minimap');
    const S = c.width;
    const t = this.world.track;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < t.N; i++) { minX = Math.min(minX, t.px[i]); maxX = Math.max(maxX, t.px[i]); minZ = Math.min(minZ, t.pz[i]); maxZ = Math.max(maxZ, t.pz[i]); }
    const pad = 16;
    const sc = (S - pad * 2) / Math.max(maxX - minX, maxZ - minZ);
    this.mm = { sc, ox: pad - minX * sc + ((S - pad * 2) - (maxX - minX) * sc) / 2, oz: pad - minZ * sc + ((S - pad * 2) - (maxZ - minZ) * sc) / 2 };
    const bg = document.createElement('canvas'); bg.width = bg.height = S;
    const g = bg.getContext('2d');
    g.lineJoin = 'round';
    const path = () => { g.beginPath(); for (let i = 0; i <= t.N; i++) { const k = i % t.N; const X = t.px[k] * sc + this.mm.ox, Y = t.pz[k] * sc + this.mm.oz; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } };
    path(); g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 8; g.stroke();
    path(); g.strokeStyle = '#e8e8e8'; g.lineWidth = 4; g.stroke();
    const X0 = t.px[0] * sc + this.mm.ox, Y0 = t.pz[0] * sc + this.mm.oz;
    g.fillStyle = '#ff6a1a'; g.fillRect(X0 - 4, Y0 - 4, 8, 8);
    this.mmBg = bg;
  }

  _drawMinimap() {
    const c = $('minimap'), g = c.getContext('2d'), s = this.state, mm = this.mm;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(this.mmBg, 0, 0);
    g.fillStyle = '#f5c300';
    for (const coin of this.world.coins) if (coin.active) g.fillRect(coin.x * mm.sc + mm.ox - 1, coin.z * mm.sc + mm.oz - 1, 2, 2);
    const dot = (x, z, col) => { g.fillStyle = col; g.beginPath(); g.arc(x * mm.sc + mm.ox, z * mm.sc + mm.oz, 4, 0, 7); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1; g.stroke(); };
    for (const b of this.bots) dot(b.x, b.z, '#4da3ff');
    for (const rm of this.remotes.values()) dot(rm.x, rm.z, '#ffd34d');
    const X = s.x * mm.sc + mm.ox, Y = s.z * mm.sc + mm.oz;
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
    const steps = Math.ceil(dt / (1 / 120));
    for (let i = 0; i < steps; i++) this._physics(dt / steps);
    this._raceUpdate(dt);
    this._scoring(dt);
    this._visual(dt);
    this._bots(dt);
    this._remotes(dt);
    this._camera(dt);
    this._hud(dt);
    this.audio?.update(this.state.rpm, this.state.throttle, Math.abs(this.state.v), this.state.offroad);
  }

  render() { this.renderer.render(this.scene, this.camera); }

  resize(w, h) { this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }

  summary() {
    return { earned: this.earned, distance: this.distance, laps: this.lap.count, best: this.lap.best, topSpeed: this.topSpeed, race: this.race && this.race.place ? { place: this.race.place, total: this.standings().length } : null };
  }

  dispose() {
    removeEventListener('keydown', this._kd);
    removeEventListener('keyup', this._ku);
    removeEventListener('blur', this._blur);
    const cv = this.renderer.domElement;
    cv.removeEventListener('pointerdown', this._pd); cv.removeEventListener('wheel', this._wh);
    removeEventListener('pointermove', this._pm); removeEventListener('pointerup', this._pu); removeEventListener('pointercancel', this._pu);
    this._touchHandlers.forEach(([el, on, off]) => {
      el.removeEventListener('pointerdown', on); el.removeEventListener('pointerup', off);
      el.removeEventListener('pointerleave', off); el.removeEventListener('pointercancel', off);
      el.classList.remove('on');
    });
    clearTimeout(this._toastT);
    $('hud-countdown').textContent = '';
    this.audio?.stop();
    this.world.dispose();
  }
}
