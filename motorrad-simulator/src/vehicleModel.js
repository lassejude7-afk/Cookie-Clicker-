// 3D-Modelle für alle Fahrzeugtypen. Koordinaten: x seitlich, y oben, z vorne; Ursprung: Boden, Mitte Radstand.
import * as THREE from 'three';
import { createBikeModel, disposeObject, V, sharedMats, paintMat, add, tube, limb, box, blob, profile, makeWheel } from './bikeModel.js';

const UP = new THREE.Vector3(0, 1, 0);
const DEG = Math.PI / 180;

export function createVehicleModel(spec, opts = {}) {
  switch (spec.type) {
    case 'car': return spec.classId === 'formula' ? createFormula(spec, opts) : createCar(spec, opts);
    case 'escooter': return createEScooter(spec, opts);
    case 'bicycle': return createBicycle(spec, opts);
    default: return createBikeModel(spec, opts);
  }
}

function setLimb(mesh, a, b) {
  const d = b.clone().sub(a);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, d.normalize());
}

// Zwei-Gelenk-IK: Knie/Ellbogen zwischen a und c, Biegerichtung bend
function ik(a, c, l1, l2, bend) {
  const d = c.clone().sub(a);
  let len = d.length();
  len = Math.min(len, l1 + l2 - 0.001);
  const x = (l1 * l1 - l2 * l2 + len * len) / (2 * len);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const dir = d.normalize();
  const perp = bend.clone().sub(dir.clone().multiplyScalar(bend.dot(dir))).normalize();
  return a.clone().add(dir.multiplyScalar(x)).add(perp.multiplyScalar(h));
}

function riderMats(spec) {
  const M = sharedMats();
  return {
    suitMain: new THREE.MeshPhysicalMaterial({ color: spec.accent === 0xf2f2ee ? 0xdddddd : spec.accent, roughness: 0.6, sheen: 0.5, sheenColor: 0x888888 }),
    pants: M.suit,
    helmet: new THREE.MeshPhysicalMaterial({ color: spec.color, metalness: 0.2, roughness: 0.25, clearcoat: 1 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xd9a383, roughness: 0.7 }),
  };
}

function helmetHead(parent, pos, RM, M, open = false) {
  const g = new THREE.Group();
  g.position.copy(pos);
  parent.add(g);
  blob(g, open ? 0.125 : 0.13, open ? 0.11 : 0.135, open ? 0.14 : 0.15, RM.helmet, V(0, open ? 0.03 : 0, 0));
  if (open) blob(g, 0.09, 0.1, 0.1, RM.skin, V(0, -0.04, 0.03));
  else { const v = blob(g, 0.11, 0.06, 0.08, M.visor, V(0, 0, 0.09)); v.scale.set(0.11, 0.06, 0.085); }
  return g;
}

// ---------------- E-Scooter ----------------
// Abgerundete Platte (Draufsicht w x l), Oberkante bei y = top
function roundedSlab(parent, w, l, h, r, mat, z, top) {
  const s = new THREE.Shape();
  const x0 = -w / 2, y0 = -l / 2;
  s.moveTo(x0 + r, y0); s.lineTo(x0 + w - r, y0); s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
  s.lineTo(x0 + w, y0 + l - r); s.quadraticCurveTo(x0 + w, y0 + l, x0 + w - r, y0 + l);
  s.lineTo(x0 + r, y0 + l); s.quadraticCurveTo(x0, y0 + l, x0, y0 + l - r);
  s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  const bev = Math.min(0.012, h * 0.3);
  const g = new THREE.ExtrudeGeometry(s, { depth: h - bev * 2, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 3, curveSegments: 8 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, top - h + bev, z);
  return add(parent, new THREE.Mesh(g, mat));
}

// Schutzblech als dünner Bogen um eine Achse in x-Richtung (Winkel: 0 = vorne, PI/2 = oben)
function fenderArc(parent, r, width, a0, a1, mat, pos) {
  const g = new THREE.CylinderGeometry(r, r, width, 24, 1, true, a0, a1 - a0);
  g.rotateZ(Math.PI / 2);
  const m = add(parent, new THREE.Mesh(g, mat), pos);
  // Kanten als dünne Wülste
  return m;
}

function scooterWheel(R, tw, M, rimMat, accent, hubMotor, disc) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(R - tw, tw, 14, 48), M.rubber);
  tire.rotation.y = Math.PI / 2; add(g, tire);
  // Profilrillen
  const groove = new THREE.Mesh(new THREE.TorusGeometry(R - 0.002, 0.004, 4, 48), M.black);
  groove.rotation.y = Math.PI / 2; add(g, groove);
  const rimR = R - tw * 1.7;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, tw * 1.7, 28), rimMat);
  rim.rotation.z = Math.PI / 2; add(g, rim);
  // Speichen-Optik auf beiden Seiten
  for (const sx of [-1, 1]) {
    const face = new THREE.Mesh(new THREE.CylinderGeometry(rimR * 0.82, rimR * 0.82, 0.004, 28), M.black);
    face.rotation.z = Math.PI / 2; add(g, face, V(sx * tw * 0.86, 0, 0));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const sp = box(g, 0.006, rimR * 0.78, 0.022, rimMat, V(sx * tw * 0.88, Math.sin(a) * rimR * 0.42, Math.cos(a) * rimR * 0.42));
      sp.rotation.x = -a;
    }
  }
  const hubR = hubMotor ? Math.min(0.06, rimR * 0.7) : 0.025;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(hubR, hubR, tw * 2.1, 24), hubMotor ? M.engine : M.alu);
  hub.rotation.z = Math.PI / 2; add(g, hub);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(hubR * 0.45, hubR * 0.45, tw * 2.3, 16), accent);
  cap.rotation.z = Math.PI / 2; add(g, cap);
  if (disc) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.004, 32), M.disc);
    d.rotation.z = Math.PI / 2; add(g, d, V(tw + 0.012, 0, 0));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; box(g, 0.006, 0.008, 0.008, M.black, V(tw + 0.013, Math.sin(a) * R * 0.42, Math.cos(a) * R * 0.42)); }
  }
  return g;
}

