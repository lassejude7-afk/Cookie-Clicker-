// Fußgänger, Straßenverkehr, Polizei-Verfolgung
import * as THREE from 'three';
import { Human, SKINS, HAIRS } from './models.js';
import { Vehicle } from './vehicles.js';
import { blocks, ROADS_X, ROADS_Z, CITY_H, resolveCircle, floorAt } from './layout.js';

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function randomOutfit() {
  return {
    skin: pick(SKINS),
    hair: pick(HAIRS),
    shirt: new THREE.Color().setHSL(Math.random(), rand(0.3, 0.8), rand(0.3, 0.6)).getHex(),
    pants: pick([0x1f2a44, 0x2b2b2b, 0x5d4037, 0x3e4a3d, 0x8d8d8d, 0x0d47a1]),
    shoes: pick([0x111111, 0xffffff, 0x6d4c41]),
    hat: Math.random() < 0.15 ? 'cap' : 'none',
  };
}

// ------------------------------------------------------------
//  Fußgänger
// ------------------------------------------------------------
class Pedestrian {
  constructor(G, path) {
    this.G = G;
    this.human = new Human(randomOutfit());
    this.path = path; // {pts:[[x,z]...], len}
    this.s = Math.random() * path.len;
    this.dir = Math.random() < 0.5 ? 1 : -1;
    this.speed = rand(1.1, 1.6);
    this.state = 'walk';
    this.timer = 0;
    this.pos = new THREE.Vector3();
    this.ry = 0;
    this.fleeFrom = new THREE.Vector3();
    this.money = Math.floor(rand(5, 80));
    this.placeOnPath();
    G.scene.add(this.human.root);
  }
  pathPoint(s) {
    const P = this.path.pts;
    s = ((s % this.path.len) + this.path.len) % this.path.len;
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (s <= l) return [a[0] + ((b[0] - a[0]) * s) / l, a[1] + ((b[1] - a[1]) * s) / l];
      s -= l;
    }
    return P[0];
  }
  nearestS() {
    let best = 0, bd = 1e9;
    for (let s = 0; s < this.path.len; s += 2) {
      const p = this.pathPoint(s);
      const d = Math.hypot(p[0] - this.pos.x, p[1] - this.pos.z);
      if (d < bd) { bd = d; best = s; }
    }
    return best;
  }
  placeOnPath() {
    const p = this.pathPoint(this.s);
    this.pos.set(p[0], CITY_H + 0.15, p[1]);
  }
  flee(from, t = 6) {
    if (this.state === 'down') return;
    this.state = 'flee';
    this.timer = t;
    this.fleeFrom.copy(from);
  }
  update(dt) {
    const h = this.human;
    if (this.state === 'down') {
      this.timer -= dt;
      h.animate(dt, 0, 'lie');
      if (this.timer <= 0) {
        this.state = 'flee';
        this.timer = 4;
        h.body.position.y = 0;
        h.body.rotation.x = 0;
      }
    } else if (this.state === 'flee') {
      this.timer -= dt;
      const dx = this.pos.x - this.fleeFrom.x, dz = this.pos.z - this.fleeFrom.z;
      const d = Math.hypot(dx, dz) || 1;
      this.ry = Math.atan2(dx, dz);
      this.pos.x += (dx / d) * 5.5 * dt;
      this.pos.z += (dz / d) * 5.5 * dt;
      const r = resolveCircle(this.pos.x, this.pos.z, this.pos.y, 0.35);
      if (r) {
        this.pos.x = r[0];
        this.pos.z = r[1];
        this.fleeFrom.x += (Math.random() - 0.5) * 10;
      }
      this.pos.y = floorAt(this.pos.x, this.pos.z, this.pos.y + 0.5);
      h.animate(dt, 6, 'walk');
      if (this.timer <= 0) {
        this.state = 'return';
        this.s = this.nearestS();
      }
    } else {
      // laufen
      let tx, tz;
      if (this.state === 'return') {
        [tx, tz] = this.pathPoint(this.s);
        if (Math.hypot(tx - this.pos.x, tz - this.pos.z) < 1) this.state = 'walk';
      } else {
        this.s += this.dir * this.speed * dt;
        [tx, tz] = this.pathPoint(this.s + this.dir * 1.5);
      }
      const dx = tx - this.pos.x, dz = tz - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.01) {
        const step = Math.min(d, this.speed * dt * (this.state === 'return' ? 1.5 : 1.05));
        this.pos.x += (dx / d) * step;
        this.pos.z += (dz / d) * step;
        const want = Math.atan2(dx, dz);
        this.ry += wrap(want - this.ry) * Math.min(1, dt * 6);
      }
      this.pos.y = CITY_H + 0.15;
      h.animate(dt, this.speed, 'walk');
    }
    h.root.position.copy(this.pos);
    h.root.rotation.y = this.ry;
  }
}

