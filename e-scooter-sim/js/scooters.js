// Scooter-Daten und prozedurale 3D-Modelle
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// vmax in km/h, accel in m/s², range in km (Spiel-Reichweite wird skaliert),
// balance = Wheelie-Gleichgewichtswinkel (rad), wheelieBonus = Multiplikator-Bonus
export const SCOOTERS = [
  {
    id: 'xiaomi-4lite', brand: 'Xiaomi', name: 'Electric Scooter 4 Lite', price: 0,
    vmax: 25, accel: 2.4, range: 20, weight: 16, wheelR: 0.125, wheelbase: 0.86, deckH: 0.15, stemH: 1.16,
    barW: 0.47, balance: 0.42, wheelieBonus: 1.0, suspension: false, offroad: false, dual: false,
    colors: { frame: 0x1b1c1f, accent: 0xd8d8d8, deck: 0x141414, rim: 0x2a2a2a, text: '#ffffff' },
    desc: 'Leichter Einsteiger. Perfekt zum Üben.',
  },
  {
    id: 'segway-g30', brand: 'Segway', name: 'Ninebot Max G30', price: 1200,
    vmax: 30, accel: 2.8, range: 65, weight: 19, wheelR: 0.14, wheelbase: 0.92, deckH: 0.17, stemH: 1.18,
    barW: 0.5, balance: 0.44, wheelieBonus: 1.1, suspension: false, offroad: false, dual: false,
    colors: { frame: 0x3a3d42, accent: 0xf2c200, deck: 0x1c1c1c, rim: 0x222222, text: '#ffffff' },
    desc: 'Der Klassiker. Riesige Reichweite, robust.',
  },
  {
    id: 'xiaomi-4ultra', brand: 'Xiaomi', name: 'Electric Scooter 4 Ultra', price: 2800,
    vmax: 35, accel: 3.4, range: 70, weight: 24, wheelR: 0.15, wheelbase: 0.98, deckH: 0.19, stemH: 1.2,
    barW: 0.54, balance: 0.45, wheelieBonus: 1.2, suspension: true, offroad: false, dual: false,
    colors: { frame: 0x232428, accent: 0xff5a1f, deck: 0x111111, rim: 0x303030, text: '#ff6a2a' },
    desc: 'Doppelfederung, edel und kraftvoll.',
  },
  {
    id: 'kukirin-g2max', brand: 'Kukirin', name: 'G2 Max', price: 5500,
    vmax: 45, accel: 4.2, range: 55, weight: 26, wheelR: 0.155, wheelbase: 1.0, deckH: 0.2, stemH: 1.22,
    barW: 0.58, balance: 0.46, wheelieBonus: 1.35, suspension: true, offroad: false, dual: false,
    colors: { frame: 0x141414, accent: 0xff7a00, deck: 0x101010, rim: 0x1a1a1a, text: '#ff8a1a' },
    desc: 'Stark, schnell und gefedert – ideal für Wheelies.',
  },
  {
    id: 'segway-gt2', brand: 'Segway', name: 'SuperScooter GT2', price: 16000,
    vmax: 70, accel: 6.2, range: 90, weight: 52, wheelR: 0.17, wheelbase: 1.12, deckH: 0.23, stemH: 1.25,
    barW: 0.62, balance: 0.48, wheelieBonus: 1.6, suspension: true, offroad: false, dual: true,
    colors: { frame: 0x0f1012, accent: 0xc9a227, deck: 0x0b0b0b, rim: 0x111111, text: '#e1b93a' },
    desc: 'Dual-Motor Superscooter. Brutale Beschleunigung.',
  },
  {
    id: 'kukirin-g4max', brand: 'Kukirin', name: 'G4 Max', price: 32000,
    vmax: 80, accel: 7.0, range: 70, weight: 48, wheelR: 0.18, wheelbase: 1.15, deckH: 0.25, stemH: 1.27,
    barW: 0.66, balance: 0.5, wheelieBonus: 2.0, suspension: true, offroad: true, dual: true,
    colors: { frame: 0x161616, accent: 0xff6b00, deck: 0x0d0d0d, rim: 0xff6b00, text: '#ff7a10' },
    desc: 'Offroad-Monster mit Stollenreifen. Wheelie-König!',
  },
];

