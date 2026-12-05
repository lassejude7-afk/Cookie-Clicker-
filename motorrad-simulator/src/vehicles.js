// Alle Fahrzeuge des Spiels: Motorräder, E-Scooter, Fahrräder, Autos
// (alle Marken und Modelle sind frei erfunden)
import { BIKES, CLASSES as MOTO_CLASSES, PALETTE } from './bikes.js';
import { mulberry32, lerp } from './util.js';

export const CATEGORIES = [
  { id: 'moto', name: 'Motorräder', icon: '🏍️' },
  { id: 'car', name: 'Autos', icon: '🚗' },
  { id: 'escooter', name: 'E-Scooter', icon: '🛴' },
  { id: 'bicycle', name: 'Fahrräder', icon: '🚲' },
];

const EXTRA_CLASSES = [
  // E-Scooter
  { type: 'escooter', id: 'kick', name: 'E-Scooter', count: 8, ps: [0.45, 2.2], kg: [12, 30], top: [20, 45], price: [100, 2400], lean: 38, grip: 0.9, brake: 6, offroad: 0.15, wheelbase: 0.9, brands: ['Flitz', 'Zoomo', 'Voltra', 'Kurvo'], series: ['City', 'Go', 'Air', 'Max'] },
  { type: 'escooter', id: 'kickpro', name: 'Power-E-Scooter', count: 7, ps: [3, 9], kg: [32, 62], top: [55, 100], price: [3000, 16000], lean: 42, grip: 0.95, brake: 7.5, offroad: 0.45, wheelbase: 1.05, brands: ['Voltra', 'Thundr', 'Kurvo'], series: ['Dual', 'Beast', 'Rocket'] },
  // Fahrräder
  { type: 'bicycle', id: 'city', name: 'Fahrrad', count: 5, ps: [0.32, 0.4], kg: [13, 18], top: [30, 37], price: [50, 600], lean: 40, grip: 0.9, brake: 5.5, offroad: 0.3, wheelbase: 1.08, brands: ['Pedalo', 'Rheinrad'], series: ['Comfort', 'Tour', 'Urban'], style: 'city' },
  { type: 'bicycle', id: 'mtb', name: 'Mountainbike', count: 8, ps: [0.36, 0.46], kg: [10, 15], top: [36, 46], price: [300, 4500], lean: 46, grip: 0.95, brake: 7, offroad: 0.95, wheelbase: 1.16, brands: ['Trailwerk', 'Gipfelstürmer', 'Kestrel'], series: ['Trail', 'Enduro', 'Downhill', 'XC'], style: 'mtb' },
  { type: 'bicycle', id: 'road', name: 'Rennrad', count: 5, ps: [0.42, 0.52], kg: [6.8, 9], top: [50, 62], price: [800, 9000], lean: 48, grip: 1.0, brake: 6.5, offroad: 0.05, wheelbase: 1.0, brands: ['Velox', 'Aerofix'], series: ['Aero', 'Climb', 'Sprint'], style: 'road' },
  { type: 'bicycle', id: 'ebike', name: 'E-Mountainbike', count: 6, ps: [0.8, 1.5], kg: [20, 25], top: [45, 58], price: [2200, 13000], lean: 45, grip: 0.95, brake: 7.5, offroad: 0.95, wheelbase: 1.2, brands: ['Trailwerk', 'Voltra'], series: ['E-Trail', 'Boost', 'Power'], style: 'mtb', electric: true },
  { type: 'bicycle', id: 'bmx', name: 'BMX', count: 4, ps: [0.3, 0.36], kg: [9, 11], top: [30, 35], price: [150, 1300], lean: 44, grip: 0.95, brake: 6, offroad: 0.5, wheelbase: 0.95, brands: ['Kurvo', 'Flitz'], series: ['Street', 'Park', 'Dirt'], style: 'bmx' },
  // Autos
  { type: 'car', id: 'compact', name: 'Kleinwagen', count: 5, ps: [60, 135], kg: [950, 1200], top: [155, 210], price: [2000, 16000], grip: 0.95, brake: 8.5, offroad: 0.2, wheelbase: 2.45, series: ['Mini', 'Polo', 'City', 'Spark'], cyl: [3, 4] },
  { type: 'car', id: 'sedan', name: 'Limousine', count: 5, ps: [120, 420], kg: [1400, 1900], top: [200, 280], price: [8000, 65000], grip: 1.0, brake: 9.2, offroad: 0.15, wheelbase: 2.85, series: ['Avant', 'Executive', 'Sedan', 'Prestige'], cyl: [4, 8] },
  { type: 'car', id: 'suv', name: 'SUV', count: 5, ps: [150, 620], kg: [1800, 2500], top: [190, 290], price: [12000, 95000], grip: 0.95, brake: 9, offroad: 0.7, wheelbase: 2.9, series: ['Terra', 'Summit', 'Ranger', 'Atlas'], cyl: [4, 8] },
  { type: 'car', id: 'pickup', name: 'Pickup', count: 5, ps: [200, 460], kg: [2000, 2700], top: [170, 220], price: [10000, 58000], grip: 0.9, brake: 8.5, offroad: 0.8, wheelbase: 3.2, series: ['Hauler', 'Workhorse', 'Raptor', 'Canyon'], cyl: [6, 8] },
  { type: 'car', id: 'muscle', name: 'Muscle Car', count: 5, ps: [300, 820], kg: [1600, 1950], top: [230, 320], price: [20000, 115000], grip: 1.0, brake: 9.2, offroad: 0.05, wheelbase: 2.8, series: ['Charger', 'Stallion', 'Thunder', 'Hellcat'], cyl: [8, 8] },
  { type: 'car', id: 'sports', name: 'Sportwagen', count: 5, ps: [250, 640], kg: [1300, 1600], top: [250, 325], price: [30000, 170000], grip: 1.18, brake: 10.5, offroad: 0.03, wheelbase: 2.5, series: ['GT', 'Spyder', 'Coupé', 'RS'], cyl: [6, 8] },
  { type: 'car', id: 'super', name: 'Supersportwagen', count: 5, ps: [620, 1600], kg: [1250, 1700], top: [320, 440], price: [160000, 950000], grip: 1.35, brake: 11.5, offroad: 0.02, wheelbase: 2.7, series: ['Veloce', 'Hyperion', 'Apex', 'Chiron'], cyl: [8, 16] },
  { type: 'car', id: 'rally', name: 'Rallye', count: 5, ps: [250, 390], kg: [1200, 1350], top: [200, 240], price: [25000, 125000], grip: 1.05, brake: 9.5, offroad: 0.92, wheelbase: 2.5, series: ['WRC', 'Gravel', 'Stage', 'Dakar'], cyl: [4, 4] },
  { type: 'car', id: 'classic', name: 'Oldtimer', count: 5, ps: [40, 300], kg: [700, 1400], top: [120, 250], price: [5000, 85000], grip: 0.85, brake: 7.5, offroad: 0.15, wheelbase: 2.4, series: ['Käfer', 'Classic', 'Heritage', 'Vintage'], cyl: [4, 12] },
  { type: 'car', id: 'ev', name: 'Elektroauto', count: 5, ps: [130, 1100], kg: [1500, 2300], top: [160, 320], price: [10000, 260000], grip: 1.05, brake: 9.5, offroad: 0.1, wheelbase: 2.9, series: ['e-Go', 'Volt', 'Plaid', 'Ion'], cyl: [0, 0], electric: true },
  { type: 'car', id: 'formula', name: 'Formelwagen', count: 5, ps: [600, 1000], kg: [740, 800], top: [330, 370], price: [300000, 1200000], grip: 1.7, brake: 13, offroad: 0.0, wheelbase: 3.4, series: ['F1', 'Formula', 'Open Wheel'], cyl: [6, 6] },
];

