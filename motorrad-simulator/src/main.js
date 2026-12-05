// Moto Sim – Hauptprogramm: Anmeldung, Lobby, Händler, Fahren
import * as THREE from 'three';
import { VEHICLES as BIKES, CLASSES, CATEGORIES, ratings as bikeRatings, zeroToHundred, powerLabel, engineLabel, typeIcon } from './vehicles.js';
import { TRACKS, trackById, LEVEL_COUNT, levelDef } from './tracks.js';
import { Net, randomCode } from './net.js';
import { Showroom } from './lobby3d.js';
import { Ride } from './ride.js';
import { requestThumb } from './thumbs.js';
import * as Store from './storage.js';
import { formatCoins, formatTime } from './util.js';

const $ = (id) => document.getElementById(id);
const show = (id, on = true) => $(id).classList.toggle('show', on);

// ---------- Renderer ----------
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
$('app').appendChild(renderer.domElement);

const showroom = new Showroom(renderer);
showroom.active = true;
let ride = null;
let mode_ = 'login';
let user = null;
let view = 'garage';
let previewId = 0;
let classFilter = 'all';
let catFilter = 'all';
const TOTAL = BIKES.length;
const net = new Net();
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let confirmBuy = false;

// ---------- Hilfen ----------
function toast(text, ms = 2200) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), ms);
}
let saveT = 0;
function saveSoon() { clearTimeout(saveT); saveT = setTimeout(Store.save, 800); }

function updateCoins() {
  const el = $('lobby-coins');
  el.textContent = '🪙 ' + formatCoins(user.coins);
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}

// ---------- Anmeldung ----------
$('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('login-name').value, pw = $('login-pass').value;
  $('login-error').textContent = '';
  try {
    const res = await Store.login(name, pw);
    if (Store.isAdmin(res.user)) toast(`Willkommen, ${res.user.name}! Admin-Panel ist freigeschaltet. 🛠️`, 3500);
    else if (res.isNew) toast(`Willkommen, ${res.user.name}! Du hast ${formatCoins(res.user.coins)} 🪙 Startguthaben.`, 3500);
    else toast(res.bonus ? `Willkommen zurück! Tagesbonus: +${res.bonus} 🪙` : `Willkommen zurück, ${res.user.name}!`, 3000);
    enterLobby(res.user);
  } catch (err) {
    $('login-error').textContent = err.message;
  }
});

function showLogin() {
  mode_ = 'login';
  user = null;
  show('lobby', false); show('hud', false);
  show('login');
  $('login-pass').value = '';
  const names = Store.knownNames();
  if (names.length && !$('login-name').value) $('login-name').value = names[names.length - 1];
  showroom.setBike(BIKES[Math.floor(Math.random() * BIKES.length)]);
}

$('logout').addEventListener('click', () => { Store.logout(); showLogin(); });

// ---------- Lobby ----------
function enterLobby(u) {
  user = u;
  mode_ = 'lobby';
  show('login', false); show('hud', false);
  show('lobby');
  $('lobby-name').textContent = user.name;
  $('admin-btn').classList.toggle('hidden', !Store.isAdmin(user));
  updateCoins();
  previewId = user.selected;
  showroom.setBike(BIKES[previewId]);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  user.settings.track ??= 'kart';
  user.settings.mode ??= 'level';
  user.level ??= 1;
  user.levelStars ??= {};
  user.settings.levelSel ??= user.level;
  user.stats.bestLaps ??= {};
  setSeg('opt-time', user.settings.time);
  setSeg('opt-quality', user.settings.quality);
  setSeg('opt-mode', user.settings.mode);
  $('opt-track').value = user.settings.track;
  renderLevelSelect();
  net.setMe({ n: user.name, v: user.selected, st: 'lobby' });
  setView(view);
  renderDetail();
}