function createEScooter(spec, opts) {
  const M = sharedMats();
  const pro = spec.classId === 'kickpro';
  const P = {
    main: paintMat(spec.color),
    accent: paintMat(spec.accent),
    body: new THREE.MeshPhysicalMaterial({ color: pro ? 0x1d1f23 : 0x2c2f34, metalness: 0.55, roughness: 0.42, clearcoat: 0.3 }),
    grip: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.98 }),
    rim: new THREE.MeshPhysicalMaterial({ color: pro ? 0x2a2a2e : 0x9a9da3, metalness: 0.8, roughness: 0.35 }),
    screen: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0x7fe3ff, emissiveIntensity: 1.4, roughness: 0.2 }),
    led: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: spec.accent === 0xf2f2ee ? 0x66ccff : spec.accent, emissiveIntensity: 2.2 }),
  };
  P.main.side = THREE.DoubleSide;
  const W = spec.wheelbase;
  const R = pro ? 0.135 : 0.11, tw = pro ? 0.04 : 0.027;
  const root = new THREE.Group();
  const frame = new THREE.Group(); root.add(frame);
  const deckTop = pro ? 0.23 : 0.17, deckH = pro ? 0.075 : 0.055, deckW = pro ? 0.23 : 0.155;
  const deckRear = -W / 2 + R * 0.55, deckFront = W / 2 - R - 0.09;
  const deckL = deckFront - deckRear, deckZ = (deckFront + deckRear) / 2;
  // Trittbrett mit Akku, Griffband und Zierstreifen
  roundedSlab(frame, deckW, deckL, deckH, 0.05, P.body, deckZ, deckTop);
  roundedSlab(frame, deckW - 0.03, deckL - 0.06, 0.006, 0.04, P.grip, deckZ - 0.01, deckTop + 0.004);
  for (const sx of [-1, 1]) box(frame, 0.004, 0.012, deckL * 0.8, pro ? P.led : P.accent, V(sx * (deckW / 2 + 0.001), deckTop - deckH * 0.45, deckZ));
  // Unterboden (Akkuwanne)
  roundedSlab(frame, deckW - 0.04, deckL - 0.1, 0.02, 0.03, M.black, deckZ, deckTop - deckH + 0.005);
  // Hinterbau: Schwingen zum Hinterrad
  for (const sx of [-1, 1]) {
    tube(frame, V(sx * (tw + 0.016), deckTop - deckH * 0.5, deckRear + 0.08), V(sx * (tw + 0.016), R, -W / 2), pro ? 0.016 : 0.011, P.body, 8);
    if (pro) tube(frame, V(sx * (tw + 0.02), deckTop + 0.02, deckRear + 0.02), V(sx * (tw + 0.02), R + 0.06, -W / 2 + 0.02), 0.022, M.spring, 10);
  }
  // Hinterrad + flaches Schutzblech mit Rücklicht
  const rearWheel = scooterWheel(R, tw, M, P.rim, P.accent, pro, true);
  rearWheel.position.set(0, R, -W / 2);
  frame.add(rearWheel);
  fenderArc(frame, R + 0.018, tw * 2 + 0.03, 0.75, 2.75, P.main, V(0, R, -W / 2));
  const tl = new THREE.Vector3(0, R + Math.sin(2.7) * (R + 0.02), -W / 2 + Math.cos(2.7) * (R + 0.02));
  box(frame, tw * 2 + 0.02, 0.018, 0.02, M.tailLens, tl);
  // Seitenständer (eingeklappt, links)
  tube(frame, V(-deckW / 2 + 0.01, deckTop - deckH, deckZ - 0.05), V(-deckW / 2 - 0.01, deckTop - deckH - 0.02, deckZ - 0.22), 0.007, M.darkMetal, 6);

  // Lenkachse durch die Vorderradachse, Lenkkopf über dem Hals
  const rake = (pro ? 17 : 14) * DEG;
  const A = V(0, R, W / 2);
  const headY = deckTop + (pro ? 0.13 : 0.11);
  const t = (headY - R) / Math.cos(rake);
  const H = A.clone().add(V(0, Math.cos(rake) * t, -Math.sin(rake) * t));
  // Hals: geschwungen vom Trittbrett nach oben
  const neck = new THREE.CatmullRomCurve3([
    V(0, deckTop - deckH * 0.5, deckFront - 0.06), V(0, deckTop - 0.005, deckFront + 0.02),
    V(0, (deckTop + H.y) / 2 + 0.01, (deckFront + H.z) / 2 + 0.01), H.clone().add(V(0, -0.03, -0.02)),
  ]);
  add(frame, new THREE.Mesh(new THREE.TubeGeometry(neck, 16, pro ? 0.04 : 0.03, 12), P.body));
  const headTube = tube(frame, H.clone().add(V(0, -0.06 * Math.cos(rake), 0.06 * Math.sin(rake))), H.clone().add(V(0, 0.06 * Math.cos(rake), -0.06 * Math.sin(rake))), pro ? 0.04 : 0.032, P.body, 16);
  void headTube;

  const steerPivot = new THREE.Group(); steerPivot.position.copy(H); steerPivot.rotation.x = -rake; frame.add(steerPivot);
  const steer = new THREE.Group(); steerPivot.add(steer);
  const stemTop = (1.12 - H.y) / Math.cos(rake);
  const axleY = -t;
  // Gabel
  for (const sx of [-1, 1]) {
    tube(steer, V(sx * (tw + 0.014), axleY, 0), V(sx * (tw + 0.014), -0.05, 0), pro ? 0.018 : 0.012, pro ? M.alu : P.body, 10);
    if (pro) tube(steer, V(sx * (tw + 0.014), axleY + R * 0.9, 0), V(sx * (tw + 0.014), axleY + R * 0.9 + 0.12, 0), 0.024, M.spring, 10);
  }
  box(steer, tw * 2 + 0.05, 0.03, 0.05, P.body, V(0, -0.05, 0));
  // Klappgelenk mit Hebel
  box(steer, 0.06, 0.08, 0.07, P.body, V(0, 0.1, 0));
  box(steer, 0.014, 0.1, 0.022, P.accent, V(0.036, 0.1, 0.02), [0.25, 0, 0]);
  // Lenkstange
  const sr = pro ? 0.026 : 0.019;
  tube(steer, V(0, 0.13, 0), V(0, stemTop - 0.02, 0), sr, P.main, 16);
  if (pro) for (const sx of [-1, 1]) tube(steer, V(sx * 0.03, 0.15, -0.01), V(sx * 0.03, stemTop - 0.08, -0.01), 0.012, P.main, 10);
  // Lenker mit Griffen, Display, Bremshebel, Daumengas, Klingel
  const hw = pro ? 0.31 : 0.26;
  const bar = new THREE.CatmullRomCurve3([V(-hw, stemTop + 0.01, -0.01), V(-0.06, stemTop, 0), V(0.06, stemTop, 0), V(hw, stemTop + 0.01, -0.01)]);
  add(steer, new THREE.Mesh(new THREE.TubeGeometry(bar, 12, 0.012, 8), M.darkMetal));
  for (const sx of [-1, 1]) {
    const gr = tube(steer, V(sx * (hw - 0.11), stemTop + 0.008, -0.008), V(sx * (hw + 0.005), stemTop + 0.011, -0.01), 0.018, M.rubber, 12);
    void gr;
    blob(steer, 0.02, 0.02, 0.02, M.rubber, V(sx * (hw + 0.006), stemTop + 0.011, -0.01), null, 10);
    // Bremshebel (links) bzw. Gas (rechts)
    if (sx < 0) tube(steer, V(-hw + 0.14, stemTop + 0.01, 0.02), V(-hw + 0.03, stemTop - 0.005, 0.07), 0.006, M.alu, 6);
    else box(steer, 0.03, 0.035, 0.012, M.black, V(hw - 0.13, stemTop + 0.005, 0.03), [-0.4, 0, 0]);
  }
  roundedSlab(steer, 0.1, 0.07, 0.022, 0.015, M.black, 0, stemTop + 0.028);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.04), P.screen);
  scr.rotation.x = -Math.PI / 2 + 0.25; scr.position.set(0, stemTop + 0.031, 0.002); steer.add(scr);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.012, 16), M.chrome);
  add(steer, bell, V(-hw + 0.17, stemTop + 0.022, 0));
  // Scheinwerfer
  const lampY = pro ? 0.42 : stemTop - 0.14;
  const lampPos = pro ? [-0.035, 0.035] : [0];
  for (const lx of lampPos) {
    const hous = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.035, 16), M.black);
    hous.rotation.x = Math.PI / 2; add(steer, hous, V(lx, lampY, sr + 0.015));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.026, 16), M.lightLens);
    lens.position.set(lx, lampY, sr + 0.034); steer.add(lens);
  }
  const headlightAnchor = new THREE.Object3D(); headlightAnchor.position.set(0, lampY, sr + 0.05); steer.add(headlightAnchor);
  // Vorderrad (Nabenmotor) + vorderes Schutzblech
  const fh = new THREE.Group(); fh.position.set(0, axleY, 0); fh.rotation.x = rake; steer.add(fh);
  const frontWheel = scooterWheel(R, tw, M, P.rim, P.accent, !pro || true, pro);
  fh.add(frontWheel);
  fenderArc(fh, R + 0.016, tw * 2 + 0.024, 0.15, 1.9, P.main, V(0, 0, 0));

  // Fahrer (stehend, ein Fuß vorne, einer hinten)
  let riderHead = null;
  if (opts.rider !== false) {
    const RM = riderMats(spec);
    const rider = new THREE.Group(); frame.add(rider);
    const gripW = (x) => { const p = V(x, stemTop + 0.01, -0.01); p.applyAxisAngle(V(1, 0, 0), -rake); return p.add(H); };
    const footF = V(0.035, deckTop + 0.05, deckFront - 0.12), footB = V(-0.035, deckTop + 0.05, deckRear + 0.14);
    const hip = V(0, deckTop + 0.9, (footF.z + footB.z) / 2 - 0.02);
    for (const [s, f] of [[1, footF], [-1, footB]]) {
      const hp = hip.clone().add(V(s * 0.1, 0, 0));
      const knee = ik(hp, f, 0.45, 0.45, V(0, 0, 1));
      limb(rider, hp, knee, 0.07, RM.pants);
      limb(rider, knee, f.clone().add(V(0, 0.04, 0)), 0.055, RM.pants);
      box(rider, 0.09, 0.08, 0.24, M.white, f.clone().add(V(0, 0.0, 0.05)));
    }
    const ta = 12 * DEG;
    const sh = hip.clone().add(V(0, Math.cos(ta) * 0.5, Math.sin(ta) * 0.5));
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.36, 6, 14), RM.suitMain);
    torso.position.copy(hip).lerp(sh, 0.5); torso.rotation.x = ta; add(rider, torso, null, null, [1.1, 1, 0.75]);
    blob(rider, 0.16, 0.1, 0.12, RM.pants, hip);
    for (const s of [-1, 1]) {
      const shp = sh.clone().add(V(s * 0.19, -0.04, 0));
      const g = gripW(s * (hw - 0.05));
      const el = ik(shp, g, 0.3, 0.3, V(s * 0.6, -0.6, -0.4));
      limb(rider, shp, el, 0.045, RM.suitMain); limb(rider, el, g, 0.04, RM.skin);
    }
    riderHead = helmetHead(rider, sh.clone().add(V(0, 0.22, 0.04)), RM, M);
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: root, steer, frontWheel, rearWheel, headlightAnchor, riderHead, dims: { W, Rf: R, Rr: R, seatY: 1 }, dispose() { disposeObject(root); } };
}

