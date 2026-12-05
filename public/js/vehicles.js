// Fahrzeug-Physik & Welt-Fahrzeuge
import * as THREE from 'three';
import { makeVehicle, VEHICLES } from './models.js';
import {
  floorAt, groundHeight, resolveCircle, ROADS_X, ROADS_Z, ROAD_W, CITY_H, special, piers, SEA_LEVEL, WORLD_HALF,
} from './layout.js';
import { mulberry32 } from './noise.js';

const tmpV = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export class Vehicle {
  constructor(G, id, type, color, x, y, z, ry, opts = {}) {
    this.G = G;
    this.id = id;
    this.type = type;
    this.color = color;
    this.def = VEHICLES[type];
    this.kind = this.def.kind;
    this.info = makeVehicle(type, color);
    this.mesh = this.info.group;
    this.pos = new THREE.Vector3(x, y, z);
    this.heading = ry;
    this.speed = 0;
    this.vel = new THREE.Vector3(); // Heli
    this.vy = 0;
    this.steer = 0;
    this.pitch = 0;
    this.roll = 0;
    this.rotorSpeed = 0;
    this.owner = opts.owner || null;
    this.police = !!this.def.police;
    this.npc = !!opts.npc; // KI-Verkehr (lokal)
    this.registered = !!opts.registered;
    this.localDriver = false;
    this.remoteDriver = null;
    this.target = null; // für Remote-Interpolation
    this.sirenOn = false;
    this.lightsOn = false;
    this.wheelRot = 0;
    this.sinking = 0;
    if (this.kind === 'car' || this.kind === 'scooter') this.pos.y = floorAt(x, z, y + 1);
    if (this.kind === 'boat') this.pos.y = SEA_LEVEL;
    G.scene.add(this.mesh);
    this.syncMesh();
  }

  get forward() {
    return tmpV.set(Math.sin(this.heading), 0, Math.cos(this.heading));
  }

  remove() {
    this.mesh.removeFromParent();
  }

  syncMesh() {
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.set(0, 0, 0);
    this.mesh.rotation.order = 'YXZ';
    this.mesh.rotation.y = this.heading;
    this.mesh.rotation.x = -this.pitch;
    this.mesh.rotation.z = this.roll;
  }

  // ------------------------------------------------------------
  //  Physik für lokalen Fahrer
  // ------------------------------------------------------------
  drive(dt, inp) {
    if (this.kind === 'heli') return this.driveHeli(dt, inp);
    if (this.kind === 'boat') return this.driveBoat(dt, inp);
    const d = this.def;
    const thr = inp.throttle !== undefined ? inp.throttle : (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
    this.braking = thr < 0 && this.speed > 0.5;
    if (thr > 0) this.speed += (this.speed < 0 ? d.accel * 2.5 : d.accel * (1 - Math.max(0, this.speed) / d.speed * 0.6)) * dt;
    else if (thr < 0) this.speed -= (this.speed > 0.5 ? d.accel * 2.2 : d.accel * 0.6) * dt;
    else this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), (1.5 + Math.abs(this.speed) * 0.08) * dt);
    if (inp.brake) this.speed -= Math.sign(this.speed) * Math.min(Math.abs(this.speed), 22 * dt);
    this.speed = Math.max(-d.speed * 0.3, Math.min((inp.maxSpeed || d.speed) * (this.localDriver && this.G.boost ? 1.15 : 1), this.speed));
    if (this.sinking > 0) this.speed *= 0.9;

    const maxSteer = this.kind === 'scooter' ? 0.6 : 0.55;
    const target = inp.steer !== undefined ? inp.steer : ((inp.l ? 1 : 0) - (inp.r ? 1 : 0)) * maxSteer / (1 + Math.abs(this.speed) * 0.035);
    this.steer += (target - this.steer) * Math.min(1, dt * 6);
    const wb = this.kind === 'scooter' ? 1 : (d.len || 4) * 0.6;
    let yawRate = (this.speed * Math.tan(this.steer)) / wb;
    if (inp.brake && Math.abs(this.speed) > 8) yawRate *= 1.5; // Drift
    this.heading += yawRate * dt;

    const f = this.forward;
    const nx = this.pos.x + f.x * this.speed * dt;
    const nz = this.pos.z + f.z * this.speed * dt;
    const gy = floorAt(nx, nz, this.pos.y + 1.2);
    // zu steil?
    if (gy - this.pos.y > 1.2 && this.vy >= 0) {
      this.speed *= -0.2;
    } else {
      this.pos.x = nx;
      this.pos.z = nz;
    }
    // Kollision Gebäude
    const r = this.kind === 'scooter' ? 0.4 : (d.wid || 1.8) * 0.55;
    const pts = this.kind === 'scooter' ? [0] : [-(d.len || 4) * 0.32, 0, (d.len || 4) * 0.32];
    for (const o of pts) {
      const cx = this.pos.x + f.x * o, cz = this.pos.z + f.z * o;
      const res = resolveCircle(cx, cz, this.pos.y, r, 1.5);
      if (res) {
        this.pos.x += res[0] - cx;
        this.pos.z += res[1] - cz;
        if (Math.abs(this.speed) > 6) this.G.onCrash && this.G.onCrash(this, Math.abs(this.speed));
        this.speed *= 0.55;
      }
    }
    this.collideVehicles();
    this.groundFollow(dt);
    this.clampWorld();
    this.animateParts(dt);
  }

  groundFollow(dt) {
    const gy = floorAt(this.pos.x, this.pos.z, this.pos.y + 1.2);
    if (this.pos.y > gy + 0.05) {
      this.vy -= 22 * dt;
      this.pos.y += this.vy * dt;
      if (this.pos.y < gy) {
        this.pos.y = gy;
        this.vy = 0;
      }
    } else {
      this.vy = 0;
      this.pos.y = gy;
    }
    // Neigung am Gelände
    const f = this.forward;
    const L = this.kind === 'scooter' ? 0.6 : (this.def.len || 4) / 2;
    const W = this.kind === 'scooter' ? 0.3 : (this.def.wid || 1.8) / 2;
    const hf = floorAt(this.pos.x + f.x * L, this.pos.z + f.z * L, this.pos.y + 1.2);
    const hb = floorAt(this.pos.x - f.x * L, this.pos.z - f.z * L, this.pos.y + 1.2);
    const rx = -f.z, rz = f.x;
    const hl = floorAt(this.pos.x - rx * W, this.pos.z - rz * W, this.pos.y + 1.2);
    const hr = floorAt(this.pos.x + rx * W, this.pos.z + rz * W, this.pos.y + 1.2);
    const tp = Math.atan2(hf - hb, L * 2);
    let tr = Math.atan2(hl - hr, W * 2);
    if (this.kind === 'scooter') tr = -this.steer * Math.min(1, Math.abs(this.speed) / 6) * 0.5;
    if (this.vy === 0) {
      this.pitch += (tp - this.pitch) * Math.min(1, dt * 10);
      this.roll += (tr - this.roll) * Math.min(1, dt * 10);
    }
    // Wasser -> Auto säuft ab
    if (groundHeight(this.pos.x, this.pos.z) < -1.0 && this.pos.y < SEA_LEVEL - 0.5) {
      this.sinking += dt;
    } else this.sinking = 0;
  }

  collideVehicles() {
    const me = this;
    for (const v of this.G.vehicleList()) {
      if (v === me || v.kind === 'heli' && v.pos.y - me.pos.y > 2) continue;
      const dx = v.pos.x - me.pos.x, dz = v.pos.z - me.pos.z;
      const rr = (v.def.radius + me.def.radius) * 0.62;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-4 && Math.abs(v.pos.y - me.pos.y) < 2) {
        const d = Math.sqrt(d2), push = (rr - d) / d;
        const heavy = v.localDriver || v.remoteDriver ? 0 : 0.6;
        me.pos.x -= dx * push * (1 - heavy);
        me.pos.z -= dz * push * (1 - heavy);
        if (heavy) {
          v.pos.x += dx * push * heavy;
          v.pos.z += dz * push * heavy;
          v.speed = me.speed * 0.4;
          v.heading += (Math.random() - 0.5) * 0.2;
          v.moved = true;
        }
        if (Math.abs(me.speed) > 6) this.G.onCrash && this.G.onCrash(me, Math.abs(me.speed), v);
        me.speed *= 0.6;
      }
    }
  }

  clampWorld() {
    const L = WORLD_HALF - 50;
    this.pos.x = Math.max(-L, Math.min(L, this.pos.x));
    this.pos.z = Math.max(-L, Math.min(L, this.pos.z));
  }

  driveBoat(dt, inp) {
    const d = this.def;
    const thr = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
    if (thr > 0) this.speed += d.accel * dt;
    else if (thr < 0) this.speed -= d.accel * 0.8 * dt;
    this.speed -= this.speed * 0.25 * dt;
    this.speed = Math.max(-d.speed * 0.3, Math.min(d.speed, this.speed));
    const st = ((inp.l ? 1 : 0) - (inp.r ? 1 : 0));
    this.steer += (st - this.steer) * Math.min(1, dt * 3);
    this.heading += this.steer * dt * (0.25 + Math.min(1, Math.abs(this.speed) / 8)) * (this.type === 'yacht' ? 0.35 : this.type === 'jetski' ? 1.3 : 0.8) * Math.sign(this.speed || 1);
    const f = this.forward;
    const nx = this.pos.x + f.x * this.speed * dt, nz = this.pos.z + f.z * this.speed * dt;
    const L = this.type === 'yacht' ? 11 : this.type === 'speedboot' ? 3.5 : 1.5;
    const bow = groundHeight(nx + f.x * L * Math.sign(this.speed || 1), nz + f.z * L * Math.sign(this.speed || 1));
    const draft = this.type === 'yacht' ? -2 : -0.4;
    let blocked = bow > draft;
    for (const p of piers) if (nx > p.x0 - 1 && nx < p.x1 + 1 && nz > p.z0 && nz < p.z1) blocked = true;
    if (resolveCircle(nx, nz, this.pos.y, this.def.radius * 0.5, 2)) blocked = true;
    if (!blocked) {
      this.pos.x = nx;
      this.pos.z = nz;
    } else this.speed *= -0.3;
    this.collideVehicles();
    this.floatOnWater(dt);
    this.clampWorld();
  }

  floatOnWater(dt) {
    const env = this.G.env;
    const wy = env.waveHeight(this.pos.x, this.pos.z);
    const f = this.forward;
    const s = this.type === 'yacht' ? 6 : 2;
    const wf = env.waveHeight(this.pos.x + f.x * s, this.pos.z + f.z * s);
    const wb = env.waveHeight(this.pos.x - f.x * s, this.pos.z - f.z * s);
    this.pos.y += (wy - this.pos.y) * Math.min(1, dt * 5);
    const planing = Math.min(1, Math.abs(this.speed) / 15) * (this.type === 'yacht' ? 0.02 : 0.12);
    this.pitch += (Math.atan2(wf - wb, s * 2) + planing - this.pitch) * Math.min(1, dt * 4);
    this.roll += (-this.steer * Math.min(1, Math.abs(this.speed) / 10) * 0.25 - this.roll) * Math.min(1, dt * 3);
  }

  driveHeli(dt, inp) {
    const up = inp.jump ? 1 : 0, down = inp.sprint || inp.down ? 1 : 0;
    this.rotorSpeed = Math.min(1, this.rotorSpeed + dt * 0.5);
    const lift = this.rotorSpeed >= 1;
    const fwd = (inp.f ? 1 : 0) - (inp.b ? 1 : 0);
    const yaw = (inp.l ? 1 : 0) - (inp.r ? 1 : 0);
    this.heading += yaw * dt * 1.4;
    const f = this.forward;
    const tgtPitch = fwd * 0.25;
    this.pitch += (-tgtPitch - this.pitch) * Math.min(1, dt * 3);
    this.roll += (-yaw * 0.15 - this.roll) * Math.min(1, dt * 3);
    if (lift) {
      this.vel.x += f.x * fwd * this.def.accel * dt;
      this.vel.z += f.z * fwd * this.def.accel * dt;
      this.vel.y += (up - down) * 14 * dt;
    }
    this.vel.y -= this.vel.y * 1.5 * dt;
    this.vel.x -= this.vel.x * 0.5 * dt;
    this.vel.z -= this.vel.z * 0.5 * dt;
    const hs = Math.hypot(this.vel.x, this.vel.z);
    if (hs > this.def.speed) {
      this.vel.x *= this.def.speed / hs;
      this.vel.z *= this.def.speed / hs;
    }
    if (!lift) this.vel.y -= 9 * dt;
    this.pos.addScaledVector(this.vel, dt);
    const gy = Math.max(floorAt(this.pos.x, this.pos.z, this.pos.y + 0.5), SEA_LEVEL);
    if (this.pos.y < gy) {
      this.pos.y = gy;
      if (this.vel.y < -8) this.G.onCrash && this.G.onCrash(this, -this.vel.y);
      this.vel.y = Math.max(0, this.vel.y);
      this.vel.x *= 0.9;
      this.vel.z *= 0.9;
    }
    if (this.pos.y > 900) this.pos.y = 900;
    const res = resolveCircle(this.pos.x, this.pos.z, this.pos.y, 3, 3);
    if (res) {
      this.pos.x = res[0];
      this.pos.z = res[1];
      this.vel.multiplyScalar(0.3);
    }
    this.speed = Math.hypot(this.vel.x, this.vel.z, this.vel.y);
    this.clampWorld();
    this.animateParts(dt);
  }

  // Leerlauf (geparkt / NPC)
  idle(dt) {
    if (this.kind === 'boat') {
      this.speed *= 1 - dt;
      this.floatOnWater(dt);
      return;
    }
    if (this.kind === 'heli') {
      this.rotorSpeed = Math.max(0, this.rotorSpeed - dt * 0.3);
      const gy = Math.max(floorAt(this.pos.x, this.pos.z, this.pos.y + 0.5), SEA_LEVEL);
      if (this.pos.y > gy) this.pos.y = Math.max(gy, this.pos.y - 9 * dt);
      this.pitch *= 0.95;
      this.roll *= 0.95;
      this.animateParts(dt);
      return;
    }
    if (Math.abs(this.speed) > 0.05 || this.moved) {
      this.moved = false;
      const f = this.forward;
      this.pos.x += f.x * this.speed * dt;
      this.pos.z += f.z * this.speed * dt;
      this.speed *= 1 - dt * 2;
      const res = resolveCircle(this.pos.x, this.pos.z, this.pos.y, (this.def.wid || 1) * 0.5, 1.5);
      if (res) {
        this.pos.x = res[0];
        this.pos.z = res[1];
      }
      this.groundFollow(dt);
    }
  }

  animateParts(dt) {
    const r = this.kind === 'scooter' ? 0.13 : 0.34;
    this.wheelRot += (this.speed * dt) / r;
    for (const w of this.info.wheels) w.rotation.x = this.wheelRot;
    for (const fw of this.info.frontWheels) fw.rotation.y = this.steer * (this.kind === 'scooter' ? 1 : 1);
    if (this.info.rotor) {
      this.info.rotor.rotation.y += this.rotorSpeed * dt * 30;
      this.info.tailRotor.rotation.x += this.rotorSpeed * dt * 40;
    }
  }

  // Netzwerk-Pose
  setTarget(x, y, z, ry, speed) {
    if (!this.target) this.target = { x, y, z, ry, speed };
    Object.assign(this.target, { x, y, z, ry, speed });
  }

  update(dt, night) {
    if (this.remoteDriver && this.target) {
      const k = Math.min(1, dt * 10);
      const t = this.target;
      if (this.pos.distanceTo(tmpV.set(t.x, t.y, t.z)) > 30) this.pos.set(t.x, t.y, t.z);
      this.pos.x += (t.x - this.pos.x) * k;
      this.pos.y += (t.y - this.pos.y) * k;
      this.pos.z += (t.z - this.pos.z) * k;
      let dh = t.ry - this.heading;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      this.heading += dh * k;
      this.speed = t.speed || 0;
      if (this.kind === 'boat') this.floatOnWater(dt);
      else if (this.kind !== 'heli') {
        const f = this.forward;
        const L = (this.def.len || 1.2) / 2;
        const hf = floorAt(this.pos.x + f.x * L, this.pos.z + f.z * L, this.pos.y + 1.2);
        const hb = floorAt(this.pos.x - f.x * L, this.pos.z - f.z * L, this.pos.y + 1.2);
        this.pitch = Math.atan2(hf - hb, L * 2);
      } else this.rotorSpeed = 1;
      this.animateParts(dt);
    } else if (!this.localDriver) {
      this.idle(dt);
    }
    // Lichter
    const driven = this.localDriver || this.remoteDriver || this.npc;
    this.info.headMat.emissiveIntensity = driven ? 0.4 + night * 4 : 0.05;
    this.info.tailMat.emissiveIntensity = driven ? 0.3 + night * 2 + (this.braking ? 2 : 0) : 0.05;
    if (this.info.siren.length) {
      const on = this.sirenOn;
      const ph = Math.floor(performance.now() / 160) % 2;
      this.info.siren[0].emissiveIntensity = on && ph ? 6 : 0;
      this.info.siren[1].emissiveIntensity = on && !ph ? 6 : 0;
    }
    this.syncMesh();
  }

  seatWorld(out) {
    const s = this.def.seat;
    out.set(s[0], s[1], s[2]).applyEuler(this.mesh.rotation).add(this.pos);
    if (this.kind === 'car') out.y -= 0.5; // Hüftposition anpassen
    return out;
  }
}

