// Menschen- und Fahrzeugmodelle
import * as THREE from 'three';
import { labelTexture } from './textures.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o });

// =============================================================
//  Mensch
// =============================================================
export const DEFAULT_OUTFIT = { skin: 0xe0ac85, shirt: 0x2f6fd6, pants: 0x2b2b3a, shoes: 0x222222, hair: 0x3b2414, hat: 'none' };
export const SKINS = [0xf5d0b5, 0xe0ac85, 0xc68863, 0x8d5a3b, 0x5c3a24];
export const HAIRS = [0x111111, 0x3b2414, 0x8a5a2b, 0xe6c46a, 0xb03a1a, 0xdddddd];

export class Human {
  constructor(outfit = DEFAULT_OUTFIT) {
    this.root = new THREE.Group();
    this.body = new THREE.Group(); // für Neigung (schwimmen/fliegen)
    this.root.add(this.body);
    this.mats = {
      skin: std(0xffffff, { roughness: 0.6 }),
      shirt: std(0xffffff, { roughness: 0.8 }),
      pants: std(0xffffff, { roughness: 0.85 }),
      shoes: std(0xffffff, { roughness: 0.5 }),
      hair: std(0xffffff, { roughness: 0.9 }),
      dark: std(0x111111),
      white: std(0xffffff),
    };
    const M = this.mats;
    const cap = (r, l, m) => {
      const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 4, 10), m);
      mesh.castShadow = true;
      return mesh;
    };
    // Hüfte
    this.hips = new THREE.Group();
    this.hips.position.y = 0.95;
    this.body.add(this.hips);
    const pelvis = cap(0.17, 0.12, M.pants);
    pelvis.rotation.z = Math.PI / 2;
    pelvis.scale.set(1, 1, 0.8);
    this.hips.add(pelvis);
    // Oberkörper
    this.torso = new THREE.Group();
    this.torso.position.y = 0.08;
    this.hips.add(this.torso);
    const chest = cap(0.2, 0.32, M.shirt);
    chest.position.y = 0.3;
    chest.scale.set(1.12, 1, 0.68);
    this.torso.add(chest);
    this.chest = chest;
    const neck = cap(0.06, 0.06, M.skin);
    neck.position.y = 0.6;
    this.torso.add(neck);
    // Kopf
    this.head = new THREE.Group();
    this.head.position.y = 0.72;
    this.torso.add(this.head);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.125, 20, 16), M.skin);
    skull.scale.set(1, 1.12, 1.02);
    skull.castShadow = true;
    this.head.add(skull);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), M.white);
      eye.position.set(s * 0.045, 0.02, 0.11);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 4), M.dark);
      pupil.position.set(0, 0, 0.016);
      eye.add(pupil);
      this.head.add(eye);
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), M.skin);
      ear.position.set(s * 0.125, 0, 0);
      ear.scale.set(0.5, 1, 0.8);
      this.head.add(ear);
    }
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 6), M.skin);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, -0.01, 0.13);
    this.head.add(nose);
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.01), std(0x8a3a3a));
    mouth.position.set(0, -0.06, 0.118);
    this.head.add(mouth);
    this.hair = new THREE.Mesh(new THREE.SphereGeometry(0.135, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), M.hair);
    this.hair.position.y = 0.025;
    this.hair.rotation.x = -0.25;
    this.hair.scale.set(1, 1.1, 1.05);
    this.head.add(this.hair);
    this.hatGroup = new THREE.Group();
    this.head.add(this.hatGroup);

    // Arme
    const arm = (s) => {
      const sh = new THREE.Group();
      sh.position.set(s * 0.27, 0.5, 0);
      this.torso.add(sh);
      const upper = cap(0.058, 0.24, M.shirt);
      upper.position.y = -0.15;
      sh.add(upper);
      const elbow = new THREE.Group();
      elbow.position.y = -0.3;
      sh.add(elbow);
      const lower = cap(0.05, 0.22, M.skin);
      lower.position.y = -0.14;
      elbow.add(lower);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), M.skin);
      hand.position.y = -0.3;
      hand.scale.set(0.8, 1, 0.6);
      elbow.add(hand);
      return { sh, elbow, hand };
    };
    this.armL = arm(1);
    this.armR = arm(-1);
    // Beine
    const leg = (s) => {
      const hip = new THREE.Group();
      hip.position.set(s * 0.1, -0.02, 0);
      this.hips.add(hip);
      const thigh = cap(0.085, 0.3, M.pants);
      thigh.position.y = -0.21;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.44;
      hip.add(knee);
      const shin = cap(0.07, 0.3, M.pants);
      shin.position.y = -0.2;
      knee.add(shin);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.24), M.shoes);
      shoe.position.set(0, -0.44, 0.05);
      shoe.castShadow = true;
      knee.add(shoe);
      return { hip, knee };
    };
    this.legL = leg(1);
    this.legR = leg(-1);
    // Gehaltenes Objekt (z.B. Eis)
    this.holdSlot = new THREE.Group();
    this.holdSlot.position.set(-0.2, 0.32, 0.32);
    this.torso.add(this.holdSlot);

    this.phase = 0;
    this.setOutfit(outfit);
  }

  setOutfit(o) {
    this.outfit = { ...DEFAULT_OUTFIT, ...o };
    const M = this.mats;
    M.skin.color.set(this.outfit.skin);
    M.shirt.color.set(this.outfit.shirt);
    M.pants.color.set(this.outfit.pants);
    M.shoes.color.set(this.outfit.shoes);
    M.hair.color.set(this.outfit.hair);
    this.hatGroup.clear();
    const hat = this.outfit.hat;
    if (hat === 'cap') {
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(this.outfit.shirt));
      c.position.y = 0.04;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.015, 16, 1, false, -Math.PI / 2, Math.PI), std(this.outfit.shirt));
      brim.position.set(0, 0.05, 0.1);
      this.hatGroup.add(c, brim);
    } else if (hat === 'police') {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.09, 16), std(0x10204a));
      c.position.y = 0.11;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.015, 16, 1, false, -Math.PI / 2, Math.PI), std(0x111111));
      brim.position.set(0, 0.07, 0.07);
      const badge = new THREE.Mesh(new THREE.CircleGeometry(0.025, 6), std(0xffd700, { metalness: 1, roughness: 0.3 }));
      badge.position.set(0, 0.12, 0.15);
      this.hatGroup.add(c, brim, badge);
    } else if (hat === 'top') {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), std(0x111111));
      c.position.y = 0.2;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.015, 16), std(0x111111));
      brim.position.y = 0.09;
      this.hatGroup.add(c, brim);
    } else if (hat === 'crown') {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.1, 8, 1, true), std(0xffd700, { metalness: 1, roughness: 0.25, side: THREE.DoubleSide }));
      c.position.y = 0.15;
      this.hatGroup.add(c);
    }
    this.hair.visible = hat !== 'police' && hat !== 'top';
  }

  hold(obj) {
    this.holdSlot.clear();
    if (obj) this.holdSlot.add(obj);
  }

  // pose: walk | sit | stand | swim | fly | lie
  animate(dt, speed, pose = 'walk', grounded = true) {
    const L = this.legL, R = this.legR, AL = this.armL, AR = this.armR;
    const lerp = (o, prop, v, k = 12) => (o[prop] += (v - o[prop]) * Math.min(1, dt * k));
    this.body.rotation.x += (0 - this.body.rotation.x) * Math.min(1, dt * 8);
    let bob = 0;
    if (pose === 'walk') {
      const run = Math.min(1, speed / 7);
      this.phase += dt * (3 + speed * 1.6) * (speed > 0.2 ? 1 : 0);
      const amp = speed > 0.2 ? 0.45 + run * 0.55 : 0;
      const s = Math.sin(this.phase);
      lerp(L.hip.rotation, 'x', s * amp);
      lerp(R.hip.rotation, 'x', -s * amp);
      lerp(L.knee.rotation, 'x', Math.max(0, Math.sin(this.phase + 1.6)) * amp * 1.4);
      lerp(R.knee.rotation, 'x', Math.max(0, Math.sin(this.phase + 1.6 + Math.PI)) * amp * 1.4);
      lerp(AL.sh.rotation, 'x', -s * amp * 0.8);
      lerp(AR.sh.rotation, 'x', s * amp * 0.8);
      lerp(AL.elbow.rotation, 'x', -0.3 - run * 0.9);
      lerp(AR.elbow.rotation, 'x', -0.3 - run * 0.9);
      lerp(AL.sh.rotation, 'z', 0.08);
      lerp(AR.sh.rotation, 'z', -0.08);
      lerp(this.torso.rotation, 'x', run * 0.15);
      bob = speed > 0.2 ? Math.abs(Math.cos(this.phase)) * 0.05 * (0.5 + run) : Math.sin(performance.now() / 700) * 0.006;
      if (!grounded) {
        lerp(L.hip.rotation, 'x', -0.6);
        lerp(L.knee.rotation, 'x', 1.0);
        lerp(R.hip.rotation, 'x', 0.2);
        lerp(R.knee.rotation, 'x', 0.4);
        lerp(AL.sh.rotation, 'z', 0.9);
        lerp(AR.sh.rotation, 'z', -0.9);
      }
    } else if (pose === 'sit') {
      lerp(L.hip.rotation, 'x', -1.45);
      lerp(R.hip.rotation, 'x', -1.45);
      lerp(L.knee.rotation, 'x', 1.4);
      lerp(R.knee.rotation, 'x', 1.4);
      lerp(AL.sh.rotation, 'x', -1.0);
      lerp(AR.sh.rotation, 'x', -1.0);
      lerp(AL.elbow.rotation, 'x', -0.4);
      lerp(AR.elbow.rotation, 'x', -0.4);
      lerp(AL.sh.rotation, 'z', 0);
      lerp(AR.sh.rotation, 'z', 0);
      lerp(this.torso.rotation, 'x', -0.1);
    } else if (pose === 'stand') {
      lerp(L.hip.rotation, 'x', -0.1);
      lerp(R.hip.rotation, 'x', 0.15);
      lerp(L.knee.rotation, 'x', 0.2);
      lerp(R.knee.rotation, 'x', 0.1);
      lerp(AL.sh.rotation, 'x', -1.05);
      lerp(AR.sh.rotation, 'x', -1.05);
      lerp(AL.elbow.rotation, 'x', -0.25);
      lerp(AR.elbow.rotation, 'x', -0.25);
      lerp(AL.sh.rotation, 'z', 0.25);
      lerp(AR.sh.rotation, 'z', -0.25);
      lerp(this.torso.rotation, 'x', 0.12);
    } else if (pose === 'swim' || pose === 'fly') {
      this.phase += dt * (pose === 'swim' ? 4 : 2);
      const s = Math.sin(this.phase);
      this.body.rotation.x = -1.35;
      this.body.position.y = pose === 'swim' ? 0.7 : 0.6;
      lerp(L.hip.rotation, 'x', s * 0.3);
      lerp(R.hip.rotation, 'x', -s * 0.3);
      lerp(L.knee.rotation, 'x', 0.2);
      lerp(R.knee.rotation, 'x', 0.2);
      if (pose === 'swim') {
        AL.sh.rotation.x = this.phase % (Math.PI * 2) - Math.PI;
        AR.sh.rotation.x = (this.phase + Math.PI) % (Math.PI * 2) - Math.PI;
      } else {
        lerp(AR.sh.rotation, 'x', -3.0);
        lerp(AL.sh.rotation, 'x', 0.2);
        lerp(AL.sh.rotation, 'z', 0.3);
      }
      lerp(AL.elbow.rotation, 'x', 0);
      lerp(AR.elbow.rotation, 'x', 0);
      lerp(this.torso.rotation, 'x', 0);
      return;
    } else if (pose === 'lie') {
      this.body.rotation.x = -Math.PI / 2;
      this.body.position.y = 0.15;
      return;
    }
    if (this.holdSlot.children.length && (pose === 'walk' || pose === 'stand')) {
      lerp(AR.sh.rotation, 'x', -0.7);
      lerp(AR.elbow.rotation, 'x', -1.3);
      lerp(AR.sh.rotation, 'z', 0.15);
    }
    this.body.position.y = bob;
  }
}