function setSeg(id, v) {
  $(id).querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.v === v));
}
for (const t of TRACKS) {
  const o = document.createElement('option');
  o.value = t.id; o.textContent = `${t.name} – ${t.desc}`;
  $('opt-track').appendChild(o);
  $('net-track').appendChild(o.cloneNode(true));
}
$('opt-track').addEventListener('change', () => { user.settings.track = $('opt-track').value; Store.save(); });
$('opt-level').addEventListener('change', () => { user.settings.levelSel = +$('opt-level').value; Store.save(); });
function renderLevelSelect() {
  const sel = $('opt-level');
  sel.innerHTML = '';
  for (let n = 1; n <= LEVEL_COUNT; n++) {
    const d = levelDef(n), st = user.levelStars[n] || 0;
    const o = document.createElement('option');
    o.value = n;
    o.disabled = n > user.level;
    o.textContent = n > user.level ? `🔒 Level ${n}` : `Level ${n} – ${d.desc} ${st ? '★'.repeat(st) + '☆'.repeat(3 - st) : ''}`;
    sel.appendChild(o);
  }
  user.settings.levelSel = Math.min(user.settings.levelSel || 1, user.level);
  sel.value = user.settings.levelSel;
  const lvl = user.settings.mode === 'level';
  sel.classList.toggle('hidden', !lvl);
  $('opt-track').classList.toggle('hidden', lvl);
  $('opt-track-l').textContent = lvl ? 'Level' : 'Strecke';
}
for (const [id, key] of [['opt-time', 'time'], ['opt-quality', 'quality'], ['opt-mode', 'mode']]) {
  $(id).addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    user.settings[key] = b.dataset.v; setSeg(id, b.dataset.v); Store.save();
    if (key === 'mode') renderLevelSelect();
  });
}

document.querySelectorAll('.navbtn').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

function setView(v) {
  if (!v || !user) return;
  view = v;
  document.querySelectorAll('.navbtn[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
  $('list-title').textContent = v === 'garage' ? `Deine Garage (${user.owned.length}/${TOTAL})` : v === 'shop' ? 'Fahrzeug-Händler' : v === 'online' ? 'Online spielen' : 'Profil & Statistik';
  const listy = v === 'garage' || v === 'shop';
  $('shop-filters').classList.toggle('hidden', v !== 'shop');
  $('class-chips').classList.toggle('hidden', !listy);
  $('cat-tabs').classList.toggle('hidden', !listy);
  $('bike-grid').classList.toggle('hidden', !listy);
  $('stats-view').classList.toggle('hidden', v !== 'stats');
  $('online-view').classList.toggle('hidden', v !== 'online');
  if (v === 'stats') renderStats(); else if (v === 'online') renderOnline(); else renderGrid();
}

// Kategorien + Klassen-Chips
const chipWrap = $('class-chips');
function renderChips() {
  chipWrap.innerHTML = '';
  chipWrap.classList.toggle('none', catFilter === 'all');
  if (catFilter === 'all') return;
  const list = [{ id: 'all', name: 'Alle' }, ...CLASSES.filter((c) => catFilter === 'all' || c.type === catFilter)];
  for (const c of list) {
    const b = document.createElement('button');
    b.className = 'chip' + (c.id === classFilter ? ' active' : '');
    b.textContent = c.name;
    b.onclick = () => { classFilter = c.id; chipWrap.querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === b)); renderGrid(); };
    chipWrap.appendChild(b);
  }
}
[{ id: 'all', name: 'Alle', icon: '✨' }, ...CATEGORIES].forEach((c) => {
  const b = document.createElement('button');
  b.className = 'cat' + (c.id === 'all' ? ' active' : '');
  b.textContent = `${c.icon} ${c.name}`;
  b.title = c.name;
  b.onclick = () => {
    catFilter = c.id; classFilter = 'all';
    $('cat-tabs').querySelectorAll('.cat').forEach((x) => x.classList.toggle('active', x === b));
    renderChips(); renderGrid();
  };
  $('cat-tabs').appendChild(b);
});
renderChips();
$('shop-search').addEventListener('input', () => renderGrid());
$('shop-sort').addEventListener('change', () => renderGrid());
$('shop-afford').addEventListener('change', () => renderGrid());

let thumbObserver = new IntersectionObserver((entries) => {
  for (const en of entries) {
    if (!en.isIntersecting) continue;
    const el = en.target;
    thumbObserver.unobserve(el);
    const spec = BIKES[+el.dataset.id];
    requestThumb(spec, (url) => { el.innerHTML = `<img alt="" src="${url}">`; });
  }
}, { root: $('bike-grid'), rootMargin: '200px' });

