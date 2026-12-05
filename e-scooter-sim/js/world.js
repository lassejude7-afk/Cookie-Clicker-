// Prozedurale Stadt: Straßen, Gehwege, Gebäude, Bäume, Laternen, Skatepark, Ladestationen
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const P = 94;          // Abstand der Straßenmitten (Block 80 + Straße 14)
export const ROAD_HALF = 7;   // halbe Straßenbreite
export const SIDEWALK = 4;
export const CURB_H = 0.12;
export const N = 3;           // Straßen von -N..N
export const LIMIT = (N + 1) * P - 12;

// Deterministischer Zufall
let seed = 1337;
export function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
const rr = (a, b) => a + rand() * (b - a);

const mod = (a, n) => ((a % n) + n) % n;

function canvasTex(size, draw, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function noise(g, s, n, base, spread, size = 1.5, alpha = 1) {
  for (let i = 0; i < n; i++) {
    const v = base + (Math.random() - 0.5) * spread;
    g.fillStyle = `rgba(${v},${v},${v},${alpha})`;
    g.fillRect(Math.random() * s, Math.random() * s, size, size);
  }
}

function asphaltTextures() {
  const map = canvasTex(512, (g, s) => {
    g.fillStyle = '#3b3d40'; g.fillRect(0, 0, s, s);
    noise(g, s, 60000, 62, 40, 1.4);
    noise(g, s, 4000, 95, 30, 2);
    // Flecken
    for (let i = 0; i < 30; i++) {
      g.fillStyle = `rgba(20,20,22,${Math.random() * 0.08})`;
      g.beginPath(); g.arc(Math.random() * s, Math.random() * s, 10 + Math.random() * 50, 0, 7); g.fill();
    }
  }, { repeat: [160, 160] });
  const rough = canvasTex(256, (g, s) => {
    g.fillStyle = '#d0d0d0'; g.fillRect(0, 0, s, s);
    noise(g, s, 20000, 200, 80, 1.3);
  }, { repeat: [160, 160], srgb: false });
  return { map, rough };
}

function paverTexture() {
  return canvasTex(512, (g, s) => {
    g.fillStyle = '#9c9994'; g.fillRect(0, 0, s, s);
    const n = 8, w = s / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const v = 160 + Math.random() * 30;
      g.fillStyle = `rgb(${v},${v - 3},${v - 8})`;
      g.fillRect(x * w + 2, y * w + 2, w - 4, w - 4);
    }
    noise(g, s, 25000, 150, 60, 1.2, 0.5);
  }, { repeat: [1, 1] });
}

function grassTexture() {
  return canvasTex(512, (g, s) => {
    g.fillStyle = '#4b6b2a'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 70000; i++) {
      const r = 50 + Math.random() * 50, gg = 85 + Math.random() * 60, b = 25 + Math.random() * 25;
      g.fillStyle = `rgb(${r},${gg},${b})`;
      g.fillRect(Math.random() * s, Math.random() * s, 1, 2 + Math.random() * 3);
    }
  });
}

function concreteTexture() {
  return canvasTex(512, (g, s) => {
    g.fillStyle = '#a9a7a2'; g.fillRect(0, 0, s, s);
    noise(g, s, 50000, 168, 40, 1.4);
    g.strokeStyle = 'rgba(60,60,60,0.5)'; g.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      g.beginPath(); g.moveTo(i * s / 4, 0); g.lineTo(i * s / 4, s); g.stroke();
      g.beginPath(); g.moveTo(0, i * s / 4); g.lineTo(s, i * s / 4); g.stroke();
    }
  });
}

// Fassade: 4x4 Fenster-Raster pro Kachel. Liefert map, roughnessMap, emissiveMap
function facadeTextures(style) {
  const S = 512, n = 4, cell = S / n;
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = S; return c; };
  const cm = mk(), cr = mk(), ce = mk();
  const g = cm.getContext('2d'), r = cr.getContext('2d'), e = ce.getContext('2d');
  g.fillStyle = style.wall; g.fillRect(0, 0, S, S);
  noise(g, S, 20000, 128, 40, 1.5, 0.12);
  r.fillStyle = '#e6e6e6'; r.fillRect(0, 0, S, S);
  e.fillStyle = '#000'; e.fillRect(0, 0, S, S);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const px = x * cell, py = y * cell;
    const ww = cell * style.winW, wh = cell * style.winH;
    const wx = px + (cell - ww) / 2, wy = py + (cell - wh) / 2 + cell * 0.05;
    // Fensterrahmen
    g.fillStyle = style.frame; g.fillRect(wx - 5, wy - 5, ww + 10, wh + 10);
    // Glas
    const grd = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
    const lit = Math.random() < 0.18;
    grd.addColorStop(0, style.glassA); grd.addColorStop(1, style.glassB);
    g.fillStyle = grd; g.fillRect(wx, wy, ww, wh);
    if (Math.random() < 0.4) { // Vorhänge
      g.fillStyle = `rgba(${200 + Math.random() * 50},${180 + Math.random() * 50},${150 + Math.random() * 50},0.55)`;
      g.fillRect(wx, wy, ww * rr(0.2, 0.5), wh);
    }
    g.fillStyle = style.frame;
    g.fillRect(wx + ww / 2 - 2, wy, 4, wh);
    r.fillStyle = '#141414'; r.fillRect(wx, wy, ww, wh);
    if (lit) {
      e.fillStyle = `rgb(${255},${190 + Math.random() * 40},${110 + Math.random() * 40})`;
      e.fillRect(wx, wy, ww, wh);
    }
    // Fensterbank
    g.fillStyle = 'rgba(230,230,230,0.9)'; g.fillRect(wx - 7, wy + wh + 4, ww + 14, 6);
    // Geschosslinie
    if (style.bands) { g.fillStyle = style.band; g.fillRect(px, py + cell - 8, cell, 8); }
  }
  const t = (c, srgb) => {
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8;
    if (srgb) tx.colorSpace = THREE.SRGBColorSpace; return tx;
  };
  return { map: t(cm, true), rough: t(cr, false), emissive: t(ce, true) };
}