// =============================================================
//  Fahrzeuge
// =============================================================
export const VEHICLES = {
  scooter: { name: 'Segway Ninebot KickScooter', kind: 'scooter', price: 800, speed: 9, accel: 4, seat: [0, 0.18, -0.05], pose: 'stand', radius: 0.5 },
  scootermax: { name: 'Segway Ninebot Max G2', kind: 'scooter', price: 1400, speed: 12, accel: 5, seat: [0, 0.18, -0.05], pose: 'stand', radius: 0.5 },
  kleinwagen: { name: 'City Kompakt', kind: 'car', price: 15000, speed: 38, accel: 8, len: 3.8, wid: 1.7, seat: [-0.35, 0.3, -0.1], pose: 'sit', radius: 1.9 },
  limousine: { name: 'Limousine GT', kind: 'car', price: 38000, speed: 50, accel: 10, len: 4.7, wid: 1.85, seat: [-0.4, 0.3, -0.2], pose: 'sit', radius: 2.3 },
  suv: { name: 'SUV Explorer', kind: 'car', price: 55000, speed: 45, accel: 10, len: 4.8, wid: 2.0, seat: [-0.42, 0.55, -0.2], pose: 'sit', radius: 2.4 },
  sportwagen: { name: 'Sportwagen R8', kind: 'car', price: 120000, speed: 72, accel: 17, len: 4.5, wid: 1.95, seat: [-0.4, 0.15, -0.3], pose: 'sit', radius: 2.3 },
  supersport: { name: 'Hypercar X', kind: 'car', price: 380000, speed: 98, accel: 24, len: 4.7, wid: 2.05, seat: [-0.4, 0.1, -0.2], pose: 'sit', radius: 2.4 },
  polizei: { name: 'Streifenwagen', kind: 'car', price: 0, speed: 62, accel: 15, len: 4.8, wid: 1.9, seat: [-0.4, 0.3, -0.2], pose: 'sit', radius: 2.4, police: true },
  taxi: { name: 'Taxi', kind: 'car', price: 25000, speed: 45, accel: 10, len: 4.7, wid: 1.85, seat: [-0.4, 0.3, -0.2], pose: 'sit', radius: 2.3 },
  jetski: { name: 'Jetski', kind: 'boat', price: 12000, speed: 26, accel: 12, seat: [0, 0.6, -0.3], pose: 'sit', radius: 1.6 },
  speedboot: { name: 'Speedboot', kind: 'boat', price: 45000, speed: 32, accel: 9, seat: [-0.5, 0.55, -0.5], pose: 'sit', radius: 3.2 },
  yacht: { name: 'Luxusyacht', kind: 'boat', price: 900000, speed: 20, accel: 4, seat: [0, 2.4, 1.5], pose: 'sit', radius: 7 },
  heli: { name: 'Helikopter', kind: 'heli', price: 650000, speed: 55, accel: 12, seat: [-0.35, 0.55, 0.6], pose: 'sit', radius: 3.5 },
};