function renderGrid() {
  const grid = $('bike-grid');
  grid.innerHTML = '';
  let list = view === 'garage' ? user.owned.map((id) => BIKES[id]) : BIKES.slice();
  if (catFilter !== 'all') list = list.filter((b) => b.type === catFilter);
  if (classFilter !== 'all') list = list.filter((b) => b.classId === classFilter);
  if (view === 'shop') {
    const q = $('shop-search').value.trim().toLowerCase();
    if (q) list = list.filter((b) => (b.name + ' ' + b.className).toLowerCase().includes(q));
    if ($('shop-afford').checked) list = list.filter((b) => b.price <= user.coins || user.owned.includes(b.id));
    const s = $('shop-sort').value;
    const cmp = { price: (a, b) => a.price - b.price, 'price-d': (a, b) => b.price - a.price, ps: (a, b) => b.ps - a.ps, top: (a, b) => b.top - a.top, name: (a, b) => a.name.localeCompare(b.name) }[s];
    list.sort(cmp);
  }
  if (!list.length) { grid.innerHTML = `<div class="empty">${view === 'garage' ? 'Keine Fahrzeuge in dieser Klasse. Schau beim Händler vorbei!' : 'Nichts gefunden.'}</div>`; return; }
  for (const b of list) {
    const owned = user.owned.includes(b.id);
    const card = document.createElement('div');
    card.className = 'card' + (b.id === previewId ? ' sel' : '');
    card.innerHTML = `
      ${owned ? `<div class="badge ${b.id === user.selected ? 'on' : ''}">${b.id === user.selected ? 'AKTIV' : 'IN BESITZ'}</div>` : ''}
      <div class="thumb" data-id="${b.id}"><div class="ph"></div></div>
      <div class="info">
        <div class="nm">${b.name}</div>
        <div class="cl">${typeIcon(b)} ${b.className} · ${powerLabel(b).join(' ')} · ${b.top} km/h</div>
        <div class="meta"><span>${engineLabel(b)}</span>${owned ? '<span>✓</span>' : `<span class="price ${b.price > user.coins ? 'no' : ''}">${b.price ? formatCoins(b.price) + ' 🪙' : 'Gratis'}</span>`}</div>
      </div>`;
    card.onclick = () => { previewId = b.id; confirmBuy = false; showroom.setBike(b); grid.querySelectorAll('.card').forEach((c) => c.classList.toggle('sel', c === card)); renderDetail(); };
    card.ondblclick = () => { if (owned) selectBike(b.id); };
    grid.appendChild(card);
    thumbObserver.observe(card.querySelector('.thumb'));
  }
}

function renderDetail() {
  const b = BIKES[previewId];
  const owned = user.owned.includes(b.id);
  $('d-class').textContent = `${typeIcon(b)} ${b.className} · #${b.id + 1} von ${TOTAL}`;
  $('d-name').textContent = b.name;
  $('d-swatch').style.background = '#' + new THREE.Color(b.color).getHexString();
  $('d-colorname').textContent = b.colorName;
  const z = zeroToHundred(b);
  const drive = b.type === 'bicycle' ? (b.electric ? 'mit E-Motor' : 'Muskelkraft') : b.electric ? 'Elektro' : b.gears === 1 ? 'Automatik' : b.gears + ' Gänge';
  $('d-specs').innerHTML = [
    powerLabel(b), [b.top, 'km/h max'], [z === null ? '–' : z.toFixed(1) + ' s', '0–100 km/h'],
    [b.kg, 'kg'], [engineLabel(b), b.type === 'car' ? 'Motor' : 'Antrieb'], [b.type === 'car' || !b.cylinders ? (b.electric ? '⚡' : b.gears === 1 ? 'A' : b.gears) : b.cylinders + ' Zyl.', drive],
  ].map(([v, l]) => `<div class="spec"><b>${v}</b><span>${l}</span></div>`).join('');
  const r = bikeRatings(b);
  $('d-bars').innerHTML = [['Beschleunigung', r.accel], ['Topspeed', r.speed], ['Handling', r.handling], ['Bremsen', r.brakes], ['Gelände', r.offroad]]
    .map(([l, v]) => `<div class="bar"><span>${l}</span><div class="track"><div class="fill" style="width:${v.toFixed(0)}%"></div></div><b>${v.toFixed(0)}</b></div>`).join('');
  const btn = $('d-action');
  btn.disabled = false;
  btn.classList.remove('confirm');
  $('d-note').textContent = '';
  if (owned) {
    if (b.id === user.selected) { btn.textContent = '✓ Ausgewählt'; btn.disabled = true; $('d-note').textContent = 'Mit diesem Fahrzeug fährst du los.'; }
    else btn.textContent = 'Dieses Fahrzeug fahren';
  } else if (b.price > user.coins) {
    btn.textContent = `Kaufen – ${formatCoins(b.price)} 🪙`;
    btn.disabled = true;
    $('d-note').textContent = `Dir fehlen noch ${formatCoins(b.price - user.coins)} 🪙 – fahr Runden und sammle Münzen!`;
  } else if (confirmBuy) {
    btn.textContent = `Ja, für ${formatCoins(b.price)} 🪙 kaufen!`;
    btn.classList.add('confirm');
    $('d-note').textContent = `Danach hast du noch ${formatCoins(user.coins - b.price)} 🪙.`;
  } else {
    btn.textContent = `Kaufen – ${formatCoins(b.price)} 🪙`;
  }
  $('go-bike').textContent = 'mit ' + BIKES[user.selected].name;
}

