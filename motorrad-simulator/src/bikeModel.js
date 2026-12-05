// Prozedurales 3D-Modell eines Motorrads inkl. Fahrer
// Koordinaten: x = seitlich, y = oben, z = vorne. Ursprung: Boden, Mitte Radstand.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const DEG = Math.PI / 180;

// gemeinsame Materialien (werden nie entsorgt)
const shared = {};
function sharedMats() {
  if (shared.chrome) return shared;
  const mk = (o) => { const m = new THREE.MeshPhysicalMaterial(o); m.userData.shared = true; return m; };
  shared.chrome = mk({ color: 0xe8e8ec, metalness: 1, roughness: 0.08 });
  shared.alu = mk({ color: 0xa9acb2, metalness: 0.9, roughness: 0.32 });
  shared.darkMetal = mk({ color: 0x26282c, metalness: 0.75, roughness: 0.42 });
  shared.engine = mk({ color: 0x3a3c40, metalness: 0.7, roughness: 0.5 });
  shared.black = mk({ color: 0x0f0f10, metalness: 0.2, roughness: 0.55, clearcoat: 0.4 });
  shared.rubber = mk({ color: 0x121212, metalness: 0, roughness: 0.92 });
  shared.leather = mk({ color: 0x1b1a19, metalness: 0, roughness: 0.62, sheen: 0.4, sheenColor: 0x333333 });
  shared.brownLeather = mk({ color: 0x4a2a16, metalness: 0, roughness: 0.6, sheen: 0.4, sheenColor: 0x664433 });
  shared.disc = mk({ color: 0x8d9096, metalness: 1, roughness: 0.25 });
  shared.glass = mk({ color: 0x9fb3c8, metalness: 0, roughness: 0.02, transparent: true, opacity: 0.35, clearcoat: 1 });
  shared.tinted = mk({ color: 0x1a2230, metalness: 0.2, roughness: 0.05, transparent: true, opacity: 0.6, clearcoat: 1 });
  shared.lightLens = mk({ color: 0xffffff, emissive: 0xfff4d6, emissiveIntensity: 2.2, roughness: 0.05 });
  shared.tailLens = mk({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 1.6, roughness: 0.1 });
  shared.suit = mk({ color: 0x1c1c1f, metalness: 0, roughness: 0.65, sheen: 0.5, sheenColor: 0x444444 });
  shared.visor = mk({ color: 0x050505, metalness: 0.9, roughness: 0.05, clearcoat: 1 });
  shared.white = mk({ color: 0xf4f4f4, roughness: 0.4, clearcoat: 0.5 });
  shared.spring = mk({ color: 0xffb300, metalness: 0.5, roughness: 0.35 });
  return shared;
}

function paintMat(color, matte = false) {
  return new THREE.MeshPhysicalMaterial({
    color, metalness: matte ? 0.1 : 0.45, roughness: matte ? 0.55 : 0.28,
    clearcoat: matte ? 0.1 : 1, clearcoatRoughness: 0.05,
  });
}

function add(parent, mesh, pos, rot, scale) {
  if (pos) mesh.position.copy(pos);
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
  if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function tube(parent, a, b, r, mat, seg = 10, r2) {
  const d = b.clone().sub(a);
  const len = d.length();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2 ?? r, r, len, seg), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, d.normalize());
  return add(parent, m);
}

function limb(parent, a, b, r, mat) {
  const d = b.clone().sub(a);
  const len = Math.max(0.01, d.length());
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.01, len), 6, 12), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, d.normalize());
  return add(parent, m);
}

function box(parent, w, h, l, mat, pos, rot) {
  return add(parent, new THREE.Mesh(new THREE.BoxGeometry(w, h, l), mat), pos, rot);
}

function blob(parent, sx, sy, sz, mat, pos, rot, seg = 28) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.65)), mat);
  return add(parent, m, pos, rot, [sx, sy, sz]);
}

// glattes Seitenprofil (z,y-Punkte), extrudiert in der Breite
function profile(parent, pts, width, mat, bevel = 0.045, opts = {}) {
  let shape;
  if (opts.sharp) shape = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  else {
    const c = new THREE.CatmullRomCurve3(pts.map(([z, y]) => new THREE.Vector3(z, y, 0)), true, 'catmullrom', 0.5);
    shape = new THREE.Shape(c.getPoints(72).map((p) => new THREE.Vector2(p.x, p.y)));
  }
  for (const [hz, hy, hr] of opts.holes || []) { const h = new THREE.Path(); h.absarc(hz, hy, hr, 0, Math.PI * 2, true); shape.holes.push(h); }
  const d = Math.max(0.01, width - bevel * 2);
  const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel * 0.6, bevelSegments: opts.bevelSegments ?? 6, curveSegments: 24 });
  g.translate(0, 0, -d / 2);
  g.rotateY(-Math.PI / 2);
  g.computeVertexNormals();
  return add(parent, new THREE.Mesh(g, mat));
}

// ---------- Räder ----------
function makeWheel(R, tw, wire, M, paint, isFront) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(R - tw, tw, 18, 56), M.rubber);
  tire.rotation.y = Math.PI / 2;
  // Reifen etwas flacher machen
  tire.scale.set(1, 1, 1);
  add(g, tire);
  const rimR = R - tw * 1.85;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.012, 8, 48), wire ? M.alu : paint.rim);
  rim.rotation.y = Math.PI / 2;
  add(g, rim);
  const rim2 = rim.clone(); rim2.scale.set(1.0, 1.0, 1.0); rim2.position.x = tw * 0.5; add(g, rim2);
  const rim3 = rim.clone(); rim3.position.x = -tw * 0.5; add(g, rim3);
  // Nabe
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, tw * 2.4, 16), M.alu);
  hub.rotation.z = Math.PI / 2;
  add(g, hub);
  if (wire) {
    const n = 32;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const side = i % 2 ? 1 : -1;
      const a2 = a + 0.25;
      tube(g, V(side * tw * 0.9, Math.sin(a) * 0.04, Math.cos(a) * 0.04),
        V(side * 0.004, Math.sin(a2) * rimR, Math.cos(a2) * rimR), 0.0035, M.chrome, 4);
    }
  } else {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      for (const off of [-0.12, 0.12]) {
        tube(g, V(0, Math.sin(a) * 0.05, Math.cos(a) * 0.05),
          V(0, Math.sin(a + off) * rimR, Math.cos(a + off) * rimR), 0.011, paint.rim, 6, 0.016);
      }
    }
  }
  // Bremsscheibe(n)
  const discR = Math.min(R * 0.62, 0.16);
  const discs = isFront ? [-1, 1] : [1];
  for (const s of discs) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(discR, discR, 0.006, 32, 1, false), M.disc);
    d.rotation.z = Math.PI / 2;
    d.position.x = s * (tw + 0.02);
    add(g, d);
  }
  return g;
}