// ------------------------------------------------------------
//  Verkehr
// ------------------------------------------------------------
const NODES = [];
for (let i = 0; i < ROADS_X.length; i++) for (let j = 0; j < ROADS_Z.length; j++) NODES.push({ i, j, x: ROADS_X[i], z: ROADS_Z[j] });
const node = (i, j) => NODES.find((n) => n.i === i && n.j === j);
function neighbors(n) {
  const out = [];
  for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const m = node(n.i + di, n.j + dj);
    if (m) out.push(m);
  }
  return out;
}
const LANE = 3.3;

class TrafficCar {
  constructor(G, veh, from, to) {
    this.G = G;
    this.v = veh;
    this.from = from;
    this.to = to;
    this.stuck = 0;
    this.reverse = 0;
    this.driver = new Human(randomOutfit());
    this.driver.animate(1, 0, 'sit');
    veh.mesh.add(this.driver.root);
    const s = veh.def.seat;
    this.driver.root.position.set(s[0], s[1] - 0.5, s[2]);
  }
  laneTarget() {
    const dx = this.to.x - this.from.x, dz = this.to.z - this.from.z;
    const l = Math.hypot(dx, dz);
    // rechte Seite: right = (-f.z, f.x)
    const fx = dx / l, fz = dz / l;
    return [this.to.x - fz * LANE - fx * 4, this.to.z + fx * LANE - fz * 4];
  }
  update(dt) {
    const v = this.v;
    let [tx, tz] = this.laneTarget();
    const dx = tx - v.pos.x, dz = tz - v.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 6) {
      const opts = neighbors(this.to).filter((n) => n !== this.from);
      const next = pick(opts.length ? opts : [this.from]);
      this.from = this.to;
      this.to = next;
    }
    const want = Math.atan2(dx, dz);
    const diff = wrap(want - v.heading);
    let throttle = 1;
    let maxSpeed = dist < 25 ? 8 : 14;
    if (Math.abs(diff) > 0.5) maxSpeed = 6;
    if (this.maxOverride) maxSpeed = Math.abs(diff) > 0.5 ? 12 : this.maxOverride;
    // Hindernis voraus?
    const f = v.forward;
    const check = (px, pz, rad) => {
      const ox = px - v.pos.x, oz = pz - v.pos.z;
      const along = ox * f.x + oz * f.z;
      const side = Math.abs(ox * -f.z + oz * f.x);
      return along > 0 && along < 11 + v.speed * 0.6 && side < rad;
    };
    let blocked = false;
    const G = this.G;
    if (!this.maxOverride && check(G.player.pos.x, G.player.pos.z, 2.2)) blocked = true;
    for (const o of G.vehicleList()) if (o !== v && check(o.pos.x, o.pos.z, 2.2)) blocked = true;
    if (blocked) {
      throttle = v.speed > 0.5 ? -1 : 0;
      this.honk = (this.honk || 0) + dt;
      if (this.honk > 4) {
        this.honk = 0;
        if (v.pos.distanceTo(G.player.pos) < 30) G.audio && G.audio.horn(v.pos);
      }
    } else if (v.speed > maxSpeed) throttle = -0.4;
    // festgefahren -> rückwärts
    if (!blocked && v.speed < 0.5) this.stuck += dt;
    else this.stuck = 0;
    if (this.stuck > 3) {
      this.reverse = 1.5;
      this.stuck = 0;
    }
    if (this.reverse > 0) {
      this.reverse -= dt;
      throttle = -1;
    }
    if (this.stopped) throttle = v.speed > 0.3 ? -1 : 0;
    v.drive(dt, { throttle, steer: Math.max(-0.55, Math.min(0.55, diff * 1.8)) * (this.reverse > 0 ? -1 : 1), maxSpeed: this.maxOverride || 16 });
  }
}

