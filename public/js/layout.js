// =============================================================
//  Weltlayout: Höhenfunktion, Stadtplan, Shops, Häuser, Kollisionen
//  (für alle Spieler identisch, da deterministisch)
// =============================================================
import { makeNoise, mulberry32 } from './noise.js';

export const SEED = 4711;
export const SEA_LEVEL = 0;
export const CITY_H = 3;
export const WORLD_HALF = 2200; // Gelände von -2200..2200
export const ROAD_W = 14;
export const ROADS_X = [-300, -200, -100, 0, 100, 200, 300];
export const ROADS_Z = [-100, 0, 100, 200, 300];
export const CITY = { x0: -300, x1: 300, z0: -100, z1: 300 };
export const QUAY_Z = 350;

const N = makeNoise(SEED);
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

// Bergstraße: von der Stadt (Norden) hoch zum Aussichtspunkt
export const MOUNTAIN_ROAD = [
  [0, -107], [0, -220], [30, -330], [90, -430], [60, -520], [-30, -580],
  [-110, -650], [-90, -740], [0, -790], [70, -860],
];

function naturalHeight(x, z) {
  const dx = x * 1.05, dz = (z + 330) * 0.92;
  let d = Math.sqrt(dx * dx + dz * dz) / 1080;
  d += N.fbm(x * 0.0016 + 3.1, z * 0.0016 - 7.2, 3) * 0.16;
  const land = 1 - smooth(0.68, 0.95, d);
  let h = lerp(-34, 5, land);
  h += (N.fbm(x * 0.0042 + 11, z * 0.0042 + 5, 4) * 0.5 + 0.35) * 22 * land;
  // Gebirge im Norden
  const mz = smooth(-300, -650, z) * (1 - smooth(0.5, 0.78, d));
  const r = N.ridged(x * 0.0017 + 40, z * 0.0017 - 13, 4);
  const mass = N.fbm(x * 0.0011 - 20, z * 0.0011 + 9, 3) * 0.5 + 0.5;
  h += mz * (Math.pow(r, 2.4) * 190 + mass * 150 + 20);
  return h;
}

function distToSeg(px, pz, ax, az, bx, bz) {
  const vx = bx - ax, vz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz)));
  const cx = ax + vx * t, cz = az + vz * t;
  return [Math.hypot(px - cx, pz - cz), t];
}

// Höhe der Bergstraße an Punkt i (geglättete Geländehöhe)
const roadHeights = MOUNTAIN_ROAD.map(([x, z], i) => {
  if (i === 0) return CITY_H;
  let s = 0;
  for (let k = -2; k <= 2; k++) for (let m = -2; m <= 2; m++) s += naturalHeight(x + k * 12, z + m * 12);
  return Math.max(CITY_H, s / 25);
});

function roadInfluence(x, z) {
  // liefert [gewicht, zielhöhe]
  let best = 1e9, bh = 0;
  for (let i = 0; i < MOUNTAIN_ROAD.length - 1; i++) {
    const a = MOUNTAIN_ROAD[i], b = MOUNTAIN_ROAD[i + 1];
    if (Math.abs(x - a[0]) > 160 && Math.abs(x - b[0]) > 160) continue;
    const [d, t] = distToSeg(x, z, a[0], a[1], b[0], b[1]);
    if (d < best) {
      best = d;
      bh = lerp(roadHeights[i], roadHeights[i + 1], t);
    }
  }
  return [1 - smooth(7, 30, best), bh, best];
}

const hCache = new Map();
export function heightAt(x, z) {
  let h = naturalHeight(x, z);
  // Bergstraße einebnen
  if (z < -90 && z > -900) {
    const [w, rh] = roadInfluence(x, z);
    if (w > 0) h = lerp(h, rh, w);
  }
  // Stadt einebnen
  const ox = Math.max(0, Math.abs(x) - 330);
  const oz = Math.max(0, -135 - z, z - 345);
  const cityW = 1 - smooth(0, 130, Math.hypot(ox, oz));
  h = lerp(h, CITY_H, cityW);
  // Hafenbucht im Süden
  if (z > 250 && Math.abs(x) < 700) {
    let hs;
    if (x > -60) {
      // Kaimauer
      hs = z < QUAY_Z ? CITY_H : lerp(-7, -26, smooth(QUAY_Z, 750, z));
    } else {
      // Sandstrand
      hs = lerp(CITY_H, -5, smooth(320, 470, z)) + (z > 470 ? -smooth(470, 800, z) * 20 : 0);
    }
    const sw = (1 - smooth(420, 620, Math.abs(x))) * smooth(255, 320, z);
    h = lerp(h, hs, sw);
  }
  return h;
}