// ---------- Konfiguration je Klasse ----------
function classCfg(spec) {
  const v = spec.variant;
  const base = {
    Rf: 0.31, Rr: 0.32, twf: 0.06, twr: 0.085, rake: 24, forkLen: 0.78, seatY: 0.82, seatLen: 0.42,
    bars: 'flat', fairing: 'none', exhaust: v === 1 ? 'under' : 'side', torso: 25, tank: 'normal',
    light: 'round', tail: 'sport', pegs: 'mid', frame: 'trellis',
  };
  switch (spec.classId) {
    case 'scooter': return { ...base, Rf: 0.27, Rr: 0.27, twf: 0.055, twr: 0.065, rake: 27, forkLen: 0.6, seatY: 0.78, seatLen: 0.55, bars: 'scooter', fairing: 'scooter', exhaust: 'scooter', torso: 2, tank: 'none', light: 'shield', tail: 'scooter', pegs: 'floor', frame: 'none' };
    case 'naked': return { ...base, light: v === 2 ? 'twin' : 'round', torso: 22, frame: v === 0 ? 'trellis' : 'spar' };
    case 'sport': return { ...base, bars: 'clip', fairing: 'full', torso: 40, light: 'fairing', pegs: 'high', frame: 'spar' };
    case 'supersport': return { ...base, twr: 0.095, seatY: 0.84, bars: 'clip', fairing: 'full', torso: 50, light: 'fairing', pegs: 'high', frame: 'spar', exhaust: v === 2 ? 'under' : 'side' };
    case 'hyper': return { ...base, twr: 0.1, seatY: 0.83, bars: 'clip', fairing: 'hyper', torso: 54, light: 'fairing', pegs: 'high', frame: 'spar', exhaust: 'side' };
    case 'cruiser': return { ...base, Rf: 0.33, Rr: 0.32, twf: 0.065, twr: 0.09, rake: 31, forkLen: 0.86, seatY: 0.68, seatLen: 0.4, bars: 'high', fairing: v === 2 ? 'batwing' : 'none', exhaust: 'shotgun', torso: -2, tank: 'tear', tail: 'fender', pegs: 'forward', frame: 'cradle' };
    case 'chopper': return { ...base, Rf: 0.36, Rr: 0.31, twf: 0.045, twr: 0.105, rake: 40, forkLen: 1.15, seatY: 0.62, seatLen: 0.32, bars: 'ape', exhaust: 'shotgun', torso: -8, tank: 'peanut', tail: 'fender', pegs: 'forward', frame: 'cradle' };
    case 'enduro': return { ...base, Rf: 0.37, Rr: 0.34, twf: 0.055, twr: 0.075, rake: 27, forkLen: 0.95, seatY: 0.9, seatLen: 0.5, bars: 'mx', fairing: v === 0 ? 'nose' : 'adv', exhaust: 'high', torso: 10, tank: 'adv', light: 'adv', tail: 'mx', frame: 'cradle' };
    case 'motocross': return { ...base, Rf: 0.37, Rr: 0.34, twf: 0.05, twr: 0.07, rake: 26, forkLen: 1.0, seatY: 0.96, seatLen: 0.62, bars: 'mx', fairing: 'mx', exhaust: 'mx', torso: 16, tank: 'mx', light: 'none', tail: 'mx', frame: 'cradle' };
    case 'touring': return { ...base, Rf: 0.32, Rr: 0.32, twf: 0.065, twr: 0.09, rake: 27, forkLen: 0.8, seatY: 0.8, seatLen: 0.55, bars: 'flat', fairing: 'touring', exhaust: 'twin', torso: 6, light: 'fairing', tail: 'touring', frame: 'spar' };
    case 'cafe': return { ...base, twf: 0.055, twr: 0.075, rake: 25, seatY: 0.8, bars: 'clip', fairing: v === 0 ? 'bikini' : 'none', exhaust: 'twin', torso: 36, tank: 'long', tail: 'cafe', frame: 'cradle' };
    case 'supermoto': return { ...base, Rf: 0.31, Rr: 0.31, twf: 0.06, twr: 0.085, rake: 26, forkLen: 0.95, seatY: 0.92, seatLen: 0.6, bars: 'mx', fairing: 'mx', exhaust: 'mx', torso: 14, tank: 'mx', light: 'adv', tail: 'mx', frame: 'cradle' };
    case 'electric': return { ...base, light: v === 1 ? 'round' : 'twin', torso: v === 2 ? 40 : 22, bars: v === 2 ? 'clip' : 'flat', fairing: v === 2 ? 'full' : 'none', exhaust: 'none', frame: 'spar' };
    case 'scrambler': return { ...base, Rf: 0.35, Rr: 0.33, twf: 0.06, twr: 0.078, rake: 26, forkLen: 0.86, seatY: 0.83, seatLen: 0.5, bars: 'wide', exhaust: 'high', torso: 8, tank: 'normal', tail: 'flat', frame: 'cradle' };
  }
  return base;
}