$('d-action').addEventListener('click', () => {
  const b = BIKES[previewId];
  if (user.owned.includes(b.id)) { selectBike(b.id); return; }
  if (b.price > user.coins) return;
  if (!confirmBuy) { confirmBuy = true; renderDetail(); return; }
  user.coins -= b.price;
  user.owned.push(b.id);
  user.selected = b.id;
  net.setMe({ v: b.id });
  confirmBuy = false;
  Store.save();
  updateCoins();
  toast(`🎉 Glückwunsch! Die ${b.name} gehört jetzt dir.`, 3000);
  renderDetail(); renderGrid();
});

function selectBike(id) {
  user.selected = id;
  Store.save();
  net.setMe({ v: id });
  toast(`${BIKES[id].name} ausgewählt`);
  renderDetail(); renderGrid();
}

function renderStats() {
  const s = user.stats;
  const value = user.owned.reduce((a, id) => a + BIKES[id].price, 0);
  $('stats-view').innerHTML = `
    <div class="stat-grid">
      <div class="spec"><b>${formatCoins(user.coins)}</b><span>Münzen</span></div>
      <div class="spec"><b>${user.owned.length} / ${TOTAL}</b><span>Fahrzeuge</span></div>
      <div class="spec"><b>${(s.distance / 1000).toFixed(1)} km</b><span>Gefahren</span></div>
      <div class="spec"><b>${s.rides}</b><span>Fahrten</span></div>
      <div class="spec"><b>${Math.round(s.topSpeed)} km/h</b><span>Höchstgeschwindigkeit</span></div>
      <div class="spec"><b>${s.wins || 0}</b><span>Rennsiege</span></div>
      <div class="spec"><b>${Math.min(user.level, LEVEL_COUNT)} / ${LEVEL_COUNT}</b><span>Level erreicht</span></div>
      <div class="spec"><b>${Object.values(user.levelStars || {}).reduce((a, b) => a + b, 0)} ★</b><span>Sterne (max. ${LEVEL_COUNT * 3})</span></div>
      <div class="spec"><b>${formatCoins(s.earned)}</b><span>Münzen verdient</span></div>
      <div class="spec"><b>${formatCoins(value)}</b><span>Wert der Garage</span></div>
    </div>
    <div class="progress"><span style="font-size:13px;color:var(--muted)">Sammlung: ${Math.round(user.owned.length / TOTAL * 100)}%</span><div class="track"><div class="fill" style="width:${user.owned.length / TOTAL * 100}%"></div></div></div>
    <div class="howto"><b>Bestzeiten</b><br>${TRACKS.map((t) => `${t.name}: <b>${s.bestLaps?.[t.id] ? formatTime(s.bestLaps[t.id]) : '–'}</b>`).join('<br>')}</div>
    <div class="howto">
      <b>So verdienst du Münzen</b><br>
      🪙 Münzen auf der Strecke: <b>+10</b><br>
      🏁 Runde fahren: <b>+150</b>, neue Bestzeit: <b>+250 extra</b><br>
      🎯 Level geschafft: <b>+85 bis +960</b> (je nach Level und Sternen)<br>
      🏆 Rennen: Platz 1 <b>+600</b>, Platz 2 <b>+350</b>, Platz 3 <b>+200</b>, sonst <b>+100</b><br>
      🛣️ Alle 100 m: <b>+2</b> · über 150 km/h: <b>+1/s</b> (über 250: +2/s)<br>
      🤸 Wheelie (Shift + Gas) oder Drift mit dem Auto (Leertaste): <b>+3/s</b><br>
      📅 Täglicher Login-Bonus: <b>+500</b><br><br>
      <b>Steuerung</b><br>
      W/↑ Gas · S/↓ Bremse (im Stand: rückwärts) · A/D bzw. ←/→ Lenken<br>
      Leertaste Hinterradbremse/Handbremse · Shift Wheelie (Motorrad, E-Scooter, Fahrrad – nicht Auto) · C Kamera · R zurück auf die Strecke · M Ton · Esc Pause<br>
      🎥 Maus ziehen (oder Finger ziehen) bzw. Q/E: Kamera drehen · Mausrad: zoomen · V: Weltansicht · X: Kamera zurücksetzen<br>
      Gamepad wird auch unterstützt (RT Gas, LT Bremse, linker Stick Lenken).
    </div>`;
}