// ------------------------------------------------------------
//  Manager
// ------------------------------------------------------------
export class NPCManager {
  constructor(G, quality) {
    this.G = G;
    this.peds = [];
    this.traffic = [];
    this.police = [];
    this.copSpawnTimer = 0;
    // Wege
    const paths = [];
    for (const b of blocks) {
      const i = 2.6;
      const pts = [[b.x0 + i, b.z0 + i], [b.x1 - i, b.z0 + i], [b.x1 - i, b.z1 - i], [b.x0 + i, b.z1 - i], [b.x0 + i, b.z0 + i]];
      paths.push({ pts, len: 2 * (b.x1 - b.x0 - 2 * i) + 2 * (b.z1 - b.z0 - 2 * i) });
    }
    paths.push({ pts: [[-320, 330], [440, 330], [-320, 330]], len: 1520 });
    paths.push({ pts: [[-320, 340], [440, 340], [-320, 340]], len: 1520 });
    for (let k = 0; k < quality.peds; k++) this.peds.push(new Pedestrian(G, k < 6 ? paths[paths.length - 1 - (k % 2)] : pick(paths)));
    // Verkehr
    const types = ['kleinwagen', 'limousine', 'suv', 'taxi', 'kleinwagen', 'limousine'];
    for (let k = 0; k < quality.traffic; k++) {
      const a = pick(NODES);
      const b = pick(neighbors(a));
      const t = pick(types);
      const col = t === 'taxi' ? 0xffcc00 : new THREE.Color().setHSL(Math.random(), rand(0.2, 0.8), rand(0.2, 0.6)).getHex();
      const along = rand(0.2, 0.7);
      const fx = b.x - a.x, fz = b.z - a.z, l = Math.hypot(fx, fz);
      const x = a.x + fx * along - (fz / l) * LANE, z = a.z + fz * along + (fx / l) * LANE;
      const v = new Vehicle(G, 'npc' + k, t, col, x, CITY_H, z, Math.atan2(fx, fz), { npc: true });
      this.traffic.push(new TrafficCar(G, v, a, b));
    }
  }

  // NPC-Auto wird geklaut -> aus dem Verkehr nehmen, Fahrer flieht
  releaseTraffic(v) {
    const idx = this.traffic.findIndex((t) => t.v === v);
    if (idx < 0) return false;
    const tc = this.traffic[idx];
    this.traffic.splice(idx, 1);
    tc.driver.root.removeFromParent();
    v.npc = false;
    // Fahrer als flüchtender Fußgänger
    const p = this.peds[Math.floor(Math.random() * this.peds.length)];
    if (p) {
      p.pos.copy(v.pos).add(new THREE.Vector3(Math.cos(v.heading) * 2, 0, -Math.sin(v.heading) * 2));
      p.human.setOutfit(tc.driver.outfit);
      p.flee(v.pos, 8);
    }
    return true;
  }

  isPoliceUnit(v) {
    return this.police.some((p) => p.v === v);
  }

  spawnCop() {
    const G = this.G;
    const pp = G.player.pos;
    // Straßenknoten in mittlerer Entfernung
    let best = null;
    for (const n of NODES) {
      const d = Math.hypot(n.x - pp.x, n.z - pp.z);
      if (d > 70 && d < 220 && (!best || Math.abs(d - 120) < Math.abs(best.d - 120))) best = { n, d };
    }
    let x, z;
    if (best) {
      x = best.n.x;
      z = best.n.z;
    } else {
      const a = Math.random() * Math.PI * 2;
      x = pp.x + Math.cos(a) * 90;
      z = pp.z + Math.sin(a) * 90;
    }
    const v = new Vehicle(G, 'cop' + Math.random().toString(36).slice(2, 7), 'polizei', 0xf4f4f4, x, floorAt(x, z, 500), z, Math.atan2(pp.x - x, pp.z - z), { npc: true });
    v.sirenOn = true;
    const officer = new Human({ skin: pick(SKINS), shirt: 0x1d3b7a, pants: 0x10204a, shoes: 0x111111, hair: pick(HAIRS), hat: 'police' });
    officer.animate(1, 0, 'sit');
    officer.root.position.set(v.def.seat[0], v.def.seat[1] - 0.5, v.def.seat[2]);
    v.mesh.add(officer.root);
    this.police.push({ v, officer, stuck: 0, reverse: 0, life: 0 });
  }