// ---------- Hauptfunktion ----------
export function createBikeModel(spec, opts = {}) {
  const M = sharedMats();
  const cfg = classCfg(spec);
  const W = spec.wheelbase;
  const isMatte = spec.colorName === 'Mattschwarz' || spec.colorName === 'Olivgrün';
  const P = {
    main: paintMat(spec.color, isMatte),
    accent: paintMat(spec.accent),
    rim: new THREE.MeshPhysicalMaterial({ color: spec.variant === 1 ? spec.accent : 0x1a1a1a, metalness: 0.6, roughness: 0.3, clearcoat: 0.6 }),
    frame: spec.variant === 2 ? paintMat(spec.accent) : (cfg.frame === 'trellis' ? paintMat(0xb5121b) : M.darkMetal),
  };
  if (cfg.frame === 'trellis' && spec.variant !== 2) P.frame = paintMat(spec.color === 0xc8102e ? 0x222222 : 0xb5121b);

  const root = new THREE.Group();
  root.name = 'bike';
  const frame = new THREE.Group();
  root.add(frame);

  const Rf = cfg.Rf, Rr = cfg.Rr;
  const rake = cfg.rake * DEG;
  const L = cfg.forkLen;
  const Af = V(0, Rf, W / 2);
  const Ar = V(0, Rr, -W / 2);
  const H = V(0, Rf + L * Math.cos(rake), W / 2 - L * Math.sin(rake));
  const pivot = V(0, Math.max(Rr + 0.12, 0.42), -W / 2 + W * 0.4);
  const E = V(0, Math.max(0.36, Rr + 0.08), (pivot.z + H.z) / 2 + 0.04);
  const seatFrontZ = pivot.z + (cfg.tank === 'none' ? 0.35 : 0.14);
  const seatY = cfg.seatY;

  // ---- Lenkkopf / Gabel / Vorderrad ----
  const steerPivot = new THREE.Group();
  steerPivot.position.copy(H);
  steerPivot.rotation.x = -rake;
  frame.add(steerPivot);
  const steer = new THREE.Group();
  steerPivot.add(steer);

  const forkMat = ['motocross', 'enduro', 'supersport', 'hyper'].includes(spec.classId) ? new THREE.MeshPhysicalMaterial({ color: 0xc9a227, metalness: 1, roughness: 0.18 }) : M.chrome;
  const forkX = cfg.twf + 0.05;
  for (const s of [-1, 1]) {
    tube(steer, V(s * forkX, -L, 0), V(s * forkX, -L * 0.45, 0), 0.026, M.darkMetal, 12);
    tube(steer, V(s * forkX, -L * 0.5, 0), V(s * forkX, 0.08, 0), 0.02, forkMat, 12);
  }
  // Gabelbrücken
  box(steer, forkX * 2 + 0.07, 0.035, 0.08, M.alu, V(0, 0.06, -0.01));
  box(steer, forkX * 2 + 0.07, 0.035, 0.08, M.alu, V(0, -0.12, -0.01));
  // Bremssättel
  for (const s of [-1, 1]) box(steer, 0.03, 0.09, 0.05, spec.classId === 'hyper' || spec.classId === 'supersport' ? new THREE.MeshPhysicalMaterial({ color: 0xd4a017, metalness: 0.6, roughness: 0.3 }) : M.darkMetal, V(s * (cfg.twf + 0.025), -L + 0.12, -0.1));

  const frontWheel = makeWheel(Rf, cfg.twf, spec.wire, M, P, true);
  frontWheel.position.set(0, -L, 0);
  // Vorderrad muss senkrecht stehen: Rotation der Lenkachse rückgängig machen
  frontWheel.rotation.x = 0;
  const frontWheelHolder = new THREE.Group();
  frontWheelHolder.position.set(0, -L, 0);
  frontWheelHolder.rotation.x = rake;
  steer.add(frontWheelHolder);
  frontWheel.position.set(0, 0, 0);
  frontWheelHolder.add(frontWheel);

  // Kotflügel vorne
  if (cfg.fairing === 'mx' || spec.classId === 'enduro') {
    const f = blob(steer, 0.07, 0.02, 0.32, spec.classId === 'motocross' ? P.main : M.white, V(0, 0.0, 0.12), [rake * 0.6, 0, 0]);
    f.position.set(0, -0.12 + 0.03, 0.14);
  } else if (cfg.fairing !== 'scooter') {
    const fender = new THREE.Mesh(new THREE.TorusGeometry(Rf + 0.03, cfg.twf + 0.012, 6, 24, Math.PI * 0.55), cfg.tail === 'fender' ? P.main : (spec.variant === 0 ? P.main : M.black));
    fender.rotation.set(0, Math.PI / 2, 0);
    fender.scale.set(1, 1, 0.9);
    const fh = new THREE.Group();
    fh.position.set(0, -L, 0);
    fh.rotation.x = rake + 0.35;
    fh.add(fender);
    fender.rotation.set(0, Math.PI / 2, Math.PI * 0.22);
    add(fh, fender);
    steer.add(fh);
  }

  // Lenker
  const barY = 0.12;
  let grip = V(0.32, 0, 0);
  const barMat = cfg.bars === 'ape' || cfg.bars === 'high' ? M.chrome : M.darkMetal;
  switch (cfg.bars) {
    case 'clip':
      for (const s of [-1, 1]) tube(steer, V(s * forkX, 0.0, 0), V(s * 0.3, -0.02, -0.06), 0.013, barMat);
      grip = V(0.3, -0.02, -0.06);
      break;
    case 'ape':
      for (const s of [-1, 1]) {
        tube(steer, V(s * 0.06, barY, 0), V(s * 0.2, barY + 0.42, -0.05), 0.014, barMat);
        tube(steer, V(s * 0.2, barY + 0.42, -0.05), V(s * 0.36, barY + 0.42, -0.18), 0.014, barMat);
      }
      grip = V(0.36, barY + 0.42, -0.18);
      break;
    case 'high':
      tube(steer, V(-0.06, barY, 0), V(0.06, barY, 0), 0.016, barMat);
      for (const s of [-1, 1]) {
        tube(steer, V(s * 0.06, barY, 0), V(s * 0.24, barY + 0.14, -0.1), 0.014, barMat);
        tube(steer, V(s * 0.24, barY + 0.14, -0.1), V(s * 0.38, barY + 0.12, -0.22), 0.014, barMat);
      }
      grip = V(0.38, barY + 0.12, -0.22);
      break;
    case 'scooter':
      box(steer, 0.5, 0.08, 0.12, P.main, V(0, barY + 0.05, -0.02));
      blob(steer, 0.1, 0.05, 0.06, M.lightLens, V(0, barY + 0.06, 0.06));
      grip = V(0.3, barY + 0.05, -0.04);
      for (const s of [-1, 1]) tube(steer, V(s * 0.24, barY + 0.05, -0.04), V(s * 0.33, barY + 0.05, -0.04), 0.017, M.rubber);
      break;
    case 'mx':
    case 'wide':
      tube(steer, V(-0.42, barY + 0.08, -0.05), V(0.42, barY + 0.08, -0.05), 0.014, cfg.bars === 'mx' ? M.alu : M.darkMetal);
      box(steer, 0.16, 0.025, 0.03, M.alu, V(0, barY + 0.1, -0.05));
      grip = V(0.4, barY + 0.08, -0.05);
      break;
    default:
      tube(steer, V(-0.36, barY + 0.06, -0.06), V(0.36, barY + 0.06, -0.06), 0.014, barMat);
      tube(steer, V(-0.06, barY, 0), V(-0.1, barY + 0.06, -0.06), 0.016, M.alu);
      tube(steer, V(0.06, barY, 0), V(0.1, barY + 0.06, -0.06), 0.016, M.alu);
      grip = V(0.36, barY + 0.06, -0.06);
  }
  if (cfg.bars !== 'scooter') {
    for (const s of [-1, 1]) {
      tube(steer, V(s * (grip.x - 0.11), grip.y, grip.z), V(s * (grip.x + 0.01), grip.y, grip.z), 0.018, M.rubber);
      // Bremshebel
      tube(steer, V(s * (grip.x - 0.12), grip.y + 0.01, grip.z + 0.03), V(s * (grip.x - 0.02), grip.y + 0.0, grip.z + 0.07), 0.005, M.alu);
    }
    // Spiegel
    if (!['motocross'].includes(spec.classId) && cfg.fairing !== 'full' && cfg.fairing !== 'hyper' && cfg.fairing !== 'touring') {
      for (const s of [-1, 1]) {
        const mb = V(s * (grip.x - 0.12), grip.y + 0.02, grip.z + 0.02);
        const mt = V(s * (grip.x - 0.06), grip.y + 0.26, grip.z + 0.05);
        tube(steer, mb, mt, 0.006, M.chrome);
        blob(steer, 0.05, 0.035, 0.012, M.black, mt.clone().add(V(s * 0.02, 0.01, 0)));
      }
    }
  }

  // Scheinwerfer am Lenkkopf
  if (cfg.light === 'round' || cfg.light === 'adv') {
    const r = cfg.light === 'adv' ? 0.08 : 0.095;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, 0.12, 24), spec.classId === 'cruiser' || spec.classId === 'chopper' ? M.chrome : M.black);
    h.rotation.x = Math.PI / 2 - rake;
    add(steer, h, V(0, -0.06, 0.16));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(r * 0.92, 24), M.lightLens);
    lens.rotation.x = -rake;
    lens.position.set(0, -0.06 + Math.sin(rake) * 0.0, 0.16 + 0.062);
    steer.add(lens);
  } else if (cfg.light === 'twin') {
    for (const s of [-1, 1]) {
      blob(steer, 0.05, 0.06, 0.05, M.black, V(s * 0.06, -0.05, 0.14));
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.042, 18), M.lightLens);
      lens.position.set(s * 0.06, -0.05, 0.19);
      steer.add(lens);
    }
  }
  const headlightAnchor = new THREE.Object3D();
  headlightAnchor.position.set(0, -0.06, 0.25);
  steer.add(headlightAnchor);

  // ---- Rahmen ----
  const fm = P.frame;
  if (cfg.frame === 'spar') {
    for (const s of [-1, 1]) {
      const a = V(s * 0.09, H.y - 0.04, H.z - 0.02);
      const b = V(s * 0.13, pivot.y + 0.08, pivot.z + 0.04);
      const m = tube(frame, a, b, 0.04, M.alu, 6);
      m.scale.set(0.6, 1, 1.6);
      tube(frame, V(s * 0.12, pivot.y + 0.12, pivot.z + 0.02), V(s * 0.12, pivot.y - 0.1, pivot.z), 0.035, M.alu, 8);
    }
  } else if (cfg.frame === 'trellis') {
    for (const s of [-1, 1]) {
      const top = [V(s * 0.08, H.y - 0.03, H.z - 0.02), V(s * 0.12, seatY - 0.12, seatFrontZ + 0.05), V(s * 0.12, pivot.y + 0.1, pivot.z)];
      const bot = [V(s * 0.08, H.y - 0.17, H.z + 0.02), V(s * 0.13, E.y + 0.08, E.z + 0.12), V(s * 0.12, pivot.y - 0.08, pivot.z)];
      for (let i = 0; i < 2; i++) {
        tube(frame, top[i], top[i + 1], 0.013, fm, 6);
        tube(frame, bot[i], bot[i + 1], 0.013, fm, 6);
        tube(frame, top[i], bot[i + 1], 0.01, fm, 6);
      }
      tube(frame, top[0], bot[0], 0.012, fm, 6);
    }
  } else if (cfg.frame === 'cradle') {
    for (const s of [-1, 1]) {
      tube(frame, V(s * 0.02, H.y - 0.02, H.z), V(s * 0.06, seatY - 0.1, pivot.z + 0.12), 0.022, fm, 8);
      tube(frame, V(s * 0.03, H.y - 0.12, H.z + 0.02), V(s * 0.09, E.y - 0.18, E.z + 0.18), 0.02, fm, 8);
      tube(frame, V(s * 0.09, E.y - 0.18, E.z + 0.18), V(s * 0.09, E.y - 0.2, pivot.z), 0.02, fm, 8);
      tube(frame, V(s * 0.09, E.y - 0.2, pivot.z), V(s * 0.08, seatY - 0.1, pivot.z + 0.1), 0.02, fm, 8);
    }
  }
  // Lenkkopfrohr
  tube(frame, H.clone().add(V(0, 0.06 * Math.cos(rake), -0.06 * Math.sin(rake))), H.clone().add(V(0, -0.18 * Math.cos(rake), 0.18 * Math.sin(rake))), 0.035, cfg.frame === 'spar' ? M.alu : fm, 12);
  // Heckrahmen
  const tailEndZ = seatFrontZ - cfg.seatLen - 0.12;
  if (cfg.frame !== 'none') {
    for (const s of [-1, 1]) tube(frame, V(s * 0.08, pivot.y + 0.05, pivot.z + 0.02), V(s * 0.07, seatY - 0.06, tailEndZ + 0.1), 0.012, M.darkMetal, 6);
  }

  // ---- Motor ----
  if (spec.electric) {
    // Akku + Motor
    const bat = box(frame, 0.3, 0.32, 0.5, M.engine, V(0, E.y + 0.02, E.z - 0.02));
    bat.rotation.x = 0.1;
    box(frame, 0.32, 0.03, 0.46, P.accent, V(0, E.y + 0.12, E.z - 0.02));
    const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 24), M.alu);
    mot.rotation.z = Math.PI / 2;
    add(frame, mot, V(0, E.y - 0.12, pivot.z + 0.08));
  } else if (spec.classId !== 'scooter') {
    const ew = spec.cylinders >= 4 ? 0.34 : spec.cylinders === 2 ? 0.26 : 0.2;
    box(frame, ew, 0.24, 0.36, M.engine, V(0, E.y - 0.04, E.z));
    // Kurbelgehäusedeckel
    for (const s of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 24), M.alu);
      c.rotation.z = Math.PI / 2;
      add(frame, c, V(s * (ew / 2 + 0.01), E.y - 0.06, E.z + (s > 0 ? 0.06 : -0.04)));
    }
    if ((spec.classId === 'cruiser' || spec.classId === 'chopper') && spec.cylinders === 2) {
      // V2 mit Kühlrippen
      for (const [ang, dz] of [[0.5, 0.08], [-0.5, -0.08]]) {
        const cyl = new THREE.Group();
        cyl.position.set(0, E.y + 0.06, E.z + dz);
        cyl.rotation.x = ang;
        frame.add(cyl);
        for (let k = 0; k < 7; k++) {
          const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.012, 20), k === 6 ? M.chrome : M.alu);
          add(cyl, fin, V(0, 0.04 + k * 0.03, 0));
        }
        blob(cyl, 0.07, 0.04, 0.07, M.chrome, V(0, 0.25, 0));
      }
    } else {
      const n = spec.cylinders >= 4 ? 4 : spec.cylinders;
      const headMat = spec.classId === 'cafe' || spec.classId === 'scrambler' ? M.alu : M.engine;
      const cyl = new THREE.Group();
      cyl.position.set(0, E.y + 0.08, E.z + 0.08);
      cyl.rotation.x = 0.35;
      frame.add(cyl);
      for (let k = 0; k < 4; k++) box(cyl, ew - 0.02, 0.012, 0.2, headMat, V(0, 0.02 + k * 0.028, 0));
      box(cyl, ew - 0.04, 0.06, 0.18, M.darkMetal, V(0, 0.14, 0));
      // Krümmer
      for (let k = 0; k < n; k++) {
        const x = n === 1 ? 0 : -ew / 2 + 0.04 + (k * (ew - 0.08)) / (n - 1);
        tube(frame, V(x, E.y + 0.1, E.z + 0.2), V(x * 0.7, E.y - 0.12, E.z + 0.26), 0.016, spec.classId === 'cafe' ? M.chrome : M.alu, 8);
      }
    }
    // Kühler
    if (['sport', 'supersport', 'hyper', 'naked', 'touring', 'enduro', 'motocross'].includes(spec.classId)) {
      box(frame, ew + 0.08, 0.26, 0.04, M.darkMetal, V(0, E.y + 0.18, E.z + 0.24), [-0.25, 0, 0]);
    }
  }

  // ---- Schwinge / Hinterrad ----
  for (const s of [-1, 1]) {
    const x = s * (cfg.twr + 0.04);
    const m = tube(frame, V(x, pivot.y, pivot.z), V(x, Rr, Ar.z), 0.024, spec.classId === 'hyper' || spec.classId === 'supersport' ? M.alu : M.darkMetal, 8);
    m.scale.set(0.8, 1, 1.5);
  }
  // Federbein(e)
  if (['cruiser', 'cafe', 'scrambler', 'chopper'].includes(spec.classId)) {
    for (const s of [-1, 1]) {
      tube(frame, V(s * (cfg.twr + 0.05), Rr + 0.02, Ar.z + 0.08), V(s * 0.1, seatY - 0.08, Ar.z + 0.2), 0.022, M.chrome, 8);
    }
  } else {
    tube(frame, V(0, pivot.y + 0.02, pivot.z - 0.08), V(0, seatY - 0.1, pivot.z + 0.05), 0.032, M.spring, 10);
  }
  const rearWheel = makeWheel(Rr, cfg.twr, spec.wire, M, P, false);
  rearWheel.position.copy(Ar);
  frame.add(rearWheel);
  // Kettenschutz / Kettenblatt
  box(frame, 0.012, 0.05, Math.abs(Ar.z - E.z), M.darkMetal, V(-(cfg.twr + 0.07), (Rr + E.y - 0.05) / 2, (Ar.z + E.z) / 2));

  // ---- Karosserie ----
  const tankTopY = seatY + 0.1;
  const tankZ = (H.z + seatFrontZ) / 2 - 0.02;
  const tankLen = (H.z - seatFrontZ) / 2 + 0.04;
  switch (cfg.tank) {
    case 'normal': blob(frame, 0.17, 0.12, tankLen, P.main, V(0, tankTopY - 0.08, tankZ)); break;
    case 'long': blob(frame, 0.15, 0.11, tankLen * 1.08, P.main, V(0, tankTopY - 0.07, tankZ));
      box(frame, 0.02, 0.012, tankLen * 1.6, P.accent, V(0, tankTopY + 0.04, tankZ)); break;
    case 'tear': blob(frame, 0.16, 0.11, tankLen, P.main, V(0, tankTopY - 0.12, tankZ + 0.02)); break;
    case 'peanut': blob(frame, 0.11, 0.1, tankLen * 0.9, P.main, V(0, H.y - 0.12, H.z - tankLen * 0.9), [-0.12, 0, 0]); break;
    case 'adv': blob(frame, 0.2, 0.13, tankLen, P.main, V(0, tankTopY - 0.06, tankZ));
      box(frame, 0.42, 0.14, 0.24, P.accent, V(0, tankTopY - 0.16, tankZ + 0.06)); break;
    case 'mx':
      box(frame, 0.2, 0.14, tankLen * 1.6, P.main, V(0, seatY - 0.04, tankZ + 0.02), [-0.18, 0, 0]);
      for (const s of [-1, 1]) box(frame, 0.02, 0.2, 0.36, P.accent, V(s * 0.13, seatY - 0.1, tankZ + 0.06), [0.3, 0, 0]);
      break;
  }
  // Tankdeckel
  if (cfg.tank !== 'none' && cfg.tank !== 'mx' && cfg.tank !== 'peanut') {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 16), M.alu);
    add(frame, cap, V(0, tankTopY + 0.04, tankZ + 0.04));
  }

  // Sitzbank
  const seatMat = spec.classId === 'cafe' || spec.classId === 'scrambler' || spec.classId === 'chopper' ? M.brownLeather : M.leather;
  const seatMid = seatFrontZ - cfg.seatLen / 2;
  if (cfg.tank === 'mx') {
    box(frame, 0.2, 0.08, cfg.seatLen, seatMat, V(0, seatY, seatMid + 0.05));
  } else if (spec.classId === 'cruiser' || spec.classId === 'chopper') {
    blob(frame, 0.16, 0.05, cfg.seatLen / 2, seatMat, V(0, seatY, seatMid + 0.04));
    blob(frame, 0.12, 0.08, 0.06, seatMat, V(0, seatY + 0.05, seatMid - cfg.seatLen / 2 + 0.08));
  } else {
    const sm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, cfg.seatLen - 0.1, 6, 16), seatMat);
    sm.rotation.x = Math.PI / 2 - 0.08;
    add(frame, sm, V(0, seatY - 0.02, seatMid), null, [1.55, 1, 0.5]);
    sm.rotation.set(Math.PI / 2 - 0.08, 0, 0);
  }

  // Seitendeckel unter der Sitzbank
  if (['naked', 'scrambler', 'enduro', 'cafe', 'sport', 'supersport', 'hyper'].includes(spec.classId)) {
    profile(frame, [[seatFrontZ + 0.04, seatY - 0.05], [seatFrontZ - cfg.seatLen * 0.75, seatY - 0.02], [seatFrontZ - cfg.seatLen * 0.6, seatY - 0.15], [seatFrontZ + 0.02, seatY - 0.22]], 0.27, spec.variant === 1 ? P.accent : P.main, 0.03);
  }
  // Heck
  const tailMat = spec.variant === 1 ? P.accent : P.main;
  const tailLight = (pos) => box(frame, 0.12, 0.03, 0.03, M.tailLens, pos);
  switch (cfg.tail) {
    case 'sport': {
      const tz0 = seatFrontZ - cfg.seatLen - 0.2;
      profile(frame, [[seatFrontZ - 0.08, seatY - 0.04], [tz0 + 0.12, seatY + 0.09], [tz0 - 0.02, seatY + 0.13], [tz0 + 0.02, seatY + 0.04], [seatFrontZ - 0.18, seatY - 0.17]], 0.22, tailMat, 0.03);
      tailLight(V(0, seatY + 0.08, seatFrontZ - cfg.seatLen - 0.235));
      // Kennzeichenhalter
      box(frame, 0.17, 0.12, 0.005, M.white, V(0, Rr + 0.28, Ar.z - 0.05), [0.5, 0, 0]);
      tube(frame, V(0, seatY - 0.08, seatFrontZ - cfg.seatLen - 0.1), V(0, Rr + 0.33, Ar.z - 0.03), 0.01, M.black);
      break;
    }
    case 'fender': {
      const f = new THREE.Mesh(new THREE.TorusGeometry(Rr + 0.03, cfg.twr + 0.02, 8, 24, Math.PI * 0.6), P.main);
      f.rotation.set(0, Math.PI / 2, 0);
      const fg = new THREE.Group(); fg.position.copy(Ar); fg.rotation.x = 0.4; fg.add(f); frame.add(fg);
      f.castShadow = true;
      tailLight(V(0, Rr + Rr * 0.75, Ar.z - Rr * 0.75));
      break;
    }
    case 'cafe': {
      blob(frame, 0.13, 0.08, 0.16, tailMat, V(0, seatY + 0.03, seatFrontZ - cfg.seatLen - 0.02));
      tailLight(V(0, seatY + 0.0, seatFrontZ - cfg.seatLen - 0.17));
      break;
    }
    case 'flat':
      box(frame, 0.16, 0.03, 0.3, M.black, V(0, seatY - 0.06, seatFrontZ - cfg.seatLen - 0.1));
      tailLight(V(0, seatY - 0.08, seatFrontZ - cfg.seatLen - 0.26));
      break;
    case 'mx':
      box(frame, 0.22, 0.03, 0.42, tailMat, V(0, seatY - 0.02, seatFrontZ - cfg.seatLen + 0.0), [-0.25, 0, 0]);
      for (const s of [-1, 1]) box(frame, 0.015, 0.16, 0.3, M.white, V(s * 0.12, seatY - 0.12, seatFrontZ - cfg.seatLen + 0.15));
      if (spec.classId === 'enduro') tailLight(V(0, seatY + 0.0, seatFrontZ - cfg.seatLen - 0.2));
      break;
    case 'touring':
      box(frame, 0.2, 0.1, 0.4, tailMat, V(0, seatY - 0.02, seatFrontZ - cfg.seatLen - 0.05));
      for (const s of [-1, 1]) {
        const pan = box(frame, 0.2, 0.34, 0.5, P.main, V(s * 0.27, Rr + 0.27, Ar.z + 0.12));
        box(frame, 0.005, 0.04, 0.4, M.chrome, V(s * 0.375, Rr + 0.33, Ar.z + 0.12));
        pan.geometry = new THREE.BoxGeometry(0.2, 0.34, 0.5);
      }
      box(frame, 0.42, 0.3, 0.38, P.main, V(0, seatY + 0.16, seatFrontZ - cfg.seatLen - 0.18));
      box(frame, 0.36, 0.04, 0.03, M.tailLens, V(0, seatY + 0.14, seatFrontZ - cfg.seatLen - 0.38));
      break;
    case 'scooter': break;
  }

  // Verkleidungen
  switch (cfg.fairing) {
    case 'full':
    case 'hyper': {
      const fz = H.z, fy = H.y;
      // Verkleidung als geglättetes Seitenprofil
      profile(frame, [[fz + 0.42, fy - 0.15], [fz + 0.3, fy - 0.01], [fz + 0.1, fy + 0.07], [fz - 0.1, fy + 0.0], [fz - 0.2, E.y + 0.2],
        [pivot.z + 0.12, E.y + 0.04], [pivot.z + 0.15, E.y - 0.2], [E.z + 0.05, E.y - 0.3], [E.z + 0.2, E.y - 0.14], [fz + 0.22, fy - 0.3]], 0.4, P.main);
      profile(frame, [[E.z + 0.18, E.y - 0.13], [E.z + 0.02, E.y - 0.29], [pivot.z + 0.16, E.y - 0.21], [pivot.z + 0.15, E.y - 0.12], [E.z + 0.05, E.y - 0.1]], 0.42, P.accent, 0.025);
      // Scheinwerfer
      for (const s of [-1, 1]) {
        const l = box(frame, 0.09, 0.035, 0.012, M.lightLens, V(s * 0.085, fy - 0.12, fz + 0.43), [0.45, s * -0.45, 0]);
        l.castShadow = false;
      }
      // Lufteinlass
      box(frame, 0.08, 0.06, 0.02, M.black, V(0, fy - 0.2, fz + 0.425), [0.4, 0, 0]);
      // Windschild
      const ws = profile(frame, [[fz + 0.3, fy + 0.0], [fz + 0.12, fy + 0.17], [fz - 0.04, fy + 0.17], [fz + 0.06, fy + 0.06]], 0.28, M.tinted, 0.02);
      ws.castShadow = false;
      if (cfg.fairing === 'hyper') {
        for (const s of [-1, 1]) box(frame, 0.12, 0.012, 0.12, M.black, V(s * 0.26, fy - 0.16, fz + 0.2), [0, 0, s * -0.25]);
      }
      break;
    }
    case 'touring': {
      const fz = H.z, fy = H.y;
      profile(frame, [[fz + 0.42, fy - 0.18], [fz + 0.32, fy + 0.08], [fz + 0.05, fy + 0.14], [fz - 0.15, fy + 0.0], [fz - 0.25, E.y + 0.15],
        [pivot.z + 0.1, E.y - 0.0], [pivot.z + 0.14, E.y - 0.14], [E.z + 0.16, E.y - 0.1], [fz + 0.22, fy - 0.34]], 0.48, P.main);
      const ws = profile(frame, [[fz + 0.3, fy + 0.08], [fz + 0.1, fy + 0.36], [fz + 0.0, fy + 0.35], [fz + 0.1, fy + 0.1]], 0.4, M.glass, 0.02);
      ws.castShadow = false;
      for (const s of [-1, 1]) box(frame, 0.12, 0.04, 0.012, M.lightLens, V(s * 0.12, fy - 0.1, fz + 0.42), [0.3, s * -0.3, 0]);
      break;
    }
    case 'batwing': {
      const bw = blob(steer, 0.38, 0.2, 0.14, P.main, V(0, 0.0, 0.08));
      const ws = blob(steer, 0.3, 0.16, 0.04, M.glass, V(0, 0.2, 0.04), [-0.2, 0, 0]);
      ws.castShadow = false; bw.castShadow = true;
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.08, 20), M.lightLens);
      lens.position.set(0, -0.02, 0.22); steer.add(lens);
      break;
    }
    case 'bikini':
    case 'nose': {
      blob(steer, 0.17, 0.15, 0.13, P.main, V(0, -0.03, 0.12));
      const ws = blob(steer, 0.13, 0.12, 0.03, M.tinted, V(0, 0.1, 0.1), [-0.4, 0, 0]);
      ws.castShadow = false;
      if (cfg.light !== 'round' && cfg.light !== 'adv') {
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), M.lightLens);
        lens.position.set(0, -0.04, 0.25); steer.add(lens);
      }
      break;
    }
    case 'adv': {
      blob(frame, 0.2, 0.16, 0.22, P.main, V(0, H.y - 0.06, H.z + 0.12), [0.3, 0, 0]);
      const ws = blob(frame, 0.16, 0.2, 0.05, M.glass, V(0, H.y + 0.18, H.z + 0.06), [-0.35, 0, 0]);
      ws.castShadow = false;
      for (const s of [-1, 1]) box(frame, 0.07, 0.05, 0.01, M.lightLens, V(s * 0.06, H.y - 0.1, H.z + 0.33), [0.3, 0, 0]);
      // Sturzbügel
      for (const s of [-1, 1]) tube(frame, V(s * 0.2, E.y + 0.15, E.z + 0.15), V(s * 0.22, E.y - 0.1, E.z + 0.12), 0.012, M.black);
      break;
    }
    case 'mx': {
      box(steer, 0.24, 0.22, 0.02, M.white, V(0, -0.08, 0.1), [-0.1, 0, 0]);
      // Startnummer
      const num = makeNumberPlate((spec.id % 99) + 1, spec.color);
      num.position.set(0, -0.08, 0.112);
      num.rotation.x = -0.1;
      steer.add(num);
      break;
    }
    case 'scooter': {
      // Beinschild + Bodenbrett + Heckverkleidung
      blob(frame, 0.24, 0.42, 0.1, P.main, V(0, 0.58, W / 2 - 0.25), [-0.35, 0, 0]);
      box(frame, 0.32, 0.06, 0.5, M.black, V(0, 0.3, 0.02));
      blob(frame, 0.26, 0.26, 0.5, P.main, V(0, 0.52, -W / 2 + 0.22));
      box(frame, 0.26, 0.04, 0.12, M.tailLens, V(0, 0.62, -W / 2 - 0.25));
      // Motor/Schwinge links
      box(frame, 0.12, 0.16, 0.5, M.engine, V(-0.1, Rr, -W / 2 + 0.18));
      // vorderer Kotflügel
      blob(steer, 0.09, 0.05, 0.22, P.main, V(0, -L + Rf + 0.06, 0.05), [rake, 0, 0]);
      break;
    }
  }

  // ---- Auspuff ----
  const exM = spec.classId === 'cruiser' || spec.classId === 'chopper' || spec.classId === 'cafe' || spec.classId === 'touring' ? M.chrome : (spec.variant === 0 ? new THREE.MeshPhysicalMaterial({ color: 0x5a5f6a, metalness: 1, roughness: 0.2, iridescence: 0.6 }) : M.alu);
  const muffler = (a, b, r) => {
    tube(frame, a, b, r, exM, 18);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(r * 0.7, 16), M.black);
    cap.position.copy(b);
    cap.lookAt(b.clone().add(b.clone().sub(a)));
    frame.add(cap);
  };
  const exX = cfg.twr + 0.1;
  switch (cfg.exhaust) {
    case 'side':
      tube(frame, V(0.08, E.y - 0.16, E.z + 0.2), V(0.12, E.y - 0.18, pivot.z), 0.022, exM, 8);
      tube(frame, V(0.12, E.y - 0.18, pivot.z), V(exX, Rr + 0.1, pivot.z - 0.12), 0.024, exM, 8);
      muffler(V(exX, Rr + 0.1, pivot.z - 0.12), V(exX + 0.01, Rr + 0.24, Ar.z + 0.18), 0.055);
      break;
    case 'under':
      tube(frame, V(0, E.y - 0.16, E.z + 0.2), V(0, E.y - 0.2, E.z), 0.024, exM, 8);
      box(frame, 0.26, 0.1, 0.24, exM, V(0, E.y - 0.24, pivot.z + 0.12));
      break;
    case 'twin':
      for (const s of [-1, 1]) {
        tube(frame, V(s * 0.08, E.y - 0.14, E.z + 0.22), V(s * 0.14, E.y - 0.2, pivot.z + 0.05), 0.022, exM, 8);
        muffler(V(s * 0.14, E.y - 0.2, pivot.z + 0.05), V(s * exX, Rr + 0.08, Ar.z + 0.05), 0.05);
      }
      break;
    case 'shotgun':
      for (const dy of [0, 0.09]) {
        tube(frame, V(0.12, E.y + 0.1 + dy, E.z + 0.05 - dy), V(0.16, E.y - 0.12 + dy, E.z - 0.05), 0.024, exM, 10);
        muffler(V(0.16, E.y - 0.12 + dy, E.z - 0.05), V(exX + 0.04, Rr - 0.05 + dy * 1.4, Ar.z - 0.12), 0.034);
      }
      break;
    case 'high':
    case 'mx':
      tube(frame, V(0.05, E.y + 0.1, E.z + 0.22), V(0.1, E.y - 0.12, E.z + 0.1), 0.022, exM, 8);
      tube(frame, V(0.1, E.y - 0.12, E.z + 0.1), V(0.15, seatY - 0.2, pivot.z), 0.024, exM, 8);
      muffler(V(0.15, seatY - 0.2, pivot.z), V(0.16, seatY - 0.06, Ar.z + 0.15), 0.048);
      break;
    case 'scooter':
      muffler(V(0.14, Rr + 0.02, -W / 2 + 0.28), V(0.16, Rr + 0.12, -W / 2 - 0.12), 0.05);
      break;
  }

  // ---- Fahrer ----
  let riderHead = null;
  if (opts.rider !== false) {
    const suitMain = new THREE.MeshPhysicalMaterial({ color: spec.accent === 0xf2f2ee ? 0xdddddd : spec.accent, roughness: 0.55, sheen: 0.6, sheenColor: 0x888888, clearcoat: 0.2 });
    const helmet = new THREE.MeshPhysicalMaterial({ color: spec.color, metalness: 0.3, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 });
    const rider = new THREE.Group();
    frame.add(rider);
    const hip = V(0, seatY + 0.1, seatMid + (cfg.tank === 'none' ? 0.05 : 0.04) + (cfg.torso > 35 ? 0.06 : 0));
    const ta = cfg.torso * DEG;
    const torsoLen = 0.5;
    const dir = V(0, Math.cos(ta), Math.sin(ta));
    const shoulder = hip.clone().add(dir.clone().multiplyScalar(torsoLen));
    // Torso
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, torsoLen - 0.12, 6, 16), suitMain);
    torso.position.copy(hip).add(dir.clone().multiplyScalar(torsoLen * 0.5));
    torso.quaternion.setFromUnitVectors(UP, dir);
    add(rider, torso, null, null, [1.15, 1, 0.75]);
    torso.scale.set(1.15, 1, 0.75);
    // Hüfte
    blob(rider, 0.17, 0.11, 0.14, M.suit, hip.clone().add(V(0, 0.02, 0)));
    // Kopf/Helm
    const neck = shoulder.clone().add(dir.clone().multiplyScalar(0.06));
    const headDir = V(0, Math.cos(ta * 0.45), Math.sin(ta * 0.45));
    const headC = neck.clone().add(headDir.clone().multiplyScalar(0.13)).add(V(0, 0, cfg.torso > 30 ? 0.06 : 0.02));
    const hGroup = new THREE.Group();
    hGroup.position.copy(headC);
    rider.add(hGroup);
    blob(hGroup, 0.135, 0.14, 0.155, helmet, V(0, 0, 0));
    const visor = blob(hGroup, 0.11, 0.06, 0.08, M.visor, V(0, 0.0, 0.09));
    visor.scale.set(0.115, 0.06, 0.085);
    box(hGroup, 0.02, 0.02, 0.2, M.white, V(0, 0.13, -0.02));
    riderHead = hGroup;
    // Arme
    const gL = grip.clone();
    // Griffposition im Rahmen-Koordinatensystem (Lenkachse geneigt)
    const toFrame = (p) => {
      const q = p.clone();
      q.applyAxisAngle(V(1, 0, 0), -rake);
      return q.add(H);
    };
    for (const s of [-1, 1]) {
      const sh = shoulder.clone().add(V(s * 0.19, -0.04, 0));
      const g = toFrame(V(s * (gL.x - 0.05), gL.y, gL.z));
      const mid = sh.clone().lerp(g, 0.5).add(V(s * 0.09, -0.07, 0));
      limb(rider, sh, mid, 0.05, suitMain);
      limb(rider, mid, g, 0.045, M.suit);
      blob(rider, 0.045, 0.04, 0.06, M.black, g);
      blob(rider, 0.07, 0.06, 0.07, suitMain, sh);
    }
    // Beine
    let peg, knee;
    for (const s of [-1, 1]) {
      const hp = hip.clone().add(V(s * 0.11, -0.02, 0));
      if (cfg.pegs === 'forward') {
        peg = V(s * 0.24, 0.3, E.z + 0.42);
        knee = V(s * 0.24, seatY + 0.12, (hp.z + peg.z) / 2 + 0.1);
      } else if (cfg.pegs === 'high') {
        peg = V(s * 0.17, 0.36, pivot.z + 0.08);
        knee = V(s * 0.21, seatY + 0.04, hp.z + 0.36);
      } else if (cfg.pegs === 'floor') {
        peg = V(s * 0.12, 0.36, 0.2);
        knee = V(s * 0.17, seatY + 0.16, hp.z + 0.38);
      } else {
        peg = V(s * 0.17, 0.33, pivot.z + 0.14);
        knee = V(s * 0.2, seatY + 0.06, hp.z + 0.36);
      }
      limb(rider, hp, knee, 0.075, s > 0 ? M.suit : M.suit);
      limb(rider, knee, peg.clone().add(V(0, 0.06, 0)), 0.06, M.suit);
      // Stiefel
      box(rider, 0.08, 0.1, 0.24, M.black, peg.clone().add(V(0, 0.04, 0.06)));
      // Fußraste
      if (cfg.pegs !== 'floor') tube(frame, V(s * 0.08, peg.y - 0.02, peg.z), V(s * 0.21, peg.y - 0.02, peg.z), 0.01, M.alu);
    }
  }

  // Seitenständer usw. weggelassen. Schatten für alles setzen
  root.traverse((o) => { if (o.isMesh) { o.castShadow = o.castShadow !== false; o.receiveShadow = true; } });

  return {
    group: root,
    steer,
    frontWheel,
    rearWheel,
    headlightAnchor,
    riderHead,
    dims: { W, Rf, Rr, seatY, H },
    dispose() { disposeObject(root); },
  };
}

function makeNumberPlate(num, color) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#fafafa'; g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#' + new THREE.Color(color).getHexString();
  g.font = 'bold 84px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(num), 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.18), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5 }));
  return m;
}

export function disposeObject(obj) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.geometry?.dispose();
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m || m.userData.shared) continue;
        m.map?.dispose();
        m.dispose();
      }
    }
  });
}

export { V, sharedMats, paintMat, add, tube, limb, box, blob, profile, makeWheel };