// ---------- Admin-Panel ----------
let deleteArmed = null;

function adminRefresh() {
  const cfg = Store.config();
  $('admin-coins').value = Math.floor(user.coins);
  $('admin-mult').value = String(cfg.coinMult);
  $('admin-start').value = cfg.startCoins;
  const list = Store.allUsers().sort((a, b) => b.coins - a.coins);
  $('admin-count').textContent = `(${list.length} auf diesem Gerät)`;
  $('admin-users').innerHTML = list.map((u) => `<tr>
      <td>${esc(u.name)}${Store.isAdmin(u) ? '<span class="tag">ADMIN</span>' : ''}</td>
      <td class="num">${formatCoins(u.coins)}</td>
      <td class="num">${u.owned.length}</td>
      <td class="num">${(u.stats.distance / 1000).toFixed(1)} km</td>
      <td class="act">
        <button class="btn" data-ukey="${esc(u.key)}" data-act="give">+10.000</button>
        <button class="btn" data-ukey="${esc(u.key)}" data-act="reset">Reset</button>
        ${Store.isAdmin(u) ? '' : `<button class="btn danger ${deleteArmed === u.key ? 'sure' : ''}" data-ukey="${esc(u.key)}" data-act="del">${deleteArmed === u.key ? 'Wirklich?' : 'Löschen'}</button>`}
      </td></tr>`).join('');
}
function adminChanged() { Store.save(); updateCoins(); renderDetail(); if (view === 'stats') renderStats(); else renderGrid(); adminRefresh(); }

$('admin-btn').addEventListener('click', () => { if (!Store.isAdmin(user)) return; deleteArmed = null; adminRefresh(); show('admin'); });
$('admin-close').addEventListener('click', () => show('admin', false));
$('admin').addEventListener('click', (e) => { if (e.target.id === 'admin') show('admin', false); });
$('admin-setcoins').addEventListener('click', () => {
  const v = Math.max(0, Math.floor(+$('admin-coins').value || 0));
  user.coins = v; adminChanged(); toast(`Münzen auf ${formatCoins(v)} gesetzt`);
});
document.querySelectorAll('#admin [data-add]').forEach((b) => b.addEventListener('click', () => {
  user.coins += +b.dataset.add; adminChanged(); toast(`+${formatCoins(+b.dataset.add)} 🪙`);
}));
$('admin-unlock').addEventListener('click', () => { user.owned = BIKES.map((b) => b.id); user.level = LEVEL_COUNT; renderLevelSelect(); adminChanged(); toast(`Alle ${TOTAL} Fahrzeuge freigeschaltet 🏁`); });
$('admin-lock').addEventListener('click', () => { user.owned = [0]; user.selected = 0; previewId = 0; showroom.setBike(BIKES[0]); adminChanged(); toast('Garage zurückgesetzt'); });
$('admin-mult').addEventListener('change', () => { Store.config().coinMult = +$('admin-mult').value; Store.save(); toast(`Münz-Multiplikator: ${$('admin-mult').value}×`); });
$('admin-start').addEventListener('change', () => { Store.config().startCoins = Math.max(0, Math.floor(+$('admin-start').value || 0)); Store.save(); toast('Startguthaben gespeichert'); });
$('admin-users').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const key = b.dataset.ukey, act = b.dataset.act;
  const u = Store.getUser(key); if (!u) return;
  if (act === 'give') { u.coins += 10000; toast(`${u.name}: +10.000 🪙`); }
  else if (act === 'reset') { Store.resetUser(key); if (u === user) { user = Store.getUser(key); previewId = 0; showroom.setBike(BIKES[0]); } toast(`${u.name} zurückgesetzt`); }
  else if (act === 'del') {
    if (deleteArmed !== key) { deleteArmed = key; adminRefresh(); return; }
    Store.deleteUser(key); toast(`${u.name} gelöscht`);
  }
  deleteArmed = null;
  adminChanged();
});