  update(dt, playerPos, inInterior) {
    const G = this.G;
    // Fußgänger
    for (const p of this.peds) {
      const d = p.pos.distanceTo(playerPos);
      p.human.root.visible = d < 220 && !inInterior;
      if (d > 260) {
        // weit weg: nur Pfad-Parameter weiterschieben
        if (p.state === 'walk') {
          p.s += p.dir * p.speed * dt;
          p.placeOnPath();
        }
        continue;
      }
      p.update(dt);
      // von Fahrzeugen angefahren?
      for (const v of G.vehicleList()) {
        if (Math.abs(v.speed) < 3.5 || v.kind === 'boat') continue;
        const dd = Math.hypot(v.pos.x - p.pos.x, v.pos.z - p.pos.z);
        if (dd < v.def.radius * 0.7 && Math.abs(v.pos.y - p.pos.y) < 2 && p.state !== 'down') {
          p.state = 'down';
          p.timer = 4;
          const f = v.forward;
          p.pos.x += f.x * 2;
          p.pos.z += f.z * 2;
          if (v.localDriver) G.onPedHit && G.onPedHit(p);
        } else if (dd < 9 && Math.abs(v.speed) > 8 && p.state === 'walk') {
          p.flee(v.pos, 2);
        }
      }
    }
    // Verkehr
    for (const t of this.traffic) {
      const d = t.v.pos.distanceTo(playerPos);
      t.v.mesh.visible = !inInterior;
      if (d < 400) t.update(dt);
    }
    // Polizei
    const wanted = G.wanted;
    this.copSpawnTimer -= dt;
    const wantUnits = Math.min(4, wanted);
    if (wanted > 0 && this.police.length < wantUnits && this.copSpawnTimer <= 0 && !inInterior) {
      this.spawnCop();
      this.copSpawnTimer = 6;
    }
    let nearest = 1e9;
    const tgt = G.player.vehicle ? G.player.vehicle.pos : playerPos;
    for (let i = this.police.length - 1; i >= 0; i--) {
      const c = this.police[i];
      const v = c.v;
      const d = v.pos.distanceTo(tgt);
      c.life += dt;
      if (v.localDriver) {
        // Spieler hat den Streifenwagen geklaut!
        c.officer.root.removeFromParent();
        v.npc = false;
        this.police.splice(i, 1);
        continue;
      }
      if ((wanted === 0 && (d > 120 || c.life > 25)) || d > 600) {
        v.remove();
        G.removeLocalVehicle(v);
        this.police.splice(i, 1);
        continue;
      }
      nearest = Math.min(nearest, d);
      if (wanted === 0) {
        v.sirenOn = false;
        v.drive(dt, { throttle: 0.3, steer: 0, maxSpeed: 10 });
        continue;
      }
      const dx = tgt.x - v.pos.x, dz = tgt.z - v.pos.z;
      const diff = wrap(Math.atan2(dx, dz) - v.heading);
      let throttle = d > 9 ? 1 : v.speed > 1 ? -1 : 0;
      if (Math.abs(diff) > 1.3 && d > 9) throttle = 0.5;
      if (v.speed < 1 && throttle > 0) c.stuck += dt;
      else c.stuck = 0;
      if (c.stuck > 2) {
        c.reverse = 1.4;
        c.stuck = 0;
      }
      let steer = Math.max(-0.55, Math.min(0.55, diff * 2));
      if (c.reverse > 0) {
        c.reverse -= dt;
        throttle = -1;
        steer = -steer;
      }
      v.drive(dt, { throttle, steer, maxSpeed: 40 + wanted * 6 });
    }
    G.nearestCop = nearest;
  }
}
