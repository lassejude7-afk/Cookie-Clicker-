// Autoverkehr und Fußgänger
import * as THREE from 'three';
import { P, N, ROAD_HALF, CURB_H, rand } from './world.js';
import { Human, randomLook } from './human.js';

const LANE = 3.5;
const right = (d) => ({ x: -d.z, z: d.x });
const left = (d) => ({ x: d.z, z: -d.x });

const CAR_COLORS = [0xb0b4b8, 0x1a1a1a, 0xf2f2f2, 0x8a1c1c, 0x1d3f7a, 0x4a5a3a, 0x7a7f86, 0xc4a35a, 0x2e2e38, 0x0e5c6e, 0xd65a1f];

function carShape(pts) {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  return s;
}

const TYPES = [
  { // Limousine
    len: 4.6, w: 1.82,
    body: [[-2.3, 0.3], [2.3, 0.3], [2.32, 0.62], [2.1, 0.82], [0.9, 0.95], [-1.6, 0.98], [-2.25, 0.92]],
    cabin: [[-1.75, 0.95], [-1.15, 1.42], [0.25, 1.44], [0.95, 0.94]],
  },
  { // Kompakt
    len: 4.1, w: 1.76,
    body: [[-2.05, 0.32], [2.05, 0.32], [2.07, 0.65], [1.85, 0.85], [0.8, 0.97], [-2.0, 1.0], [-2.07, 0.6]],
    cabin: [[-1.98, 0.98], [-1.75, 1.47], [0.2, 1.5], [0.85, 0.96]],
  },
  { // SUV
    len: 4.7, w: 1.92,
    body: [[-2.35, 0.38], [2.35, 0.38], [2.38, 0.8], [2.15, 1.05], [1.0, 1.12], [-2.3, 1.15], [-2.38, 0.75]],
    cabin: [[-2.25, 1.13], [-2.05, 1.72], [0.35, 1.75], [1.05, 1.1]],
  },
  { // Transporter
    len: 5.2, w: 2.0,
    body: [[-2.6, 0.38], [2.6, 0.38], [2.62, 0.95], [2.35, 1.15], [-2.6, 1.2]],
    cabin: [[-2.6, 1.18], [-2.6, 2.3], [1.6, 2.3], [2.35, 1.15]],
    van: true,
  },
];