// ---------------- Fahrrad ----------------
function createBicycle(spec, opts) {
  const M = sharedMats();
  const st = spec.style;
  const P = { main: paintMat(spec.color), accent: paintMat(spec.accent), rim: M.darkMetal };
  const W = spec.wheelbase;
  const R = st === 'bmx' ? 0.255 : st === 'road' ? 0.34 : st === 'mtb' ? 0.37 : 0.35;
  const tw = st === 'mtb' ? 0.032 : st === 'bmx' ? 0.028 : st === 'road' ? 0.013 : 0.02;
  const root = new THREE.Group();
  const frame = new THREE.Group(); root.add(frame);
  const Ar = V(0, R, -W / 2), Af = V(0, R, W / 2);
  const BB = V(0, st === 'bmx' ? 0.3 : 0.3, -W / 2 + (st === 'bmx' ? 0.37 : 0.43));
  const seatH = st === 'bmx' ? 0.3 : 0.52;
  const ST = V(0, BB.y + seatH, BB.z - 0.15);
  const rake = (st === 'mtb' ? 24 : 18) * DEG;
  const HT = V(0, st === 'bmx' ? 0.78 : st === 'road' ? 0.9 : 0.95, W / 2 - (st === 'mtb' ? 0.36 : 0.26));
  const HB = HT.clone().add(V(0, -0.14 * Math.cos(rake), 0.14 * Math.sin(rake)));
  const r = st === 'mtb' ? 0.024 : st === 'road' ? 0.017 : 0.019;
  const fm = P.main;
  if (st === 'city') {
    tube(frame, BB, V(0, 0.55, HB.z - 0.15), r, fm); tube(frame, V(0, 0.55, HB.z - 0.15), HB, r, fm);
    tube(frame, BB.clone().add(V(0, 0.02, 0.05)), V(0, 0.62, HB.z - 0.1), r * 0.8, fm);
  } else {
    tube(frame, ST.clone().add(V(0, -0.05, 0)), HT, r, fm);
    tube(frame, BB, HB, r * 1.25, fm);
  }
  tube(frame, BB, ST, r, fm);
  for (const s of [-1, 1]) {
    tube(frame, BB.clone().add(V(s * 0.03, 0, 0)), Ar.clone().add(V(s * (tw + 0.03), 0, 0)), r * 0.6, fm);
    tube(frame, ST.clone().add(V(s * 0.02, -0.04, 0)), Ar.clone().add(V(s * (tw + 0.03), 0, 0)), r * 0.55, fm);
  }
  tube(frame, HB, HT.clone().add(V(0, 0.04, -0.02)), r * 1.3, M.darkMetal);
  if (st === 'mtb') {
    // Federbein
    tube(frame, ST.clone().lerp(BB, 0.45).add(V(0, 0, 0.02)), BB.clone().lerp(HB, 0.35), 0.022, M.spring);
  }
  if (spec.electric) {
    const bat = box(frame, 0.09, 0.09, 0.42, M.engine, BB.clone().lerp(HB, 0.5).add(V(0, 0.05, 0)));
    bat.quaternion.setFromUnitVectors(V(0, 0, 1), HB.clone().sub(BB).normalize());
    const mot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 20), M.engine);
    mot.rotation.z = Math.PI / 2; add(frame, mot, BB.clone().add(V(0, 0.02, 0.02)));
  }
  // Sattel
  const saddle = ST.clone().add(V(0, st === 'bmx' ? 0.05 : 0.17, -0.06));
  tube(frame, ST, saddle, 0.013, M.alu);
  blob(frame, 0.075, 0.03, 0.14, M.leather, saddle.clone().add(V(0, 0.02, 0.02)));
  // Hinterrad
  const rearWheel = makeWheel(R, tw, true, M, P, false);
  rearWheel.position.copy(Ar); frame.add(rearWheel);
  // Kurbel
  const crank = new THREE.Group(); crank.position.copy(BB); frame.add(crank);
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.008, 28), M.alu); ring.rotation.z = Math.PI / 2; ring.position.x = 0.07; crank.add(ring);
  const pedals = [];
  for (const s of [1, -1]) {
    const arm = new THREE.Group(); arm.rotation.x = s > 0 ? 0 : Math.PI; crank.add(arm);
    tube(arm, V(s * 0.08, 0, 0), V(s * 0.08, -0.17, 0), 0.012, M.alu);
    box(arm, 0.1, 0.02, 0.07, M.black, V(s * 0.13, -0.17, 0));
    const anchor = new THREE.Object3D(); anchor.position.set(s * 0.13, -0.17, 0); arm.add(anchor);
    pedals.push(anchor);
  }
  box(frame, 0.006, 0.01, Math.abs(Ar.z - BB.z), M.darkMetal, V(0.07, (Ar.y + BB.y) / 2 + 0.05, (Ar.z + BB.z) / 2));
  // Lenkung
  const steerPivot = new THREE.Group(); steerPivot.position.copy(HT); steerPivot.rotation.x = -rake; frame.add(steerPivot);
  const steer = new THREE.Group(); steerPivot.add(steer);
  const forkLen = (HT.y - R) / Math.cos(rake);
  for (const s of [-1, 1]) tube(steer, V(s * (tw + 0.025), -forkLen, 0), V(s * 0.03, -0.12, 0), st === 'mtb' ? 0.02 : 0.012, st === 'mtb' ? M.alu : fm);
  if (st === 'mtb') for (const s of [-1, 1]) tube(steer, V(s * 0.035, -0.12, 0), V(s * 0.035, -forkLen * 0.45, 0), 0.025, M.darkMetal);
  const fh = new THREE.Group(); fh.position.set(0, -forkLen, 0); fh.rotation.x = rake; steer.add(fh);
  const frontWheel = makeWheel(R, tw, true, M, P, false); fh.add(frontWheel);
  tube(steer, V(0, -0.05, 0), V(0, 0.12, -0.02), 0.014, M.alu);
  let grip;
  if (st === 'road') {
    tube(steer, V(-0.21, 0.12, 0.05), V(0.21, 0.12, 0.05), 0.013, M.white);
    for (const s of [-1, 1]) { tube(steer, V(s * 0.21, 0.12, 0.05), V(s * 0.21, 0.0, 0.12), 0.013, M.white); tube(steer, V(s * 0.21, 0.0, 0.12), V(s * 0.21, -0.06, 0.02), 0.013, M.white); }
    grip = V(0.21, 0.12, 0.08);
  } else if (st === 'city') {
    for (const s of [-1, 1]) tube(steer, V(0, 0.16, 0), V(s * 0.3, 0.2, -0.16), 0.013, M.chrome);
    grip = V(0.28, 0.2, -0.15);
  } else if (st === 'bmx') {
    for (const s of [-1, 1]) tube(steer, V(s * 0.08, 0.1, 0), V(s * 0.12, 0.32, -0.03), 0.012, M.chrome);
    tube(steer, V(-0.3, 0.32, -0.03), V(0.3, 0.32, -0.03), 0.012, M.chrome);
    tube(steer, V(-0.1, 0.22, -0.02), V(0.1, 0.22, -0.02), 0.01, M.chrome);
    grip = V(0.27, 0.32, -0.03);
  } else {
    tube(steer, V(-0.38, 0.14, 0.02), V(0.38, 0.14, 0.02), 0.014, M.darkMetal);
    grip = V(0.34, 0.14, 0.02);
  }
  for (const s of [-1, 1]) tube(steer, V(s * (grip.x - 0.06), grip.y, grip.z), V(s * (grip.x + 0.05), grip.y, grip.z), 0.017, M.rubber);
  const headlightAnchor = new THREE.Object3D(); headlightAnchor.position.set(0, 0.05, 0.08); steer.add(headlightAnchor);
  if (st === 'city' || spec.electric) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.035, 0.06, 16), M.black); l.rotation.x = Math.PI / 2 - rake; add(steer, l, V(0, 0.02, 0.08));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), M.lightLens); lens.position.set(0, 0.02, 0.112); lens.rotation.x = -rake; steer.add(lens);
  }
  // Fahrer mit tretenden Beinen
  let riderHead = null, animate = null;
  if (opts.rider !== false) {
    const RM = riderMats(spec);
    const rider = new THREE.Group(); frame.add(rider);
    const standing = st === 'bmx';
    const hip = saddle.clone().add(V(0, standing ? 0.38 : 0.08, standing ? 0.12 : 0.0));
    const gripF = (x) => { const p = V(x, grip.y, grip.z); p.applyAxisAngle(V(1, 0, 0), -rake); return p.add(HT); };
    const g0 = gripF(0.3);
    const shoulder = hip.clone().lerp(V(0, g0.y, g0.z), 0.62).add(V(0, 0.22, 0));
    const tdir = shoulder.clone().sub(hip).normalize();
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, Math.max(0.1, shoulder.distanceTo(hip) - 0.18), 6, 14), RM.suitMain);
    torso.position.copy(hip).lerp(shoulder, 0.5); torso.quaternion.setFromUnitVectors(UP, tdir);
    add(rider, torso, null, null, [1.1, 1, 0.75]);
    blob(rider, 0.15, 0.1, 0.12, RM.pants, hip);
    for (const s of [-1, 1]) {
      const shp = shoulder.clone().add(V(s * 0.18, -0.03, 0));
      const g = gripF(s * (grip.x - 0.01));
      const el = ik(shp, g, 0.3, 0.32, V(s * 0.5, -0.7, -0.3));
      limb(rider, shp, el, 0.045, RM.suitMain); limb(rider, el, g, 0.04, RM.skin);
    }
    riderHead = helmetHead(rider, shoulder.clone().add(tdir.clone().multiplyScalar(0.1)).add(V(0, 0.15, 0.08)), RM, M);
    // Beine dynamisch
    const legs = [1, -1].map((s) => {
      const th = add(rider, new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.36, 6, 12), RM.pants));
      const sh = add(rider, new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.38, 6, 12), RM.pants));
      const shoe = add(rider, new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.22), M.black));
      return { s, th, sh, shoe };
    });
    const tmp = new THREE.Vector3();
    let crankAng = 0.6;
    animate = (dt, v, throttle) => {
      if (throttle > 0.05 && v > 0.3) crankAng += (v / R) * dt * 0.42;
      crank.rotation.x = crankAng;
      crank.updateMatrixWorld(true);
      rider.updateMatrixWorld(true);
      legs.forEach((L, i) => {
        tmp.setFromMatrixPosition(pedals[i].matrixWorld);
        const foot = rider.worldToLocal(tmp.clone()).add(V(0, 0.05, 0));
        const hp = hip.clone().add(V(L.s * 0.1, -0.02, 0));
        const knee = ik(hp, foot, 0.46, 0.46, V(0, 0.3, 1));
        setLimb(L.th, hp, knee); setLimb(L.sh, knee, foot);
        L.shoe.position.copy(foot).add(V(0, -0.02, 0.04));
      });
    };
    animate(0, 0, 0);
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: root, steer, frontWheel, rearWheel, headlightAnchor, riderHead, animate, dims: { W, Rf: R, Rr: R, seatY: saddle.y }, dispose() { disposeObject(root); } };
}

