// Scooter-Daten und prozedurale 3D-Modelle (an echte Modelle angelehnt)
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Kurzschreibweise für Spezifikationen.
// vmax km/h, accel m/s², range km, wheelieBonus = Multiplikator-Bonus
// style: stem round|square|thick · fork simple|susp|dualCrown · tire street|offroad
//        deck slim|wide|chunky · light stem|low|dual|ring · rear none|spring|swingarm
function S(o) {
  return Object.assign({
    wheelR: 0.125, wheelbase: 0.88, deckH: 0.15, stemH: 1.16, barW: 0.48, balance: 0.42, wheelieBonus: 1,
    style: {},
  }, o, {
    style: Object.assign({ stem: 'round', fork: 'simple', tire: 'street', deck: 'slim', light: 'stem', rear: 'none', hood: false, led: null, turn: false, rimStyle: 'spokes5' }, o.style || {}),
    colors: Object.assign({ frame: 0x1b1c1f, accent: 0xd0d0d0, deck: 0x141414, rim: 0x2a2a2a, text: '#ffffff', caliper: 0x888888 }, o.colors || {}),
  });
}

export const BRANDS = ['Xiaomi', 'Segway', 'Kukirin', 'Joyor', 'NIU', 'Hiboy', 'Navee', 'Apollo', 'Vsett', 'Kaabo', 'Dualtron', 'Inokim', 'Unagi', 'Teverun', 'Nami', 'Inmotion', 'Zero', 'Egret', 'SoFlow', 'ePowerFun', 'Gotrax', 'Mercane'];