// gecachte Version für Physik (2m-Raster, bilinear)
const CELL = 2;
export function groundHeight(x, z) {
  const gx = Math.floor(x / CELL), gz = Math.floor(z / CELL);
  const fx = x / CELL - gx, fz = z / CELL - gz;
  const h00 = cached(gx, gz), h10 = cached(gx + 1, gz), h01 = cached(gx, gz + 1), h11 = cached(gx + 1, gz + 1);
  return lerp(lerp(h00, h10, fx), lerp(h01, h11, fx), fz);
}
function cached(gx, gz) {
  const k = gx * 100003 + gz;
  let v = hCache.get(k);
  if (v === undefined) {
    v = heightAt(gx * CELL, gz * CELL);
    if (hCache.size > 400000) hCache.clear();
    hCache.set(k, v);
  }
  return v;
}

export function normalAt(x, z) {
  const e = 1.5;
  const hl = groundHeight(x - e, z), hr = groundHeight(x + e, z);
  const hd = groundHeight(x, z - e), hu = groundHeight(x, z + e);
  const nx = hl - hr, nz = hd - hu, ny = 2 * e;
  const l = Math.hypot(nx, ny, nz);
  return [nx / l, ny / l, nz / l];
}

// ------------------------------------------------------------
//  Kollisionsboxen (Gebäude, Plattformen)
// ------------------------------------------------------------
export const colliders = []; // {x0,x1,z0,z1,top,bottom}
const GRID = 40;
const colGrid = new Map();
export function addCollider(c) {
  if (c.bottom === undefined) c.bottom = -50;
  colliders.push(c);
  for (let gx = Math.floor(c.x0 / GRID); gx <= Math.floor(c.x1 / GRID); gx++)
    for (let gz = Math.floor(c.z0 / GRID); gz <= Math.floor(c.z1 / GRID); gz++) {
      const k = gx + ',' + gz;
      if (!colGrid.has(k)) colGrid.set(k, []);
      colGrid.get(k).push(c);
    }
}
export function collidersNear(x, z) {
  return colGrid.get(Math.floor(x / GRID) + ',' + Math.floor(z / GRID)) || [];
}

// Boden inkl. Dächer/Stege unter Position y
export function floorAt(x, z, y) {
  let g = groundHeight(x, z);
  for (const c of collidersNear(x, z)) {
    if (x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 && c.top <= y + 0.6 && c.top > g) g = c.top;
  }
  return g;
}

// Kreis (Radius r) aus Boxen herausschieben. Gibt Korrektur oder null zurück
export function resolveCircle(x, z, y, r, height = 1.8) {
  let px = x, pz = z, hit = false;
  for (const c of collidersNear(x, z)) {
    if (y >= c.top - 0.35 || y + height <= c.bottom) continue;
    const cx = Math.max(c.x0, Math.min(px, c.x1));
    const cz = Math.max(c.z0, Math.min(pz, c.z1));
    let dx = px - cx, dz = pz - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 < r * r) {
      hit = true;
      if (d2 < 1e-6) {
        // Mittelpunkt in der Box -> kürzester Weg raus
        const l = px - c.x0, rr = c.x1 - px, u = pz - c.z0, dd = c.z1 - pz;
        const m = Math.min(l, rr, u, dd);
        if (m === l) px = c.x0 - r;
        else if (m === rr) px = c.x1 + r;
        else if (m === u) pz = c.z0 - r;
        else pz = c.z1 + r;
      } else {
        const d = Math.sqrt(d2);
        px = cx + (dx / d) * r;
        pz = cz + (dz / d) * r;
      }
    }
  }
  return hit ? [px, pz] : null;
}

// ------------------------------------------------------------
//  Stadtplan
// ------------------------------------------------------------
const rnd = mulberry32(SEED + 99);

