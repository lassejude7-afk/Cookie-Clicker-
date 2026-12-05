// Bäume, Palmen, Felsen (Instanced)
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { heightAt, normalAt, groundHeight, isInCity, MOUNTAIN_ROAD, addCollider, blocks, CITY_H, ROADS_X, ROADS_Z, ROAD_W } from './layout.js';
import { makeNoise, mulberry32 } from './noise.js';

const NZ = makeNoise(909);

function colorize(geo, color, vary = 0) {
  const n = geo.attributes.position.count;
  const c = new Float32Array(n * 3);
  const col = new THREE.Color(color);
  for (let i = 0; i < n; i++) {
    const v = 1 + (Math.random() - 0.5) * vary;
    c[i * 3] = col.r * v;
    c[i * 3 + 1] = col.g * v;
    c[i * 3 + 2] = col.b * v;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return geo;
}

function jitter(geo, amt, seed) {
  const r = mulberry32(seed);
  const p = geo.attributes.position;
  const map = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = p.getX(i).toFixed(3) + p.getY(i).toFixed(3) + p.getZ(i).toFixed(3);
    if (!map.has(k)) map.set(k, [(r() - 0.5) * amt, (r() - 0.5) * amt, (r() - 0.5) * amt]);
    const o = map.get(k);
    p.setXYZ(i, p.getX(i) + o[0], p.getY(i) + o[1], p.getZ(i) + o[2]);
  }
  geo.computeVertexNormals();
  return geo;
}

function deciduousGeo() {
  const trunk = colorize(new THREE.CylinderGeometry(0.18, 0.3, 3.2, 7).translate(0, 1.6, 0), 0x5b3d24);
  const c1 = colorize(jitter(new THREE.IcosahedronGeometry(2.2, 1), 0.6, 1).translate(0, 4.4, 0), 0x3f7a2a, 0.25);
  const c2 = colorize(jitter(new THREE.IcosahedronGeometry(1.6, 1), 0.5, 2).translate(0.9, 5.6, 0.4), 0x4b8a30, 0.25);
  const c3 = colorize(jitter(new THREE.IcosahedronGeometry(1.5, 1), 0.5, 3).translate(-0.9, 5.2, -0.5), 0x356b25, 0.25);
  return mergeGeometries([trunk, c1, c2, c3].map((g) => (g.index ? g.toNonIndexed() : g)));
}
function coniferGeo() {
  const trunk = colorize(new THREE.CylinderGeometry(0.15, 0.28, 2, 6).translate(0, 1, 0), 0x4a3220);
  const parts = [trunk];
  for (let i = 0; i < 3; i++)
    parts.push(colorize(jitter(new THREE.ConeGeometry(2.2 - i * 0.55, 3.2, 9).translate(0, 2.6 + i * 1.7, 0), 0.25, 10 + i), 0x234d2a, 0.2));
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)));
}
function palmGeo() {
  const parts = [];
  // gebogener Stamm
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.CylinderGeometry(0.2 - i * 0.015, 0.24 - i * 0.015, 1.3, 7);
    seg.rotateZ(-0.06 * i);
    seg.translate(i * i * 0.04, 0.65 + i * 1.25, 0);
    parts.push(colorize(seg, 0x8a6d4a, 0.15));
  }
  const top = new THREE.Vector3(1.0, 7.6, 0);
  for (let i = 0; i < 8; i++) {
    const leaf = new THREE.PlaneGeometry(0.9, 3.6, 1, 4);
    const p = leaf.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k) + 1.8;
      p.setXYZ(k, p.getX(k) * (1 - y / 4), y, -0.18 * y * y);
    }
    leaf.rotateX(-Math.PI / 2 + 0.5);
    leaf.rotateY((i / 8) * Math.PI * 2);
    leaf.translate(top.x, top.y, top.z);
    leaf.computeVertexNormals();
    parts.push(colorize(leaf, 0x3f8f3a, 0.2));
  }
  return mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)));
}
function rockGeo() {
  return colorize(jitter(new THREE.DodecahedronGeometry(1, 1), 0.5, 77), 0x77736d, 0.2);
}