const PROFILES = {
  kleinwagen: { body: [[-1.9, 0.32], [1.9, 0.32], [1.95, 0.7], [1.7, 0.88], [0.9, 0.95], [-1.75, 1.02], [-1.92, 0.9]], cabin: [[0.95, 0.95], [0.25, 1.5], [-1.4, 1.52], [-1.78, 1.02]], wheelX: 1.25, wheelR: 0.31 },
  limousine: { body: [[-2.35, 0.34], [2.35, 0.34], [2.4, 0.72], [2.05, 0.9], [0.9, 0.98], [-1.7, 1.02], [-2.38, 0.92]], cabin: [[1.0, 0.98], [0.25, 1.45], [-1.1, 1.45], [-1.75, 1.02]], wheelX: 1.48, wheelR: 0.34 },
  taxi: null,
  polizei: null,
  suv: { body: [[-2.4, 0.5], [2.4, 0.5], [2.45, 1.0], [2.1, 1.18], [1.0, 1.22], [-2.35, 1.25], [-2.45, 1.1]], cabin: [[1.05, 1.22], [0.45, 1.85], [-2.3, 1.85], [-2.35, 1.25]], wheelX: 1.55, wheelR: 0.42 },
  sportwagen: { body: [[-2.25, 0.25], [2.25, 0.25], [2.3, 0.5], [2.0, 0.68], [0.8, 0.8], [-1.6, 0.88], [-2.27, 0.8]], cabin: [[0.85, 0.8], [0.0, 1.22], [-0.9, 1.22], [-1.75, 0.88]], wheelX: 1.45, wheelR: 0.35 },
  supersport: { body: [[-2.35, 0.22], [2.35, 0.22], [2.4, 0.4], [1.9, 0.6], [0.7, 0.75], [-1.9, 0.85], [-2.38, 0.78]], cabin: [[0.75, 0.75], [-0.1, 1.12], [-0.8, 1.12], [-2.0, 0.85]], wheelX: 1.5, wheelR: 0.36 },
};
PROFILES.taxi = PROFILES.limousine;
PROFILES.polizei = PROFILES.limousine;