const CAR_BRANDS = ['Aurion', 'Montero', 'Velox', 'Kestrel', 'Nordvik', 'Strada', 'Brannigan', 'Sakura', 'Falcor', 'Tenzo'];

function round50(v) { return Math.round(v / 50) * 50; }

function buildExtra(startId) {
  const rnd = mulberry32(7771);
  const list = [];
  let id = startId;
  for (const c of EXTRA_CLASSES) {
    for (let i = 0; i < c.count; i++) {
      const t = c.count === 1 ? 1 : i / (c.count - 1);
      const j = () => 0.95 + rnd() * 0.1;
      const ps = Math.round(lerp(c.ps[0], c.ps[1], t) * j() * 100) / 100;
      const kg = Math.round(lerp(c.kg[0], c.kg[1], t * 0.6 + rnd() * 0.4));
      const top = Math.round(lerp(c.top[0], c.top[1], t) * (i === 0 ? 1 : j()));
      const price = round50(lerp(c.price[0], c.price[1], Math.pow(t, 1.5)) * (i === 0 ? 1 : j()));
      const brands = c.brands || CAR_BRANDS;
      const brand = brands[(i * 3 + c.id.length) % brands.length];
      const series = c.series[i % c.series.length];
      const suffix = c.type === 'car' ? ['', ' S', ' GT', ' R', ' X'][i] : ' ' + (100 + i * 100 + Math.round(t * 50));
      const col = PALETTE[Math.floor(rnd() * PALETTE.length)];
      let acc = PALETTE[Math.floor(rnd() * PALETTE.length)];
      if (acc[1] === col[1]) acc = PALETTE[(PALETTE.indexOf(col) + 7) % PALETTE.length];
      const electric = !!c.electric || (c.type === 'escooter');
      const cyl = c.cyl ? (c.cyl[0] === c.cyl[1] ? c.cyl[0] : [c.cyl[0], c.cyl[1]][t > 0.5 ? 1 : 0]) : 0;
      const isCar = c.type === 'car';
      list.push({
        id, type: c.type, classId: c.id, className: c.name, brand,
        name: `${brand} ${series}${suffix}`,
        cc: 0, ps, kg, top, price: id === startId ? 100 : price,
        color: col[1], colorName: col[0], accent: acc[1],
        lean: (c.lean || 0) + t * 2, grip: c.grip + t * 0.06, brake: c.brake + t * 0.5,
        offroad: c.offroad, wheelbase: c.wheelbase + (rnd() - 0.5) * 0.08,
        cylinders: cyl, electric,
        sound: c.type === 'bicycle' && !c.electric ? 'pedal' : electric ? 'electric' : 'engine',
        redline: isCar ? (c.id === 'formula' ? 15000 : c.id === 'super' || c.id === 'sports' ? 8000 : c.id === 'muscle' || c.id === 'pickup' ? 6200 : 6800) : 9000,
        gears: electric || !isCar ? 1 : c.id === 'formula' ? 8 : c.id === 'classic' ? 4 : 6,
        style: c.style || null,
        variant: Math.floor(rnd() * 3),
      });
      id++;
    }
  }
  return list;
}

