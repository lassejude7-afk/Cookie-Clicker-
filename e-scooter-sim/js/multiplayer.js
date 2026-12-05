// Mehrspieler über die "room"-Funktion der Claude-Artifact-Seite.
// Jeder Spieler teilt seinen Zustand als "presence"; alle anderen werden als Fahrer angezeigt.
// Ohne Verbindung (z. B. lokal geöffnet) läuft das Spiel einfach als Einzelspieler.
import * as THREE from 'three';
import { Human } from './human.js';
import { SCOOTERS, buildScooter } from './scooters.js';

const num = (v, d = 0, lim = 1e6) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(-lim, Math.min(lim, v)) : d);
const str = (v, max = 16) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f-\u009f​-‏‪-‮⁠-⁤﻿]/g, '').slice(0, max) : '');

function nameSprite(name, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(0,0,0,0.55)';
  g.beginPath(); g.roundRect(4, 8, 248, 48, 24); g.fill();
  g.fillStyle = color; g.beginPath(); g.arc(32, 32, 10, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.font = 'bold 28px Arial'; g.textBaseline = 'middle';
  g.fillText(name || 'Spieler', 52, 33, 190);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
  s.scale.set(1.6, 0.4, 1); s.renderOrder = 10;
  return s;
}

// Fahrer + Scooter wie beim eigenen Spieler (gleiche Gruppen-Struktur)
export function createRig(specId, look) {
  const rig = { root: new THREE.Group(), leanG: new THREE.Group(), pitchPivot: new THREE.Group(), body: new THREE.Group() };
  rig.root.add(rig.leanG); rig.leanG.add(rig.pitchPivot); rig.pitchPivot.add(rig.body);
  rig.human = new Human(look);
  rig.body.add(rig.human.group);
  setRigScooter(rig, specId);
  return rig;
}
export function setRigScooter(rig, specId) {
  if (rig.scooter) rig.body.remove(rig.scooter.group);
  rig.spec = SCOOTERS.find(s => s.id === specId) || SCOOTERS[0];
  rig.scooter = buildScooter(rig.spec);
  rig.body.add(rig.scooter.group);
  rig.pitchPivot.position.z = -rig.spec.wheelbase / 2;
  rig.body.position.z = rig.spec.wheelbase / 2;
}
const gL = new THREE.Vector3(), gR = new THREE.Vector3();
export function poseRig(rig, st, dt) {
  rig.root.position.set(st.x, st.y, st.z);
  rig.root.rotation.y = st.yaw;
  rig.leanG.rotation.z = st.lean;
  rig.pitchPivot.rotation.x = -(st.gp + st.pitch);
  rig.scooter.steer.rotation.y = -st.steer * 1.2;
  const spin = st.speed * dt / rig.spec.wheelR;
  rig.scooter.rearWheel.rotation.x += spin; rig.scooter.frontWheel.rotation.x += spin;
  rig.root.updateMatrixWorld(true);
  rig.scooter.grips.L.getWorldPosition(gL); rig.body.worldToLocal(gL);
  rig.scooter.grips.R.getWorldPosition(gR); rig.body.worldToLocal(gR);
  rig.human.poseRiding({ L: gL, R: gR }, rig.scooter.deckTop, rig.scooter.deckCenterZ, {
    crouch: 0.04 + Math.min(0.1, Math.abs(st.speed) * 0.004) + (st.air ? 0.12 : 0), pitch: st.pitch,
  });
}

export class Multiplayer {
  constructor(scene) {
    this.scene = scene;
    this.room = null;
    this.remotes = new Map(); // peer -> remote
    this.online = false;
    this.lastSend = 0;
    this.onListChange = () => {};
    this.init();
  }

  async init() {
    try {
      if (!window.claude || typeof window.claude.use !== 'function') return;
      const room = await window.claude.use('room');
      if (!room) return;
      this.room = room;
      room.onConnection((c) => { this.online = c; this.onListChange(); }, () => { this.online = false; this.onListChange(); });
      room.onPeers((ch) => this.handlePeers(ch), () => {});
    } catch { /* Einzelspieler */ }
  }

  // Eigenen Zustand senden (max. ~15x pro Sekunde)
  send(state, now) {
    if (!this.room || now - this.lastSend < 66) return;
    this.lastSend = now;
    const r = (v, k = 100) => Math.round(v * k) / k;
    this.room.presence({
      p: {
        x: r(state.x), y: r(state.y), z: r(state.z), yaw: r(state.yaw, 1000), lean: r(state.lean, 1000),
        pitch: r(state.pitch, 1000), gp: r(state.gp, 1000), steer: r(state.steer, 1000), v: r(state.speed),
        s: state.scooter, n: state.name, c: state.color, m: Math.round(state.money), air: state.air ? 1 : 0, cr: state.crash ? 1 : 0,
      },
    }).catch(() => {});
  }

  handlePeers(ch) {
    for (const peer of ch.left) this.removeRemote(peer.peer);
    for (const peer of [...ch.joined, ...ch.updated]) {
      if (peer.sameTab) continue;
      const p = peer.presence && peer.presence.p;
      if (!p || typeof p !== 'object') continue;
      let rem = this.remotes.get(peer.peer);
      const color = /^#[0-9a-f]{6}$/i.test(str(p.c, 7)) ? str(p.c, 7) : '#ffd23d';
      const name = str(p.n, 16) || 'Spieler';
      const scooterId = SCOOTERS.some(s => s.id === p.s) ? p.s : SCOOTERS[0].id;
      if (!rem) {
        if (this.remotes.size >= 30) continue;
        const rig = createRig(scooterId, { skin: 0xe0ac87, hair: 0x2b1b10, shirt: new THREE.Color(color).getHex(), pants: 0x2c3e5c, shoes: 0xf0f0f0, helmet: new THREE.Color(color).multiplyScalar(0.6).getHex(), female: false });
        rem = { rig, state: null, target: null, name: '', color: '', label: null, scooterId };
        this.scene.add(rig.root);
        this.remotes.set(peer.peer, rem);
      }
      if (rem.scooterId !== scooterId) { setRigScooter(rem.rig, scooterId); rem.scooterId = scooterId; }
      if (rem.name !== name || rem.color !== color) {
        if (rem.label) { rem.rig.root.remove(rem.label); rem.label.material.map.dispose(); }
        rem.label = nameSprite(name, color); rem.label.position.y = 2.25;
        rem.rig.root.add(rem.label);
        rem.name = name; rem.color = color;
      }
      rem.target = {
        x: num(p.x), y: num(p.y, 0, 50), z: num(p.z), yaw: num(p.yaw), lean: num(p.lean, 0, 2), pitch: num(p.pitch, 0, 2),
        gp: num(p.gp, 0, 2), steer: num(p.steer, 0, 1), speed: num(p.v, 0, 60), air: !!p.air, crash: !!p.cr,
        money: num(p.m, 0, 1e12),
      };
      if (!rem.state) rem.state = { ...rem.target };
    }
    this.onListChange();
  }

  removeRemote(peerId) {
    const rem = this.remotes.get(peerId);
    if (!rem) return;
    this.scene.remove(rem.rig.root);
    this.remotes.delete(peerId);
  }

  update(dt) {
    const k = 1 - Math.exp(-dt * 10);
    for (const rem of this.remotes.values()) {
      const s = rem.state, t = rem.target;
      if (!s || !t) continue;
      // Vorhersage entlang der Fahrtrichtung, dann sanft angleichen
      t.x += Math.sin(t.yaw) * t.speed * dt; t.z += Math.cos(t.yaw) * t.speed * dt;
      for (const key of ['x', 'y', 'z', 'lean', 'pitch', 'gp', 'steer', 'speed']) s[key] += (t[key] - s[key]) * k;
      let dy = t.yaw - s.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
      s.yaw += dy * k; s.air = t.air;
      if (t.crash) s.lean += (1.4 - s.lean) * k;
      poseRig(rem.rig, s, dt);
    }
  }

  list() {
    return [...this.remotes.values()].map(r => ({ name: r.name, color: r.color, money: r.target ? r.target.money : 0, x: r.state?.x ?? 0, z: r.state?.z ?? 0 }));
  }
}