// ---------- Fahren ----------
$('go').addEventListener('click', () => startRide());

function applyQuality(q) {
  const pr = q === 'high' ? Math.min(devicePixelRatio, 2) : q === 'medium' ? Math.min(devicePixelRatio, 1.25) : Math.min(devicePixelRatio, 0.85);
  renderer.setPixelRatio(pr);
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = q !== 'low';
}

// opts: { track, time, mode: 'free'|'race', online: {raceId, slot, total, laps} }
let lastRideOpts = {};
function startRide(opts = {}) {
  if (!user) return;
  if (ride) { ride.dispose(); ride = null; }
  $('loading-text').textContent = 'Strecke wird aufgebaut …';
  show('loading');
  show('summary', false); show('pause', false); show('admin', false);
  setTimeout(() => {
    const spec = BIKES[user.selected];
    applyQuality(user.settings.quality);
    showroom.active = false;
    lastRideOpts = opts;
    const online = opts.online || null;
    const mode = online ? 'online' : opts.mode || user.settings.mode || 'free';
    const level = mode === 'level' ? Math.min(opts.level || user.settings.levelSel || 1, user.level) : null;
    const track = level ? 'level-' + level : opts.track || user.settings.track || 'kart';
    if (level) { opts = { ...opts, mode: 'level', level, time: levelDef(level).time }; lastRideOpts = opts; }
    ride = new Ride(renderer, spec, {
      ...user.settings,
      time: opts.time || user.settings.time,
      track, mode: mode === 'race' || mode === 'level' ? mode : 'free',
      laps: 3, bots: 5,
      coinMult: Store.config().coinMult,
      bestLap: user.stats.bestLaps?.[track] ?? Infinity,
    }, {
      onCoins: (n) => { user.coins += n; user.stats.earned += n; saveSoon(); },
      onBestLap: (t, trk) => { const bl = (user.stats.bestLaps ??= {}); if (!bl[trk] || t < bl[trk]) bl[trk] = t; if (!user.stats.bestLap || t < user.stats.bestLap) user.stats.bestLap = t; saveSoon(); },
      onSetting: (k, v) => { user.settings[k] = v; saveSoon(); },
      onPause: () => togglePause(),
      onLevelDone: (r) => {
        const st = user.levelStars;
        st[r.level] = Math.max(st[r.level] || 0, r.stars);
        if (r.level >= user.level && r.level < LEVEL_COUNT) { user.level = r.level + 1; toast(`🔓 Level ${user.level} freigeschaltet!`, 2500); }
        user.settings.levelSel = Math.min(r.level + 1, user.level);
        saveSoon();
      },
      hasNextLevel: (n) => n < LEVEL_COUNT && n < user.level,
      onRaceFinished: (r) => { if (r.place === 1 && r.total > 1) { user.stats.wins = (user.stats.wins || 0) + 1; saveSoon(); } },
      playerName: () => user.name,
    });
    if (online) ride.startRace({ laps: online.laps, bots: 0, slot: online.slot, total: online.total, raceId: online.raceId, online: true });
    net.setMe({ st: 'ride', trk: track, v: user.selected });
    // Shader vorkompilieren
    ride.update(0.016);
    renderer.compile(ride.scene, ride.camera);
    mode_ = 'ride';
    show('lobby', false);
    show('hud');
    show('loading', false);
  }, 60);
}

function togglePause(force) {
  if (!ride) return;
  const p = force ?? !ride.paused;
  ride.paused = p;
  show('pause', p);
}
$('hud-pause').addEventListener('click', () => togglePause(true));
$('hud-world').addEventListener('click', (e) => { e.currentTarget.blur(); ride?.toggleWorldView(); });
$('p-resume').addEventListener('click', () => togglePause(false));
$('p-camera').addEventListener('click', () => ride?.cycleCamera());
$('p-mute').addEventListener('click', () => ride?.toggleMute());
$('p-lobby').addEventListener('click', endRide);

