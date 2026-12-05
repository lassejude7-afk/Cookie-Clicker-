// Prozeduraler Mensch mit einfacher 2-Knochen-IK.
// Jedes Körperteil ist ein Mesh, das zwischen zwei Gelenkpunkten platziert wird.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();

export const DIM = {
  thigh: 0.46, shin: 0.45, ankle: 0.08,
  upperArm: 0.30, foreArm: 0.27,
  torso: 0.50, hipW: 0.10, shoulderW: 0.19,
};

// Zwei-Knochen-IK: liefert Position des Mittelgelenks (Knie/Ellbogen)
export function solveIK(root, target, l1, l2, pole, outMid, outEnd) {
  _a.subVectors(target, root);
  let L = _a.length();
  const maxL = l1 + l2 - 1e-3, minL = Math.abs(l1 - l2) + 1e-3;
  const dir = _a.normalize();
  L = Math.min(maxL, Math.max(minL, L));
  const along = (l1 * l1 + L * L - l2 * l2) / (2 * L);
  const h = Math.sqrt(Math.max(0, l1 * l1 - along * along));
  _b.subVectors(pole, root);
  _b.addScaledVector(dir, -_b.dot(dir));
  if (_b.lengthSq() < 1e-8) _b.set(0, 0, 1);
  _b.normalize();
  outMid.copy(root).addScaledVector(dir, along).addScaledVector(_b, h);
  if (outEnd) outEnd.copy(root).addScaledVector(dir, L);
  return outMid;
}

function place(mesh, p0, p1) {
  mesh.position.addVectors(p0, p1).multiplyScalar(0.5);
  _c.subVectors(p1, p0).normalize();
  mesh.quaternion.setFromUnitVectors(UP, _c);
}

