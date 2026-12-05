// Stadt, Gebäude, Shops, Häuser, Hafen, Sehenswürdigkeiten
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  ROADS_X, ROADS_Z, ROAD_W, CITY_H, blocks, buildings, specials, houses, piers, QUAY_Z,
  landmarks, treasures, heightAt, MOUNTAIN_ROAD, addCollider, groundHeight,
} from './layout.js';
import {
  roadTexture, intersectionTexture, sidewalkTexture, facadeTextures, roofTexture, labelTexture, woodTexture, sandTexture,
} from './textures.js';
import { mulberry32 } from './noise.js';

const rnd = mulberry32(321);

// Geometrie-Sammler mit Meter-UVs
class GeoBuilder {
  constructor() {
    this.pos = []; this.nrm = []; this.uv = []; this.col = []; this.idx = [];
  }
  quad(a, b, c, d, n, uvs, color) {
    const i = this.pos.length / 3;
    for (const p of [a, b, c, d]) this.pos.push(p[0], p[1], p[2]);
    for (let k = 0; k < 4; k++) {
      this.nrm.push(n[0], n[1], n[2]);
      this.col.push(color.r, color.g, color.b);
    }
    for (const u of uvs) this.uv.push(u[0], u[1]);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  // Box-Seiten (ohne Ober/Unterseite) mit UV-Kachelgröße tu,tv
  sides(x, y, z, w, h, d, tu, tv, color) {
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y0 = y, y1 = y + h;
    const v0 = 0, v1 = h / tv;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], [[0, v0], [w / tu, v0], [w / tu, v1], [0, v1]], color);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], [[0, v0], [w / tu, v0], [w / tu, v1], [0, v1]], color);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], [[0, v0], [d / tu, v0], [d / tu, v1], [0, v1]], color);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], [[0, v0], [d / tu, v0], [d / tu, v1], [0, v1]], color);
  }
  top(x, y, z, w, d, tu, color) {
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, 1, 0], [[x0 / tu, z1 / tu], [x1 / tu, z1 / tu], [x1 / tu, z0 / tu], [x0 / tu, z0 / tu]], color);
  }
  box(x, y, z, w, h, d, tu, color) {
    this.sides(x, y, z, w, h, d, tu, tu, color);
    this.top(x, y + h, z, w, d, tu, color);
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nrm, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setIndex(this.idx);
    return g;
  }
}

const WHITE = new THREE.Color(1, 1, 1);
const mat = (o) => new THREE.MeshStandardMaterial(o);

function mesh(geo, material, shadow = true) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = shadow;
  m.receiveShadow = true;
  return m;
}

function sign(text, w, h, opts) {
  const t = labelTexture(text, opts);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    mat({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.25, roughness: 0.6 }),
  );
  m.userData.glow = true;
  return m;
}