// ---------------- Autos ----------------
const CAR = {
  compact: { L: 3.9, Wd: 1.75, H: 1.48, gc: 0.14, nb: 0.45, hb: 0.88, ws: 0.95, rf: 1.6, rr: 0.55, bk: 0.12, tb: 0.98, R: 0.31, tw: 0.2 },
  sedan: { L: 4.85, Wd: 1.85, H: 1.45, gc: 0.14, nb: 0.5, hb: 0.9, ws: 1.4, rf: 2.05, rr: 1.35, bk: 0.75, tb: 0.98, R: 0.33, tw: 0.24 },
  suv: { L: 4.8, Wd: 1.95, H: 1.75, gc: 0.22, nb: 0.6, hb: 1.08, ws: 1.25, rf: 1.85, rr: 0.4, bk: 0.12, tb: 1.15, R: 0.38, tw: 0.26 },
  pickup: { L: 5.5, Wd: 2.0, H: 1.85, gc: 0.26, nb: 0.7, hb: 1.15, ws: 1.55, rf: 2.1, rr: 3.0, bk: 3.08, tb: 1.15, R: 0.4, tw: 0.28, bed: true },
  muscle: { L: 4.9, Wd: 1.92, H: 1.36, gc: 0.13, nb: 0.55, hb: 0.9, ws: 1.85, rf: 2.4, rr: 1.5, bk: 0.6, tb: 0.95, R: 0.35, tw: 0.28 },
  sports: { L: 4.5, Wd: 1.9, H: 1.28, gc: 0.11, nb: 0.38, hb: 0.75, ws: 1.5, rf: 2.1, rr: 1.3, bk: 0.35, tb: 0.9, R: 0.34, tw: 0.27, wing: 1 },
  super: { L: 4.6, Wd: 2.0, H: 1.15, gc: 0.1, nb: 0.32, hb: 0.68, ws: 1.25, rf: 1.95, rr: 1.75, bk: 0.4, tb: 0.9, R: 0.35, tw: 0.3, wing: 2 },
  rally: { L: 4.1, Wd: 1.85, H: 1.45, gc: 0.2, nb: 0.5, hb: 0.92, ws: 1.0, rf: 1.65, rr: 0.55, bk: 0.12, tb: 1.02, R: 0.33, tw: 0.22, wing: 3 },
  classic: { L: 4.0, Wd: 1.62, H: 1.5, gc: 0.18, nb: 0.55, hb: 0.86, ws: 1.4, rf: 1.85, rr: 1.05, bk: 0.5, tb: 0.9, R: 0.33, tw: 0.17, chrome: true },
  ev: { L: 4.7, Wd: 1.9, H: 1.45, gc: 0.15, nb: 0.48, hb: 0.88, ws: 1.15, rf: 1.9, rr: 0.9, bk: 0.25, tb: 0.98, R: 0.34, tw: 0.24, ev: true },
};

