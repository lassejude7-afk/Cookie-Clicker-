// Rennstrecken und ihre Landschaften
export const TRACKS = [
  { id: 'alpenring', name: 'Alpenring', theme: 'alpine', R: 270, a2: 70, a3: 40, jit: 60, seed: 42, n: 20, desc: 'Grüne Täler und Berge' },
  { id: 'stadtkurs', name: 'Stadtkurs', theme: 'city', R: 215, a2: 60, a3: 35, jit: 50, seed: 7, n: 16, desc: 'Zwischen Hochhäusern' },
  { id: 'wueste', name: 'Wüsten-Rallye', theme: 'desert', R: 320, a2: 90, a3: 50, jit: 70, seed: 99, n: 20, desc: 'Sand, Kakteen, rote Felsen' },
  { id: 'wald', name: 'Waldweg', theme: 'forest', R: 190, a2: 45, a3: 35, jit: 45, seed: 5, n: 18, desc: 'Kurvig durch dichten Wald' },
  { id: 'schnee', name: 'Schneepass', theme: 'snow', R: 240, a2: 60, a3: 40, jit: 55, seed: 12, n: 20, desc: 'Rutschig! Wenig Grip' },
  { id: 'kart', name: 'Kartbahn', theme: 'park', R: 115, a2: 30, a3: 20, jit: 22, seed: 3, n: 14, desc: 'Kurz und eng' },
  { id: 'canyon', name: 'Canyon-Run', theme: 'desert', R: 200, a2: 40, a3: 45, a4: 25, jit: 40, seed: 314, n: 18, desc: 'Schnelle Kurven zwischen Felsen' },
  { id: 'hafen', name: 'Hafenstadt', theme: 'city', R: 160, a2: 35, a3: 30, a4: 18, jit: 35, seed: 77, n: 16, desc: 'Enge Stadtkurven' },
  { id: 'gletscher', name: 'Gletscher', theme: 'snow', R: 150, a2: 30, a3: 35, a4: 15, jit: 35, seed: 808, n: 16, desc: 'Kurz, glatt und gefährlich' },
  { id: 'huegel', name: 'Hügelland', theme: 'alpine', R: 175, a2: 50, a3: 25, a4: 20, jit: 40, seed: 2024, n: 18, desc: 'Auf und ab durchs Grüne' },
  { id: 'seen', name: 'Seenrunde', theme: 'park', R: 135, a2: 25, a3: 30, a4: 12, jit: 30, seed: 55, n: 15, desc: 'Gemütlich im Park' },
];

// Level-Modus: 30 Strecken, die immer länger und kurviger werden
export const LEVEL_COUNT = 30;
const LEVEL_THEMES = ['park', 'alpine', 'forest', 'city', 'desert', 'snow'];
const LEVEL_TIMES = ['day', 'day', 'sunset', 'day', 'day', 'night'];
const THEME_NAMES = { park: 'Park', alpine: 'Alpen', forest: 'Wald', city: 'Stadt', desert: 'Wüste', snow: 'Schnee' };
export function levelDef(n) {
  n = Math.max(1, Math.min(LEVEL_COUNT, n | 0));
  const k = (n - 1) / (LEVEL_COUNT - 1); // 0..1 Schwierigkeit
  const theme = LEVEL_THEMES[(n - 1) % LEVEL_THEMES.length];
  const R = Math.round(95 + k * 170);
  return {
    id: 'level-' + n, level: n, name: `Level ${n}`, theme,
    time: LEVEL_TIMES[Math.floor((n - 1) / 2) % LEVEL_TIMES.length],
    R, a2: Math.round(R * (0.14 + 0.1 * Math.sin(n * 1.7) ** 2)), a3: Math.round(R * (0.08 + 0.1 * k)),
    a4: Math.round(R * 0.07 * k), jit: Math.round(R * (0.12 + 0.12 * k)),
    seed: 1000 + n * 97, n: 12 + Math.round(k * 10),
    desc: `${THEME_NAMES[theme]} · ${n < 8 ? 'leicht' : n < 18 ? 'mittel' : n < 26 ? 'schwer' : 'extrem'}`,
  };
}
export const trackById = (id) => (typeof id === 'string' && id.startsWith('level-') ? levelDef(+id.slice(6)) : TRACKS.find((t) => t.id === id) || TRACKS[0]);

export const THEMES = {
  alpine: { ground: 'grass', tint: [0.8, 0.85, 0.75], rock: [0.75, 0.7, 0.62], peak: [1.6, 1.6, 1.65], mtn: 1, trees: 1, pine: 0.55, village: true, grip: 1 },
  park: { ground: 'grass', tint: [0.85, 0.9, 0.75], rock: [0.75, 0.7, 0.62], peak: [1.6, 1.6, 1.65], mtn: 0.6, trees: 0.7, pine: 0.3, village: false, grip: 1, sidewalk: true },
  forest: { ground: 'grass', tint: [0.6, 0.72, 0.55], rock: [0.62, 0.6, 0.52], peak: [1.4, 1.4, 1.45], mtn: 1.1, trees: 2.3, pine: 0.8, village: false, grip: 1, fogMul: 1.8, fogDay: 0xaebfc4 },
  desert: { ground: 'sand', tint: [1, 1, 1], rock: [1.0, 0.62, 0.42], peak: [1.05, 0.72, 0.5], mtn: 0.75, trees: 0.45, flora: 'desert', village: false, grip: 0.95, fogDay: 0xe6d3b3 },
  snow: { ground: 'snow', tint: [1, 1, 1], rock: [0.72, 0.72, 0.78], peak: [1.1, 1.1, 1.15], mtn: 1.3, trees: 1.2, pine: 0.92, snowy: true, village: false, grip: 0.78, fogDay: 0xdde6ef },
  city: { ground: 'grass', tint: [0.68, 0.78, 0.62], rock: [0.7, 0.7, 0.68], peak: [1.4, 1.4, 1.45], mtn: 0.5, trees: 0.3, pine: 0.1, city: true, village: false, grip: 1, sidewalk: true },
};