export function buildCar(color) {
  const t = TYPES[Math.floor(rand() * TYPES.length)];
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.55, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1118, metalness: 0.2, roughness: 0.05, clearcoat: 1 });
  const ext = (pts, w, mat, bevel = 0.06) => {
    const geo = new THREE.ExtrudeGeometry(carShape(pts), { depth: w - 2 * bevel, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 4 });
    geo.rotateY(-Math.PI / 2);
    geo.translate((w - 2 * bevel) / 2, 0, 0);
    const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true;
    return m;
  };
  g.add(ext(t.body, t.w, paint, 0.08));
  if (t.van) {
    g.add(ext(t.cabin, t.w - 0.02, paint, 0.08));
    // Frontscheibe + Seitenscheiben
    const ws = ext([[1.45, 1.25], [1.58, 2.1], [2.0, 1.4], [2.25, 1.2]], t.w - 0.1, glass, 0.04);
    ws.scale.set(1.02, 1, 1); g.add(ws);
  } else {
    g.add(ext(t.cabin, t.w - 0.2, glass, 0.07));
    // Dach + Säulen
    const c = t.cabin;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(t.w - 0.22, 0.06, c[2][0] - c[1][0] - 0.05), paint);
    roof.position.set(0, c[1][1] + 0.03, (c[1][0] + c[2][0]) / 2); roof.castShadow = true; g.add(roof);
    for (const s of [-1, 1]) {
      const bp = new THREE.Mesh(new THREE.BoxGeometry(0.05, c[1][1] - c[0][1], 0.12), paint);
      bp.position.set(s * (t.w / 2 - 0.08), (c[1][1] + c[0][1]) / 2, (c[1][0] + c[2][0]) / 2 - 0.2); g.add(bp);
    }
  }
  // Räder
  const tireG = new THREE.CylinderGeometry(0.33, 0.33, 0.24, 24); tireG.rotateZ(Math.PI / 2);
  const rimG = new THREE.CylinderGeometry(0.21, 0.21, 0.25, 16); rimG.rotateZ(Math.PI / 2);
  const tireM = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
  const rimM = new THREE.MeshStandardMaterial({ color: 0xc8c8c8, metalness: 1, roughness: 0.25 });
  const wheels = [];
  const wz = t.len / 2 - 0.85;
  for (const sz of [-1, 1]) for (const sx of [-1, 1]) {
    const w = new THREE.Group();
    const tire = new THREE.Mesh(tireG, tireM); tire.castShadow = true; w.add(tire);
    w.add(new THREE.Mesh(rimG, rimM));
    w.position.set(sx * (t.w / 2 - 0.12), 0.33, sz * wz);
    g.add(w); wheels.push(w);
  }
  // Lichter
  const head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 1.5 });
  const tail = new THREE.MeshStandardMaterial({ color: 0x400000, emissive: 0xff1a1a, emissiveIntensity: 1.2 });
  const fy = t.body[2][1] + 0.0;
  for (const s of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.06), head);
    h.position.set(s * (t.w / 2 - 0.32), fy - 0.06, t.len / 2 + 0.04); g.add(h);
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.14, 0.06), tail);
    r.position.set(s * (t.w / 2 - 0.3), fy - 0.02, -t.len / 2 - 0.05); g.add(r);
  }
  // Kennzeichen
  const plateC = document.createElement('canvas'); plateC.width = 256; plateC.height = 56;
  const pg = plateC.getContext('2d');
  pg.fillStyle = '#f4f4f4'; pg.fillRect(0, 0, 256, 56); pg.fillStyle = '#1846a3'; pg.fillRect(0, 0, 26, 56);
  pg.fillStyle = '#111'; pg.font = 'bold 38px Arial'; pg.textBaseline = 'middle';
  const L = 'ABCDEFGHKLMNPRSTUVWZ';
  pg.fillText(`${L[Math.floor(rand() * 20)]}${L[Math.floor(rand() * 20)]} ${L[Math.floor(rand() * 20)]} ${Math.floor(100 + rand() * 8900)}`, 34, 30);
  const pt = new THREE.CanvasTexture(plateC); pt.colorSpace = THREE.SRGBColorSpace;
  const plateM = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.4 });
  for (const s of [-1, 1]) {
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.11), plateM);
    pl.position.set(0, 0.45, s * (t.len / 2 + 0.085)); if (s < 0) pl.rotation.y = Math.PI; g.add(pl);
  }
  g.userData.headMat = head;
  return { group: g, wheels, len: t.len, width: t.w, headMat: head };
}

// Lichtkegel-Textur für Scheinwerfer
let _beamTex;
function beamTexture() {
  if (_beamTex) return _beamTex;
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 128, 0, 0);
  grd.addColorStop(0, 'rgba(255,240,200,0.9)'); grd.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(26, 128); g.lineTo(38, 128); g.lineTo(64, 0); g.lineTo(0, 0); g.closePath(); g.fill();
  return (_beamTex = new THREE.CanvasTexture(c));
}

