// Die 100 Motorräder des Spiels (alle Marken und Modelle sind frei erfunden)
import { mulberry32, lerp } from './util.js';

export const CLASSES = [
  { id: 'scooter', name: 'Roller', count: 8, ps: [5, 38], kg: [95, 195], top: [50, 155], cc: [50, 560], price: [0, 6500],
    lean: 44, grip: 1.0, brake: 7.5, offroad: 0.15, wheelbase: 1.32, series: ['Citta', 'Vento', 'Piazza', 'Urbano'] },
  { id: 'naked', name: 'Naked Bike', count: 10, ps: [15, 210], kg: [140, 205], top: [115, 290], cc: [125, 1300], price: [1200, 62000],
    lean: 54, grip: 1.12, brake: 9.6, offroad: 0.1, wheelbase: 1.42, series: ['Street', 'Duke', 'Raw', 'Fury', 'Brawler'] },
  { id: 'sport', name: 'Sport', count: 9, ps: [40, 165], kg: [165, 200], top: [170, 275], cc: [300, 1000], price: [3500, 42000],
    lean: 56, grip: 1.15, brake: 9.8, offroad: 0.05, wheelbase: 1.40, series: ['RS', 'GT-R', 'Corsa', 'Spirit'] },
  { id: 'supersport', name: 'Supersport', count: 9, ps: [120, 235], kg: [168, 200], top: [255, 320], cc: [600, 1300], price: [24000, 125000],
    lean: 59, grip: 1.25, brake: 10.4, offroad: 0.03, wheelbase: 1.41, series: ['RR', 'Apex', 'Superleggera', 'Factory'] },
  { id: 'cruiser', name: 'Cruiser', count: 8, ps: [50, 130], kg: [230, 340], top: [155, 220], cc: [650, 1900], price: [5500, 46000],
    lean: 36, grip: 1.0, brake: 8.6, offroad: 0.08, wheelbase: 1.66, series: ['Highway', 'Boulevard', 'Legend', 'Low Rider'] },
  { id: 'chopper', name: 'Chopper', count: 8, ps: [60, 150], kg: [260, 380], top: [150, 215], cc: [900, 2300], price: [8000, 64000],
    lean: 32, grip: 0.95, brake: 8.0, offroad: 0.05, wheelbase: 1.88, series: ['Outlaw', 'Easy', 'Iron Horse', 'Sunset'] },
  { id: 'enduro', name: 'Enduro / Adventure', count: 9, ps: [25, 145], kg: [120, 250], top: [120, 225], cc: [250, 1300], price: [2800, 38000],
    lean: 48, grip: 1.02, brake: 8.8, offroad: 0.85, wheelbase: 1.52, series: ['Trail', 'Adventure', 'Rally', 'Explorer'] },
  { id: 'motocross', name: 'Motocross', count: 8, ps: [25, 64], kg: [82, 112], top: [100, 145], cc: [85, 450], price: [2200, 21000],
    lean: 50, grip: 0.95, brake: 8.5, offroad: 1.0, wheelbase: 1.48, series: ['MX', 'SX', 'Dirt', 'Holeshot'] },
  { id: 'touring', name: 'Touring', count: 8, ps: [90, 205], kg: [280, 410], top: [200, 260], cc: [1000, 1900], price: [14000, 72000],
    lean: 45, grip: 1.08, brake: 9.2, offroad: 0.1, wheelbase: 1.62, series: ['Grand Tour', 'Voyager', 'Continental', 'Atlas'] },
  { id: 'cafe', name: 'Café Racer', count: 8, ps: [30, 125], kg: [150, 215], top: [150, 240], cc: [400, 1200], price: [3200, 31000],
    lean: 50, grip: 1.08, brake: 9.0, offroad: 0.05, wheelbase: 1.44, series: ['Café', 'Classic', 'Ton-Up', 'Bobber'] },
  { id: 'scrambler', name: 'Scrambler', count: 7, ps: [30, 110], kg: [150, 215], top: [140, 210], cc: [400, 1200], price: [2900, 26000],
    lean: 47, grip: 1.03, brake: 8.8, offroad: 0.6, wheelbase: 1.46, series: ['Scrambler', 'Desert', 'Sled', 'Flat Track'] },
  { id: 'hyper', name: 'Hyperbike', count: 8, ps: [220, 360], kg: [175, 230], top: [320, 420], cc: [1000, 1500], price: [130000, 480000],
    lean: 60, grip: 1.3, brake: 10.8, offroad: 0.02, wheelbase: 1.45, series: ['Hyper', 'Tempest', 'Leviathan', 'Zenith'] },
  // neu (hinten angehängt, damit alte Spielstände gleich bleiben)
  { id: 'supermoto', name: 'Supermoto', count: 10, ps: [28, 78], kg: [105, 150], top: [120, 195], cc: [125, 700], price: [2600, 27000],
    lean: 55, grip: 1.1, brake: 9.4, offroad: 0.5, wheelbase: 1.45, series: ['SM', 'Motard', 'Slide', 'Drift'] },
  { id: 'electric', name: 'Elektro-Motorrad', count: 10, ps: [15, 240], kg: [100, 250], top: [95, 300], cc: [0, 0], price: [2400, 150000],
    lean: 54, grip: 1.15, brake: 9.6, offroad: 0.1, wheelbase: 1.45, series: ['Volt', 'Spark', 'Ion', 'Surge'] },
];