function carWheel(R, w, M, rimMat, side) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(R, R, w, 36), M.rubber);
  tire.rotation.z = Math.PI / 2; add(g, tire);
  // Reifenflanke abgerundet
  for (const sx of [-1, 1]) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(R - 0.04, 0.04, 8, 36), M.rubber);
    t.rotation.y = Math.PI / 2; t.position.x = sx * (w / 2 - 0.01); add(g, t);
  }
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.66, R * 0.66, w + 0.01, 30), rimMat);
  rim.rotation.z = Math.PI / 2; add(g, rim);
  const face = new THREE.Group(); face.position.x = side * (w / 2 + 0.008); g.add(face);
  const n = 5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const sp = new THREE.Mesh(new THREE.BoxGeometry(0.02, R * 0.56, 0.06), rimMat);
    sp.position.set(0, Math.cos(a) * R * 0.3, Math.sin(a) * R * 0.3); sp.rotation.x = -a; add(face, sp);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.14, R * 0.14, 0.03, 16), M.darkMetal);
  hub.rotation.z = Math.PI / 2; add(face, hub);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.02, 28), M.disc);
  disc.rotation.z = Math.PI / 2; disc.position.x = -side * 0.02; add(g, disc);
  return g;
}

// Bogenpunkte so ordnen, dass sie entlang der Unterkante von hinten nach vorne laufen
function archOrder(pts) {
  return pts[0][0] < pts[pts.length - 1][0] ? pts : pts.slice().reverse();
}