export const SCOOTERS = [
  // ---------- Xiaomi ----------
  S({ id: 'xiaomi-4lite', brand: 'Xiaomi', name: 'Electric Scooter 4 Lite', price: 0, vmax: 25, accel: 2.6, range: 20,
    colors: { frame: 0x1c1d20, accent: 0x9aa0a6, text: '#ffffff', caliper: 0xd63030 }, style: { hood: true },
    desc: 'Leichter Einsteiger. Dein erster Scooter.' }),
  S({ id: 'xiaomi-4pro', brand: 'Xiaomi', name: 'Electric Scooter 4 Pro', price: 2500, vmax: 25, accel: 3.0, range: 55, wheelR: 0.14, wheelbase: 0.93, deckH: 0.17, stemH: 1.2,
    colors: { frame: 0x2a2c30, accent: 0xb8bcc2, text: '#ffffff', caliper: 0xd63030 }, style: { hood: true },
    desc: 'Der Bestseller: groß, stabil, lange Reichweite.' }),
  S({ id: 'xiaomi-4ultra', brand: 'Xiaomi', name: 'Electric Scooter 4 Ultra', price: 9000, vmax: 25, accel: 3.6, range: 70, wheelR: 0.15, wheelbase: 0.98, deckH: 0.19, stemH: 1.2, barW: 0.54,
    colors: { frame: 0x232428, accent: 0xff5a1f, text: '#ff6a2a', caliper: 0xff5a1f }, style: { hood: true, fork: 'susp', rear: 'swingarm', turn: true },
    desc: 'Doppelfederung, edel und kraftvoll.' }),
  // ---------- Segway-Ninebot ----------
  S({ id: 'segway-e2', brand: 'Segway', name: 'Ninebot E2 Plus', price: 1200, vmax: 25, accel: 2.8, range: 25, wheelR: 0.125,
    colors: { frame: 0x34373c, accent: 0x9da3a8, text: '#ffffff', caliper: 0x666666 }, style: { light: 'low' },
    desc: 'Kompakt und wendig für die Stadt.' }),
  S({ id: 'segway-g30', brand: 'Segway', name: 'Ninebot Max G30', price: 4000, vmax: 30, accel: 3.0, range: 65, wheelR: 0.14, wheelbase: 0.93, deckH: 0.17, stemH: 1.18, barW: 0.5,
    colors: { frame: 0x3a3d42, accent: 0xf2c200, text: '#ffffff', caliper: 0x555555 }, style: { deck: 'wide', light: 'low', hood: true },
    desc: 'Der Klassiker. Riesige Reichweite, robust.' }),
  S({ id: 'segway-p100', brand: 'Segway', name: 'Ninebot P100', price: 15000, vmax: 40, accel: 4.0, range: 100, wheelR: 0.15, wheelbase: 0.98, deckH: 0.19, stemH: 1.2, barW: 0.56,
    colors: { frame: 0x2e3135, accent: 0xd0242b, text: '#ffffff', caliper: 0xd0242b }, style: { deck: 'wide', fork: 'susp', rear: 'spring', turn: true, light: 'low' },
    desc: 'Pendler-Profi mit Riesen-Akku.' }),
  S({ id: 'segway-gt2', brand: 'Segway', name: 'SuperScooter GT2', price: 60000, vmax: 70, accel: 6.2, range: 90, wheelR: 0.17, wheelbase: 1.12, deckH: 0.23, stemH: 1.25, barW: 0.62, wheelieBonus: 1.6,
    colors: { frame: 0x0f1012, accent: 0xc9a227, text: '#e1b93a', caliper: 0xc9a227 }, style: { stem: 'square', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'ring', turn: true, led: 0xffd27a },
    desc: 'Dual-Motor Superscooter. Brutale Beschleunigung.' }),
  // ---------- Kukirin ----------
  S({ id: 'kukirin-g2', brand: 'Kukirin', name: 'G2 Pro', price: 3000, vmax: 35, accel: 3.6, range: 45, wheelR: 0.15, wheelbase: 0.98, deckH: 0.19, stemH: 1.2, barW: 0.56, wheelieBonus: 1.2,
    colors: { frame: 0x141414, accent: 0xff7a00, text: '#ff8a1a', caliper: 0xff7a00 }, style: { fork: 'susp', rear: 'spring' },
    desc: 'Günstiger Allrounder mit Federung.' }),
  S({ id: 'kukirin-g2max', brand: 'Kukirin', name: 'G2 Max', price: 12000, vmax: 45, accel: 4.2, range: 55, wheelR: 0.155, wheelbase: 1.0, deckH: 0.2, stemH: 1.22, barW: 0.58, wheelieBonus: 1.35,
    colors: { frame: 0x141414, accent: 0xff7a00, text: '#ff8a1a', caliper: 0xff7a00 }, style: { fork: 'susp', rear: 'swingarm', turn: true, deck: 'wide' },
    desc: 'Stark, schnell und gefedert – ideal für Wheelies.' }),
  S({ id: 'kukirin-g4max', brand: 'Kukirin', name: 'G4 Max', price: 90000, vmax: 80, accel: 7.0, range: 70, wheelR: 0.18, wheelbase: 1.15, deckH: 0.25, stemH: 1.27, barW: 0.66, wheelieBonus: 2.0,
    colors: { frame: 0x161616, accent: 0xff6b00, rim: 0xff6b00, text: '#ff7a10', caliper: 0xff6b00 }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', tire: 'offroad', light: 'dual', turn: true, led: 0xff6b00 },
    desc: 'Offroad-Monster mit Stollenreifen. Wheelie-König!' }),
  // ---------- Joyor ----------
  S({ id: 'joyor-a5', brand: 'Joyor', name: 'A5', price: 1800, vmax: 25, accel: 2.9, range: 30, wheelR: 0.13,
    colors: { frame: 0x1e1f22, accent: 0xe02b2b, text: '#ff3b3b', caliper: 0xe02b2b }, style: { light: 'stem', hood: true },
    desc: 'Solider Stadtflitzer aus Spanien.' }),
  S({ id: 'joyor-y10', brand: 'Joyor', name: 'Y10', price: 14000, vmax: 50, accel: 4.6, range: 80, wheelR: 0.155, wheelbase: 1.02, deckH: 0.21, stemH: 1.22, barW: 0.6, wheelieBonus: 1.4,
    colors: { frame: 0x111214, accent: 0xe02b2b, text: '#ff3b3b', caliper: 0xe02b2b }, style: { stem: 'square', deck: 'wide', fork: 'susp', rear: 'swingarm', turn: true, light: 'dual' },
    desc: 'Starker Langstrecken-Scooter mit Federung.' }),
  S({ id: 'joyor-s10s', brand: 'Joyor', name: 'S10-S Dual', price: 45000, vmax: 65, accel: 6.0, range: 85, wheelR: 0.17, wheelbase: 1.1, deckH: 0.23, stemH: 1.25, barW: 0.64, wheelieBonus: 1.6,
    colors: { frame: 0x0d0d0f, accent: 0xe02b2b, rim: 0x1a1a1a, text: '#ff3b3b', caliper: 0xe02b2b }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'dual', turn: true, led: 0xff2020 },
    desc: 'Dual-Motor Bestie von Joyor.' }),
  // ---------- NIU ----------
  S({ id: 'niu-kqi3', brand: 'NIU', name: 'KQi3 Pro', price: 3500, vmax: 25, accel: 3.0, range: 50, wheelR: 0.155, wheelbase: 0.95, deckH: 0.18, stemH: 1.2, barW: 0.55,
    colors: { frame: 0xb9bdc2, accent: 0xd0242b, deck: 0x222222, rim: 0x222222, text: '#d0242b', caliper: 0xd0242b }, style: { hood: true, light: 'ring' },
    desc: 'Silbernes Design mit breiten 9,5"-Reifen.' }),
  // ---------- Hiboy ----------
  S({ id: 'hiboy-s2', brand: 'Hiboy', name: 'S2 Pro', price: 2200, vmax: 25, accel: 2.9, range: 40, wheelR: 0.13,
    colors: { frame: 0x161718, accent: 0x2fb36b, text: '#3ddc84', caliper: 0x2fb36b }, style: { light: 'stem' },
    desc: 'Pannensichere Reifen, App-Steuerung.' }),
  // ---------- Navee ----------
  S({ id: 'navee-n65', brand: 'Navee', name: 'N65', price: 6000, vmax: 25, accel: 3.2, range: 65, wheelR: 0.155, wheelbase: 0.98, deckH: 0.19, stemH: 1.2, barW: 0.55,
    colors: { frame: 0x2d2f33, accent: 0x29a8e0, text: '#3dc3ff', caliper: 0x29a8e0 }, style: { deck: 'wide', hood: true, turn: true, light: 'low' },
    desc: 'Offroad-Reifen ab Werk, top verarbeitet.' }),
  // ---------- Apollo ----------
  S({ id: 'apollo-phantom', brand: 'Apollo', name: 'Phantom V3', price: 30000, vmax: 61, accel: 5.4, range: 60, wheelR: 0.16, wheelbase: 1.06, deckH: 0.22, stemH: 1.25, barW: 0.62, wheelieBonus: 1.5,
    colors: { frame: 0x121316, accent: 0x2d8cff, text: '#4aa3ff', caliper: 0x2d8cff }, style: { stem: 'square', deck: 'chunky', fork: 'susp', rear: 'swingarm', light: 'dual', turn: true, led: 0x2d8cff },
    desc: 'Kanadisches Kraftpaket mit „Phantom"-Leuchten.' }),
  // ---------- Vsett ----------
  S({ id: 'vsett-10', brand: 'Vsett', name: '10+', price: 38000, vmax: 70, accel: 6.2, range: 80, wheelR: 0.17, wheelbase: 1.1, deckH: 0.23, stemH: 1.25, barW: 0.62, wheelieBonus: 1.7,
    colors: { frame: 0x15171a, accent: 0x1f6fff, text: '#3d86ff', caliper: 0x1f6fff }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'dual', turn: true },
    desc: 'Wendiges Biest für Wheelie-Profis.' }),
  // ---------- Kaabo ----------
  S({ id: 'kaabo-mantis', brand: 'Kaabo', name: 'Mantis 10 Pro', price: 25000, vmax: 60, accel: 5.6, range: 60, wheelR: 0.16, wheelbase: 1.08, deckH: 0.22, stemH: 1.24, barW: 0.6, wheelieBonus: 1.6,
    colors: { frame: 0x161616, accent: 0xd61f1f, text: '#ff2a2a', caliper: 0xd61f1f }, style: { deck: 'chunky', fork: 'susp', rear: 'swingarm', light: 'dual', turn: true, led: 0xff2020 },
    desc: 'Leicht, schnell, perfekt ausbalanciert.' }),
  S({ id: 'kaabo-wolf', brand: 'Kaabo', name: 'Wolf Warrior 11', price: 120000, vmax: 80, accel: 7.2, range: 90, wheelR: 0.19, wheelbase: 1.18, deckH: 0.27, stemH: 1.28, barW: 0.68, wheelieBonus: 2.3,
    colors: { frame: 0x141414, accent: 0xd61f1f, rim: 0x222222, text: '#ff2a2a', caliper: 0xd61f1f }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', tire: 'offroad', light: 'dual', turn: true, led: 0xff2020 },
    desc: 'Der Panzer unter den Scootern. Offroad-Legende.' }),
  // ---------- Dualtron ----------
  S({ id: 'dualtron-thunder3', brand: 'Dualtron', name: 'Thunder 3', price: 150000, vmax: 95, accel: 8.0, range: 100, wheelR: 0.18, wheelbase: 1.15, deckH: 0.25, stemH: 1.27, barW: 0.66, wheelieBonus: 2.5,
    colors: { frame: 0x0e0e10, accent: 0xff1f1f, rim: 0x111111, text: '#ff2a2a', caliper: 0xff1f1f }, style: { stem: 'square', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'dual', turn: true, led: 0xff1f1f },
    desc: 'Koreanische Hyper-Performance mit LED-Deck.' }),
  S({ id: 'dualtron-x', brand: 'Dualtron', name: 'X Limited', price: 250000, vmax: 110, accel: 9.0, range: 150, wheelR: 0.2, wheelbase: 1.22, deckH: 0.28, stemH: 1.3, barW: 0.7, wheelieBonus: 3.0,
    colors: { frame: 0x0a0a0a, accent: 0xffc400, rim: 0x111111, text: '#ffd21a', caliper: 0xffc400 }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', tire: 'offroad', light: 'dual', turn: true, led: 0xffc400 },
    desc: 'Das schnellste Gerät der Stadt. Endgegner.' }),
  // ---------- Inokim ----------
  S({ id: 'inokim-ox', brand: 'Inokim', name: 'OX Super', price: 20000, vmax: 55, accel: 5.0, range: 70, wheelR: 0.16, wheelbase: 1.05, deckH: 0.2, stemH: 1.22, barW: 0.58, wheelieBonus: 1.4,
    colors: { frame: 0xe8e8e6, accent: 0x222222, deck: 0x1a1a1a, rim: 0x222222, text: '#222222', caliper: 0x222222 }, style: { stem: 'square', deck: 'wide', fork: 'susp', rear: 'swingarm', light: 'low' },
    desc: 'Israelisches Design, butterweiche Federung.' }),
  // ---------- Unagi ----------
  S({ id: 'unagi-one', brand: 'Unagi', name: 'Model One', price: 5000, vmax: 32, accel: 3.4, range: 25, wheelR: 0.12, wheelbase: 0.86,
    colors: { frame: 0xf0f0ee, accent: 0x7cc8ff, deck: 0x2a2a2a, rim: 0xdedede, text: '#4aa8e8', caliper: 0xaaaaaa }, style: { stem: 'square', light: 'stem' },
    desc: 'Minimalistisch, Carbon-Lenksäule, Dual-Motor.' }),
  // ---------- Weitere Modelle ----------
  S({ id: 'xiaomi-5pro', brand: 'Xiaomi', name: 'Electric Scooter 5 Pro', price: 6500, vmax: 25, accel: 3.4, range: 60, wheelR: 0.15, wheelbase: 0.96, deckH: 0.18, stemH: 1.2, barW: 0.54,
    colors: { frame: 0x2b2d31, accent: 0x7d8288, text: '#ffffff', caliper: 0xd63030 }, style: { hood: true, fork: 'susp', turn: true, deck: 'wide' },
    desc: 'Neue Generation mit Federung vorne und Blinkern.' }),
  S({ id: 'segway-f2pro', brand: 'Segway', name: 'Ninebot F2 Pro', price: 2800, vmax: 25, accel: 3.0, range: 55, wheelR: 0.14, wheelbase: 0.92, deckH: 0.17, stemH: 1.18,
    colors: { frame: 0x303338, accent: 0xe8e8e8, text: '#ffffff', caliper: 0x666666 }, style: { light: 'low', turn: true, hood: true },
    desc: 'Pendler mit Blinkern und Front-Federung.' }),
  S({ id: 'segway-zt3', brand: 'Segway', name: 'Ninebot ZT3 Pro', price: 11000, vmax: 30, accel: 3.8, range: 70, wheelR: 0.165, wheelbase: 1.0, deckH: 0.21, stemH: 1.22, barW: 0.6, wheelieBonus: 1.3,
    colors: { frame: 0x26292d, accent: 0x6fbf3a, text: '#8fe05a', caliper: 0x6fbf3a }, style: { tire: 'offroad', fork: 'susp', rear: 'swingarm', deck: 'wide', light: 'ring', turn: true },
    desc: 'Allrad-Gefühl: Offroad-Reifen, voll gefedert.' }),
  S({ id: 'segway-gt3', brand: 'Segway', name: 'SuperScooter GT3 Pro', price: 95000, vmax: 80, accel: 7.6, range: 100, wheelR: 0.18, wheelbase: 1.16, deckH: 0.25, stemH: 1.27, barW: 0.66, wheelieBonus: 2.2,
    colors: { frame: 0x0c0d10, accent: 0x00c2ff, text: '#2fd0ff', caliper: 0x00c2ff }, style: { stem: 'square', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'ring', turn: true, led: 0x00c2ff },
    desc: 'Flaggschiff mit Lenkungsdämpfer und Lichtband.' }),
  S({ id: 'kukirin-g3pro', brand: 'Kukirin', name: 'G3 Pro', price: 22000, vmax: 55, accel: 5.4, range: 65, wheelR: 0.16, wheelbase: 1.06, deckH: 0.22, stemH: 1.24, barW: 0.62, wheelieBonus: 1.6,
    colors: { frame: 0x171717, accent: 0xff7a00, text: '#ff8a1a', caliper: 0xff7a00 }, style: { stem: 'thick', deck: 'chunky', fork: 'susp', rear: 'swingarm', light: 'dual', turn: true, tire: 'offroad' },
    desc: 'Dual-Motor, Offroad-Reifen, unschlagbarer Preis.' }),
  S({ id: 'joyor-y8s', brand: 'Joyor', name: 'Y8-S', price: 8000, vmax: 45, accel: 4.2, range: 70, wheelR: 0.15, wheelbase: 1.0, deckH: 0.2, stemH: 1.22, barW: 0.58, wheelieBonus: 1.3,
    colors: { frame: 0x1b1c1f, accent: 0xe02b2b, text: '#ff3b3b', caliper: 0xe02b2b }, style: { stem: 'square', fork: 'susp', rear: 'spring', light: 'stem', turn: true },
    desc: 'Sportlicher Joyor mit Federung rundum.' }),
  S({ id: 'teverun-fighter', brand: 'Teverun', name: 'Fighter Supreme', price: 180000, vmax: 100, accel: 8.6, range: 120, wheelR: 0.19, wheelbase: 1.2, deckH: 0.27, stemH: 1.29, barW: 0.7, wheelieBonus: 2.7,
    colors: { frame: 0x111111, accent: 0x9b5cff, text: '#b07dff', caliper: 0x9b5cff }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'ring', turn: true, led: 0x9b5cff },
    desc: 'Hyper-Scooter mit 4 Motoren-Feeling.' }),
  S({ id: 'nami-burne', brand: 'Nami', name: 'Burn-E 2 Max', price: 200000, vmax: 100, accel: 8.4, range: 150, wheelR: 0.2, wheelbase: 1.22, deckH: 0.28, stemH: 1.3, barW: 0.7, wheelieBonus: 2.8,
    colors: { frame: 0x1a1a1a, accent: 0x3ddc84, text: '#3ddc84', caliper: 0x3ddc84 }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', tire: 'offroad', light: 'dual', turn: true, led: 0x3ddc84 },
    desc: 'Riesen-Akku, Hydraulik-Federung, Reichweiten-König.' }),
  S({ id: 'inmotion-rs', brand: 'Inmotion', name: 'RS', price: 110000, vmax: 90, accel: 8.0, range: 110, wheelR: 0.18, wheelbase: 1.16, deckH: 0.25, stemH: 1.27, barW: 0.66, wheelieBonus: 2.2,
    colors: { frame: 0x2a2c30, accent: 0xff3d3d, text: '#ff4d4d', caliper: 0xff3d3d }, style: { stem: 'square', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'ring', turn: true },
    desc: 'Futuristisches Design, extreme Power.' }),
  S({ id: 'inmotion-air', brand: 'Inmotion', name: 'Air Pro', price: 3200, vmax: 25, accel: 2.9, range: 40, wheelR: 0.13,
    colors: { frame: 0xdcdcdc, accent: 0x333333, deck: 0x222222, rim: 0x333333, text: '#333333', caliper: 0x333333 }, style: { stem: 'square', hood: true, light: 'ring' },
    desc: 'Federleicht und elegant für die Stadt.' }),
  S({ id: 'zero-10x', brand: 'Zero', name: '10X', price: 26000, vmax: 65, accel: 6.0, range: 70, wheelR: 0.17, wheelbase: 1.1, deckH: 0.23, stemH: 1.25, barW: 0.62, wheelieBonus: 1.7,
    colors: { frame: 0x121212, accent: 0xffffff, text: '#ffffff', caliper: 0xcccccc }, style: { stem: 'thick', deck: 'chunky', fork: 'dualCrown', rear: 'swingarm', light: 'dual', turn: true },
    desc: 'Robuster Klassiker der Performance-Klasse.' }),
  S({ id: 'egret-pro', brand: 'Egret', name: 'Pro', price: 7000, vmax: 25, accel: 3.2, range: 60, wheelR: 0.15, wheelbase: 0.98, deckH: 0.19, stemH: 1.2, barW: 0.55,
    colors: { frame: 0x1d2a3a, accent: 0xff6a00, text: '#ff7a1a', caliper: 0xff6a00 }, style: { stem: 'square', deck: 'wide', fork: 'susp', light: 'stem', turn: true },
    desc: 'Deutscher Premium-Pendler aus Hamburg.' }),
  S({ id: 'soflow-so4', brand: 'SoFlow', name: 'SO4 Pro', price: 1500, vmax: 20, accel: 2.6, range: 35, wheelR: 0.13,
    colors: { frame: 0x202224, accent: 0x00b3a6, text: '#1fd6c8', caliper: 0x00b3a6 }, style: { hood: true },
    desc: 'Mit Straßenzulassung – brav und solide.' }),
  S({ id: 'epf-2', brand: 'ePowerFun', name: 'ePF-2 XT', price: 4200, vmax: 20, accel: 3.0, range: 60, wheelR: 0.14, wheelbase: 0.95, deckH: 0.18, stemH: 1.2,
    colors: { frame: 0x232527, accent: 0x9ccc3c, text: '#a8e04a', caliper: 0x9ccc3c }, style: { deck: 'wide', light: 'low', turn: true },
    desc: 'Großer Akku, Hydraulikbremse.' }),
  S({ id: 'gotrax-gx2', brand: 'Gotrax', name: 'GX2', price: 9500, vmax: 45, accel: 4.6, range: 55, wheelR: 0.15, wheelbase: 1.0, deckH: 0.2, stemH: 1.22, barW: 0.6, wheelieBonus: 1.3,
    colors: { frame: 0x181818, accent: 0xffcc00, text: '#ffd21a', caliper: 0xffcc00 }, style: { fork: 'susp', rear: 'swingarm', deck: 'wide', light: 'dual' },
    desc: 'Amerikanischer Dual-Motor-Spaß.' }),
  S({ id: 'mercane-mx60', brand: 'Mercane', name: 'MX60', price: 16000, vmax: 55, accel: 5.2, range: 60, wheelR: 0.16, wheelbase: 1.06, deckH: 0.22, stemH: 1.24, barW: 0.6, wheelieBonus: 1.5,
    colors: { frame: 0x2a2a2a, accent: 0xff4f9a, text: '#ff5fa8', caliper: 0xff4f9a }, style: { stem: 'square', deck: 'chunky', fork: 'susp', rear: 'swingarm', light: 'ring', turn: true, led: 0xff4f9a },
    desc: 'Belgisches Design, sehr komfortabel.' }),
];

