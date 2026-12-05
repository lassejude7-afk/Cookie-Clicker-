// Konten & Spielstand (lokal im Browser gespeichert)
const KEY = 'motosim.v1';
export const START_COINS = 1500;
export const DAILY_BONUS = 500;

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { users: {}, session: null }; }
  catch { return { users: {}, session: null }; }
}
let db = load();
function persist() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* Speicher nicht verfügbar */ } }

async function hash(pw, salt) {
  const data = new TextEncoder().encode(salt + ':' + pw);
  if (crypto?.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback (z.B. unsichere Umgebung)
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (const ch of data) { h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  return ((h2 >>> 0).toString(16) + (h1 >>> 0).toString(16));
}

const today = () => new Date().toISOString().slice(0, 10);
const norm = (n) => n.trim().toLowerCase();

// Admin-Konto: Name "Lassepro" (Passwort wird nur als Prüfsumme verglichen)
const ADMIN_NAME = 'lassepro';
const ADMIN_HASHES = ['0f2437acaea9488cb2fbb68d50be08a2eddd7cc392e6ba833f6f1c96771748c7', '91d67cde94f4ac3e'];

function newUser(name) {
  return {
    name, coins: db.config?.startCoins ?? START_COINS, owned: [0], selected: 0, lastBonus: today(), created: Date.now(),
    stats: { distance: 0, earned: 0, rides: 0, topSpeed: 0, bestLap: null },
    settings: { time: 'day', quality: 'high', camera: 0, muted: false },
  };
}

// Anmelden mit beliebigem Namen und Passwort. Neuer Name = neues Konto.
export async function login(name, pw) {
  name = name.trim();
  if (name.length < 1 || name.length > 16) throw new Error('Der Name muss 1–16 Zeichen lang sein.');
  const key = norm(name);
  if (key === ADMIN_NAME && !ADMIN_HASHES.includes(await hash(pw, 'motosim-admin'))) {
    throw new Error('Falsches Passwort für dieses Konto.');
  }
  let isNew = false;
  if (!db.users[key]) { db.users[key] = newUser(key === ADMIN_NAME ? 'Lassepro' : name); isNew = true; }
  const u = db.users[key];
  db.session = key;
  const bonus = isNew ? 0 : checkBonus(u);
  persist();
  return { user: u, bonus, isNew };
}

export const isAdmin = (u) => !!u && norm(u.name) === ADMIN_NAME;

// ---------- Admin-Funktionen ----------
export function config() {
  db.config ??= { coinMult: 1, startCoins: START_COINS };
  return db.config;
}
export function allUsers() { return Object.entries(db.users).map(([key, u]) => ({ key, ...u })); }
export function getUser(key) { return db.users[key]; }
export function deleteUser(key) {
  if (key === ADMIN_NAME) return;
  delete db.users[key];
  if (db.session === key) db.session = null;
  persist();
}
export function resetUser(key) {
  const u = db.users[key];
  if (!u) return;
  db.users[key] = { ...newUser(u.name), coins: config().startCoins };
  persist();
}

function checkBonus(u) {
  if (u.lastBonus !== today()) { u.lastBonus = today(); u.coins += DAILY_BONUS; return DAILY_BONUS; }
  return 0;
}

export function resume() {
  const u = db.session && db.users[db.session];
  if (!u) return null;
  const bonus = checkBonus(u);
  persist();
  return { user: u, bonus };
}

export function logout() { db.session = null; persist(); }
export function save() { persist(); }
export function knownNames() { return Object.values(db.users).map((u) => u.name); }