function endRide() {
  if (!ride) return;
  const sum = ride.summary();
  const s = user.stats;
  s.distance += sum.distance; s.rides++; s.topSpeed = Math.max(s.topSpeed, sum.topSpeed);
  if (sum.race && sum.race.place === 1 && sum.race.total > 1) { /* schon gezählt */ }
  Store.save();
  ride.dispose();
  ride = null;
  net.setMe({ st: 'lobby', trk: null, raceId: null, fin: null });
  show('pause', false); show('hud', false);
  $('sum-coins').textContent = `+${formatCoins(sum.earned)} 🪙`;
  $('sum-grid').innerHTML = [
    [(sum.distance / 1000).toFixed(2) + ' km', 'Strecke'], [sum.laps, 'Runden'],
    [Math.round(sum.topSpeed) + ' km/h', 'Topspeed'], [isFinite(sum.best) ? formatTime(sum.best) : '–', 'Bestzeit'],
    ...(sum.race ? [[`${sum.race.place}. von ${sum.race.total}`, 'Rennen']] : []),
  ].map(([v, l]) => `<div class="spec"><b>${v}</b><span>${l}</span></div>`).join('');
  show('summary');
  enterLobby(user);
  showroom.active = true;
}
$('sum-ok').addEventListener('click', () => show('summary', false));

$('rr-continue').addEventListener('click', () => $('race-results').classList.add('hidden'));
$('rr-lobby').addEventListener('click', endRide);
$('rr-retry').addEventListener('click', () => startRide(lastRideOpts));
$('rr-next').addEventListener('click', () => startRide({ mode: 'level', level: (lastRideOpts.level || 1) + 1 }));