export const blocks = [];
for (let i = 0; i < ROADS_X.length - 1; i++)
  for (let j = 0; j < ROADS_Z.length - 1; j++) {
    blocks.push({
      i, j,
      x0: ROADS_X[i] + ROAD_W / 2, x1: ROADS_X[i + 1] - ROAD_W / 2,
      z0: ROADS_Z[j] + ROAD_W / 2, z1: ROADS_Z[j + 1] - ROAD_W / 2,
      cx: (ROADS_X[i] + ROADS_X[i + 1]) / 2, cz: (ROADS_Z[j] + ROADS_Z[j + 1]) / 2,
      use: 'city',
    });
  }
const blockAt = (i, j) => blocks.find((b) => b.i === i && b.j === j);

// Spezielle Gebäude (Shops etc.). face: Richtung der Eingangsseite (n = -z, s = +z)
export const specials = [
  { id: 'police', name: 'Polizeiwache', x: 50, z: 50, w: 50, d: 30, h: 13, face: 'n', color: 0xdfe6ee },
  { id: 'autohaus', name: 'Autohaus', x: -150, z: 158, w: 58, d: 34, h: 10, face: 'n', color: 0xf2f2f2 },
  { id: 'eisdiele', name: 'Eisdiele Venezia', x: 50, z: 262, w: 24, d: 16, h: 7, face: 's', color: 0xffe0ec },
  { id: 'mode', name: 'Modeladen', x: -50, z: 55, w: 30, d: 22, h: 9, face: 'n', color: 0xe8e0f5 },
  { id: 'bootshop', name: 'Bootshop', x: 150, z: 328, w: 24, d: 14, h: 7, face: 'n', color: 0xcfe9f5 },
  { id: 'heliport', name: 'Heliport', x: -268, z: 270, w: 30, d: 20, h: 9, face: 'n', color: 0xd6d6d6 },
  { id: 'bank', name: 'Bank', x: -150, z: 50, w: 40, d: 30, h: 22, face: 'n', color: 0xe9e2d0 },
];
for (const s of specials) {
  s.door = s.face === 'n' ? { x: s.x, z: s.z - s.d / 2 - 1.6 } : { x: s.x, z: s.z + s.d / 2 + 1.6 };
  s.doorRy = s.face === 'n' ? Math.PI : 0;
}
export const special = (id) => specials.find((s) => s.id === id);

blockAt(3, 1).use = 'police';
blockAt(1, 2).use = 'autohaus';
blockAt(3, 3).use = 'eisdiele';
blockAt(2, 1).use = 'mode';
blockAt(2, 2).use = 'park';
blockAt(0, 3).use = 'heliport';
blockAt(1, 1).use = 'bank';
for (let j = 0; j < 4; j++) blockAt(5, j).use = 'houses';

// Häuser zum Kaufen
export const houses = [];
let hn = 1;
for (const b of blocks.filter((b) => b.use === 'houses')) {
  for (const sx of [-21, 21])
    for (const sz of [-1, 1]) {
      const big = rnd() < 0.35;
      const w = big ? 18 : 14, d = big ? 14 : 11;
      const h = {
        id: 'h' + hn,
        name: (big ? 'Villa ' : 'Haus ') + 'Nr. ' + hn,
        x: b.cx + sx, z: b.cz + sz * 18, w, d,
        h: big ? 8 : 6.5,
        face: sz < 0 ? 'n' : 's',
        price: big ? 250000 + Math.round(rnd() * 8) * 25000 : 60000 + Math.round(rnd() * 8) * 10000,
        color: [0xf4e7d3, 0xdde8f0, 0xf6d6c8, 0xe3f0d8, 0xfaf3e0, 0xe8dcf0][Math.floor(rnd() * 6)],
        roof: [0x8b3a2e, 0x4a4f57, 0x6b4a32, 0x2f4858][Math.floor(rnd() * 4)],
      };
      h.door = h.face === 'n' ? { x: h.x, z: h.z - d / 2 - 1.4 } : { x: h.x, z: h.z + d / 2 + 1.4 };
      h.doorRy = h.face === 'n' ? Math.PI : 0;
      houses.push(h);
      hn++;
    }
}