const FACADES = [
  { wall: '#c9b79c', frame: '#f2efe8', glassA: '#3c5a74', glassB: '#a9c3d6', winW: 0.5, winH: 0.6, bands: true, band: '#b8a587' },
  { wall: '#9a4b3a', frame: '#e8e2d6', glassA: '#2c3e50', glassB: '#8fa9bf', winW: 0.45, winH: 0.62, bands: false },
  { wall: '#e8e3da', frame: '#555b61', glassA: '#2a3b4c', glassB: '#7d97ae', winW: 0.6, winH: 0.55, bands: true, band: '#d6d0c4' },
  { wall: '#5d6670', frame: '#2b2f33', glassA: '#18324a', glassB: '#6c93b3', winW: 0.86, winH: 0.8, bands: false },
  { wall: '#d7c25b', frame: '#ffffff', glassA: '#30475e', glassB: '#9fb7cc', winW: 0.5, winH: 0.58, bands: true, band: '#c4ae46' },
  { wall: '#7f8b7a', frame: '#e9e9e4', glassA: '#233446', glassB: '#88a2b8', winW: 0.55, winH: 0.6, bands: false },
  { wall: '#2e3a46', frame: '#1c2229', glassA: '#0f2638', glassB: '#5f8fb4', winW: 0.92, winH: 0.88, bands: false },
];