export function buildCity(scene, quality) {
  const group = new THREE.Group();
  scene.add(group);
  const glowMats = []; // Leuchten nachts
  const windowMats = [];
  const Y = CITY_H;

  // ---------- Straßen ----------
  const rt = roadTexture();
  const roadMat = mat({ map: rt, roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -2 });
  const interMat = mat({ map: intersectionTexture(), roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -2 });
  const roadGeos = [], interGeos = [];
  const hw = ROAD_W / 2;
  for (const x of ROADS_X)
    for (let j = 0; j < ROADS_Z.length - 1; j++) {
      const z0 = ROADS_Z[j] + hw, z1 = ROADS_Z[j + 1] - hw, len = z1 - z0;
      const g = new THREE.PlaneGeometry(ROAD_W, len).rotateX(-Math.PI / 2);
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * len / 28);
      g.translate(x, Y + 0.05, (z0 + z1) / 2);
      roadGeos.push(g);
    }
  for (const z of ROADS_Z)
    for (let i = 0; i < ROADS_X.length - 1; i++) {
      const x0 = ROADS_X[i] + hw, x1 = ROADS_X[i + 1] - hw, len = x1 - x0;
      const g = new THREE.PlaneGeometry(ROAD_W, len).rotateX(-Math.PI / 2).rotateY(Math.PI / 2);
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setY(k, uv.getY(k) * len / 28);
      g.translate((x0 + x1) / 2, Y + 0.05, z);
      roadGeos.push(g);
    }
  for (const x of ROADS_X)
    for (const z of ROADS_Z) interGeos.push(new THREE.PlaneGeometry(ROAD_W, ROAD_W).rotateX(-Math.PI / 2).translate(x, Y + 0.05, z));
  // Bergstraße als Band über das Gelände
  {
    const pts = MOUNTAIN_ROAD.map(([x, z]) => new THREE.Vector3(x, 0, z));
    const curve = new THREE.CatmullRomCurve3(pts);
    const n = 260, posArr = [], uvArr = [], idx = [];
    let dist = 0, prev = null;
    for (let i = 0; i <= n; i++) {
      const p = curve.getPoint(i / n), t = curve.getTangent(i / n);
      const side = new THREE.Vector3(-t.z, 0, t.x).normalize();
      if (prev) dist += p.distanceTo(prev);
      prev = p;
      for (const s of [-1, 1]) {
        const x = p.x + side.x * s * 5, z = p.z + side.z * s * 5;
        posArr.push(x, groundHeight(x, z) + 0.12, z);
        uvArr.push(s < 0 ? 0 : 1, dist / 28);
      }
      if (i < n) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = mesh(g, roadMat, false);
    group.add(m);
  }
  group.add(mesh(mergeGeometries(roadGeos), roadMat, false));
  group.add(mesh(mergeGeometries(interGeos), interMat, false));

  // ---------- Gehwege / Blöcke ----------
  const sideTex = sidewalkTexture();
  const gb = new GeoBuilder();
  for (const b of blocks) gb.box((b.x0 + b.x1) / 2, Y - 0.5, (b.z0 + b.z1) / 2, b.x1 - b.x0, 0.65, b.z1 - b.z0, 4, WHITE);
  // Uferpromenade zwischen Straße und Kai
  gb.box(65, Y - 0.5, (ROADS_Z[4] + hw + QUAY_Z) / 2, 790, 0.65, QUAY_Z - ROADS_Z[4] - hw, 4, WHITE);
  group.add(mesh(gb.build(), mat({ map: sideTex, vertexColors: true, roughness: 0.9 }), false));

  // Grünflächen (Park, Gärten)
  const grassMat = mat({ color: 0x4f7d34, roughness: 1 });
  const grassGeos = [];
  for (const b of blocks) {
    if (b.use === 'park') grassGeos.push(new THREE.PlaneGeometry(b.x1 - b.x0 - 8, b.z1 - b.z0 - 8).rotateX(-Math.PI / 2).translate(b.cx, Y + 0.16, b.cz));
    if (b.use === 'houses') grassGeos.push(new THREE.PlaneGeometry(b.x1 - b.x0 - 6, b.z1 - b.z0 - 6).rotateX(-Math.PI / 2).translate(b.cx, Y + 0.16, b.cz));
  }
  group.add(mesh(mergeGeometries(grassGeos), grassMat, false));

  // Kaimauer
  {
    const q = new GeoBuilder();
    q.sides(195, -10, QUAY_Z + 1, 510, Y + 10.15, 2, 4, 4, new THREE.Color(0.75, 0.73, 0.7));
    group.add(mesh(q.build(), mat({ map: sideTex, vertexColors: true, roughness: 0.95 }), false));
  }

  // ---------- Normale Gebäude ----------
  const styleBuilders = [new GeoBuilder(), new GeoBuilder(), new GeoBuilder()];
  const roofB = new GeoBuilder();
  const tints = [
    [new THREE.Color(0.85, 0.9, 1.0), new THREE.Color(0.75, 0.82, 0.9), new THREE.Color(0.9, 0.9, 0.86)],
    [new THREE.Color(1, 1, 1), new THREE.Color(0.85, 0.75, 0.7), new THREE.Color(0.95, 0.88, 0.8)],
    [new THREE.Color(1, 0.98, 0.94), new THREE.Color(0.95, 0.88, 0.75), new THREE.Color(0.86, 0.9, 0.95), new THREE.Color(0.97, 0.85, 0.82)],
  ];
  const roofCol = new THREE.Color(0.55, 0.55, 0.55);
  for (const bd of buildings) {
    const tl = tints[bd.style];
    const tint = tl[Math.floor(bd.tint * tl.length)];
    // Erdgeschoss mit Ladenfront (etwas dunkler)
    styleBuilders[bd.style].sides(bd.x, Y, bd.z, bd.w, bd.h, bd.d, 32, 28, tint);
    roofB.top(bd.x, Y + bd.h, bd.z, bd.w, bd.d, 8, roofCol);
    // Dachkante
    roofB.box(bd.x, Y + bd.h, bd.z - bd.d / 2 + 0.3, bd.w, 0.8, 0.6, 4, roofCol);
    roofB.box(bd.x, Y + bd.h, bd.z + bd.d / 2 - 0.3, bd.w, 0.8, 0.6, 4, roofCol);
    roofB.box(bd.x - bd.w / 2 + 0.3, Y + bd.h, bd.z, 0.6, 0.8, bd.d, 4, roofCol);
    roofB.box(bd.x + bd.w / 2 - 0.3, Y + bd.h, bd.z, 0.6, 0.8, bd.d, 4, roofCol);
    // Klimaanlagen
    const n = 1 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++)
      roofB.box(bd.x + (rnd() - 0.5) * bd.w * 0.6, Y + bd.h, bd.z + (rnd() - 0.5) * bd.d * 0.6, 2 + rnd() * 3, 1.5 + rnd(), 2 + rnd() * 2, 4, new THREE.Color(0.7, 0.7, 0.72));
    if (bd.h > 60) roofB.box(bd.x, Y + bd.h, bd.z, 0.5, 12, 0.5, 4, new THREE.Color(0.8, 0.2, 0.2));
    // Vordach Erdgeschoss
    if (rnd() < 0.5) {
      const ac = new THREE.Color().setHSL(rnd(), 0.6, 0.45);
      roofB.box(bd.x, Y + 3.6, bd.z - bd.d / 2 - 1.2, bd.w * 0.6, 0.25, 2.4, 4, ac);
    }
  }
  for (let s = 0; s < 3; s++) {
    const ft = facadeTextures(s);
    const m = mat({
      map: ft.map, emissiveMap: ft.emissive, emissive: 0xffd9a0, emissiveIntensity: 0,
      vertexColors: true, roughness: s === 0 ? 0.25 : 0.85, metalness: s === 0 ? 0.6 : 0,
    });
    windowMats.push(m);
    group.add(mesh(styleBuilders[s].build(), m));
  }
  group.add(mesh(roofB.build(), mat({ map: roofTexture(), vertexColors: true, roughness: 0.9 })));

  // ---------- Spezielle Gebäude ----------
  const doorMarkers = [];
  for (const s of specials) {
    const g = new THREE.Group();
    g.position.set(s.x, Y, s.z);
    if (s.face === 's') g.rotation.y = Math.PI;
    // nach Drehung: Front zeigt Richtung -z (lokal)
    const body = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d), mat({ color: s.color, roughness: 0.7 }));
    body.position.y = s.h / 2;
    body.castShadow = body.receiveShadow = true;
    g.add(body);
    // Eingangsglas
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.2), mat({ color: 0x223344, roughness: 0.05, metalness: 0.9, emissive: 0x332211, emissiveIntensity: 0 }));
    glass.position.set(0, 1.6, -s.d / 2 - 0.02);
    glass.rotation.y = Math.PI;
    g.add(glass);
    glowMats.push({ m: glass.material, night: 1.2 });
    // Schild
    const signCfg = {
      police: ['POLIZEI', '#0b3d91', '#fff'],
      autohaus: ['AUTOHAUS PREMIUM', '#111', '#fff'],
      eisdiele: ['EISDIELE VENEZIA', '#ff7eb6', '#fff'],
      mode: ['MODE & STYLE', '#5b2a86', '#fff'],
      bootshop: ['BOOTSHOP ⚓', '#0a6fb5', '#fff'],
      heliport: ['HELIPORT', '#333', '#ffd400'],
      bank: ['STADTBANK', '#1d4d2b', '#f2d16b'],
    }[s.id];
    const sg = sign(signCfg[0], Math.min(s.w * 0.8, 22), Math.min(s.w * 0.8, 22) / 4, { bg: signCfg[1], fg: signCfg[2] });
    sg.position.set(0, Math.min(s.h - 1.5, 5.5), -s.d / 2 - 0.08);
    sg.rotation.y = Math.PI;
    g.add(sg);
    glowMats.push({ m: sg.material, night: 1.6, day: 0.25 });

    // Details je Gebäude
    if (s.id === 'police') {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(s.w + 0.1, 1, s.d + 0.1), mat({ color: 0x0b3d91 }));
      stripe.position.y = 8;
      g.add(stripe);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 12), mat({ color: 0xcccccc, metalness: 0.8, roughness: 0.3 }));
      pole.position.set(-s.w / 2 - 3, 6, -s.d / 2 - 6);
      g.add(pole);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.8), mat({ map: flagTexture(), side: THREE.DoubleSide }));
      flag.position.set(-s.w / 2 - 1.5, 10.8, -s.d / 2 - 6);
      g.add(flag);
      // Blaulicht auf dem Dach
      const bl = new THREE.Mesh(new THREE.BoxGeometry(2, 0.6, 0.6), mat({ color: 0x2244ff, emissive: 0x2244ff, emissiveIntensity: 2 }));
      bl.position.set(0, s.h + 0.3, -s.d / 2 + 1);
      g.add(bl);
      // Parkplatzlinien
      for (let i = -3; i <= 3; i++) {
        const l = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 6), mat({ color: 0xffffff }));
        l.rotation.x = -Math.PI / 2;
        l.position.set(i * 4, 0.17, -s.d / 2 - 12);
        g.add(l);
      }
    } else if (s.id === 'autohaus') {
      body.material = mat({ color: 0x9fb6c8, metalness: 0.95, roughness: 0.05, transparent: true, opacity: 0.55 });
      body.castShadow = false;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(s.w + 0.4, 0.8, s.d + 0.4), mat({ color: 0x222222 }));
      frame.position.y = s.h;
      g.add(frame);
      const floor = new THREE.Mesh(new THREE.BoxGeometry(s.w - 0.4, 0.2, s.d - 0.4), mat({ color: 0xeeeeee, roughness: 0.2 }));
      floor.position.y = 0.2;
      g.add(floor);
      g.userData.showroom = true;
      // Fahnen
      for (let i = 0; i < 4; i++) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 8), mat({ color: 0xdddddd }));
        p.position.set(-s.w / 2 + 6 + i * 15, 4, -s.d / 2 - 10);
        g.add(p);
        const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 3), mat({ color: [0xd62828, 0x1d3557, 0xf77f00, 0x2a9d8f][i], side: THREE.DoubleSide }));
        f.position.set(p.position.x + 0.65, 6.2, p.position.z);
        g.add(f);
      }
    } else if (s.id === 'eisdiele') {
      // Markise gestreift
      const aw = new THREE.Mesh(new THREE.BoxGeometry(s.w, 0.2, 3.5), mat({ map: stripeTexture('#ff7eb6', '#ffffff') }));
      aw.position.set(0, 3.8, -s.d / 2 - 1.6);
      aw.rotation.x = -0.25;
      g.add(aw);
      // Riesen-Eis auf dem Dach
      const cone = new THREE.Mesh(new THREE.ConeGeometry(2, 6, 24), mat({ map: waffleTexture(), roughness: 0.8 }));
      cone.rotation.x = Math.PI;
      cone.position.set(0, s.h + 3, 0);
      g.add(cone);
      const cols = [0xfff1c9, 0x8b4a2b, 0xff6f91];
      cols.forEach((c, i) => {
        const sc = new THREE.Mesh(new THREE.SphereGeometry(2.1 - i * 0.25, 24, 16), mat({ color: c, roughness: 0.5 }));
        sc.position.set(0, s.h + 6.4 + i * 2.2, 0);
        g.add(sc);
      });
      // Tische mit Schirmen
      for (let i = -1; i <= 1; i += 2) {
        const t = tableWithUmbrella(i < 0 ? 0xff7eb6 : 0x7ec8ff);
        t.position.set(i * 7, 0.15, -s.d / 2 - 7);
        g.add(t);
      }
    } else if (s.id === 'bank') {
      for (let i = -2; i <= 2; i++) {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 10, 16), mat({ color: 0xf5efe0 }));
        c.position.set(i * 6, 5, -s.d / 2 - 2);
        c.castShadow = true;
        g.add(c);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(s.w, 1.5, 5), mat({ color: 0xf5efe0 }));
      roof.position.set(0, 10.6, -s.d / 2 - 1.8);
      g.add(roof);
      sg.position.set(0, 12.2, -s.d / 2 - 4.35);
      sg.scale.setScalar(0.8);
    } else if (s.id === 'heliport') {
      const hang = new THREE.Mesh(new THREE.CylinderGeometry(s.d / 2, s.d / 2, s.w, 24, 1, false, 0, Math.PI), mat({ color: 0xb0b5ba, metalness: 0.6, roughness: 0.4, side: THREE.DoubleSide }));
      hang.rotation.z = Math.PI / 2;
      hang.position.y = s.h;
      g.add(hang);
    } else if (s.id === 'bootshop') {
      const anchor = new THREE.Mesh(new THREE.TorusGeometry(1, 0.2, 8, 24), mat({ color: 0x222222 }));
      anchor.position.set(s.w / 2 - 3, s.h + 1.2, 0);
      g.add(anchor);
    }
    group.add(g);
    doorMarkers.push(makeDoorMarker(s.door.x, Y, s.door.z, 0x4fc3ff));
  }

  // Helipads
  for (const p of [[-230, 232], [-232, 262]]) {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(9, 32).rotateX(-Math.PI / 2), mat({ map: labelTexture('H', { bg: '#2e2e2e', fg: '#ffd400', w: 256, h: 256, font: 'bold 200px Arial', border: '#ffd400' }), roughness: 0.8 }));
    pad.position.set(p[0], Y + 0.2, p[1]);
    group.add(pad);
  }

  // ---------- Häuser ----------
  const houseObjs = {};
  for (const h of houses) {
    const g = new THREE.Group();
    g.position.set(h.x, Y + 0.15, h.z);
    if (h.face === 's') g.rotation.y = Math.PI;
    const body = new THREE.Mesh(new THREE.BoxGeometry(h.w, h.h, h.d), mat({ color: h.color, roughness: 0.85 }));
    body.position.y = h.h / 2;
    body.castShadow = body.receiveShadow = true;
    g.add(body);
    // Satteldach
    const shape = new THREE.Shape();
    shape.moveTo(-h.d / 2 - 0.6, 0);
    shape.lineTo(h.d / 2 + 0.6, 0);
    shape.lineTo(0, h.d * 0.38);
    shape.closePath();
    const roof = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: h.w + 1, bevelEnabled: false }), mat({ color: h.roof, roughness: 0.8 }));
    roof.rotation.y = Math.PI / 2;
    roof.position.set(-h.w / 2 - 0.5, h.h, 0);
    roof.castShadow = true;
    g.add(roof);
    // Tür & Fenster
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), mat({ color: 0x6b3f22 }));
    door.position.set(0, 1.2, -h.d / 2 - 0.02);
    door.rotation.y = Math.PI;
    g.add(door);
    const winMat = mat({ color: 0x9cc4e4, roughness: 0.1, metalness: 0.5, emissive: 0xffc070, emissiveIntensity: 0 });
    glowMats.push({ m: winMat, night: 0.9 });
    for (const wx of [-h.w / 3, h.w / 3])
      for (const wy of h.h > 7 ? [1.6, 5] : [1.6, 4.4]) {
        const w = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.4), winMat);
        w.position.set(wx, wy, -h.d / 2 - 0.02);
        w.rotation.y = Math.PI;
        g.add(w);
      }
    // Zaun
    const fenceMat = mat({ color: 0xffffff });
    const fz = -h.d / 2 - 9;
    for (const sx of [-1, 1]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(h.w / 2 - 1.5, 0.9, 0.12), fenceMat);
      f.position.set(sx * (h.w / 4 + 0.75), 0.45, fz);
      g.add(f);
    }
    // Weg
    const path = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 9).rotateX(-Math.PI / 2), mat({ map: sideTex }));
    path.position.set(0, 0.02, -h.d / 2 - 4.5);
    g.add(path);
    // Verkaufsschild
    const sgn = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), mat({ map: labelTexture('ZU VERKAUFEN', { bg: '#c62828', w: 512, h: 256, font: 'bold 70px Arial' }) }));
    sgn.position.set(2.6, 1.6, fz - 0.3);
    sgn.rotation.y = Math.PI;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.6, 0.1), mat({ color: 0x5a3a1a }));
    post.position.set(2.6, 0.8, fz - 0.25);
    g.add(sgn, post);
    group.add(g);
    houseObjs[h.id] = { group: g, sign: sgn };
    doorMarkers.push(makeDoorMarker(h.door.x, Y + 0.15, h.door.z, 0x7dff8a));
  }
  function setHouseOwner(id, owner, mine) {
    const o = houseObjs[id];
    if (!o) return;
    const h = houses.find((x) => x.id === id);
    const text = owner ? (mine ? 'MEIN HAUS' : owner.toUpperCase()) : 'ZU VERKAUFEN';
    const bg = owner ? (mine ? '#2e7d32' : '#455a64') : '#c62828';
    o.sign.material.map = labelTexture(text, { bg, w: 512, h: 256, font: 'bold 70px Arial' });
    o.sign.material.needsUpdate = true;
    h.owner = owner;
  }

  for (const m of doorMarkers) group.add(m);

  // ---------- Laternen ----------
  const lampPositions = [];
  for (const x of ROADS_X)
    for (let z = ROADS_Z[0] + 20; z < ROADS_Z[ROADS_Z.length - 1]; z += 40) lampPositions.push([x + hw + 1, z, -1], [x - hw - 1, z + 20, 1]);
  for (const z of ROADS_Z)
    for (let x = ROADS_X[0] + 20; x < ROADS_X[ROADS_X.length - 1]; x += 40) if (x % 100 !== 0) lampPositions.push([x, z + hw + 1, -2]);
  for (let i = 0; i < MOUNTAIN_ROAD.length - 1; i++) {
    const [x, z] = MOUNTAIN_ROAD[i];
    if (i > 0) lampPositions.push([x + 7, z, -1]);
  }
  const poleGeo = mergeGeometries([
    new THREE.CylinderGeometry(0.12, 0.18, 7, 8).translate(0, 3.5, 0),
    new THREE.BoxGeometry(2.2, 0.12, 0.12).translate(-1.1, 7, 0),
  ]);
  const poleMat = mat({ color: 0x2b2f33, metalness: 0.7, roughness: 0.4 });
  const headMat = mat({ color: 0xfff6dd, emissive: 0xffd590, emissiveIntensity: 0 });
  glowMats.push({ m: headMat, night: 6 });
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, lampPositions.length);
  const heads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.2, 0.5), headMat, lampPositions.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  const lampLights = [];
  lampPositions.forEach(([x, z, dir], i) => {
    const y = groundHeight(x, z) + (Math.abs(x) < 320 && z > -110 && z < 360 ? 0.15 : 0);
    const ry = dir === -1 ? 0 : dir === 1 ? Math.PI : -Math.PI / 2;
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    m4.compose(v.set(x, y, z), q, sc);
    poles.setMatrixAt(i, m4);
    const hx = x + Math.cos(ry) * -2, hz = z + Math.sin(ry) * 2;
    m4.compose(v.set(hx, y + 6.9, hz), q, sc);
    heads.setMatrixAt(i, m4);
    lampLights.push(new THREE.Vector3(hx, y + 6.5, hz));
  });
  poles.castShadow = true;
  group.add(poles, heads);

  // ---------- Hafen: Stege ----------
  const wood = woodTexture();
  for (const p of piers) {
    const pm = new THREE.Mesh(new THREE.BoxGeometry(p.x1 - p.x0, 0.4, p.z1 - p.z0), mat({ map: wood, roughness: 0.9 }));
    pm.position.set((p.x0 + p.x1) / 2, p.top - 0.2, (p.z0 + p.z1) / 2);
    pm.receiveShadow = pm.castShadow = true;
    group.add(pm);
    for (let z = p.z0 + 4; z < p.z1; z += 8)
      for (const x of [p.x0 + 0.3, p.x1 - 0.3]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 12), mat({ color: 0x4a3520 }));
        post.position.set(x, p.top - 6, z);
        group.add(post);
      }
  }
  // Strand-Liegen & Sonnenschirme
  for (let i = 0; i < 12; i++) {
    const x = -280 + i * 18, z = 395 + (i % 2) * 8;
    const y = groundHeight(x, z);
    if (y < 0.5) continue;
    const t = tableWithUmbrella([0xff5252, 0xffeb3b, 0x40c4ff, 0x69f0ae][i % 4], true);
    t.position.set(x, y, z);
    group.add(t);
  }

  // ---------- Park ----------
  {
    const b = blocks.find((b) => b.use === 'park');
    const fountain = new THREE.Group();
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.5, 1, 32), mat({ color: 0xcfcac0 }));
    basin.position.y = 0.5;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 0.2, 32), mat({ color: 0x3fa7d6, roughness: 0.05, metalness: 0.3 }));
    water.position.y = 0.95;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 3.5, 16), mat({ color: 0xcfcac0 }));
    col.position.y = 2;
    const top = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat({ color: 0x3fa7d6, transparent: true, opacity: 0.6 }));
    top.position.y = 3.7;
    fountain.add(basin, water, col, top);
    fountain.position.set(b.cx, Y + 0.15, b.cz);
    group.add(fountain);
    addCollider({ x0: b.cx - 7, x1: b.cx + 7, z0: b.cz - 7, z1: b.cz + 7, top: Y + 1.15 });
    // Wege
    const pm = mat({ map: sideTex, roughness: 0.9 });
    for (const r of [0, Math.PI / 2]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(4, b.x1 - b.x0 - 8).rotateX(-Math.PI / 2).rotateY(r), pm);
      p.position.set(b.cx, Y + 0.18, b.cz);
      group.add(p);
    }
    // Bänke
    for (const [dx, dz, r] of [[10, 4, 0], [-10, -4, Math.PI], [4, -10, Math.PI / 2], [-4, 10, -Math.PI / 2]]) {
      const bench = makeBench();
      bench.position.set(b.cx + dx, Y + 0.15, b.cz + dz);
      bench.rotation.y = r;
      group.add(bench);
    }
  }

  // ---------- Sehenswürdigkeiten ----------
  let beam = null;
  for (const l of landmarks) {
    const y = groundHeight(l.x, l.z);
    if (l.id === 'lighthouse') {
      const lh = new THREE.Group();
      for (let i = 0; i < 6; i++) {
        const seg = new THREE.Mesh(new THREE.CylinderGeometry(2.6 - i * 0.2, 2.8 - i * 0.2, 4, 24), mat({ color: i % 2 ? 0xd32f2f : 0xffffff, roughness: 0.6 }));
        seg.position.y = 2 + i * 4;
        seg.castShadow = true;
        lh.add(seg);
      }
      const cab = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 3, 16), mat({ color: 0xfff8e1, emissive: 0xffe082, emissiveIntensity: 1 }));
      cab.position.y = 25.5;
      glowMats.push({ m: cab.material, night: 4, day: 0.3 });
      const cap = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.5, 16), mat({ color: 0x212121 }));
      cap.position.y = 28.2;
      beam = new THREE.Mesh(new THREE.ConeGeometry(6, 120, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff3c0, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.rotation.z = Math.PI / 2;
      beam.position.x = 60;
      const beamPivot = new THREE.Group();
      beamPivot.position.y = 25.5;
      beamPivot.add(beam);
      lh.add(cab, cap, beamPivot);
      beam = beamPivot;
      lh.position.set(l.x, y, l.z);
      group.add(lh);
      addCollider({ x0: l.x - 2.8, x1: l.x + 2.8, z0: l.z - 2.8, z1: l.z + 2.8, top: y + 29 });
    } else if (l.id === 'peak') {
      const cross = new THREE.Group();
      const cm = mat({ color: 0x6d4c2f });
      const v1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 6, 0.4), cm);
      v1.position.y = 3;
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(3, 0.4, 0.4), cm);
      h1.position.y = 4.5;
      const gold = new THREE.Mesh(new THREE.SphereGeometry(0.3), mat({ color: 0xffd700, metalness: 1, roughness: 0.2 }));
      gold.position.y = 6.2;
      cross.add(v1, h1, gold);
      cross.position.set(l.x, y - 0.3, l.z);
      cross.traverse((o) => (o.castShadow = true));
      group.add(cross);
    } else if (l.id === 'lookout') {
      const plat = new THREE.Mesh(new THREE.CylinderGeometry(6, 6.5, 1, 24), mat({ map: wood }));
      plat.position.set(l.x, y + 0.5, l.z);
      const rail = new THREE.Mesh(new THREE.TorusGeometry(6, 0.08, 6, 32), mat({ color: 0x333333 }));
      rail.rotation.x = Math.PI / 2;
      rail.position.set(l.x, y + 2, l.z);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, 0.8, 8), mat({ color: 0x0d47a1, metalness: 0.7 }));
      scope.position.set(l.x, y + 2.2, l.z - 4);
      scope.rotation.x = Math.PI / 2;
      group.add(plat, rail, scope);
      addCollider({ x0: l.x - 6, x1: l.x + 6, z0: l.z - 6, z1: l.z + 6, top: y + 1, bottom: y - 3 });
    }
  }

  // ---------- Schatztruhen ----------
  const chestObjs = {};
  for (const t of treasures) {
    const y = groundHeight(t.x, t.z);
    const c = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.8), mat({ map: wood, color: 0xa0703c }));
    box.position.y = 0.35;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.2, 12, 1, false, 0, Math.PI), mat({ map: wood, color: 0xa0703c }));
    lid.rotation.z = Math.PI / 2;
    lid.position.y = 0.7;
    const bandM = mat({ color: 0xffd54f, metalness: 1, roughness: 0.3, emissive: 0x664400, emissiveIntensity: 0.6 });
    const band = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.12, 0.85), bandM);
    band.position.y = 0.45;
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 40, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.y = 20;
    c.add(box, lid, band, glow);
    c.position.set(t.x, y, t.z);
    c.traverse((o) => (o.castShadow = true));
    glow.castShadow = false;
    group.add(c);
    chestObjs[t.id] = c;
  }

  // ---------- Update ----------
  let t = 0;
  function update(dt, night) {
    t += dt;
    for (const w of windowMats) w.emissiveIntensity = night * 1.1;
    for (const g of glowMats) g.m.emissiveIntensity = (g.day || 0) * (1 - night) + g.night * night;
    for (const m of doorMarkers) {
      m.rotation.y += dt;
      m.children[0].material.opacity = 0.35 + Math.sin(t * 3) * 0.15;
    }
    if (beam) beam.rotation.y += dt * 0.8;
    beam && (beam.visible = night > 0.3);
    for (const id in chestObjs) chestObjs[id].children[3].material.opacity = 0.12 + Math.sin(t * 2) * 0.06;
  }

  return { group, update, setHouseOwner, chestObjs, lampLights };
}