export const BRANDS = ['Velox', 'Nordvik', 'Strada', 'Ironhoof', 'Raptora', 'Tenzo', 'Aurion', 'Falcor', 'Brannigan', 'Kestrel', 'Montero', 'Sakura'];

export const PALETTE = [
  ['Rennrot', 0xc8102e], ['Lava Orange', 0xff5a12], ['Racing Grün', 0x1f7a3a], ['Limette', 0x7ad500],
  ['Kobaltblau', 0x1446c8], ['Himmelblau', 0x2e9be6], ['Perlweiß', 0xf2f2ee], ['Mattschwarz', 0x141414],
  ['Gunmetal', 0x4b5058], ['Silber', 0xb8bcc2], ['Sonnengelb', 0xf5c300], ['Bordeaux', 0x6d0f1f],
  ['Violett', 0x5b2aa6], ['Petrol', 0x0e6b74], ['Sand', 0xc7a46b], ['Olivgrün', 0x55603a],
  ['Kupfer', 0xb4612f], ['Türkis', 0x10b7a6], ['Pink', 0xe2337a], ['Mitternacht', 0x111a3a],
];

function round50(v) { return Math.round(v / 50) * 50; }

function buildBikes() {
  const rnd = mulberry32(20261204);
  const list = [];
  let id = 0;
  CLASSES.forEach((c, ci) => {
    for (let i = 0; i < c.count; i++) {
      const t = c.count === 1 ? 1 : i / (c.count - 1);
      const j = () => 0.94 + rnd() * 0.12;
      const ps = Math.round(lerp(c.ps[0], c.ps[1], Math.pow(t, 1.1)) * (i === 0 ? 1 : j()));
      const kg = Math.round(lerp(c.kg[0], c.kg[1], t * 0.7 + rnd() * 0.3));
      const top = Math.round(Math.min(c.top[1] * 1.03, lerp(c.top[0], c.top[1], Math.pow(t, 0.9)) * (i === 0 ? 1 : j())));
      const cc = Math.round(lerp(c.cc[0], c.cc[1], t) / 5) * 5;
      let price = round50(lerp(c.price[0], c.price[1], Math.pow(t, 1.55)) * (i === 0 ? 1 : j()));
      if (id === 0) price = 0; // Startmotorrad gratis
      const brand = BRANDS[(ci * 5 + i * 7) % BRANDS.length];
      const series = c.series[i % c.series.length];
      const electric = c.id === 'electric';
      const name = electric ? `${brand} ${series} ${Math.round(ps * 0.7355)}` : `${brand} ${series} ${cc}`;
      const col = PALETTE[Math.floor(rnd() * PALETTE.length)];
      let acc = PALETTE[Math.floor(rnd() * PALETTE.length)];
      if (acc[1] === col[1]) acc = PALETTE[(PALETTE.indexOf(col) + 7) % PALETTE.length];
      const cylinders = electric ? 0 : c.id === 'scooter' || c.id === 'supermoto' || c.id === 'motocross' ? 1
        : c.id === 'cruiser' || c.id === 'chopper' || c.id === 'cafe' || c.id === 'scrambler' ? 2
        : cc < 500 ? 2 : (c.id === 'touring' && rnd() < 0.5 ? 6 : 4);
      const redline = c.id === 'cruiser' || c.id === 'chopper' ? 5800 + rnd() * 800
        : c.id === 'scooter' ? 8000 + rnd() * 1500
        : c.id === 'supersport' || c.id === 'hyper' ? 13500 + rnd() * 1500
        : 9500 + rnd() * 2500;
      list.push({
        id, classId: c.id, className: c.name, brand, name, cc, ps, kg, top,
        price, color: col[1], colorName: col[0], accent: acc[1],
        lean: c.lean + (rnd() - 0.5) * 4 + t * 2,
        grip: c.grip + t * 0.05,
        brake: c.brake + t * 0.4,
        offroad: c.offroad,
        wheelbase: c.wheelbase + (rnd() - 0.5) * 0.06,
        cylinders, redline: Math.round(redline / 100) * 100,
        type: 'moto', electric, sound: electric ? 'electric' : 'engine',
        gears: c.id === 'scooter' || electric ? 1 : c.id === 'motocross' ? 5 : 6,
        wire: ['motocross', 'supermoto', 'enduro', 'scrambler', 'cafe', 'chopper'].includes(c.id) ? rnd() < 0.85 : rnd() < 0.08,
        variant: Math.floor(rnd() * 3),
      });
      id++;
    }
  });
  return list;
}

export const BIKES = buildBikes();

// Kennzahlen 0..100 für die Anzeige
export function bikeRatings(b) {
  const accel = Math.min(100, (b.ps / (b.kg + 80)) * 135);
  const speed = Math.min(100, (b.top / 420) * 100);
  const handling = Math.min(100, ((b.lean - 28) / 34) * 70 + (1 - (b.kg - 80) / 330) * 30);
  const brakes = Math.min(100, ((b.brake - 7) / 4) * 100);
  const offroad = b.offroad * 100;
  return { accel, speed, handling, brakes, offroad };
}

// 0-100 km/h Schätzung in Sekunden (nur Anzeige)
export function zeroToHundred(b) {
  const pw = b.ps / (b.kg + 80);
  return Math.max(2.4, Math.min(14, 0.9 / Math.pow(pw, 0.85) * 0.62 + 1.1));
}