export class Traffic {
  constructor(scene, count = 22, world = null) {
    this.scene = scene;
    this.cars = [];
    this.beamMat = new THREE.MeshBasicMaterial({ map: beamTexture(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55 });
    for (let i = 0; i < count; i++) this.spawnCar();
    if (world) this.addParkedCars(world);
    this.setNight(false);
  }

  addParkedCars(world) {
    // Parkende Autos am Straßenrand (mit Kollision)
    for (let k = -N; k <= N; k++) for (let seg = -N; seg < N; seg++) {
      for (const side of [-1, 1]) for (const axisX of [true, false]) {
        if (rand() > 0.45) continue;
        const along = seg * P + ROAD_HALF + 8 + rand() * (P - 2 * ROAD_HALF - 16);
        const lat = k * P + side * 5.75;
        const car = buildCar(CAR_COLORS[Math.floor(rand() * CAR_COLORS.length)]);
        const dir = side * (axisX ? 1 : -1);
        if (axisX) { car.group.position.set(along, 0, lat); car.group.rotation.y = dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
        else { car.group.position.set(lat, 0, along); car.group.rotation.y = dir > 0 ? 0 : Math.PI; }
        car.headMat.emissiveIntensity = 0;
        this.scene.add(car.group);
        const hl = car.len / 2, hw = car.width / 2;
        if (axisX) world.colliders.push({ minX: along - hl, maxX: along + hl, minZ: lat - hw, maxZ: lat + hw });
        else world.colliders.push({ minX: lat - hw, maxX: lat + hw, minZ: along - hl, maxZ: along + hl });
      }
    }
  }

  setNight(on) {
    this.beamMat.opacity = on ? 0.5 : 0;
    for (const c of this.cars) { c.beam.visible = on; c.headMat.emissiveIntensity = on ? 6 : 1.5; }
  }

  spawnCar() {
    const col = CAR_COLORS[Math.floor(rand() * CAR_COLORS.length)];
    const car = buildCar(col);
    this.scene.add(car.group);
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(5, 14), this.beamMat);
    beam.rotation.set(-Math.PI / 2, 0, Math.PI); beam.position.set(0, 0.06, car.len / 2 + 7); beam.renderOrder = 2;
    car.group.add(beam); car.beam = beam;
    const axisX = rand() < 0.5;
    const k = Math.floor(rand() * (2 * N + 1)) - N;
    const seg = Math.floor(rand() * (2 * N)) - N; // Segment zwischen seg und seg+1
    const sgn = rand() < 0.5 ? 1 : -1;
    const dir = axisX ? { x: sgn, z: 0 } : { x: 0, z: sgn };
    const along = (seg + 0.5) * P;
    const r = right(dir);
    if (axisX) { car.pos = new THREE.Vector3(along + r.x * LANE, 0, k * P + r.z * LANE); car.target = { ix: sgn > 0 ? seg + 1 : seg, iz: k }; }
    else { car.pos = new THREE.Vector3(k * P + r.x * LANE, 0, along + r.z * LANE); car.target = { ix: k, iz: sgn > 0 ? seg + 1 : seg }; }
    car.dir = dir;
    car.maxSpeed = 9 + rand() * 6;
    car.speed = car.maxSpeed * 0.5;
    car.yaw = Math.atan2(dir.x, dir.z);
    this.decide(car);
    this.cars.push(car);
  }

  decide(car) {
    const d = car.dir;
    const opts = [];
    const ok = (dd) => {
      const nx = car.target.ix + dd.x, nz = car.target.iz + dd.z;
      return nx >= -N && nx <= N && nz >= -N && nz <= N;
    };
    if (ok(d)) opts.push(d, d);
    const l = left(d), r = right(d);
    if (ok(l)) opts.push(l);
    if (ok(r)) opts.push(r);
    car.next = opts[Math.floor(rand() * opts.length)] || { x: -d.x, z: -d.z };
    // Auslöse-Koordinate entlang der aktuellen Richtung
    const cx = car.target.ix * P, cz = car.target.iz * P;
    const nd = car.next;
    const straight = nd.x === d.x && nd.z === d.z;
    const rn = right(nd);
    const px = cx + (straight ? 0 : rn.x * LANE), pz = cz + (straight ? 0 : rn.z * LANE);
    car.triggerS = px * d.x + pz * d.z;
  }

  update(dt, obstacles) {
    for (const car of this.cars) {
      const d = car.dir;
      const r = right(d);
      let desired = car.maxSpeed;
      for (const o of obstacles) {
        const rx = o.x - car.pos.x, rz = o.z - car.pos.z;
        const along = rx * d.x + rz * d.z;
        const lat = rx * r.x + rz * r.z;
        if (along > 0 && along < 16 && Math.abs(lat) < 1.9) desired = Math.min(desired, Math.max(0, along - 4.5) * 1.1);
      }
      for (const o of this.cars) {
        if (o === car) continue;
        const rx = o.pos.x - car.pos.x, rz = o.pos.z - car.pos.z;
        const along = rx * d.x + rz * d.z;
        const lat = rx * r.x + rz * r.z;
        if (along > 0 && along < 14 && Math.abs(lat) < 1.6) desired = Math.min(desired, Math.max(0, along - 6) * 1.0);
      }
      // vor Abbiegen langsamer
      const s = car.pos.x * d.x + car.pos.z * d.z;
      const toTrig = car.triggerS - s;
      const straight = car.next.x === d.x && car.next.z === d.z;
      if (!straight && toTrig < 18 && toTrig > 0) desired = Math.min(desired, 5 + toTrig * 0.4);
      const acc = desired > car.speed ? 3.5 : 9;
      car.speed += Math.sign(desired - car.speed) * Math.min(Math.abs(desired - car.speed), acc * dt);
      car.pos.x += d.x * car.speed * dt; car.pos.z += d.z * car.speed * dt;

      const s2 = car.pos.x * d.x + car.pos.z * d.z;
      if (s2 >= car.triggerS) {
        const nd = car.next;
        if (!straight) {
          // exakt auf neue Spur setzen
          if (d.x !== 0) car.pos.x = car.triggerS * d.x; else car.pos.z = car.triggerS * d.z;
        }
        car.dir = nd;
        car.target = { ix: car.target.ix + nd.x, iz: car.target.iz + nd.z };
        this.decide(car);
      }
      const ty = Math.atan2(car.dir.x, car.dir.z);
      let dy = ty - car.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
      car.yaw += dy * Math.min(1, dt * 6);
      car.group.position.copy(car.pos);
      car.group.rotation.y = car.yaw;
      for (const w of car.wheels) w.rotation.x += car.speed * dt / 0.33;
    }
  }

  // Prüft Kollision eines Punkts (Radius r) mit Autos
  hit(p, r) {
    for (const car of this.cars) {
      const dx = p.x - car.pos.x, dz = p.z - car.pos.z;
      const s = Math.sin(car.yaw), c = Math.cos(car.yaw);
      const lz = dx * s + dz * c, lx = dx * c - dz * s;
      if (Math.abs(lz) < car.len / 2 + r && Math.abs(lx) < car.width / 2 + r) return car;
    }
    return null;
  }
}

export class Pedestrians {
  constructor(scene, world, count = 26) {
    this.peds = [];
    const size = P - 2 * ROAD_HALF;
    for (let n = 0; n < count; n++) {
      const i = Math.floor(rand() * (2 * N)) - N, j = Math.floor(rand() * (2 * N)) - N;
      const h = new Human(randomLook());
      scene.add(h.group);
      const ped = {
        h, x0: i * P + ROAD_HALF + 1.7, z0: j * P + ROAD_HALF + 1.7, side: size - 3.4,
        t: rand() * 4 * (size - 3.4), dir: rand() < 0.5 ? 1 : -1, speed: 1.1 + rand() * 0.6,
        phase: rand() * 6, idle: 0, pos: new THREE.Vector3(),
      };
      this.peds.push(ped);
    }
    this.world = world;
  }