function createCar(spec, opts) {
  const M = sharedMats();
  const c = CAR[spec.classId] || CAR.sedan;
  const L = c.L, Wd = c.Wd, W = Math.min(spec.wheelbase, L - 2 * c.R - 0.5);
  const body = paintMat(spec.color);
  const accent = paintMat(spec.accent);
  const trim = M.black;
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x0b1016, metalness: 0.6, roughness: 0.04, clearcoat: 1 });
  const rimMat = spec.variant === 1 ? M.darkMetal : c.chrome ? M.chrome : M.alu;
  const root = new THREE.Group();
  const frame = new THREE.Group(); root.add(frame);
  const F = L / 2, B = -L / 2;
  const zWs = F - c.ws, zRf = F - c.rf, zRr = c.bed ? F - c.rr : B + c.rr, zBk = c.bed ? F - c.bk : B + c.bk;
  // Radläufe direkt in die Kontur schneiden
  const arch = (cz) => {
    const r = c.R + 0.07, pts = [[cz + r, c.gc]];
    for (let i = 0; i <= 10; i++) { const t = (i / 10) * Math.PI; pts.push([cz + Math.cos(t) * r, c.R + 0.02 + Math.sin(t) * r]); }
    pts.push([cz - r, c.gc]);
    return pts;
  };
  const hood = (t) => c.hb - 0.05 - (c.hb - 0.05 - (c.nb + 0.1)) * Math.pow(t, 2.2);
  const lower = [
    [F - 0.04, c.gc + 0.05], [F, c.nb - 0.06], [F - 0.01, c.nb + 0.03], [F - 0.05, c.nb + 0.09],
    [F - 0.2, hood(0.75)], [F - 0.45, hood(0.45)], [zWs + 0.25, hood(0.12)], [zWs, c.hb],
    [zBk, c.tb], [B + 0.25, c.tb], [B + 0.08, c.tb - 0.04], [B, c.tb - 0.16], [B + 0.01, c.gc + 0.1], [B + 0.08, c.gc],
  ];
  const lowerFixed = lower.concat(archOrder(arch(-W / 2)), archOrder(arch(W / 2)), [[F - 0.15, c.gc]]);
  profile(frame, lowerFixed, Wd, body, 0.06, { sharp: true, bevelSegments: 4 });
  // Innenverkleidung gegen Durchblick durch Radkästen
  box(frame, Wd - 0.5, c.hb - c.gc - 0.1, L - 0.6, M.black, V(0, (c.hb + c.gc) / 2, 0));
  // Kabine: dunkle Glaskuppel + lackiertes Dach + Säulen
  const cw = Wd * (spec.classId === 'super' || spec.classId === 'sports' ? 0.78 : 0.86);
  const cabin = [[zWs + 0.02, c.hb - 0.02], [zRf, c.H - 0.04], [zRr, c.H - 0.04], [zBk - 0.02, c.tb - 0.02]];
  const gm = profile(frame, cabin, cw, glassMat, 0.04, { sharp: true, bevelSegments: 3 });
  gm.castShadow = true;
  const roof = profile(frame, [[zRf - 0.02, c.H - 0.07], [zRf - 0.06, c.H + 0.005], [zRr + 0.06, c.H + 0.005], [zRr + 0.02, c.H - 0.07]], cw - 0.02, body, 0.04, { sharp: true, bevelSegments: 3 });
  roof.castShadow = true;
  for (const s2 of [-1, 1]) {
    const x = s2 * (cw / 2 - 0.02);
    tube(frame, V(x, c.hb, zWs + 0.02), V(x * 0.97, c.H - 0.04, zRf - 0.03), 0.045, body, 8);
    tube(frame, V(x, c.tb, zBk - 0.04), V(x * 0.97, c.H - 0.04, zRr + 0.05), c.bed ? 0.05 : 0.09, body, 8);
  }
  // Ladefläche
  if (c.bed) {
    for (const s of [-1, 1]) box(frame, 0.06, 0.38, zBk - B - 0.1, body, V(s * (Wd / 2 - 0.04), c.tb + 0.19, (zBk + B) / 2));
    box(frame, Wd, 0.38, 0.06, body, V(0, c.tb + 0.19, B + 0.06));
    box(frame, Wd - 0.12, 0.02, zBk - B - 0.1, M.black, V(0, c.tb + 0.01, (zBk + B) / 2));
  }
  // Front: Grill + Lichter
  if (!c.ev) box(frame, Wd * 0.45, 0.16, 0.04, spec.classId === 'classic' ? M.chrome : trim, V(0, c.nb + 0.02, F - 0.005));
  else box(frame, Wd * 0.7, 0.025, 0.02, M.lightLens, V(0, c.nb + 0.16, F - 0.06));
  for (const s of [-1, 1]) {
    if (c.chrome) {
      const l = new THREE.Mesh(new THREE.CircleGeometry(0.085, 20), M.lightLens); l.position.set(s * (Wd / 2 - 0.25), c.nb + 0.12, F + 0.005); frame.add(l);
    } else box(frame, 0.32, 0.07, 0.03, M.lightLens, V(s * (Wd / 2 - 0.27), c.nb + 0.11, F - 0.07), [-0.5, 0, 0]);
    box(frame, 0.3, 0.07, 0.03, M.tailLens, V(s * (Wd / 2 - 0.26), c.tb - 0.1, B + 0.005));
    // Spiegel
    box(frame, 0.16, 0.09, 0.1, body, V(s * (cw / 2 + 0.1), c.hb + 0.12, zWs - 0.15));
  }
  if (c.ev) box(frame, Wd * 0.8, 0.03, 0.02, M.tailLens, V(0, c.tb - 0.1, B + 0.01));
  // Stoßstangen
  box(frame, Wd + 0.02, 0.1, 0.12, c.chrome ? M.chrome : trim, V(0, c.gc + 0.12, F - 0.06));
  box(frame, Wd + 0.02, 0.1, 0.12, c.chrome ? M.chrome : trim, V(0, c.gc + 0.12, B + 0.06));
  // Seitenschweller
  for (const s of [-1, 1]) box(frame, 0.04, 0.07, W - 2 * c.R - 0.15, trim, V(s * (Wd / 2 + 0.01), c.gc + 0.06, 0));
  // Streifen / Flügel
  if (spec.variant === 0 && ['muscle', 'sports', 'rally', 'super'].includes(spec.classId)) {
    for (const s of [-0.12, 0.12]) {
      box(frame, 0.12, 0.006, F - zWs - 0.2, accent, V(s, c.hb + 0.02 - (c.hb - c.nb) * 0.25, (F + zWs) / 2));
      box(frame, 0.12, 0.006, zRf - zRr, accent, V(s, c.H + 0.051, (zRf + zRr) / 2));
    }
  }
  if (c.wing && (spec.variant !== 2 || c.wing === 3)) {
    const wz = B + 0.25;
    for (const s of [-1, 1]) box(frame, 0.04, 0.22, 0.1, trim, V(s * Wd * 0.3, c.tb + 0.1, wz));
    box(frame, Wd * 0.9, 0.03, 0.3, c.wing === 2 ? M.darkMetal : accent, V(0, c.tb + 0.22, wz - 0.02), [-0.08, 0, 0]);
  }
  if (spec.classId === 'rally') for (const s of [-1, 1]) box(frame, 0.24, 0.2, 0.01, M.rubber, V(s * (Wd / 2 - 0.2), c.gc + 0.08, -W / 2 - c.R - 0.1));
  if (spec.classId === 'suv' || spec.classId === 'pickup') for (const s of [-1, 1]) box(frame, 0.04, 0.03, (zRf - zRr) * 0.9, M.alu, V(s * cw * 0.38, c.H + 0.06, (zRf + zRr) / 2));
  // Räder
  const wheels = [];
  const steerGroups = [];
  const wx = Wd / 2 - c.tw / 2 - 0.05;
  for (const front of [true, false]) for (const s of [-1, 1]) {
    const holder = new THREE.Group(); holder.position.set(s * wx, c.R, front ? W / 2 : -W / 2); frame.add(holder);
    const wh = carWheel(c.R, c.tw, M, rimMat, s); holder.add(wh);
    wheels.push({ mesh: wh, front, R: c.R });
    if (front) steerGroups.push(holder);
  }
  // Fahrer
  let riderHead = null;
  if (opts.rider !== false) {
    const RM = riderMats(spec);
    const seatZ = (zRf + zRr) / 2 + 0.05;
    const hx = -cw * 0.22;
    blob(frame, 0.2, 0.24, 0.13, RM.suitMain, V(hx, c.hb + 0.08, seatZ - 0.08));
    riderHead = helmetHead(frame, V(hx, Math.min(c.H - 0.2, c.hb + 0.42), seatZ - 0.05), RM, M, !['rally', 'super'].includes(spec.classId));
    // Lenkrad
    const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.018, 8, 24), M.black);
    sw.position.set(hx, c.hb + 0.12, seatZ + 0.42); sw.rotation.x = -0.4; frame.add(sw);
  }
  const headlightAnchor = new THREE.Object3D(); headlightAnchor.position.set(0, c.nb + 0.1, F); frame.add(headlightAnchor);
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return {
    group: root, steer: new THREE.Object3D(), wheels, steerGroups, headlightAnchor, riderHead, isCar: true,
    dims: { W, Rf: c.R, Rr: c.R, L, width: Wd, H: c.H },
    dispose() { disposeObject(root); },
  };
}