// Normale Gebäude in den restlichen Blöcken
export const buildings = []; // {x,z,w,d,h,style,tint}
for (const b of blocks) {
  if (b.use !== 'city') continue;
  const margin = 5;
  const nx = rnd() < 0.5 ? 2 : 3, nz = 2;
  const lw = (b.x1 - b.x0 - margin * 2) / nx, ld = (b.z1 - b.z0 - margin * 2) / nz;
  const downtown = 1 - Math.min(1, Math.hypot(b.cx - 0, b.cz - 100) / 380);
  for (let a = 0; a < nx; a++)
    for (let c = 0; c < nz; c++) {
      const w = lw * (0.78 + rnd() * 0.16), d = ld * (0.78 + rnd() * 0.16);
      const x = b.x0 + margin + lw * (a + 0.5), z = b.z0 + margin + ld * (c + 0.5);
      let h = 9 + rnd() * 16 + Math.pow(rnd(), 2) * downtown * 95;
      h = Math.round(h / 3.5) * 3.5;
      const style = h > 45 ? (rnd() < 0.7 ? 0 : 2) : rnd() < 0.5 ? 1 : 2;
      buildings.push({ x, z, w, d, h, style, tint: rnd() });
    }
}

// Kollisionen registrieren
for (const bd of buildings)
  addCollider({ x0: bd.x - bd.w / 2, x1: bd.x + bd.w / 2, z0: bd.z - bd.d / 2, z1: bd.z + bd.d / 2, top: CITY_H + bd.h });
for (const s of specials)
  addCollider({ x0: s.x - s.w / 2, x1: s.x + s.w / 2, z0: s.z - s.d / 2, z1: s.z + s.d / 2, top: CITY_H + s.h });
for (const h of houses)
  addCollider({ x0: h.x - h.w / 2, x1: h.x + h.w / 2, z0: h.z - h.d / 2, z1: h.z + h.d / 2, top: CITY_H + h.h });

// Stege im Hafen (begehbar)
export const piers = [
  { x0: 116, x1: 124, z0: QUAY_Z - 2, z1: 440, top: 2.6 },
  { x0: 176, x1: 184, z0: QUAY_Z - 2, z1: 440, top: 2.6 },
  { x0: 230, x1: 238, z0: QUAY_Z - 2, z1: 420, top: 2.6 },
];
for (const p of piers) addCollider({ ...p, bottom: p.top - 0.6, platform: true });

// Leuchtturm & Aussichtspunkte zum Entdecken
export const landmarks = [];
{
  // Leuchtturm an der Westseite der Bucht
  let best = null, bd = 1e9;
  for (let x = -750; x <= -420; x += 10)
    for (let z = 330; z <= 650; z += 10) {
      const h = heightAt(x, z);
      if (h < 2.5 || h > 9) continue;
      let water = false;
      for (let a = 0; a < 8 && !water; a++) if (heightAt(x + Math.cos(a) * 25, z + Math.sin(a) * 25) < -1) water = true;
      if (!water) continue;
      const d = Math.hypot(x + 520, z - 450);
      if (d < bd) { bd = d; best = { x, z }; }
    }
  landmarks.push({ id: 'lighthouse', name: 'Leuchtturm', ...(best || { x: -520, z: 430 }) });
  // Gipfel finden
  let peak = { x: 0, z: -800, h: -1e9 };
  for (let x = -600; x <= 600; x += 20)
    for (let z = -1150; z <= -500; z += 20) {
      const h = heightAt(x, z);
      if (h > peak.h) peak = { x, z, h };
    }
  landmarks.push({ id: 'peak', name: 'Gipfelkreuz', x: peak.x, z: peak.z });
  const end = MOUNTAIN_ROAD[MOUNTAIN_ROAD.length - 1];
  landmarks.push({ id: 'lookout', name: 'Aussichtspunkt', x: end[0] + 6, z: end[1] - 14 });
}

// Schatztruhen (Erkunden!)
export const treasures = [];
{
  const r = mulberry32(SEED + 7);
  let tries = 0;
  while (treasures.length < 14 && tries < 5000) {
    tries++;
    const x = (r() - 0.5) * 2000, z = (r() - 0.5) * 2000 - 300;
    const h = heightAt(x, z);
    const inCity = x > -360 && x < 360 && z > -160 && z < 360;
    if (h < 1.5 || inCity) continue;
    if (treasures.some((t) => Math.hypot(t.x - x, t.z - z) < 220)) continue;
    treasures.push({ id: 't' + treasures.length, x, z, value: 500 + Math.round(r() * 15) * 100 });
  }
}

// Spawnpunkt
export const SPAWN = { x: 50, z: 12, ry: Math.PI };

export function isInCity(x, z) {
  return x > CITY.x0 - 20 && x < CITY.x1 + 20 && z > CITY.z0 - 20 && z < CITY.z1 + 20;
}