function nearRoad(x, z) {
  for (let i = 0; i < MOUNTAIN_ROAD.length - 1; i++) {
    const a = MOUNTAIN_ROAD[i], b = MOUNTAIN_ROAD[i + 1];
    const vx = b[0] - a[0], vz = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz)));
    if (Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t) < 12) return true;
  }
  return false;
}

export function buildNature(scene, quality) {
  const r = mulberry32(2024);
  const dec = [], con = [], palms = [], rocks = [];
  const density = quality.trees;
  const step = 9 / Math.sqrt(density);
  for (let x = -1400; x < 1400; x += step)
    for (let z = -1700; z < 1000; z += step) {
      const px = x + (r() - 0.5) * step, pz = z + (r() - 0.5) * step;
      const rr = r();
      if (isInCity(px, pz) || (px > -400 && px < 480 && pz > -150 && pz < 380)) continue;
      const h = heightAt(px, pz);
      if (h < 0.4) continue;
      const n = normalAt(px, pz);
      const slope = 1 - n[1];
      if (nearRoad(px, pz)) continue;
      const forest = NZ.fbm(px * 0.004, pz * 0.004, 3);
      if (h < 2.2) {
        if (rr < 0.02) palms.push([px, h, pz]);
        continue;
      }
      if (slope > 0.45) {
        if (rr < 0.03) rocks.push([px, h, pz]);
        continue;
      }
      if (h > 200) {
        if (rr < 0.01) rocks.push([px, h, pz]);
        continue;
      }
      const chance = forest > 0.05 ? 0.55 : 0.04;
      if (rr < chance) {
        if (h > 70 || (forest > 0.3 && rr < 0.3)) con.push([px, h, pz]);
        else dec.push([px, h, pz]);
      } else if (rr > 0.985) rocks.push([px, h, pz]);
    }
  // Stadtbäume an Gehwegen + Park
  const cityTrees = [];
  for (const b of blocks) {
    const y = CITY_H + 0.15;
    if (b.use === 'park') {
      for (let i = 0; i < 26; i++) {
        const a = r() * Math.PI * 2, d = 14 + r() * 24;
        const x = b.cx + Math.cos(a) * d, z = b.cz + Math.sin(a) * d;
        if (Math.abs(x - b.cx) < 3 || Math.abs(z - b.cz) < 3) continue;
        cityTrees.push([x, y, z]);
      }
    } else {
      for (let x = b.x0 + 8; x < b.x1 - 4; x += 16) {
        cityTrees.push([x, y, b.z0 + 1.6]);
        cityTrees.push([x, y, b.z1 - 1.6]);
      }
    }
  }
  for (const t of cityTrees) dec.push(t);
  // Palmen an Strand & Promenade
  for (let x = -320; x < 450; x += 26) palms.push([x, CITY_H + 0.15, 346]);

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, flatShading: true });
  const palmMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  function inst(geo, material, list, scaleMin, scaleMax, collide, tilt = false) {
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach(([x, y, z], i) => {
      const sc = scaleMin + r() * (scaleMax - scaleMin);
      q.setFromAxisAngle(up, r() * Math.PI * 2);
      if (tilt) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (r() - 0.5) * 0.6));
      m4.compose(p.set(x, y - 0.1, z), q, s.set(sc, sc * (0.85 + r() * 0.3), sc));
      im.setMatrixAt(i, m4);
      if (collide) addCollider({ x0: x - collide * sc, x1: x + collide * sc, z0: z - collide * sc, z1: z + collide * sc, top: y + 3 * sc });
    });
    im.castShadow = true;
    im.receiveShadow = true;
    scene.add(im);
    return im;
  }
  inst(deciduousGeo(), mat, dec, 0.8, 1.5, 0.35);
  inst(coniferGeo(), mat, con, 0.9, 1.8, 0.3);
  inst(palmGeo(), palmMat, palms, 0.9, 1.3, 0.3);
  inst(rockGeo(), mat, rocks, 0.8, 3.5, 0.8, true);
  return { counts: { dec: dec.length, con: con.length, palms: palms.length, rocks: rocks.length } };
}