  posAt(p, t) {
    const L = p.side, per = 4 * L;
    t = ((t % per) + per) % per;
    if (t < L) return [p.x0 + t, p.z0, 1, 0];
    if (t < 2 * L) return [p.x0 + L, p.z0 + (t - L), 0, 1];
    if (t < 3 * L) return [p.x0 + L - (t - 2 * L), p.z0 + L, -1, 0];
    return [p.x0, p.z0 + L - (t - 3 * L), 0, -1];
  }

  update(dt, camPos) {
    for (const p of this.peds) {
      const [x, z, dx, dz] = this.posAt(p, p.t);
      p.pos.set(x, CURB_H, z);
      const dist = Math.hypot(x - camPos.x, z - camPos.z);
      p.h.group.visible = dist < 220;
      if (p.idle > 0) p.idle -= dt;
      else {
        p.t += p.dir * p.speed * dt;
        p.phase += p.speed * dt * 5.2;
        if (rand() < 0.0008) p.idle = 2 + rand() * 4;
      }
      p.h.group.position.copy(p.pos);
      p.h.group.rotation.y = Math.atan2(dx * p.dir, dz * p.dir);
      if (dist < 90) {
        if (p.idle > 0) p.h.poseStanding(performance.now() / 1000 + p.phase);
        else p.h.poseWalking(p.phase, p.speed);
      }
    }
  }

  hit(pos, r) {
    for (const p of this.peds) {
      const dx = pos.x - p.pos.x, dz = pos.z - p.pos.z;
      if (dx * dx + dz * dz < (r + 0.3) ** 2) return p;
    }
    return null;
  }
}