// Box mit Fassaden-UVs (12m x 12.8m pro Textur-Kachel)
function buildingGeometry(w, h, d) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const TX = 12, TY = 12.8;
  for (let f = 0; f < 6; f++) {
    const span = (f < 2) ? d : w;
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      if (f === 2 || f === 3) { uv.setXY(i, uv.getX(i) * w / 8, uv.getY(i) * d / 8); continue; }
      uv.setXY(i, uv.getX(i) * span / TX, uv.getY(i) * h / TY);
    }
  }
  return g;
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.colliders = [];   // {minX,maxX,minZ,maxZ}
    this.circles = [];     // {x,z,r}
    this.ramps = [];
    this.stations = [];
    this.blockTypes = new Map();
    this.build();
  }

  blockType(i, j) { return this.blockTypes.get(i + ',' + j) || 'city'; }

  // Höhe der Oberfläche
  heightAt(x, z) {
    const mx = mod(x, P), mz = mod(z, P);
    let h = 0;
    if (mx > ROAD_HALF && mx < P - ROAD_HALF && mz > ROAD_HALF && mz < P - ROAD_HALF) h = CURB_H;
    for (const r of this.ramps) {
      const dx = x - r.x, dz = z - r.z;
      const u = dx * r.dx + dz * r.dz + r.len / 2;
      const w = -dx * r.dz + dz * r.dx;
      if (u >= 0 && u <= r.len && Math.abs(w) <= r.width / 2) h = Math.max(h, CURB_H + r.profile(u));
    }
    return h;
  }

  onRoad(x, z) {
    const mx = mod(x, P), mz = mod(z, P);
    return !(mx > ROAD_HALF && mx < P - ROAD_HALF && mz > ROAD_HALF && mz < P - ROAD_HALF);
  }

  build() {
    const scene = this.scene;
    const asphalt = asphaltTextures();
    const ext = (N + 1) * P + 60;

    // Boden (Asphalt)
    const groundMat = new THREE.MeshStandardMaterial({ map: asphalt.map, roughnessMap: asphalt.rough, roughness: 0.95, color: 0xffffff });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(ext * 2, ext * 2), groundMat);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true;
    scene.add(ground);
    // Umland (Wiese)
    const gt = grassTexture(); gt.repeat.set(300, 300);
    const outer = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshStandardMaterial({ map: gt, roughness: 1 }));
    outer.rotation.x = -Math.PI / 2; outer.position.y = -0.05; outer.receiveShadow = true;
    scene.add(outer);

    this.buildMarkings();

    // Block-Typen festlegen
    this.blockTypes.set('0,0', 'plaza');
    this.blockTypes.set('-2,1', 'park');
    this.blockTypes.set('1,-2', 'park');
    this.blockTypes.set('-1,-3', 'park');
    this.blockTypes.set('2,2', 'park');

    const paver = paverTexture();
    const sidewalkMat = new THREE.MeshStandardMaterial({ map: paver, roughness: 0.9 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xb5b2ac, roughness: 0.8 });
    const grassMat = new THREE.MeshStandardMaterial({ map: grassTexture(), roughness: 1 });
    const concMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.85 });

    const facadeMats = this.facadeMats = FACADES.map(f => {
      const t = facadeTextures(f);
      return new THREE.MeshStandardMaterial({ map: t.map, roughnessMap: t.rough, roughness: 1, metalness: 0.05, emissiveMap: t.emissive, emissive: 0xffffff, emissiveIntensity: 0.35 });
    });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x4a4a4c, roughness: 0.95 });
    const roofDetailGeos = [];
    const sidewalkGeos = [];
    const treeSpots = [];
    const lampSpots = [];

    for (let i = -N - 1; i <= N; i++) {
      for (let j = -N - 1; j <= N; j++) {
        const x0 = i * P + ROAD_HALF, z0 = j * P + ROAD_HALF;
        const size = P - 2 * ROAD_HALF; // 80
        const cx = x0 + size / 2, cz = z0 + size / 2;
        const type = this.blockType(i, j);
        const outerRing = (i === -N - 1 || i === N || j === -N - 1 || j === N);

        // Gehweg-Platte
        const g = new THREE.BoxGeometry(size, CURB_H, size);
        // UV-Wiederholung auf Oberseite
        const uv = g.attributes.uv;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * size / 4, uv.getY(k) * size / 4);
        g.translate(cx, CURB_H / 2, cz);
        sidewalkGeos.push(g);

        const lot = size - 2 * SIDEWALK; // 72
        const lx0 = x0 + SIDEWALK, lz0 = z0 + SIDEWALK;

        if (type === 'park') {
          const grass = new THREE.Mesh(new THREE.PlaneGeometry(lot, lot), grassMat);
          grassMat.map.repeat.set(10, 10);
          grass.rotation.x = -Math.PI / 2; grass.position.set(cx, CURB_H + 0.005, cz); grass.receiveShadow = true;
          scene.add(grass);
          // Weg-Kreuz
          for (const rot of [0, Math.PI / 2]) {
            const path = new THREE.Mesh(new THREE.PlaneGeometry(lot, 3.5), concMat);
            path.rotation.set(-Math.PI / 2, 0, rot); path.position.set(cx, CURB_H + 0.01, cz); path.receiveShadow = true;
            scene.add(path);
          }
          for (let t = 0; t < 26; t++) {
            const tx = rr(lx0 + 3, lx0 + lot - 3), tz = rr(lz0 + 3, lz0 + lot - 3);
            if (Math.abs(tx - cx) < 4 || Math.abs(tz - cz) < 4) continue;
            treeSpots.push([tx, tz, rr(0.9, 1.5)]);
          }
          this.addStation(cx + 3, cz + 3);
        } else if (type === 'plaza') {
          const pl = new THREE.Mesh(new THREE.PlaneGeometry(lot, lot), concMat);
          concMat.map.repeat.set(9, 9);
          pl.rotation.x = -Math.PI / 2; pl.position.set(cx, CURB_H + 0.004, cz); pl.receiveShadow = true;
          scene.add(pl);
          this.buildSkatepark(cx, cz, lot);
        } else {
          // Gebäude: Raster 2x2 oder 3x2
          const nx = outerRing ? 2 : (rand() < 0.5 ? 2 : 3), nz = 2;
          const cw = lot / nx, cd = lot / nz;
          for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
            const gap = rr(0.5, 3);
            const w = cw - gap, d = cd - gap;
            const h = outerRing ? rr(18, 45) : (rand() < 0.15 ? rr(40, 75) : rr(9, 32));
            const bx = lx0 + cw * a + cw / 2, bz = lz0 + cd * b + cd / 2;
            const fm = facadeMats[Math.floor(rand() * facadeMats.length)];
            const mesh = new THREE.Mesh(buildingGeometry(w, h, d), [fm, fm, roofMat, roofMat, fm, fm]);
            mesh.position.set(bx, CURB_H + h / 2, bz);
            mesh.castShadow = true; mesh.receiveShadow = true;
            scene.add(mesh);
            this.colliders.push({ minX: bx - w / 2, maxX: bx + w / 2, minZ: bz - d / 2, maxZ: bz + d / 2 });
            // Sockel (Erdgeschoss dunkler)
            const base = new THREE.BoxGeometry(w + 0.2, 3.4, d + 0.2);
            base.translate(bx, CURB_H + 1.7, bz);
            roofDetailGeos.push({ g: base, kind: 'base' });
            // Dachaufbauten
            for (let k = 0; k < 3; k++) {
              const s = rr(1.5, 4);
              const rg = new THREE.BoxGeometry(s, rr(1, 2.5), s * rr(0.6, 1.4));
              rg.translate(bx + rr(-w / 3, w / 3), CURB_H + h + 0.8, bz + rr(-d / 3, d / 3));
              roofDetailGeos.push({ g: rg, kind: 'roof' });
            }
            // Dachkante
            const parapet = new THREE.BoxGeometry(w + 0.3, 0.6, d + 0.3);
            parapet.translate(bx, CURB_H + h + 0.3, bz);
            roofDetailGeos.push({ g: parapet, kind: 'parapet' });
          }
        }

        // Bäume & Laternen entlang der Gehwege (nicht äußerer Ring außen)
        for (let k = 0; k < 5; k++) {
          const t = (k + 0.5) / 5 * (size - 12) + 6;
          const sides = [[x0 + t, z0 + 2.7], [x0 + t, z0 + size - 2.7], [x0 + 2.7, z0 + t], [x0 + size - 2.7, z0 + t]];
          for (const [sx, sz] of sides) if (rand() < 0.75) treeSpots.push([sx, sz, rr(0.8, 1.15)]);
        }
        for (const off of [size * 0.25, size * 0.75]) {
          // Winkel = Richtung, in die der Lampenarm zeigt (zur Straße)
          lampSpots.push([x0 + off, z0 + 0.6, Math.PI]);
          lampSpots.push([x0 + off, z0 + size - 0.6, 0]);
          lampSpots.push([x0 + 0.6, z0 + off, -Math.PI / 2]);
          lampSpots.push([x0 + size - 0.6, z0 + off, Math.PI / 2]);
        }
        if (!outerRing && type === 'city' && rand() < 0.35) this.addStation(x0 + 2.2, z0 + 2.2 + rr(10, 30));
      }
    }

    const sw = new THREE.Mesh(mergeGeometries(sidewalkGeos), sidewalkMat);
    sw.receiveShadow = true; scene.add(sw);
    // Bordstein (leicht heller)
    const curbGeos = [];
    for (let i = -N - 1; i <= N; i++) for (let j = -N - 1; j <= N; j++) {
      const x0 = i * P + ROAD_HALF, z0 = j * P + ROAD_HALF, s = P - 2 * ROAD_HALF;
      for (const [w, d, x, z] of [[s, 0.25, x0 + s / 2, z0 + 0.12], [s, 0.25, x0 + s / 2, z0 + s - 0.12], [0.25, s, x0 + 0.12, z0 + s / 2], [0.25, s, x0 + s - 0.12, z0 + s / 2]]) {
        const g = new THREE.BoxGeometry(w, CURB_H + 0.01, d); g.translate(x, CURB_H / 2 + 0.003, z); curbGeos.push(g);
      }
    }
    const curb = new THREE.Mesh(mergeGeometries(curbGeos), curbMat); curb.receiveShadow = true; scene.add(curb);

    const byKind = (k) => roofDetailGeos.filter(o => o.kind === k).map(o => o.g);
    const baseMesh = new THREE.Mesh(mergeGeometries(byKind('base')), new THREE.MeshStandardMaterial({ color: 0x3d3b39, roughness: 0.6, metalness: 0.2 }));
    baseMesh.castShadow = baseMesh.receiveShadow = true; scene.add(baseMesh);
    const roofD = new THREE.Mesh(mergeGeometries(byKind('roof')), new THREE.MeshStandardMaterial({ color: 0x8d8f92, roughness: 0.7, metalness: 0.3 }));
    roofD.castShadow = true; scene.add(roofD);
    const par = new THREE.Mesh(mergeGeometries(byKind('parapet')), new THREE.MeshStandardMaterial({ color: 0x6d6a66, roughness: 0.9 }));
    par.castShadow = true; scene.add(par);

    this.buildShopFronts();
    this.buildTrees(treeSpots);
    this.buildLamps(lampSpots);
    this.buildStreetFurniture();
    this.addStation(-2 * P + 9, 9);
    this.addStation(9, -P + 9.5);
  }

  buildShopFronts() {
    // Schaufenster im Erdgeschoss: dunkle, spiegelnde Glasflächen
    const geos = [];
    for (const c of this.colliders) {
      const w = c.maxX - c.minX, d = c.maxZ - c.minZ, cx = (c.minX + c.maxX) / 2, cz = (c.minZ + c.maxZ) / 2;
      for (const s of [-1, 1]) {
        const g1 = new THREE.PlaneGeometry(w * 0.8, 2.4); if (s < 0) g1.rotateY(Math.PI);
        g1.translate(cx, CURB_H + 1.6, cz + s * (d / 2 + 0.12)); geos.push(g1);
        const g2 = new THREE.PlaneGeometry(d * 0.8, 2.4); g2.rotateY(s * Math.PI / 2);
        g2.translate(cx + s * (w / 2 + 0.12), CURB_H + 1.6, cz); geos.push(g2);
      }
    }
    const m = new THREE.Mesh(mergeGeometries(geos), this.shopMat = new THREE.MeshStandardMaterial({ color: 0x1a2630, roughness: 0.05, metalness: 0.6, emissive: 0x332211, emissiveIntensity: 0.6 }));
    this.scene.add(m);
  }

  buildMarkings() {
    const white = [], yellow = [];
    const addRect = (arr, x, z, w, d) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-Math.PI / 2); g.translate(x, 0.012, z); arr.push(g); };
    for (let k = -N; k <= N; k++) {
      for (let seg = -N - 1; seg <= N; seg++) {
        const a = seg * P + ROAD_HALF + 4, b = (seg + 1) * P - ROAD_HALF - 4;
        // Mittellinie gestrichelt
        for (let t = a; t < b - 3; t += 6) {
          addRect(white, k * P, t + 1.5, 0.15, 3);
          addRect(white, t + 1.5, k * P, 3, 0.15);
        }
        // Randlinien
        for (const s of [-1, 1]) {
          addRect(white, k * P + s * (ROAD_HALF - 0.5), (a + b) / 2, 0.12, b - a);
          addRect(white, (a + b) / 2, k * P + s * (ROAD_HALF - 0.5), b - a, 0.12);
        }
      }
      // Zebrastreifen an Kreuzungen
      for (let m = -N; m <= N; m++) {
        for (const s of [-1, 1]) {
          for (let q = -5; q <= 5; q++) {
            addRect(white, k * P + q * 1.2, m * P + s * (ROAD_HALF + 2), 0.6, 3);
            addRect(white, k * P + s * (ROAD_HALF + 2), m * P + q * 1.2, 3, 0.6);
          }
          // Haltelinie
          addRect(white, k * P - s * 3.5, m * P + s * (ROAD_HALF + 4.2), 6, 0.35);
          addRect(white, k * P + s * (ROAD_HALF + 4.2), m * P + s * 3.5, 0.35, 6);
        }
      }
    }
    const mm = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 });
    const mesh = new THREE.Mesh(mergeGeometries(white), mm);
    mesh.receiveShadow = true; this.scene.add(mesh);
    void yellow;
  }

  buildTrees(spots) {
    const n = spots.length;
    const trunkG = new THREE.CylinderGeometry(0.14, 0.22, 3.2, 8); trunkG.translate(0, 1.6, 0);
    const trunk = new THREE.InstancedMesh(trunkG, new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 0.95 }), n);
    // Krone: mehrere verformte Kugeln
    const blobs = [];
    const offs = [[0, 4.6, 0, 1.9], [1.1, 4.0, 0.4, 1.4], [-1.0, 4.1, -0.3, 1.5], [0.2, 5.4, -0.6, 1.3], [-0.3, 4.2, 1.0, 1.3], [0.5, 3.8, -1.0, 1.2]];
    for (const [x, y, z, r] of offs) {
      let g = new THREE.IcosahedronGeometry(r, 3);
      g.deleteAttribute('normal'); g.deleteAttribute('uv');
      g = mergeVertices(g);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const v = new THREE.Vector3().fromBufferAttribute(p, i);
        const f = 1 + (Math.sin(v.x * 5.1) * Math.cos(v.y * 4.3) * Math.sin(v.z * 3.7)) * 0.16 + (Math.sin(v.x * 13 + v.z * 7) * Math.cos(v.y * 11)) * 0.07;
        v.multiplyScalar(f); p.setXYZ(i, v.x, v.y, v.z);
      }
      g.computeVertexNormals();
      g.translate(x, y, z); blobs.push(g);
    }
    const crownG = mergeGeometries(blobs);
    const crown = new THREE.InstancedMesh(crownG, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: false }), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), pos = new THREE.Vector3();
    const col = new THREE.Color();
    spots.forEach(([x, z, sc], i) => {
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rand() * 6.28);
      s.setScalar(sc); pos.set(x, CURB_H, z);
      m.compose(pos, q, s);
      trunk.setMatrixAt(i, m); crown.setMatrixAt(i, m);
      col.setHSL(0.22 + rand() * 0.08, 0.45 + rand() * 0.2, 0.22 + rand() * 0.1);
      crown.setColorAt(i, col);
      this.circles.push({ x, z, r: 0.3 * sc });
    });
    trunk.castShadow = crown.castShadow = true; crown.receiveShadow = true;
    this.scene.add(trunk, crown);
  }

  buildStreetFurniture() {
    const metal = new THREE.MeshStandardMaterial({ color: 0x2d3236, roughness: 0.45, metalness: 0.8 });
    const housing = new THREE.MeshStandardMaterial({ color: 0x1b1d1f, roughness: 0.6 });
    this.signalMats = {
      red: new THREE.MeshStandardMaterial({ color: 0x300000, emissive: 0xff2010, emissiveIntensity: 0 }),
      yellow: new THREE.MeshStandardMaterial({ color: 0x302000, emissive: 0xffaa00, emissiveIntensity: 0 }),
      green: new THREE.MeshStandardMaterial({ color: 0x002010, emissive: 0x20ff70, emissiveIntensity: 0 }),
    };
    const poles = [], boxes = [], reds = [], yellows = [], greens = [];
    // Ampeln an jeder Kreuzung (4 Ecken), Phasen je Achse
    this.signalPhase = 0;
    for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
      for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
        const x = i * P + sx * (ROAD_HALF + 0.7), z = j * P + sz * (ROAD_HALF + 0.7);
        poles.push(new THREE.CylinderGeometry(0.06, 0.07, 3.4, 8).translate(x, CURB_H + 1.7, z));
        const bx = new THREE.BoxGeometry(0.3, 0.85, 0.25).translate(x, CURB_H + 3.0, z);
        boxes.push(bx);
        // Lichter zeigen in Richtung Straße (beide Achsen)
        const lamp = (dy, arr, ax, az) => { const g = new THREE.CircleGeometry(0.09, 12); if (ax) g.rotateY(ax > 0 ? Math.PI / 2 : -Math.PI / 2); else if (az < 0) g.rotateY(Math.PI); g.translate(x + ax * 0.16, CURB_H + 3.0 + dy, z + az * 0.13); arr.push(g); };
        lamp(0.26, reds, 0, -sz); lamp(0, yellows, 0, -sz); lamp(-0.26, greens, 0, -sz);
        this.circles.push({ x, z, r: 0.12 });
      }
    }
    const add = (geos, mat, shadow = true) => { const mesh = new THREE.Mesh(mergeGeometries(geos), mat); mesh.castShadow = shadow; this.scene.add(mesh); return mesh; };
    add(poles, metal); add(boxes, housing);
    add(reds, this.signalMats.red, false); add(yellows, this.signalMats.yellow, false); add(greens, this.signalMats.green, false);

    // Bänke, Mülleimer, Poller, Bushaltestellen
    const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a35, roughness: 0.8 });
    const benchW = [], benchM = [], bins = [], bollards = [];
    for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
      const t = this.blockType(i, j);
      const x0 = i * P + ROAD_HALF, z0 = j * P + ROAD_HALF, size = P - 2 * ROAD_HALF;
      for (let k = 0; k < 2; k++) {
        const bx = x0 + 14 + rand() * (size - 28), bz = z0 + 3.4;
        benchW.push(new THREE.BoxGeometry(1.8, 0.06, 0.45).translate(bx, CURB_H + 0.45, bz));
        benchW.push(new THREE.BoxGeometry(1.8, 0.4, 0.06).translate(bx, CURB_H + 0.7, bz + 0.22));
        for (const s of [-0.8, 0.8]) benchM.push(new THREE.BoxGeometry(0.06, 0.45, 0.45).translate(bx + s, CURB_H + 0.22, bz));
        this.colliders.push({ minX: bx - 0.9, maxX: bx + 0.9, minZ: bz - 0.25, maxZ: bz + 0.28 });
        const tx = x0 + 6 + rand() * (size - 12), tz = z0 + size - 1.3;
        bins.push(new THREE.CylinderGeometry(0.28, 0.24, 0.9, 12).translate(tx, CURB_H + 0.45, tz));
        this.circles.push({ x: tx, z: tz, r: 0.3 });
      }
      if (t === 'plaza' || t === 'park') {
        for (let k = 0; k < 8; k++) {
          const bx = x0 + 10 + k * 8, bz = z0 + 0.6;
          bollards.push(new THREE.CylinderGeometry(0.09, 0.1, 0.9, 10).translate(bx, CURB_H + 0.45, bz));
        }
      }
    }
    add(benchW, wood); add(benchM, metal);
    add(bins, new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.6, metalness: 0.3 }));
    if (bollards.length) add(bollards, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.35, metalness: 0.8 }));
  }

  // Ampelphasen (nur Optik): Achse X grün, dann Z grün
  updateSignals(t) {
    const cyc = t % 20;
    const ph = cyc < 8 ? 'green' : cyc < 10 ? 'yellow' : 'red';
    for (const [k, m] of Object.entries(this.signalMats)) m.emissiveIntensity = k === ph ? 3 : 0.05;
  }

  buildLamps(spots) {
    const n = spots.length;
    const poleG = mergeGeometries([
      new THREE.CylinderGeometry(0.07, 0.1, 6.5, 8).translate(0, 3.25, 0),
      new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6).rotateZ(Math.PI / 2).translate(0, 6.4, 0).rotateY(Math.PI / 2).translate(0, 0, 0.75),
      new THREE.BoxGeometry(0.35, 0.12, 0.6).translate(0, 6.35, 1.5),
    ]);
    const pole = new THREE.InstancedMesh(poleG, new THREE.MeshStandardMaterial({ color: 0x3b4045, roughness: 0.5, metalness: 0.7 }), n);
    const bulbG = new THREE.BoxGeometry(0.28, 0.03, 0.5).translate(0, 6.28, 1.5);
    const bulb = new THREE.InstancedMesh(bulbG, this.lampMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd9a0, emissiveIntensity: 2.2 }), n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion();
    spots.forEach(([x, z, rot], i) => {
      // Arm zeigt Richtung Straße
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot);
      m.compose(new THREE.Vector3(x, CURB_H, z), q, new THREE.Vector3(1, 1, 1));
      pole.setMatrixAt(i, m); bulb.setMatrixAt(i, m);
      this.circles.push({ x, z, r: 0.15 });
    });
    pole.castShadow = true;
    this.scene.add(pole, bulb);
    // Lichtkegel auf dem Boden (nachts sichtbar)
    const lc = document.createElement('canvas'); lc.width = lc.height = 128;
    const lg = lc.getContext('2d');
    const grd = lg.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,214,150,1)'); grd.addColorStop(0.4, 'rgba(255,190,120,0.45)'); grd.addColorStop(1, 'rgba(255,180,100,0)');
    lg.fillStyle = grd; lg.fillRect(0, 0, 128, 128);
    const lt = new THREE.CanvasTexture(lc);
    this.poolMat = new THREE.MeshBasicMaterial({ map: lt, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4 });
    const poolG = new THREE.PlaneGeometry(13, 13); poolG.rotateX(-Math.PI / 2); poolG.translate(0, 0.05, 1.5);
    const pools = new THREE.InstancedMesh(poolG, this.poolMat, n);
    const m2 = new THREE.Matrix4(), q2 = new THREE.Quaternion();
    spots.forEach(([x, z, rot], i) => { q2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot); m2.compose(new THREE.Vector3(x, 0, z), q2, new THREE.Vector3(1, 1, 1)); pools.setMatrixAt(i, m2); });
    pools.renderOrder = 2; pools.visible = false;
    this.pools = pools;
    this.scene.add(pools);
  }

  addRamp(x, z, dirAngle, len, width, h, kind, mat) {
    const dx = Math.sin(dirAngle), dz = Math.cos(dirAngle);
    let profile, shape = new THREE.Shape();
    if (kind === 'kicker') {
      profile = (u) => h * Math.pow(u / len, 1.3);
      shape.moveTo(0, 0);
      for (let i = 0; i <= 12; i++) { const u = (i / 12) * len; shape.lineTo(u, profile(u)); }
      shape.lineTo(len, 0);
    } else { // funbox: hoch – flach – runter
      const a = len * 0.3;
      profile = (u) => u < a ? h * u / a : (u > len - a ? h * (len - u) / a : h);
      shape.moveTo(0, 0); shape.lineTo(a, h); shape.lineTo(len - a, h); shape.lineTo(len, 0);
    }
    const g = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false });
    g.translate(-len / 2, 0, -width / 2);
    const mesh = new THREE.Mesh(g, mat);
    // lokale x-Achse soll auf (dx,dz) zeigen
    mesh.rotation.y = Math.atan2(-dz, dx);
    mesh.position.set(x, CURB_H, z);
    mesh.castShadow = mesh.receiveShadow = true;
    this.scene.add(mesh);
    // Metallkante
    this.ramps.push({ x, z, dx, dz, len, width, profile });
  }

  buildSkatepark(cx, cz, lot) {
    const rampMat = new THREE.MeshStandardMaterial({ map: concreteTexture(), roughness: 0.75 });
    rampMat.map.repeat.set(0.5, 0.5);
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.8 });
    this.addRamp(cx - 18, cz - 14, 0, 7, 4, 1.4, 'kicker', rampMat);
    this.addRamp(cx + 18, cz + 14, Math.PI, 7, 4, 1.4, 'kicker', rampMat);
    this.addRamp(cx, cz, Math.PI / 2, 18, 6, 1.2, 'funbox', rampMat);
    this.addRamp(cx - 16, cz + 16, Math.PI / 2, 6, 3.5, 1.0, 'kicker', woodMat);
    this.addRamp(cx + 16, cz - 16, -Math.PI / 2, 6, 3.5, 1.0, 'kicker', woodMat);
    this.addRamp(cx + 24, cz - 2, 0, 9, 5, 2.2, 'kicker', rampMat);
    // Graffiti-Wände
    const gc = document.createElement('canvas'); gc.width = 1024; gc.height = 256;
    const g = gc.getContext('2d');
    g.fillStyle = '#7d7a75'; g.fillRect(0, 0, 1024, 256);
    const cols = ['#ff3d7f', '#3dd6ff', '#ffd23d', '#7dff3d', '#ff7a1a', '#b13dff'];
    for (let i = 0; i < 14; i++) {
      g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.85;
      g.beginPath(); g.ellipse(Math.random() * 1024, 128 + (Math.random() - 0.5) * 120, 40 + Math.random() * 90, 20 + Math.random() * 60, Math.random() * 3, 0, 7); g.fill();
    }
    g.globalAlpha = 1; g.font = 'bold 120px Arial Black, Arial'; g.lineWidth = 8;
    g.strokeStyle = '#111'; g.fillStyle = '#fff';
    g.strokeText('WHEELIE ZONE', 80, 170); g.fillText('WHEELIE ZONE', 80, 170);
    const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(24, 3, 0.4), [rampMat, rampMat, rampMat, rampMat, new THREE.MeshStandardMaterial({ map: gt, roughness: 0.9 }), rampMat]);
    wall.position.set(cx, CURB_H + 1.5, cz - lot / 2 + 1.5); wall.castShadow = wall.receiveShadow = true;
    this.scene.add(wall);
    this.colliders.push({ minX: cx - 12, maxX: cx + 12, minZ: cz - lot / 2 + 1.3, maxZ: cz - lot / 2 + 1.7 });
    this.addStation(cx - 30, cz + 30);
  }

  addStation(x, z) {
    const grp = new THREE.Group();
    const pillarM = new THREE.MeshPhysicalMaterial({ color: 0xf4f6f5, roughness: 0.3, clearcoat: 0.8 });
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.4, 1.5, 0.3), pillarM);
    pillar.position.set(0, 0.75, -1.3); pillar.castShadow = true; grp.add(pillar);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.4), new THREE.MeshStandardMaterial({ color: 0x002010, emissive: 0x22ff88, emissiveIntensity: 1.6 }));
    scr.position.set(0, 1.1, -1.14); grp.add(scr);
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.75, 48), new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff77, emissiveIntensity: 2, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; grp.add(ring);
    const pad = new THREE.Mesh(new THREE.CircleGeometry(1.5, 48), new THREE.MeshStandardMaterial({ color: 0x0b3d2a, roughness: 0.6, transparent: true, opacity: 0.7 }));
    pad.rotation.x = -Math.PI / 2; pad.position.y = 0.015; grp.add(pad);
    // Blitz-Symbol
    const bs = new THREE.Shape();
    bs.moveTo(0.1, 0.5); bs.lineTo(-0.25, -0.05); bs.lineTo(0.02, -0.05); bs.lineTo(-0.1, -0.5); bs.lineTo(0.25, 0.08); bs.lineTo(-0.02, 0.08); bs.closePath();
    const bolt = new THREE.Mesh(new THREE.ShapeGeometry(bs), new THREE.MeshStandardMaterial({ color: 0x00ff88, emissive: 0x00ff88, emissiveIntensity: 2.5, side: THREE.DoubleSide }));
    bolt.position.set(0, 2.1, -1.3); grp.add(bolt);
    grp.position.set(x, this.heightAt(x, z), z);
    this.scene.add(grp);
    this.circles.push({ x, z: z - 1.3, r: 0.3 });
    this.stations.push({ x, z, bolt });
  }

  // Kollision gegen Gebäude/Objekte. Gibt Aufprall-Normal zurück oder null.
  collide(pos, r) {
    let hit = null;
    for (const c of this.colliders) {
      const qx = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const qz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - qx, dz = pos.z - qz;
      const d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        const d = Math.sqrt(d2) || 1e-4;
        let nx = dx / d, nz = dz / d;
        if (d2 < 1e-8) { nx = 0; nz = 1; }
        pos.x = qx + nx * r; pos.z = qz + nz * r;
        hit = { nx, nz };
      }
    }
    for (const c of this.circles) {
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const rr2 = r + c.r;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr2 * rr2) {
        const d = Math.sqrt(d2) || 1e-4;
        pos.x = c.x + dx / d * rr2; pos.z = c.z + dz / d * rr2;
        hit = { nx: dx / d, nz: dz / d };
      }
    }
    const L = LIMIT;
    if (Math.abs(pos.x) > L) { hit = { nx: -Math.sign(pos.x), nz: 0 }; pos.x = Math.sign(pos.x) * L; }
    if (Math.abs(pos.z) > L) { hit = { nx: 0, nz: -Math.sign(pos.z) }; pos.z = Math.sign(pos.z) * L; }
    return hit;
  }
}