function extrudeProfile(points, width, bevel = 0.06) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: width - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3 });
  g.translate(0, 0, -(width - bevel * 2) / 2);
  g.rotateY(-Math.PI / 2);
  g.computeVertexNormals();
  return g;
}

function wheel(r, w) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w, 20), std(0x151515, { roughness: 0.9 }));
  tire.rotation.z = Math.PI / 2;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, w + 0.02, 12), std(0xc8c8c8, { metalness: 1, roughness: 0.25 }));
  rim.rotation.z = Math.PI / 2;
  g.add(tire, rim);
  tire.castShadow = true;
  return g;
}

export function makeVehicle(type, color = 0xcc2222) {
  const def = VEHICLES[type];
  const g = new THREE.Group();
  const info = { group: g, wheels: [], frontWheels: [], lights: [], tail: [], siren: [], rotor: null, tailRotor: null, def, type };
  const paint = std(color, { metalness: 0.6, roughness: 0.28, envMapIntensity: 1.2 });
  info.paint = paint;
  const glass = std(0x0e1620, { metalness: 0.9, roughness: 0.05 });
  const black = std(0x1a1a1a, { roughness: 0.6 });
  const headMat = std(0xffffff, { emissive: 0xfff2d0, emissiveIntensity: 0.4 });
  const tailMat = std(0x550000, { emissive: 0xff1010, emissiveIntensity: 0.4 });
  info.headMat = headMat;
  info.tailMat = tailMat;

  if (def.kind === 'car') {
    const P = PROFILES[type];
    const W = def.wid;
    const body = new THREE.Mesh(extrudeProfile(P.body, W), paint);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    const cab = new THREE.Mesh(extrudeProfile(P.cabin, W * 0.86, 0.05), glass);
    cab.castShadow = true;
    g.add(cab);
    // Dach in Lackfarbe
    const roofPts = P.cabin;
    const ry = Math.max(...roofPts.map((p) => p[1]));
    const xs = roofPts.filter((p) => p[1] >= ry - 0.01).map((p) => p[0]);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.05, Math.abs(xs[0] - xs[xs.length - 1]) + 0.1), paint);
    roof.position.set(0, ry + 0.02, (xs[0] + xs[xs.length - 1]) / 2);
    g.add(roof);
    // Räder
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        const wh = wheel(P.wheelR, 0.26);
        const pivot = new THREE.Group();
        pivot.position.set(sx * (W / 2 - 0.12), P.wheelR, sz * P.wheelX);
        pivot.add(wh);
        g.add(pivot);
        info.wheels.push(wh);
        if (sz > 0) info.frontWheels.push(pivot);
      }
    // Radkästen (schwarz)
    // Lichter
    const L = def.len / 2;
    const fy = P.body[2][1] - 0.12;
    for (const sx of [-1, 1]) {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.12, 0.05), headMat);
      hl.position.set(sx * (W / 2 - 0.3), fy, L + 0.04);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.05), tailMat);
      tl.position.set(sx * (W / 2 - 0.28), P.body[6][1] - 0.12, -L - 0.03);
      g.add(hl, tl);
    }
    const grill = new THREE.Mesh(new THREE.BoxGeometry(W * 0.5, 0.14, 0.04), black);
    grill.position.set(0, fy - 0.12, L + 0.04);
    g.add(grill);
    // Nummernschild
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.52, 0.12), std(0xffffff, { map: labelTexture('IS-' + Math.floor(Math.random() * 9000 + 1000), { bg: '#fff', fg: '#000', w: 256, h: 64, font: 'bold 44px Arial' }) }));
    plate.position.set(0, P.body[0][1] + 0.12, -L - 0.06);
    plate.rotation.y = Math.PI;
    g.add(plate);
    if (type === 'polizei') {
      // Streifen + Lichtbalken
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.18, def.len * 0.8), std(0x0b3d91));
      stripe.position.y = 0.65;
      g.add(stripe);
      const bar = new THREE.Group();
      bar.position.set(0, ry + 0.1, -0.3);
      const red = std(0x330000, { emissive: 0xff0000, emissiveIntensity: 0 });
      const blue = std(0x000033, { emissive: 0x2050ff, emissiveIntensity: 0 });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.13, 0.25), blue);
      b1.position.x = -0.3;
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.13, 0.25), red);
      b2.position.x = 0.3;
      bar.add(b1, b2);
      g.add(bar);
      info.siren = [blue, red];
      const txt = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3), std(0xffffff, { map: labelTexture('POLIZEI', { bg: null, fg: '#0b3d91', w: 512, h: 96, font: 'bold 80px Arial' }), transparent: true }));
      txt.position.set(W / 2 + 0.02, 0.9, 0);
      txt.rotation.y = Math.PI / 2;
      const txt2 = txt.clone();
      txt2.position.x = -W / 2 - 0.02;
      txt2.rotation.y = -Math.PI / 2;
      g.add(txt, txt2);
    }
    if (type === 'taxi') {
      const sgn = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.25), std(0xffee88, { emissive: 0xffdd44, emissiveIntensity: 0.6, map: labelTexture('TAXI', { bg: '#ffe066', fg: '#111', w: 256, h: 96, font: 'bold 70px Arial' }) }));
      sgn.position.set(0, ry + 0.14, -0.2);
      g.add(sgn);
    }
    if (type === 'sportwagen' || type === 'supersport') {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 0.9, 0.05, 0.35), black);
      wing.position.set(0, P.body[6][1] + 0.25, -def.len / 2 + 0.25);
      const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.15), black);
      s1.position.set(0.5, P.body[6][1] + 0.12, -def.len / 2 + 0.25);
      const s2 = s1.clone();
      s2.position.x = -0.5;
      g.add(wing, s1, s2);
    }
  } else if (def.kind === 'scooter') {
    // Segway Ninebot KickScooter
    const dark = std(0x2a2c30, { roughness: 0.5, metalness: 0.4 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.75), dark);
    deck.position.set(0, 0.16, -0.05);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.01, 0.6), std(0x111111, { roughness: 1 }));
    grip.position.set(0, 0.2, -0.08);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.205, 0.02, 0.76), std(color, { metalness: 0.5, roughness: 0.3 }));
    accent.position.set(0, 0.13, -0.05);
    g.add(deck, grip, accent);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.05, 10), dark);
    stem.position.set(0, 0.68, 0.43);
    stem.rotation.x = -0.18;
    g.add(stem);
    const label = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.4), std(0xffffff, { map: labelTexture('SEGWAY', { bg: '#2a2c30', fg: '#e8e8e8', w: 512, h: 96, font: 'bold 70px Arial' }) }));
    label.position.set(0, 0.6, 0.47);
    label.rotation.set(-0.18, 0, Math.PI / 2);
    g.add(label);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.55, 8), dark);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 1.2, 0.52);
    g.add(bar);
    for (const s of [-1, 1]) {
      const gp = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.12, 8), std(0x111111));
      gp.rotation.z = Math.PI / 2;
      gp.position.set(s * 0.24, 1.2, 0.52);
      g.add(gp);
    }
    const disp = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.07), std(0x050505, { emissive: 0x3fa9ff, emissiveIntensity: 0.6 }));
    disp.position.set(0, 1.22, 0.51);
    g.add(disp);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), headMat);
    hl.position.set(0, 1.1, 0.57);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 0.02), tailMat);
    tl.position.set(0, 0.28, -0.5);
    g.add(tl);
    const fender = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12, 1, true, 0, Math.PI), dark);
    fender.rotation.z = Math.PI / 2;
    fender.position.set(0, 0.15, -0.45);
    g.add(fender);
    for (const z of [0.5, -0.45]) {
      const wh = wheel(0.13, 0.06);
      const pv = new THREE.Group();
      pv.position.set(0, 0.13, z);
      pv.add(wh);
      g.add(pv);
      info.wheels.push(wh);
      if (z > 0) info.frontWheels.push(pv);
    }
    g.traverse((o) => o.isMesh && (o.castShadow = true));
  } else if (def.kind === 'boat') {
    const white = std(0xf4f4f4, { roughness: 0.35 });
    const len = type === 'yacht' ? 22 : type === 'speedboot' ? 7 : 3;
    const wid = type === 'yacht' ? 6 : type === 'speedboot' ? 2.6 : 1.1;
    const hgt = type === 'yacht' ? 2.6 : type === 'speedboot' ? 1.1 : 0.7;
    const s = new THREE.Shape();
    s.moveTo(-wid / 2, -len / 2);
    s.lineTo(wid / 2, -len / 2);
    s.lineTo(wid / 2, len * 0.15);
    s.quadraticCurveTo(wid / 2, len * 0.4, 0, len / 2);
    s.quadraticCurveTo(-wid / 2, len * 0.4, -wid / 2, len * 0.15);
    s.closePath();
    const hullGeo = new THREE.ExtrudeGeometry(s, { depth: hgt, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 2 });
    hullGeo.rotateX(Math.PI / 2);
    hullGeo.translate(0, hgt, 0);
    // Rumpf unten verjüngen (V-Form)
    const p = hullGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i);
      if (y < hgt * 0.5) p.setX(i, p.getX(i) * (0.35 + (y / hgt) * 1.3));
    }
    hullGeo.translate(0, -hgt * 0.45, 0);
    hullGeo.computeVertexNormals();
    const hull = new THREE.Mesh(hullGeo, white);
    hull.castShadow = true;
    g.add(hull);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(wid + 0.22, hgt * 0.15, len * 0.6), paint);
    stripe.position.set(0, hgt * 0.35, -len * 0.1);
    g.add(stripe);
    const deckY = hgt * 0.55 + 0.02;
    if (type === 'jetski') {
      const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.8, 4, 8), std(0x111111));
      seat.rotation.x = Math.PI / 2;
      seat.position.set(0, deckY + 0.15, -0.3);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.7), black);
      handle.rotation.z = Math.PI / 2;
      handle.position.set(0, deckY + 0.55, 0.45);
      const nose = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.8), paint);
      nose.position.set(0, deckY + 0.15, 0.6);
      g.add(seat, handle, nose);
    } else if (type === 'speedboot') {
      const ws = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.8, 0.5, 0.05), std(0x88aacc, { transparent: true, opacity: 0.5, metalness: 0.5, roughness: 0.05 }));
      ws.position.set(0, deckY + 0.3, 0.6);
      ws.rotation.x = -0.5;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.8, 0.35, 0.6), std(0xeee6d8));
      seat.position.set(0, deckY + 0.15, -0.6);
      const back = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.8, 0.5, 0.15), std(0xeee6d8));
      back.position.set(0, deckY + 0.45, -0.95);
      const motor = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.9, 0.45), black);
      motor.position.set(0, deckY, -len / 2 - 0.2);
      g.add(ws, seat, back, motor);
    } else {
      const c1 = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.75, 2.2, len * 0.5), white);
      c1.position.set(0, deckY + 1.1, -1);
      const w1 = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.77, 0.8, len * 0.45), glass);
      w1.position.set(0, deckY + 1.3, -1);
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.55, 1.5, len * 0.28), white);
      c2.position.set(0, deckY + 2.95, -2);
      const w2 = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.57, 0.6, len * 0.24), glass);
      w2.position.set(0, deckY + 3.0, -2);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3), std(0xcccccc, { metalness: 1 }));
      mast.position.set(0, deckY + 5, -2.5);
      g.add(c1, w1, c2, w2, mast);
      c1.castShadow = c2.castShadow = true;
    }
    info.deckY = deckY;
  } else if (def.kind === 'heli') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.3, 24, 16), paint);
    body.scale.set(1, 0.95, 1.6);
    body.position.y = 1.3;
    body.castShadow = true;
    const win = new THREE.Mesh(new THREE.SphereGeometry(1.32, 24, 16, -Math.PI / 2, Math.PI, 0, Math.PI / 2), glass);
    win.scale.set(1, 0.95, 1.6);
    win.position.y = 1.35;
    win.rotation.x = 0.3;
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.35, 5, 10), paint);
    boom.rotation.x = Math.PI / 2;
    boom.position.set(0, 1.6, -3.8);
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.7), paint);
    fin.position.set(0, 2.1, -6.1);
    g.add(body, win, boom, fin);
    for (const s of [-1, 1]) {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.4), black);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(s * 0.9, 0.05, 0);
      const st1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6), black);
      st1.position.set(s * 0.8, 0.35, 0.8);
      const st2 = st1.clone();
      st2.position.z = -0.8;
      g.add(skid, st1, st2);
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.5), black);
    mast.position.y = 2.6;
    g.add(mast);
    const rotor = new THREE.Group();
    rotor.position.y = 2.85;
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.04, 5.2), black);
      b.position.z = 2.6;
      const piv = new THREE.Group();
      piv.rotation.y = (i * Math.PI) / 2;
      piv.add(b);
      rotor.add(piv);
    }
    g.add(rotor);
    info.rotor = rotor;
    const tr = new THREE.Group();
    tr.position.set(0.12, 2.1, -6.2);
    for (let i = 0; i < 2; i++) {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.2, 0.12), black);
      b.rotation.x = (i * Math.PI) / 2;
      tr.add(b);
    }
    g.add(tr);
    info.tailRotor = tr;
    const tl = new THREE.Mesh(new THREE.SphereGeometry(0.08), tailMat);
    tl.position.set(0, 2.7, -6.4);
    g.add(tl);
  }
  g.traverse((o) => {
    if (o.isMesh) o.receiveShadow = true;
  });
  return info;
}

// Eis in der Waffel
export function makeIceCream(color) {
  const g = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 10), std(0xd9a35b));
  cone.rotation.x = Math.PI;
  cone.position.y = -0.02;
  const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), std(color, { roughness: 0.5 }));
  scoop.position.y = 0.07;
  g.add(cone, scoop);
  return g;
}