function createFormula(spec, opts) {
  const M = sharedMats();
  const body = paintMat(spec.color);
  const accent = paintMat(spec.accent);
  const W = 3.4, L = 5.4, F = L / 2, B = -L / 2;
  const root = new THREE.Group();
  const frame = new THREE.Group(); root.add(frame);
  // Monocoque: Nase bis Heck
  profile(frame, [[F, 0.2], [F - 0.1, 0.27], [1.0, 0.45], [0.2, 0.62], [-0.6, 0.62], [-1.2, 0.95], [-1.6, 0.95], [-2.2, 0.55], [B + 0.2, 0.42], [B + 0.2, 0.15], [-0.4, 0.08], [F - 0.4, 0.12]], 0.5, body, 0.06, { bevelSegments: 4 });
  // Seitenkästen
  for (const s of [-1, 1]) {
    const sp = profile(frame, [[0.3, 0.12], [0.2, 0.52], [-1.4, 0.5], [-1.9, 0.25], [-1.5, 0.1]], 0.42, accent, 0.05, { bevelSegments: 3 });
    sp.position.x = s * 0.42;
  }
  // Cockpit-Öffnung + Halo
  box(frame, 0.36, 0.05, 0.6, M.black, V(0, 0.64, -0.2));
  tube(frame, V(-0.2, 0.68, -0.5), V(0, 0.86, -0.05), 0.02, M.darkMetal);
  tube(frame, V(0.2, 0.68, -0.5), V(0, 0.86, -0.05), 0.02, M.darkMetal);
  tube(frame, V(0, 0.86, -0.05), V(0, 0.6, 0.35), 0.022, M.darkMetal);
  // Flügel
  box(frame, 1.9, 0.03, 0.4, M.black, V(0, 0.1, F - 0.15));
  for (const s of [-1, 1]) box(frame, 0.03, 0.22, 0.5, accent, V(s * 0.95, 0.18, F - 0.18));
  box(frame, 1.1, 0.04, 0.4, accent, V(0, 1.02, B + 0.3), [-0.15, 0, 0]);
  box(frame, 1.1, 0.03, 0.3, M.black, V(0, 0.86, B + 0.25), [-0.1, 0, 0]);
  for (const s of [-1, 1]) box(frame, 0.03, 0.55, 0.55, body, V(s * 0.56, 0.8, B + 0.3));
  for (const s of [-1, 1]) box(frame, 0.08, 0.04, 0.03, M.tailLens, V(0, 0.5, B + 0.03));
  // Räder + Aufhängung
  const wheels = [], steerGroups = [];
  for (const front of [true, false]) for (const s of [-1, 1]) {
    const R = front ? 0.33 : 0.34, w = front ? 0.3 : 0.38;
    const z = front ? W / 2 : -W / 2;
    const x = s * (front ? 0.82 : 0.78);
    const holder = new THREE.Group(); holder.position.set(x, R, z); frame.add(holder);
    const wh = carWheel(R, w, M, M.darkMetal, s); holder.add(wh);
    wheels.push({ mesh: wh, front, R });
    if (front) steerGroups.push(holder);
    for (const dy of [-0.05, 0.08]) tube(frame, V(s * 0.22, 0.3 + dy, z + 0.1), V(x - s * w / 2, R + dy, z), 0.012, M.darkMetal);
    tube(frame, V(s * 0.22, 0.32, z - 0.15), V(x - s * w / 2, R, z), 0.012, M.darkMetal);
  }
  let riderHead = null;
  if (opts.rider !== false) {
    const RM = riderMats(spec);
    riderHead = helmetHead(frame, V(0, 0.78, -0.35), RM, M);
  }
  const headlightAnchor = new THREE.Object3D(); headlightAnchor.position.set(0, 0.3, F); frame.add(headlightAnchor);
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: root, steer: new THREE.Object3D(), wheels, steerGroups, headlightAnchor, riderHead, isCar: true, dims: { W, Rf: 0.33, Rr: 0.34, L, width: 2.0, H: 1.0 }, dispose() { disposeObject(root); } };
}

export { disposeObject };