// ---------- Texturen ----------
function labelTexture(text, color, w = 512, h = 96) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.font = `bold ${Math.floor(h * 0.62)}px "Arial Black", Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(text, w / 2, h / 2 + 3);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
let _grip;
function gripTapeTexture() {
  if (_grip) return _grip;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#1a1a1a'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) { const v = 15 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5); }
  // Rillenmuster wie bei echten Trittmatten
  g.strokeStyle = 'rgba(0,0,0,0.6)'; g.lineWidth = 3;
  for (let y = 8; y < 256; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3); t.colorSpace = THREE.SRGBColorSpace;
  return (_grip = t);
}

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
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function tubeBetween(p0, p1, r, mat, seg = 12, r2 = r) {
  const len = p0.distanceTo(p1);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, len, seg), mat);
  m.position.addVectors(p0, p1).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, new THREE.Vector3().subVectors(p1, p0).normalize());
  return m;
}
function boxBetween(p0, p1, w, d, mat) {
  const len = p0.distanceTo(p1);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), mat);
  m.position.addVectors(p0, p1).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, new THREE.Vector3().subVectors(p1, p0).normalize());
  return m;
}
function cable(points, mat, r = 0.0035) {
  return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 24, r, 5, false), mat);
}
function springGeometry(radius, height, turns, wire) {
  const pts = [], n = turns * 20;
  for (let i = 0; i <= n; i++) { const a = (i / 20) * Math.PI * 2; pts.push(V(Math.cos(a) * radius, (i / n) * height, Math.sin(a) * radius)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, wire, 6, false);
}
// Schutzblech als Zylinder-Teilstück. a0/a1: 0 = vorne, PI/2 = oben, PI = hinten
function fenderGeo(r, width, a0, a1) {
  const g = new THREE.CylinderGeometry(r, r, width, 28, 1, true, a0, a1 - a0);
  g.rotateZ(Math.PI / 2);
  return g;
}

function buildWheel(spec, mats, isFront) {
  const R = spec.wheelR, st = spec.style;
  const offroad = st.tire === 'offroad';
  const tireT = offroad ? R * 0.32 : R * 0.26;
  const wheel = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.TorusGeometry(R - tireT, tireT, 20, 64), mats.tire);
  tire.rotation.y = Math.PI / 2; tire.scale.set(1, 1, 0.9);
  wheel.add(tire);
  // Profil
  const tread = [];
  const n = offroad ? 30 : 44;
  for (let i = 0; i < n; i++) {
    for (const side of offroad ? [-1, 1] : [0]) {
      const a = (i / n) * Math.PI * 2 + (side > 0 ? Math.PI / n : 0);
      const g = offroad ? new THREE.BoxGeometry(tireT * 0.75, 0.024, 0.032) : new THREE.BoxGeometry(tireT * 1.2, 0.004, 0.006);
      g.translate(side * tireT * 0.38, R - (offroad ? 0.004 : 0.001), 0);
      g.rotateX(a); tread.push(g);
    }
  }
  wheel.add(new THREE.Mesh(mergeGeometries(tread), offroad ? mats.tire : mats.treadDark));
  const rimR = R - tireT * 1.75;
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, tireT * 1.35, 36, 1, true), mats.rim);
  rim.rotation.z = Math.PI / 2; wheel.add(rim);
  const hubMotor = (!isFront || st.fork === 'dualCrown');
  const hubR = hubMotor ? rimR * 0.66 : rimR * 0.22;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(hubR, hubR, tireT * 1.4, 28), mats.hub);
  hub.rotation.z = Math.PI / 2; wheel.add(hub);
  if (hubMotor) { // Motor-Deckel mit Schrauben
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(hubR * 0.55, hubR * 0.55, tireT * 1.48, 20), mats.disc);
    cap.rotation.z = Math.PI / 2; wheel.add(cap);
  }
  const spokes = [];
  const ns = 5;
  for (let i = 0; i < ns; i++) {
    const g = new THREE.BoxGeometry(tireT * 0.6, rimR - hubR * 0.6, 0.026);
    g.translate(0, hubR * 0.6 + (rimR - hubR * 0.6) / 2, 0); g.rotateX((i / ns) * Math.PI * 2);
    spokes.push(g);
  }
  wheel.add(new THREE.Mesh(mergeGeometries(spokes), mats.rim));
  // Bremsscheibe mit Löchern-Optik + Sattel
  const disc = new THREE.Mesh(new THREE.RingGeometry(rimR * 0.35, rimR * 0.88, 32), mats.disc);
  disc.rotation.y = Math.PI / 2; disc.position.x = -tireT * 0.85;
  const disc2 = disc.clone(); disc2.rotation.y = -Math.PI / 2; disc2.position.x = -tireT * 0.86;
  wheel.add(disc, disc2);
  return { wheel, rimR, tireT };
}

// Baut ein Scooter-Modell. Lokal: +z vorne, +y oben, Hinterrad-Aufstandspunkt bei z=-wheelbase/2
export function buildScooter(spec) {
  const c = spec.colors, st = spec.style;
  const mats = {
    frame: new THREE.MeshPhysicalMaterial({ color: c.frame, roughness: 0.3, metalness: 0.5, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
    accent: new THREE.MeshPhysicalMaterial({ color: c.accent, roughness: 0.28, metalness: 0.5, clearcoat: 1 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.88 }),
    treadDark: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 }),
    rim: new THREE.MeshStandardMaterial({ color: c.rim, roughness: 0.25, metalness: 0.85 }),
    hub: new THREE.MeshStandardMaterial({ color: 0x252525, roughness: 0.4, metalness: 0.7 }),
    disc: new THREE.MeshStandardMaterial({ color: 0xc4c8cc, roughness: 0.2, metalness: 1, side: THREE.DoubleSide }),
    caliper: new THREE.MeshStandardMaterial({ color: c.caliper, roughness: 0.35, metalness: 0.5 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0e0e0e, roughness: 0.85 }),
    plastic: new THREE.MeshStandardMaterial({ color: 0x18191b, roughness: 0.55 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xe0e0e0, roughness: 0.1, metalness: 1 }),
    headlight: new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4dc, emissiveIntensity: 4 }),
    tail: new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 1.5 }),
    turn: new THREE.MeshStandardMaterial({ color: 0x664000, emissive: 0xff9a00, emissiveIntensity: 1.2 }),
    reflector: new THREE.MeshStandardMaterial({ color: 0xff7a00, roughness: 0.2, metalness: 0.3, emissive: 0x401800 }),
    screen: null,
    grip: new THREE.MeshStandardMaterial({ map: gripTapeTexture(), roughness: 1 }),
  };
  const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  // Display mit Tacho (Canvas-Textur)
  const dc = document.createElement('canvas'); dc.width = 128; dc.height = 80;
  const dctx = dc.getContext('2d');
  const dtex = new THREE.CanvasTexture(dc); dtex.colorSpace = THREE.SRGBColorSpace;
  mats.screen = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: dtex, emissiveIntensity: 1.1, roughness: 0.1 });
  let lastShown = '';
  const updateDisplay = (kmh, bat) => {
    const key = Math.round(kmh) + '|' + Math.round(bat * 10);
    if (key === lastShown) return;
    lastShown = key;
    dctx.fillStyle = '#02060a'; dctx.fillRect(0, 0, 128, 80);
    dctx.fillStyle = '#e8f6ff'; dctx.font = 'bold 44px Arial'; dctx.textAlign = 'center';
    dctx.fillText(String(Math.round(kmh)), 64, 46);
    dctx.font = 'bold 13px Arial'; dctx.fillStyle = '#7fc8ff'; dctx.fillText('km/h', 64, 62);
    dctx.fillStyle = '#333'; dctx.fillRect(24, 68, 80, 7);
    dctx.fillStyle = bat > 0.2 ? '#3ddc84' : '#ff4d4d'; dctx.fillRect(24, 68, 80 * bat, 7);
    dtex.needsUpdate = true;
  };
  updateDisplay(0, 1);

  const R = spec.wheelR, wb = spec.wheelbase, dH = spec.deckH;
  const root = new THREE.Group();
  const rearZ = -wb / 2, frontZ = wb / 2;

  // ---------- Trittbrett ----------
  const deckW = st.deck === 'chunky' ? 0.25 : st.deck === 'wide' ? 0.21 : 0.18;
  const deckT = st.deck === 'chunky' ? 0.1 : st.deck === 'wide' ? 0.075 : 0.06;
  const deckStart = rearZ + R * 0.8, deckEnd = frontZ - R * 1.2;
  const deckLen = deckEnd - deckStart, deckMid = (deckStart + deckEnd) / 2;
  const deckGeo = new THREE.ExtrudeGeometry(roundedRectShape(deckW, deckLen, 0.045), { depth: deckT, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 4, curveSegments: 8 });
  deckGeo.rotateX(Math.PI / 2);
  const deck = sh(new THREE.Mesh(deckGeo, mats.frame));
  deck.position.set(0, dH, deckMid);
  root.add(deck);
  // Batteriegehäuse unten (leicht schmaler, matt)
  const bat = sh(new THREE.Mesh(new THREE.BoxGeometry(deckW * 0.82, 0.03, deckLen * 0.9), mats.plastic));
  bat.position.set(0, dH - deckT - 0.025, deckMid); root.add(bat);
  // Trittmatte
  const tape = new THREE.Mesh(new THREE.ShapeGeometry(roundedRectShape(deckW - 0.035, deckLen - 0.06, 0.03)), mats.grip);
  tape.rotation.x = -Math.PI / 2; tape.position.set(0, dH + 0.0145, deckMid); tape.receiveShadow = true;
  root.add(tape);
  // Markenschriftzug + Zierleiste + LED
  const labelM = new THREE.MeshStandardMaterial({ map: labelTexture(spec.brand.toUpperCase(), c.text), transparent: true, roughness: 0.4 });
  const ledM = st.led ? new THREE.MeshStandardMaterial({ color: st.led, emissive: st.led, emissiveIntensity: 3 }) : null;
  for (const s of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.012, deckLen * 0.92), mats.accent);
    strip.position.set(s * (deckW / 2 + 0.0145), dH - deckT * 0.8, deckMid); root.add(strip);
    const lbl = new THREE.Mesh(new THREE.PlaneGeometry(deckLen * 0.5, deckLen * 0.5 * 96 / 512), labelM);
    lbl.position.set(s * (deckW / 2 + 0.0152), dH - deckT * 0.4, deckMid); lbl.rotation.y = s * Math.PI / 2; root.add(lbl);
    if (ledM) {
      const led = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.01, deckLen * 0.8), ledM);
      led.position.set(s * (deckW / 2 - 0.02), dH - deckT - 0.045, deckMid); root.add(led);
    }
    // Seitliche Reflektoren
    const ref = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.018, 0.05), mats.reflector);
    ref.position.set(s * (deckW / 2 + 0.016), dH - deckT * 0.45, deckEnd - 0.04); root.add(ref);
  }

  // ---------- Hinterrad ----------
  const rw = buildWheel(spec, mats, false);
  const rearWheel = rw.wheel; rearWheel.position.set(0, R, rearZ); root.add(rearWheel);
  const cal = sh(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.06), mats.caliper));
  cal.position.set(-rw.tireT * 0.95, R + rw.rimR * 0.6, rearZ - rw.rimR * 0.35); root.add(cal);
  // Schwinge / Rahmen hinten
  const armTop = dH - deckT * 0.5;
  if (st.rear === 'swingarm') {
    for (const s of [-1, 1]) {
      root.add(sh(boxBetween(V(s * (rw.tireT + 0.012), R, rearZ), V(s * 0.06, armTop - 0.02, deckStart + 0.12), 0.022, 0.045, mats.frame)));
    }
    const sp = new THREE.Mesh(springGeometry(0.026, 0.16, 7, 0.005), mats.accent);
    sp.position.set(0, R + 0.03, rearZ + R * 0.75); sp.rotation.x = -1.0; root.add(sp);
    const damper = tubeBetween(V(0, R + 0.03, rearZ + R * 0.75), V(0, armTop - 0.01, deckStart + 0.05), 0.011, mats.chrome);
    root.add(damper);
  } else {
    for (const s of [-1, 1]) root.add(sh(boxBetween(V(s * (rw.tireT + 0.01), R, rearZ), V(s * (deckW / 2 - 0.02), armTop, deckStart + 0.04), 0.014, 0.035, mats.frame)));
    if (st.rear === 'spring') {
      for (const s of [-1, 1]) {
        const sp = new THREE.Mesh(springGeometry(0.018, 0.1, 6, 0.004), mats.accent);
        sp.position.set(s * (deckW / 2 - 0.01), R + 0.02, rearZ + R * 0.45); sp.rotation.x = -0.5; root.add(sp);
      }
    }
  }
  // Schutzblech hinten + Rücklicht + Schmutzfänger
  const fW = (rw.tireT * 2.2);
  const fender = sh(new THREE.Mesh(fenderGeo(R + 0.03, fW, Math.PI * 0.32, Math.PI * 1.12), mats.frame));
  fender.position.set(0, R, rearZ); root.add(fender);
  const flapA = Math.PI * 1.12;
  const flap = new THREE.Mesh(new THREE.BoxGeometry(fW * 0.8, 0.05, 0.004), mats.rubber);
  flap.position.set(0, R + Math.sin(flapA) * (R + 0.03) - 0.025, rearZ + Math.cos(flapA) * (R + 0.03)); root.add(flap);
  const tailA = Math.PI * 0.82;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(fW * 0.7, 0.02, 0.03), mats.tail);
  tail.position.set(0, R + Math.sin(tailA) * (R + 0.04), rearZ + Math.cos(tailA) * (R + 0.04)); tail.rotation.x = -(tailA - Math.PI / 2); root.add(tail);
  // Ständer
  root.add(sh(tubeBetween(V(-deckW / 2, dH - deckT, 0.02), V(-deckW / 2 - 0.06, 0.012, -0.14), 0.008, mats.plastic)));

  // ---------- Lenkung ----------
  const rake = 0.24;
  const steerAxis = new THREE.Group();
  steerAxis.position.set(0, R, frontZ); steerAxis.rotation.x = -rake;
  root.add(steerAxis);
  const steer = new THREE.Group(); steerAxis.add(steer);
  const fw = buildWheel(spec, mats, true);
  const frontWheel = fw.wheel; steer.add(frontWheel);
  const fcal = sh(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.06), mats.caliper));
  fcal.position.set(-fw.tireT * 0.95, fw.rimR * 0.6, -fw.rimR * 0.35); steer.add(fcal);
  const stemLen = (spec.stemH - R) / Math.cos(rake);
  const forkW = fw.tireT + 0.02;
  let forkTop;
  if (st.fork === 'dualCrown') {
    // Motorrad-artige Doppelbrücken-Gabel
    forkTop = Math.min(0.5, stemLen * 0.42);
    for (const s of [-1, 1]) {
      steer.add(sh(tubeBetween(V(s * forkW, 0, 0), V(s * forkW, forkTop * 0.55, 0), 0.022, mats.frame, 14)));
      steer.add(sh(tubeBetween(V(s * forkW, forkTop * 0.5, 0), V(s * forkW, forkTop + 0.03, 0), 0.016, mats.chrome, 14)));
      const sp = new THREE.Mesh(springGeometry(0.024, forkTop * 0.3, 6, 0.005), mats.accent);
      sp.position.set(s * forkW, forkTop * 0.55, 0); steer.add(sp);
    }
    for (const y of [forkTop * 0.55, forkTop]) {
      const cr = sh(new THREE.Mesh(new THREE.BoxGeometry(forkW * 2 + 0.06, 0.03, 0.07), mats.frame));
      cr.position.set(0, y, 0); steer.add(cr);
    }
  } else {
    forkTop = 0.27;
    for (const s of [-1, 1]) {
      if (st.fork === 'susp') {
        steer.add(sh(tubeBetween(V(s * forkW, 0, 0), V(s * forkW * 0.85, forkTop * 0.55, 0), 0.016, mats.frame)));
        steer.add(sh(tubeBetween(V(s * forkW * 0.85, forkTop * 0.5, 0), V(s * 0.04, forkTop, 0), 0.012, mats.chrome)));
        const sp = new THREE.Mesh(springGeometry(0.02, 0.1, 6, 0.0042), mats.accent);
        sp.position.set(s * forkW * 0.88, forkTop * 0.45, 0); steer.add(sp);
      } else {
        steer.add(sh(boxBetween(V(s * forkW, 0, 0), V(s * 0.045, forkTop, 0), 0.016, 0.03, mats.frame)));
      }
    }
    const crown = sh(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.055), mats.frame));
    crown.position.set(0, forkTop, 0); steer.add(crown);
  }
  // Front-Schutzblech
  const ffw = fw.tireT * 2.1;
  steer.add(sh(new THREE.Mesh(fenderGeo(R + 0.025, ffw, -Math.PI * 0.08, Math.PI * 0.6), mats.frame)));
  // Lenksäule
  const stemBase = forkTop;
  const stemH = stemLen - stemBase;
  let stem;
  const stemR = st.stem === 'thick' ? 0.03 : 0.023;
  if (st.stem === 'square') {
    stem = new THREE.Mesh(new THREE.BoxGeometry(0.05, stemH, 0.05), mats.frame);
  } else {
    stem = new THREE.Mesh(new THREE.CylinderGeometry(stemR, stemR * 1.12, stemH, 24), mats.frame);
  }
  stem.position.y = stemBase + stemH / 2; steer.add(sh(stem));
  const sOut = st.stem === 'square' ? 0.026 : stemR;
  // Klappmechanismus mit Hebel
  const latch = sh(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 0.075), mats.frame));
  latch.position.set(0, stemBase + 0.06, -0.005); steer.add(latch);
  const lever = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.09, 0.016), mats.accent);
  lever.position.set(0.036, stemBase + 0.07, 0.015); lever.rotation.x = 0.2; steer.add(lever);
  // Abdeckung (Hood) vorne an der Säule
  if (st.hood) {
    const hood = sh(new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.12, 6, 16), mats.frame));
    hood.scale.set(1.1, 1, 0.75); hood.position.set(0, stemBase + 0.16, sOut * 0.6); steer.add(hood);
  }
  // Akzentring + Schriftzüge
  const ring = new THREE.Mesh(st.stem === 'square' ? new THREE.BoxGeometry(0.053, 0.03, 0.053) : new THREE.CylinderGeometry(stemR * 1.05, stemR * 1.05, 0.03, 24), mats.accent);
  ring.position.y = stemBase + 0.2 + (st.hood ? 0.08 : 0); steer.add(ring);
  const stemLbl = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.064), labelM);
  stemLbl.position.set(0, stemBase + stemH * 0.55, sOut + 0.002); stemLbl.rotation.z = Math.PI / 2; steer.add(stemLbl);
  const nameM = new THREE.MeshStandardMaterial({ map: labelTexture(spec.name.toUpperCase(), '#d8d8d8', 768, 96), transparent: true, roughness: 0.4 });
  for (const s of [-1, 1]) {
    const nl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.038), nameM);
    nl.position.set(s * (sOut + 0.002), stemBase + stemH * 0.45, 0); nl.rotation.set(0, s * Math.PI / 2, Math.PI / 2); steer.add(nl);
  }
  // Scheinwerfer
  let lampAnchor;
  const addLamp = (x, y, z, r) => {
    const house = sh(new THREE.Mesh(new THREE.CylinderGeometry(r * 1.15, r * 1.3, 0.04, 20), mats.plastic));
    house.rotation.x = Math.PI / 2; house.position.set(x, y, z); steer.add(house);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(r, 20), mats.headlight);
    lens.position.set(x, y, z + 0.021); steer.add(lens);
    return lens;
  };
  if (st.light === 'low') lampAnchor = addLamp(0, forkTop + 0.03, sOut + 0.05, 0.03);
  else if (st.light === 'dual') { lampAnchor = addLamp(-0.045, stemLen - 0.16, sOut + 0.03, 0.026); addLamp(0.045, stemLen - 0.16, sOut + 0.03, 0.026); }
  else if (st.light === 'ring') {
    lampAnchor = addLamp(0, stemLen - 0.14, sOut + 0.03, 0.032);
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.005, 6, 28), mats.headlight);
    halo.position.copy(lampAnchor.position); steer.add(halo);
  } else lampAnchor = addLamp(0, stemLen - 0.1, sOut + 0.025, 0.026);
  // Reflektor vorne
  const fref = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 0.004), new THREE.MeshStandardMaterial({ color: 0xf0f0f0, roughness: 0.2, metalness: 0.4 }));
  fref.position.set(0, stemBase + 0.32, sOut + 0.003); steer.add(fref);

  // Lenker
  const barY = stemLen;
  const clamp = sh(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.05), mats.frame));
  clamp.position.y = barY; steer.add(clamp);
  const bar = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.0145, 0.0145, spec.barW, 14), mats.frame));
  bar.rotation.z = Math.PI / 2; bar.position.y = barY; steer.add(bar);
  const grips = {};
  const cableM = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: 0.6 });
  for (const s of [-1, 1]) {
    const gx = s * (spec.barW / 2 - 0.055);
    const g = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 14), mats.rubber));
    g.rotation.z = Math.PI / 2; g.position.set(gx, barY, 0); steer.add(g);
    const endcap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), st.turn ? mats.turn : mats.accent);
    endcap.rotation.z = Math.PI / 2; endcap.position.set(s * (spec.barW / 2 + 0.006), barY, 0); steer.add(endcap);
    // Bremshebel
    const lv = sh(boxBetween(V(s * (spec.barW / 2 - 0.15), barY + 0.012, 0.015), V(s * (spec.barW / 2 - 0.03), barY - 0.004, 0.065), 0.012, 0.008, mats.chrome));
    steer.add(lv);
    const lvBase = sh(new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.035), mats.plastic));
    lvBase.position.set(s * (spec.barW / 2 - 0.15), barY + 0.005, 0.012); steer.add(lvBase);
    // Bremskabel runter zur Gabel
    steer.add(cable([V(s * (spec.barW / 2 - 0.15), barY + 0.02, 0.02), V(s * 0.12, barY + 0.06, 0.07), V(s * 0.03, barY - 0.15, 0.045), V(s * 0.03, stemBase + 0.25, sOut + 0.01), V(s * 0.04, stemBase + 0.05, sOut + 0.02)], cableM));
    const anchor = new THREE.Object3D();
    anchor.position.set(gx, barY + 0.01, 0); steer.add(anchor);
    grips[s > 0 ? 'L' : 'R'] = anchor;
  }
  // Daumengas rechts, Klingel links
  const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, 0.012), mats.plastic);
  thumb.position.set(-(spec.barW / 2 - 0.13), barY + 0.01, 0.03); thumb.rotation.x = -0.4; steer.add(thumb);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mats.chrome);
  bell.position.set(spec.barW / 2 - 0.17, barY + 0.012, 0); steer.add(bell);
  // Display
  const disp = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.022, 0.07), mats.plastic));
  disp.position.set(0, barY + 0.025, -0.01); disp.rotation.x = -0.35; steer.add(disp);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.05), mats.screen);
  scr.rotation.set(-Math.PI / 2 - 0.35, 0, Math.PI); scr.position.set(0, barY + 0.0365, -0.0145); steer.add(scr);

  // ---------- Hals: Trittbrett -> Lenkkopf ----------
  const axisDir = V(0, Math.cos(rake), -Math.sin(rake));
  const headPt = V(0, R, frontZ).addScaledVector(axisDir, Math.min(forkTop, 0.3) + 0.03);
  const neckStart = V(0, dH - deckT * 0.45, deckEnd - 0.03);
  const neckR = st.deck === 'chunky' ? 0.042 : 0.034;
  root.add(sh(tubeBetween(neckStart, headPt, neckR, mats.frame, 18, neckR * 0.9)));
  const headTube = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.11, 18), mats.frame));
  headTube.position.copy(headPt); headTube.rotation.x = -rake; root.add(headTube);
  // Ladebuchse-Abdeckung
  const port = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.006, 12), mats.rubber);
  port.rotation.z = Math.PI / 2; port.position.set(-deckW / 2 - 0.016, dH - deckT * 0.5, deckEnd - 0.08); root.add(port);

  root.traverse(o => { if (o.isMesh) o.castShadow = true; });

  return {
    group: root, steer, frontWheel, rearWheel, grips, mats, spec,
    deckTop: dH + 0.015, deckCenterZ: deckMid, updateDisplay,
    lampWorldAnchor: lampAnchor,
  };
}