export const VEHICLES = [...BIKES, ...buildExtra(BIKES.length)];

export const CLASSES = [
  ...MOTO_CLASSES.map((c) => ({ id: c.id, name: c.name, type: 'moto' })),
  ...EXTRA_CLASSES.map((c) => ({ id: c.id, name: c.name, type: c.type })),
];

const G = 9.81;
// gemeinsame Physik-Kennwerte (auch in der Fahrphysik benutzt)
export function physParams(spec) {
  const driver = spec.type === 'car' ? 75 : spec.type === 'moto' ? 80 : 75;
  const m = spec.kg + driver;
  const P = spec.ps * 735.5 * 0.9;
  const vmax = spec.top / 3.6;
  const crr = spec.type === 'bicycle' ? 0.006 : spec.type === 'car' ? 0.012 : 0.015;
  const cda = Math.max(0.05, (P - crr * m * G * vmax) / (0.5 * 1.2 * vmax ** 3));
  const tractionShare = spec.type === 'car' ? 0.62 : 0.78;
  return { m, P, vmax, crr, cda, tractionShare };
}

// 0–100 km/h per kleiner Simulation (null wenn nicht erreichbar)
export function zeroToHundred(spec) {
  const p = physParams(spec);
  if (p.vmax < 27.8) return null;
  let v = 0, t = 0;
  const dt = 0.02;
  while (v < 27.78 && t < 60) {
    const F = Math.min(p.P / Math.max(v, 2.5), spec.grip * G * p.m * p.tractionShare) - 0.6 * p.cda * v * v - p.crr * p.m * G;
    v += (F / p.m) * dt;
    t += dt;
  }
  return t + (spec.type === 'car' && spec.gears > 1 ? 0.4 : 0.15);
}

// Kennzahlen 0..100 für die Anzeige
export function ratings(b) {
  const t = zeroToHundred(b);
  const accel = t === null ? Math.min(30, (b.ps / (b.kg + 75)) * 4000) : Math.max(5, Math.min(100, ((15 - t) / 12.8) * 100));
  const speed = Math.min(100, (b.top / 440) * 100);
  const handling = b.type === 'car'
    ? Math.min(100, ((b.grip - 0.8) / 0.95) * 85 + (1 - (b.kg - 700) / 2000) * 15)
    : Math.min(100, ((b.lean - 28) / 34) * 70 + (1 - Math.min(1, (b.kg - 10) / 400)) * 30);
  const brakes = Math.min(100, Math.max(5, ((b.brake - 5) / 8) * 100));
  return { accel, speed, handling, brakes, offroad: b.offroad * 100 };
}

export function powerLabel(b) {
  if (b.type === 'bicycle' && !b.electric) return [Math.round(b.ps * 735.5) + ' W', 'Beinkraft'];
  if (b.ps < 10 && b.type !== 'moto') return [Math.round(b.ps * 735.5) + ' W', 'Motor'];
  return [Math.round(b.ps), 'PS'];
}

export function engineLabel(b) {
  if (b.type === 'bicycle') return b.electric ? 'E-Motor' : 'Muskelkraft';
  if (b.electric) return 'Elektro';
  if (b.cc) return b.cc + ' ccm';
  return b.cylinders + ' Zylinder';
}

export const typeIcon = (b) => CATEGORIES.find((c) => c.id === b.type)?.icon || '';