function labelTexture(text, color, bg = null, w = 512, h = 96) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } else g.clearRect(0, 0, w, h);
  g.font = `bold ${Math.floor(h * 0.62)}px "Arial Black", Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color;
  g.fillText(text, w / 2, h / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function gripTapeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const v = 15 + Math.random() * 40;
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 4); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _grip;

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

const UP = new THREE.Vector3(0, 1, 0);
function tubeBetween(p0, p1, r, mat, seg = 12) {
  const len = p0.distanceTo(p1);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
  m.position.addVectors(p0, p1).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, new THREE.Vector3().subVectors(p1, p0).normalize());
  m.castShadow = true;
  return m;
}

function springGeometry(radius, height, turns, wire) {
  const pts = [];
  const n = turns * 24;
  for (let i = 0; i <= n; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, (i / n) * height, Math.sin(a) * radius));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, wire, 6, false);
}

function buildWheel(spec, mats, isFront) {
  const R = spec.wheelR;
  const tireT = spec.offroad ? R * 0.3 : R * 0.24;
  const wheel = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(R - tireT, tireT, 18, 56), mats.tire);
  tire.rotation.y = Math.PI / 2; tire.scale.set(1, 1, 0.85);
  tire.castShadow = true;
  wheel.add(tire);
  if (spec.offroad) {
    const knobs = [];
    const n = 28;
    for (let i = 0; i < n; i++) {
      for (const side of [-1, 1]) {
        const a = (i / n) * Math.PI * 2 + (side > 0 ? Math.PI / n : 0);
        const g = new THREE.BoxGeometry(tireT * 0.7, 0.022, 0.03);
        g.translate(side * tireT * 0.35, R - 0.004, 0);
        g.rotateX(a);
        knobs.push(g);
      }
    }
    const km = new THREE.Mesh(mergeGeometries(knobs), mats.tire);
    km.castShadow = true;
    wheel.add(km);
  }
  const rimR = R - tireT * 1.7;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, tireT * 1.3, 32, 1, true), mats.rim);
  rim.rotation.z = Math.PI / 2; wheel.add(rim);
  // Speichen / Felgenstern
  const hubMotor = (spec.dual || !isFront);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(hubMotor ? rimR * 0.62 : rimR * 0.25, hubMotor ? rimR * 0.62 : rimR * 0.25, tireT * 1.35, 24), mats.hub);
  hub.rotation.z = Math.PI / 2; wheel.add(hub);
  const spokes = [];
  for (let i = 0; i < 5; i++) {
    const g = new THREE.BoxGeometry(tireT * 0.5, rimR, 0.02);
    g.translate(0, rimR / 2, 0); g.rotateX((i / 5) * Math.PI * 2);
    spokes.push(g);
  }
  wheel.add(new THREE.Mesh(mergeGeometries(spokes), mats.rim));
  // Bremsscheibe
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.85, rimR * 0.85, 0.004, 32), mats.disc);
  disc.rotation.z = Math.PI / 2; disc.position.x = -tireT * 0.8; wheel.add(disc);
  return wheel;
}

// Baut ein Scooter-Modell. Lokale Achsen: +z vorne, +y oben, Hinterrad-Aufstandspunkt bei z=-wheelbase/2.
export function buildScooter(spec) {
  const c = spec.colors;
  const mats = {
    frame: new THREE.MeshPhysicalMaterial({ color: c.frame, roughness: 0.32, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
    accent: new THREE.MeshPhysicalMaterial({ color: c.accent, roughness: 0.3, metalness: 0.4, clearcoat: 0.8 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.92 }),
    rim: new THREE.MeshStandardMaterial({ color: c.rim, roughness: 0.28, metalness: 0.85 }),
    hub: new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.4, metalness: 0.7 }),
    disc: new THREE.MeshStandardMaterial({ color: 0xbfc3c8, roughness: 0.25, metalness: 1 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0e0e0e, roughness: 0.85 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.12, metalness: 1 }),
    headlight: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4dc, emissiveIntensity: 3 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 2 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x050a10, emissive: 0x3aa0ff, emissiveIntensity: 0.6, roughness: 0.2 }),
  };
  if (!_grip) _grip = gripTapeTexture();
  mats.grip = new THREE.MeshStandardMaterial({ color: 0xffffff, map: _grip, roughness: 1 });

  const R = spec.wheelR, wb = spec.wheelbase, dH = spec.deckH;
  const root = new THREE.Group();
  const rearZ = -wb / 2, frontZ = wb / 2;

  // Trittbrett
  const deckW = spec.dual ? 0.24 : 0.19;
  const deckStart = rearZ + R * 0.75, deckEnd = frontZ - R * 1.15;
  const deckLen = deckEnd - deckStart;
  const deckT = spec.dual ? 0.085 : 0.065;
  const deckGeo = new THREE.ExtrudeGeometry(roundedRectShape(deckW, deckLen, 0.04), { depth: deckT, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 });
  deckGeo.rotateX(Math.PI / 2);
  const deck = new THREE.Mesh(deckGeo, mats.frame);
  deck.position.set(0, dH, (deckStart + deckEnd) / 2);
  deck.castShadow = true; deck.receiveShadow = true;
  root.add(deck);
  const tape = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(deckW - 0.03, deckLen - 0.05, 0.03)), mats.grip);
  tape.rotation.x = -Math.PI / 2; tape.position.set(0, dH + 0.0135, (deckStart + deckEnd) / 2);
  tape.receiveShadow = true;
  root.add(tape);
  // Seitliche Zierleiste + Markenschriftzug
  const labelM = new THREE.MeshStandardMaterial({ map: labelTexture(spec.brand.toUpperCase(), c.text), transparent: true, roughness: 0.4 });
  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.012, deckLen * 0.9), mats.accent);
    strip.position.set(s * (deckW / 2 + 0.011), dH - deckT * 0.75, (deckStart + deckEnd) / 2);
    root.add(strip);
    const lbl = new THREE.Mesh(new THREE.PlaneGeometry(deckLen * 0.55, deckLen * 0.55 * 96 / 512), labelM);
    lbl.position.set(s * (deckW / 2 + 0.0135), dH - deckT * 0.38, (deckStart + deckEnd) / 2);
    lbl.rotation.y = s * Math.PI / 2;
    root.add(lbl);
  }

  // Hinterrad + Schwinge
  const rearWheel = buildWheel(spec, mats, false);
  rearWheel.position.set(0, R, rearZ);
  root.add(rearWheel);
  const armP0 = new THREE.Vector3(0, dH - deckT * 0.5, deckStart + 0.06);
  for (const s of [-1, 1]) {
    root.add(tubeBetween(new THREE.Vector3(s * 0.045, R, rearZ), armP0.clone().setX(s * 0.05), 0.016, mats.frame));
  }
  // Schutzblech hinten mit Rücklicht
  const fender = new THREE.Mesh(new THREE.TorusGeometry(R + 0.025, 0.012, 6, 24, Math.PI * 0.75), mats.frame);
  fender.scale.set(1, 1, 3.5);
  fender.rotation.y = Math.PI / 2; fender.rotation.z = Math.PI * 0.1;
  fender.position.set(0, R, rearZ);
  // Torus liegt nach Rotation in YZ-Ebene; Bogen von hinten über oben
  fender.castShadow = true;
  root.add(fender);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.025, 0.02), mats.tail);
  tail.position.set(0, R + 0.06, rearZ - R - 0.03);
  root.add(tail);
  if (spec.suspension) {
    const springM = new THREE.MeshStandardMaterial({ color: c.accent, roughness: 0.35, metalness: 0.6 });
    for (const s of spec.dual ? [-1, 1] : [0]) {
      const sp = new THREE.Mesh(springGeometry(0.022, 0.13, 7, 0.0045), springM);
      sp.position.set(s * 0.06, R * 0.6, rearZ + R * 0.55);
      sp.rotation.x = -0.9;
      root.add(sp);
      const damper = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 8), mats.chrome);
      damper.position.copy(sp.position); damper.rotation.x = -0.9; damper.translateY(0.065);
      root.add(damper);
    }
  }
  // Ständer
  const stand = tubeBetween(new THREE.Vector3(-deckW / 2, dH - 0.04, 0), new THREE.Vector3(-deckW / 2 - 0.05, 0.08, -0.12), 0.008, mats.rubber);
  root.add(stand);

  // Lenkung
  const rake = 0.24;
  const steerAxis = new THREE.Group();
  steerAxis.position.set(0, R, frontZ);
  steerAxis.rotation.x = -rake;
  root.add(steerAxis);
  const steer = new THREE.Group();
  steerAxis.add(steer);
  const frontWheel = buildWheel(spec, mats, true);
  steer.add(frontWheel);
  // Gabel
  const forkTop = 0.27;
  for (const s of [-1, 1]) {
    steer.add(tubeBetween(new THREE.Vector3(s * 0.05, 0, 0), new THREE.Vector3(s * 0.04, forkTop, 0), spec.suspension ? 0.017 : 0.013, spec.suspension ? mats.chrome : mats.frame));
    if (spec.suspension) {
      const sp = new THREE.Mesh(springGeometry(0.021, 0.12, 6, 0.0045), new THREE.MeshStandardMaterial({ color: c.accent, roughness: 0.35, metalness: 0.6 }));
      sp.position.set(s * 0.045, 0.1, 0); steer.add(sp);
    }
  }
  const crown = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.05), mats.frame);
  crown.position.set(0, forkTop, 0); crown.castShadow = true; steer.add(crown);
  // Front-Schutzblech
  const ff = new THREE.Mesh(new THREE.TorusGeometry(R + 0.02, 0.01, 6, 18, Math.PI * 0.45), mats.frame);
  ff.scale.set(1, 1, 3.2); ff.rotation.y = Math.PI / 2; ff.rotation.z = Math.PI * 0.3;
  steer.add(ff);
  // Lenksäule
  const stemLen = (spec.stemH - R) / Math.cos(rake);
  const stemR = spec.dual ? 0.028 : 0.022;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(stemR, stemR * 1.15, stemLen - forkTop, 20), mats.frame);
  stem.position.y = forkTop + (stemLen - forkTop) / 2; stem.castShadow = true;
  steer.add(stem);
  const stemStripe = new THREE.Mesh(new THREE.CylinderGeometry(stemR * 1.03, stemR * 1.03, 0.05, 20), mats.accent);
  stemStripe.position.y = forkTop + 0.12; steer.add(stemStripe);
  // Klappmechanismus
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 0.07), mats.frame);
  latch.position.set(0, forkTop + 0.05, -0.01); steer.add(latch);
  // Schriftzug an der Lenksäule
  const stemLbl = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.06), labelM);
  stemLbl.position.set(0, forkTop + 0.4, stemR + 0.002); stemLbl.rotation.z = Math.PI / 2;
  steer.add(stemLbl);
  // Scheinwerfer
  const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.04, 16), mats.frame);
  lampHousing.rotation.x = Math.PI / 2;
  const lampY = spec.dual ? forkTop + 0.06 : stemLen - 0.12;
  lampHousing.position.set(0, lampY, stemR + 0.02); steer.add(lampHousing);
  const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.026, 16), mats.headlight);
  lamp.position.set(0, lampY, stemR + 0.041); steer.add(lamp);
  if (spec.dual) {
    for (const s of [-1, 1]) {
      const l2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.01), mats.headlight);
      l2.position.set(s * 0.07, forkTop - 0.01, 0.03); steer.add(l2);
    }
  }
  // Lenker
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, spec.barW, 12), mats.frame);
  bar.rotation.z = Math.PI / 2; bar.position.y = stemLen; bar.castShadow = true;
  steer.add(bar);
  const grips = {};
  for (const s of [-1, 1]) {
    const g = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.12, 12), mats.rubber);
    g.rotation.z = Math.PI / 2; g.position.set(s * (spec.barW / 2 - 0.05), stemLen, 0);
    steer.add(g);
    const lever = tubeBetween(new THREE.Vector3(s * (spec.barW / 2 - 0.13), stemLen + 0.005, 0.02), new THREE.Vector3(s * (spec.barW / 2 - 0.02), stemLen - 0.01, 0.06), 0.005, mats.chrome);
    steer.add(lever);
    const anchor = new THREE.Object3D();
    anchor.position.set(s * (spec.barW / 2 - 0.06), stemLen + 0.01, 0);
    steer.add(anchor);
    grips[s > 0 ? 'L' : 'R'] = anchor;
  }
  // Display
  const disp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.06), mats.frame);
  disp.position.set(0, stemLen + 0.02, -0.01); steer.add(disp);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.04), mats.screen);
  scr.rotation.x = -Math.PI / 2 + 0.5; scr.position.set(0, stemLen + 0.031, -0.012); steer.add(scr);

  // Hals: Verbindung Trittbrett -> Lenkkopf
  const axisDir = new THREE.Vector3(0, Math.cos(rake), -Math.sin(rake));
  const headPt = new THREE.Vector3(0, R, frontZ).addScaledVector(axisDir, forkTop + 0.02);
  const neckStart = new THREE.Vector3(0, dH - deckT * 0.4, deckEnd - 0.02);
  root.add(tubeBetween(neckStart, headPt, spec.dual ? 0.04 : 0.032, mats.frame, 16));
  const headTube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 16), mats.frame);
  headTube.position.copy(headPt); headTube.rotation.x = -rake; root.add(headTube);

  root.traverse(o => { if (o.isMesh) { o.castShadow = true; } });

  return {
    group: root, steer, frontWheel, rearWheel, grips, mats, spec,
    deckTop: dH + 0.014, deckCenterZ: (deckStart + deckEnd) / 2,
    lampWorldAnchor: lamp,
  };
}