const PALETTES = {
  skin: [0xf1c7a5, 0xe0ac87, 0xc68863, 0x8d5a3b, 0x5c3a24, 0xf5d5bd],
  hair: [0x2b1b10, 0x4a3020, 0x111111, 0x8a5a2b, 0xc9a25f, 0x6b3a1e],
  shirt: [0x2d5d8a, 0xb23a3a, 0x2f6f4f, 0xe0e0e0, 0x333842, 0xd98c2b, 0x6a4c93, 0x1f8a8a, 0xf2c14e],
  pants: [0x2c3e5c, 0x1f2328, 0x4b4f55, 0x6b5a45, 0x283a52, 0x3a3a3a],
  shoes: [0xf0f0f0, 0x222222, 0x8a5a3a, 0xc0392b, 0x2a2a2a],
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function randomLook() {
  return {
    skin: pick(PALETTES.skin), hair: pick(PALETTES.hair), shirt: pick(PALETTES.shirt),
    pants: pick(PALETTES.pants), shoes: pick(PALETTES.shoes), helmet: null,
    female: Math.random() < 0.5,
  };
}

export class Human {
  constructor(look = randomLook(), { shadows = true } = {}) {
    this.look = look;
    this.group = new THREE.Group();
    const mat = (c, r = 0.8, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
    const skin = mat(look.skin, 0.55);
    const shirt = mat(look.shirt, 0.85);
    const pants = mat(look.pants, 0.9);
    const shoes = mat(look.shoes, 0.6);
    const hair = mat(look.hair, 0.7);

    const cap = (r, len, m, seg = 10) => {
      const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, seg), m);
      mesh.castShadow = shadows; mesh.receiveShadow = false;
      this.group.add(mesh); return mesh;
    };

    // Torso (Jacke/Shirt)
    this.torso = cap(0.15, DIM.torso - 0.18, shirt, 14);
    this.torso.scale.set(1.2, 1, 0.78);
    this.pelvis = cap(0.135, 0.06, pants, 12);
    this.pelvis.scale.set(1.25, 1, 0.85);
    this.neck = cap(0.05, 0.08, skin, 8);

    // Kopf
    this.head = new THREE.Group();
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.105, 24, 18), skin);
    skull.scale.set(0.92, 1.12, 1.0); skull.castShadow = shadows;
    this.head.add(skull);
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.112, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), hair);
    hairMesh.scale.set(0.95, 1.12, 1.03); hairMesh.position.set(0, 0.012, -0.008); hairMesh.castShadow = shadows;
    this.head.add(hairMesh);
    if (look.female) {
      const pony = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.14, 4, 8), hair);
      pony.position.set(0, -0.04, -0.11); pony.rotation.x = 0.4; pony.castShadow = shadows;
      this.head.add(pony);
    }
    const eyeM = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.2 });
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 6), eyeM);
      eye.position.set(0.037 * s, 0.015, 0.093); this.head.add(eye);
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), skin);
      ear.scale.set(0.5, 1, 0.8); ear.position.set(0.098 * s, 0, 0); this.head.add(ear);
    }
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.04, 8), skin);
    nose.rotation.x = Math.PI / 2; nose.position.set(0, -0.01, 0.11); this.head.add(nose);
    if (look.helmet) {
      const hm = new THREE.MeshPhysicalMaterial({ color: look.helmet, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 });
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.132, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hm);
      helmet.scale.set(0.95, 1.05, 1.1); helmet.position.set(0, 0.025, -0.005); helmet.castShadow = shadows;
      this.head.add(helmet);
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.06), hm);
      visor.position.set(0, 0.07, 0.12); visor.rotation.x = 0.25; this.head.add(visor);
    }
    this.group.add(this.head);

    // Gliedmaßen
    this.limbs = {};
    for (const s of ['L', 'R']) {
      this.limbs['upperArm' + s] = cap(0.048, DIM.upperArm, shirt);
      this.limbs['foreArm' + s] = cap(0.04, DIM.foreArm, skin);
      this.limbs['thigh' + s] = cap(0.075, DIM.thigh, pants);
      this.limbs['shin' + s] = cap(0.058, DIM.shin, pants);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), skin);
      hand.scale.set(0.8, 1.1, 1); hand.castShadow = shadows;
      this.group.add(hand); this.limbs['hand' + s] = hand;
      const shoeG = new THREE.BoxGeometry(0.1, 0.075, 0.26);
      shoeG.translate(0, 0, 0.05);
      const shoe = new THREE.Mesh(shoeG, shoes); shoe.castShadow = shadows;
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.025, 0.27), mat(0xeeeeee, 0.9));
      sole.position.set(0, -0.045, 0.05); shoe.add(sole);
      this.group.add(shoe); this.limbs['shoe' + s] = shoe;
    }

    // Gelenkpunkte
    this.j = {};
    for (const k of ['pelvis', 'neck', 'headC', 'shoulderL', 'shoulderR', 'elbowL', 'elbowR', 'handL', 'handR',
      'hipL', 'hipR', 'kneeL', 'kneeR', 'ankleL', 'ankleR']) this.j[k] = new THREE.Vector3();
    this._tmp = new THREE.Vector3();
    this._pole = new THREE.Vector3();
    this.footYaw = { L: 0, R: 0 };
    this.headYaw = 0;
  }

  // Setzt Meshes anhand der Gelenkpunkte (lokale Koordinaten der Gruppe)
  apply(spineDir) {
    const j = this.j, l = this.limbs;
    place(this.torso, _tmp1.copy(j.pelvis).addScaledVector(spineDir, 0.1), j.neck);
    this.pelvis.position.copy(j.pelvis);
    this.pelvis.quaternion.setFromUnitVectors(UP, spineDir);
    place(this.neck, j.neck, j.headC);
    this.head.position.copy(j.headC).addScaledVector(spineDir, 0.02);
    this.head.quaternion.setFromUnitVectors(UP, spineDir);
    this.head.rotateY(this.headYaw);
    for (const s of ['L', 'R']) {
      place(l['upperArm' + s], j['shoulder' + s], j['elbow' + s]);
      place(l['foreArm' + s], j['elbow' + s], j['hand' + s]);
      l['hand' + s].position.copy(j['hand' + s]);
      place(l['thigh' + s], j['hip' + s], j['knee' + s]);
      place(l['shin' + s], j['knee' + s], j['ankle' + s]);
      const shoe = l['shoe' + s];
      shoe.position.copy(j['ankle' + s]); shoe.position.y -= 0.035;
      shoe.rotation.set(0, this.footYaw[s], 0);
    }
  }

  // Basis: Torso aus Becken + Neigung (vorwärts, seitlich)
  _spine(tilt, side = 0) {
    const d = _spineDir.set(Math.sin(side), Math.cos(tilt), Math.sin(tilt)).normalize();
    const j = this.j;
    j.neck.copy(j.pelvis).addScaledVector(d, DIM.torso);
    j.headC.copy(j.neck).addScaledVector(d, 0.17);
    // Schultern: senkrecht zur Wirbelsäule
    const right = _tmp2.set(1, 0, 0);
    j.shoulderL.copy(j.neck).addScaledVector(right, DIM.shoulderW).addScaledVector(d, -0.06);
    j.shoulderR.copy(j.neck).addScaledVector(right, -DIM.shoulderW).addScaledVector(d, -0.06);
    j.hipL.copy(j.pelvis).addScaledVector(right, DIM.hipW).addScaledVector(d, -0.04);
    j.hipR.copy(j.pelvis).addScaledVector(right, -DIM.hipW).addScaledVector(d, -0.04);
    return d;
  }

  _legs(poleZ = 1) {
    const j = this.j;
    for (const s of ['L', 'R']) {
      this._pole.copy(j['hip' + s]).add(_tmp3.set(0, -0.3, poleZ));
      solveIK(j['hip' + s], j['ankle' + s], DIM.thigh, DIM.shin, this._pole, j['knee' + s], j['ankle' + s]);
    }
  }

  _arms(poleOut = 0.6, poleBack = -0.6, poleDown = -0.4) {
    const j = this.j;
    for (const s of ['L', 'R']) {
      const sx = s === 'L' ? 1 : -1;
      this._pole.copy(j['shoulder' + s]).add(_tmp3.set(poleOut * sx, poleDown, poleBack));
      solveIK(j['shoulder' + s], j['hand' + s], DIM.upperArm, DIM.foreArm, this._pole, j['elbow' + s], j['hand' + s]);
    }
  }

  // Pose auf dem Scooter. grips: {L, R} Positionen im Gruppenraum. deckY: Höhe Trittbrett.
  poseRiding(grips, deckY, deckZ, { crouch = 0.05, lean = 0, pitch = 0, footFront = 0.14, footBack = -0.2 } = {}) {
    const j = this.j;
    // Seitliche Fußstellung (Links vorne)
    j.ankleL.set(0.04, deckY + DIM.ankle, deckZ + footFront);
    j.ankleR.set(-0.05, deckY + DIM.ankle, deckZ + footBack);
    this.footYaw.L = 0.25; this.footYaw.R = 0.55;
    const legH = DIM.thigh + DIM.shin;
    j.pelvis.set(0.0, deckY + DIM.ankle + legH * 0.96 - crouch, deckZ - 0.03 - pitch * 0.25);
    // Neigung so wählen, dass die Hände den Lenker erreichen
    const armLen = DIM.upperArm + DIM.foreArm;
    const want = armLen * (0.78 + Math.min(pitch, 0.6) * 0.3);
    let lo = 0.08 - pitch * 0.6, hi = 1.1;
    for (let i = 0; i < 10; i++) {
      const t = (lo + hi) / 2;
      this._spine(t, lean);
      const d = Math.max(j.shoulderL.distanceTo(grips.L), j.shoulderR.distanceTo(grips.R));
      if (d > want) lo = t; else hi = t;
    }
    const sd = this._spine((lo + hi) / 2, lean).clone();
    j.handL.copy(grips.L); j.handR.copy(grips.R);
    this._legs(1);
    this._arms(0.7, -0.5, -0.5);
    this.headYaw = 0;
    this.apply(sd);
  }

  poseWalking(phase, speed = 1) {
    const j = this.j;
    const s = Math.sin(phase), c = Math.cos(phase);
    const stride = 0.28 * Math.min(1.4, speed);
    j.ankleL.set(0.1, DIM.ankle + Math.max(0, c) * 0.12, s * stride);
    j.ankleR.set(-0.1, DIM.ankle + Math.max(0, -c) * 0.12, -s * stride);
    this.footYaw.L = 0; this.footYaw.R = 0;
    j.pelvis.set(0, DIM.ankle + (DIM.thigh + DIM.shin) * 0.97 + Math.abs(c) * 0.025, 0);
    const sd = this._spine(0.06).clone();
    // Arme schwingen gegengleich
    j.handL.copy(j.shoulderL).add(_tmp3.set(0.05, -0.55, -s * 0.22));
    j.handR.copy(j.shoulderR).add(_tmp3.set(-0.05, -0.55, s * 0.22));
    this._legs(1);
    this._arms(0.2, -0.8, 0);
    this.apply(sd);
  }

  poseStanding(t = 0) {
    this.poseWalking(Math.PI / 2 + Math.sin(t) * 0.05, 0.01);
  }
}

const _tmp1 = new THREE.Vector3();
const _tmp2 = new THREE.Vector3();
const _tmp3 = new THREE.Vector3();
const _spineDir = new THREE.Vector3();
