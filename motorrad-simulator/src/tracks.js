// Rennstrecken und ihre Landschaften
export const TRACKS = [
  { id: 'alpenring', name: 'Alpenring', theme: 'alpine', R: 270, a2: 70, a3: 40, jit: 60, seed: 42, n: 20, desc: 'Grüne Täler und Berge' },
  { id: 'stadtkurs', name: 'Stadtkurs', theme: 'city', R: 215, a2: 60, a3: 35, jit: 50, seed: 7, n: 16, desc: 'Zwischen Hochhäusern' },
  { id: 'wueste', name: 'Wüsten-Rallye', theme: 'desert', R: 320, a2: 90, a3: 50, jit: 70, seed: 99, n: 20, desc: 'Sand, Kakteen, rote Felsen' },
  { id: 'wald', name: 'Waldweg', theme: 'forest', R: 190, a2: 45, a3: 35, jit: 45, seed: 5, n: 18, desc: 'Kurvig durch dichten Wald' },
  { id: 'schnee', name: 'Schneepass', theme: 'snow', R: 240, a2: 60, a3: 40, jit: 55, seed: 12, n: 20, desc: 'Rutschig! Wenig Grip' },
  { id: 'kart', name: 'Kartbahn', theme: 'park', R: 115, a2: 30, a3: 20, jit: 22, seed: 3, n: 14, desc: 'Kurz und eng' },
];
export const trackById = (id) => TRACKS.find((t) => t.id === id) || TRACKS[0];

export const THEMES = {
  alpine: { ground: 'grass', tint: [0.8, 0.85, 0.75], rock: [0.75, 0.7, 0.62], peak: [1.6, 1.6, 1.65], mtn: 1, trees: 1, pine: 0.55, village: true, grip: 1 },
  park: { ground: 'grass', tint: [0.85, 0.9, 0.75], rock: [0.75, 0.7, 0.62], peak: [1.6, 1.6, 1.65], mtn: 0.6, trees: 0.7, pine: 0.3, village: false, grip: 1, sidewalk: true },
  forest: { ground: 'grass', tint: [0.6, 0.72, 0.55], rock: [0.62, 0.6, 0.52], peak: [1.4, 1.4, 1.45], mtn: 1.1, trees: 2.3, pine: 0.8, village: false, grip: 1, fogMul: 1.8, fogDay: 0xaebfc4 },
  desert: { ground: 'sand', tint: [1, 1, 1], rock: [1.0, 0.62, 0.42], peak: [1.05, 0.72, 0.5], mtn: 0.75, trees: 0.45, flora: 'desert', village: false, grip: 0.95, fogDay: 0xe6d3b3 },
  snow: { ground: 'snow', tint: [1, 1, 1], rock: [0.72, 0.72, 0.78], peak: [1.1, 1.1, 1.15], mtn: 1.3, trees: 1.2, pine: 0.92, snowy: true, village: false, grip: 0.78, fogDay: 0xdde6ef },
  city: { ground: 'grass', tint: [0.68, 0.78, 0.62], rock: [0.7, 0.7, 0.68], peak: [1.4, 1.4, 1.45], mtn: 0.5, trees: 0.3, pine: 0.1, city: true, village: false, grip: 1, sidewalk: true },
};