// ---------- Online ----------
function vehName(id) { return BIKES[id]?.name || '?'; }
function plRow(p, extra = '') {
  return `<div class="pl ${p.me ? 'me' : ''}"><span>${typeIcon(BIKES[p.v] || BIKES[0])}</span><b>${esc(p.name)}${p.me ? ' (du)' : ''}</b>${extra}<small>${esc(vehName(p.v))}</small></div>`;
}
function renderOnline() {
  const st = $('net-status');
  const lobbyPeers = net.lobbyPeers();
  $('nav-online').textContent = lobbyPeers.length;
  $('nav-online').classList.toggle('hidden', net.status !== 'online');
  if (view !== 'online' || mode_ !== 'lobby') return;
  if (net.status === 'connecting') { st.textContent = '⏳ Verbinde mit dem Online-Server …'; st.className = 'net-status'; }
  else if (net.status === 'offline') { st.textContent = '⚠️ Offline: Online-Spiel geht nur, wenn das Spiel als geteiltes Claude-Artefakt geöffnet ist (und du bei Claude angemeldet bist). Du kannst trotzdem gegen KI-Gegner fahren.'; st.className = 'net-status off'; }
  else { st.textContent = `🟢 Online – ${lobbyPeers.length} Spieler haben das Spiel gerade offen`; st.className = 'net-status on'; }
  const disabled = net.status !== 'online';
  ['net-join-public', 'net-create', 'net-join-code'].forEach((id) => { $(id).disabled = disabled; });
  $('net-lobby').classList.toggle('hidden', !!net.server);
  $('net-server').classList.toggle('hidden', !net.server);
  if (!net.server) {
    $('net-public-count').textContent = lobbyPeers.filter((p) => p.srv === 'public').length;
    $('net-online-count').textContent = `(${lobbyPeers.length})`;
    $('net-online-list').innerHTML = lobbyPeers.map((p) => plRow(p, `<small>${p.st === 'ride' ? '🏁 fährt' : '🏠 Lobby'}${p.srv ? ' · ' + (p.srv === 'public' ? 'öffentl.' : 'privat') : ''}</small>`)).join('') || '<div class="muted small">Noch niemand da.</div>';
    return;
  }
  const peers = net.serverPeers().sort((a, b) => a.j - b.j);
  const host = net.host();
  const cfg = net.serverCfg();
  const pub = net.serverName === 'public';
  $('net-srv-title').innerHTML = pub ? '🌍 Öffentlicher Server' : `🔒 Privat · Code: <span class="srv-code">${esc(net.serverName)}</span>`;
  $('net-srv-sub').textContent = pub ? 'Alle können hier beitreten.' : 'Schick deinen Freunden diesen Code. Sie öffnen das Spiel über deinen Link, gehen auf „Online“ und geben den Code ein.';
  $('net-srv-list').innerHTML = peers.map((p) => plRow(p, `${p === host ? '<small class="host">👑 Host</small>' : ''}<small>${p.st === 'ride' ? '🏁' : '🏠'}</small>`)).join('');
  const isHost = net.isHost();
  for (const id of ['net-track', 'net-laps', 'net-time']) $(id).disabled = !isHost;
  if (document.activeElement?.tagName !== 'SELECT') {
    $('net-track').value = cfg.track; $('net-laps').value = String(cfg.laps); $('net-time').value = cfg.time;
  }
  $('net-race').classList.toggle('hidden', !isHost);
  $('net-host-note').textContent = isHost ? `Du bist Host 👑 – du wählst die Strecke und startest das Rennen für alle (${peers.length} Spieler).` : `Der Host ${host ? host.name : ''} wählt die Strecke und startet das Rennen. Warte hier oder fahr schon frei.`;
}
net.onChange(() => { renderOnline(); if (mode_ === 'ride' && ride && net.server) ride.setRemotes(net.remotes()); });
net.onRaceStart = (cfg) => {
  if (!user || mode_ === 'login') return;
  toast('🏁 Der Host startet ein Rennen!', 2500);
  startRide({ track: cfg.track, time: cfg.time, online: { raceId: cfg.raceId, slot: cfg.slot, total: cfg.total, laps: cfg.laps } });
};
async function joinServer(name) {
  try {
    await net.join(name);
    if (net.isHost() || net.serverPeers().length <= 1) net.setCfg({ track: user.settings.track || 'kart', time: user.settings.time, laps: 3 });
    toast(name === 'public' ? 'Öffentlichem Server beigetreten' : `Server ${name} beigetreten`);
  } catch (e) {
    toast('Beitreten hat nicht geklappt: ' + (e?.message || e?.code || 'Fehler'), 3500);
  }
  renderOnline();
}
$('net-join-public').addEventListener('click', () => joinServer('public'));
$('net-create').addEventListener('click', () => joinServer(randomCode()));
$('net-join-code').addEventListener('click', () => {
  const c = $('net-code').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (c.length < 4) { toast('Gib den Code deines Freundes ein (5 Zeichen).'); return; }
  joinServer(c);
});
$('net-code').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('net-join-code').click(); });
$('net-leave').addEventListener('click', () => net.leave());
$('net-track').addEventListener('change', () => net.setCfg({ track: $('net-track').value }));
$('net-laps').addEventListener('change', () => net.setCfg({ laps: +$('net-laps').value }));
$('net-time').addEventListener('change', () => net.setCfg({ time: $('net-time').value }));
$('net-race').addEventListener('click', () => {
  if (net.serverPeers().length < 2) toast('Du bist allein auf dem Server – das Rennen startet trotzdem.', 2500);
  net.startRace();
});
$('net-free').addEventListener('click', () => { const c = net.serverCfg(); startRide({ track: c.track, time: c.time, mode: 'free' }); });
setInterval(renderOnline, 2000);

// ---------- Schleife ----------
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (mode_ === 'ride' && ride) {
    if (net.server) { ride.setRemotes(net.remotes()); net.sendRide(ride.publicState()); }
    ride.update(dt); ride.render();
  }
  else { showroom.update(dt); showroom.render(); }
}

addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  showroom.resize(innerWidth, innerHeight);
  ride?.resize(innerWidth, innerHeight);
});
addEventListener('beforeunload', () => { if (user) Store.save(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && ride && !ride.paused) togglePause(true); });

// ---------- Start ----------
window.motoDebug = { showroom, BIKES, net, startRide, get ride() { return ride; } };
showroom.resize(innerWidth, innerHeight);
const resumed = Store.resume();
if (resumed) {
  enterLobby(resumed.user);
  if (resumed.bonus) toast(`Tagesbonus: +${resumed.bonus} 🪙`, 3000);
} else showLogin();
requestAnimationFrame(loop);
setTimeout(() => show('loading', false), 300);