// ---------- Hilfsmodelle ----------
function makeDoorMarker(x, y, z, color) {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.15, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5, depthWrite: false }),
  );
  ring.position.y = 0.2;
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 4), new THREE.MeshBasicMaterial({ color }));
  arrow.rotation.x = Math.PI;
  arrow.position.y = 2.6;
  g.add(ring, arrow);
  g.position.set(x, y, z);
  return g;
}

function tableWithUmbrella(color, beach = false) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6), mat({ color: 0xeeeeee }));
  pole.position.y = 1.3;
  const top = new THREE.Mesh(new THREE.ConeGeometry(1.8, 0.7, 12, 1, true), mat({ color, side: THREE.DoubleSide }));
  top.position.y = 2.6;
  top.castShadow = true;
  g.add(pole, top);
  if (!beach) {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 16), mat({ color: 0xffffff }));
    tbl.position.y = 0.8;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.8), mat({ color: 0x888888 }));
    leg.position.y = 0.4;
    g.add(tbl, leg);
  } else {
    const towel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 1.9), mat({ color }));
    towel.position.set(1.4, 0.05, 0.5);
    g.add(towel);
  }
  return g;
}

function makeBench() {
  const g = new THREE.Group();
  const wm = mat({ map: woodTexture() });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 0.6), wm);
  seat.position.y = 0.5;
  const back = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 0.08), wm);
  back.position.set(0, 0.85, 0.28);
  const legM = mat({ color: 0x222222 });
  for (const x of [-0.85, 0.85]) {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.5, 0.6), legM);
    l.position.set(x, 0.25, 0);
    g.add(l);
  }
  g.add(seat, back);
  return g;
}

function stripeTexture(a, b) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 16;
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 ? a : b;
    g.fillRect(i * 16, 0, 16, 16);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(3, 1);
  return t;
}

function waffleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#d9a35b';
  g.fillRect(0, 0, 128, 128);
  g.strokeStyle = '#a8732f';
  g.lineWidth = 4;
  for (let i = -128; i < 256; i += 20) {
    g.beginPath();
    g.moveTo(i, 0);
    g.lineTo(i + 128, 128);
    g.moveTo(i + 128, 0);
    g.lineTo(i, 128);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function flagTexture() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 60;
  const g = c.getContext('2d');
  ['#000', '#d00', '#fc0'].forEach((col, i) => {
    g.fillStyle = col;
    g.fillRect(0, i * 20, 96, 20);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export { GeoBuilder };
