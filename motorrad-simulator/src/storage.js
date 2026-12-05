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

export async function register(name, pw) {
  name = name.trim();
  if (name.length < 3 || name.length > 16) throw new Error('Der Name muss 3–16 Zeichen lang sein.');
  if (!/^[\wäöüÄÖÜß\- ]+$/.test(name)) throw new Error('Nur Buchstaben, Zahlen, Leerzeichen, - und _ erlaubt.');
  if (pw.length < 4) throw new Error('Das Passwort muss mindestens 4 Zeichen haben.');
  if (db.users[norm(name)]) throw new Error('Diesen Namen gibt es schon.');
  const salt = Math.random().toString(36).slice(2) + Date.now().toString(36);
  db.users[norm(name)] = {
    name, salt, hash: await hash(pw, salt),
    coins: START_COINS, owned: [0], selected: 0, lastBonus: today(), created: Date.now(),
    stats: { distance: 0, earned: 0, rides: 0, topSpeed: 0, bestLap: null },
    settings: { time: 'day', quality: 'high', camera: 0, muted: false },
  };
  db.session = norm(name);
  persist();
  return { user: db.users[norm(name)], bonus: 0 };
}

export async function login(name, pw) {
  const u = db.users[norm(name)];
  if (!u || u.hash !== (await hash(pw, u.salt))) throw new Error('Name oder Passwort falsch.');
  db.session = norm(name);
  const bonus = checkBonus(u);
  persist();
  return { user: u, bonus };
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