// ------------------------------------------------------------
//  Startfahrzeuge der Welt (deterministisch -> für alle gleich)
// ------------------------------------------------------------
export function worldVehicleSpawns() {
  const r = mulberry32(555);
  const list = [];
  let n = 0;
  const add = (type, color, x, z, ry) => list.push({ id: 'w' + n++, type, color, x, y: CITY_H, z, ry });
  const carTypes = ['kleinwagen', 'kleinwagen', 'limousine', 'limousine', 'suv', 'taxi', 'sportwagen'];
  const colors = [0xc0392b, 0x2c3e50, 0xecf0f1, 0x2980b9, 0x16a085, 0x8e44ad, 0xf39c12, 0x111111, 0x7f8c8d, 0xd35400, 0x27ae60];
  // Am Straßenrand parken
  for (const x of ROADS_X)
    for (let j = 0; j < ROADS_Z.length - 1; j++) {
      if (r() < 0.45) continue;
      const z = ROADS_Z[j] + 25 + r() * 50;
      const side = r() < 0.5 ? 1 : -1;
      const t = carTypes[Math.floor(r() * carTypes.length)];
      add(t, t === 'taxi' ? 0xffcc00 : colors[Math.floor(r() * colors.length)], x + side * 5.6, z, side > 0 ? Math.PI : 0);
    }
  for (const z of ROADS_Z)
    for (let i = 0; i < ROADS_X.length - 1; i++) {
      if (r() < 0.55) continue;
      const x = ROADS_X[i] + 25 + r() * 50;
      const side = r() < 0.5 ? 1 : -1;
      const t = carTypes[Math.floor(r() * carTypes.length)];
      add(t, t === 'taxi' ? 0xffcc00 : colors[Math.floor(r() * colors.length)], x, z + side * 5.6, side > 0 ? -Math.PI / 2 : Math.PI / 2);
    }
  // Polizeiparkplatz
  const pol = special('police');
  for (let i = 0; i < 4; i++) add('polizei', 0xf4f4f4, pol.x - 10 + i * 6.5, pol.z - pol.d / 2 - 12, Math.PI);
  // Autohaus Vorführwagen draußen
  const ah = special('autohaus');
  add('sportwagen', 0xffd400, ah.x - 18, ah.z - ah.d / 2 - 10, 0.6);
  add('supersport', 0x00c853, ah.x + 18, ah.z - ah.d / 2 - 10, -0.6);
  // Segway-Scooter-Stationen
  const scooterSpots = [
    [40, 12], [70, 12], [-60, 38], [-140, 118], [45, 285], [55, 286], [130, 314], [-250, 90.5], [-30, -90.5], [250, 120], [-120, 290.5], [180, 9.5], [9.5, 180],
  ];
  scooterSpots.forEach(([x, z], i) => {
    for (let k = 0; k < 2; k++) add(i % 3 === 0 ? 'scootermax' : 'scooter', [0x2a2c30, 0x1e88e5, 0xffc107, 0xe53935][(i + k) % 4], x + k * 0.9, z, Math.PI / 2);
  });
  // Boote an den Stegen
  for (const p of piers) {
    const cx = (p.x0 + p.x1) / 2;
    add('speedboot', colors[Math.floor(r() * colors.length)], cx - 6, p.z0 + 22, 0);
    add('jetski', [0xff1744, 0x00e5ff, 0xffea00][Math.floor(r() * 3)], cx + 5, p.z0 + 15, 0);
    add('jetski', [0xff1744, 0x00e5ff, 0xffea00][Math.floor(r() * 3)], cx + 5, p.z0 + 35, 0);
  }
  add('yacht', 0x0d47a1, 300, 420, 0);
  // Helis
  add('heli', 0xd32f2f, -230, 232, 0.4);
  add('heli', 0x1565c0, -232, 262, -0.4);
  // Ein paar Autos auf der Bergstraße / Aussichtspunkt
  add('suv', 0x4e342e, 60, -850, 1);
  add('scootermax', 0x2a2c30, 80, -880, 0);
  return list;
}

export const SHOP_SPAWN = {
  car: () => { const a = special('autohaus'); return { x: a.x, z: a.z - a.d / 2 - 14, ry: Math.PI }; },
  scooter: () => { const a = special('autohaus'); return { x: a.x - 8, z: a.z - a.d / 2 - 6, ry: Math.PI }; },
  boat: () => ({ x: 150, z: 375, ry: 0 }),
  heli: () => ({ x: -230, z: 232, ry: 0 }),
};
