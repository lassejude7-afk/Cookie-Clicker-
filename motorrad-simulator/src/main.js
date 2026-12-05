// Moto Sim – Hauptprogramm: Anmeldung, Lobby, Händler, Fahren
import * as THREE from 'three';
import { BIKES, CLASSES, bikeRatings, zeroToHundred } from './bikes.js';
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
let mode = 'login';
let user = null;
let view = 'garage';
let previewId = 0;
let classFilter = 'all';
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
  mode = 'login';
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
  mode = 'lobby';
  show('login', false); show('hud', false);
  show('lobby');
  $('lobby-name').textContent = user.name;
  $('admin-btn').classList.toggle('hidden', !Store.isAdmin(user));
  updateCoins();
  previewId = user.selected;
  showroom.setBike(BIKES[previewId]);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  setSeg('opt-time', user.settings.time);
  setSeg('opt-quality', user.settings.quality);
  setView(view);
  renderDetail();
}

function setSeg(id, v) {
  $(id).querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.v === v));
}
for (const [id, key] of [['opt-time', 'time'], ['opt-quality', 'quality']]) {
  $(id).addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    user.settings[key] = b.dataset.v; setSeg(id, b.dataset.v); Store.save();
  });
}

document.querySelectorAll('.navbtn').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));

function setView(v) {
  view = v;
  document.querySelectorAll('.navbtn').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
  $('list-title').textContent = v === 'garage' ? `Deine Garage (${user.owned.length}/100)` : v === 'shop' ? 'Motorrad-Händler' : 'Profil & Statistik';
  $('shop-filters').classList.toggle('hidden', v !== 'shop');
  $('class-chips').classList.toggle('hidden', v === 'stats');
  $('bike-grid').classList.toggle('hidden', v === 'stats');
  $('stats-view').classList.toggle('hidden', v !== 'stats');
  if (v === 'stats') renderStats(); else renderGrid();
}

// Klassen-Chips
const chipWrap = $('class-chips');
[{ id: 'all', name: 'Alle' }, ...CLASSES].forEach((c) => {
  const b = document.createElement('button');
  b.className = 'chip' + (c.id === 'all' ? ' active' : '');
  b.textContent = c.name;
  b.dataset.id = c.id;
  b.onclick = () => { classFilter = c.id; chipWrap.querySelectorAll('.chip').forEach((x) => x.classList.toggle('active', x === b)); renderGrid(); };
  chipWrap.appendChild(b);
});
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
  if (classFilter !== 'all') list = list.filter((b) => b.classId === classFilter);
  if (view === 'shop') {
    const q = $('shop-search').value.trim().toLowerCase();
    if (q) list = list.filter((b) => (b.name + ' ' + b.className).toLowerCase().includes(q));
    if ($('shop-afford').checked) list = list.filter((b) => b.price <= user.coins || user.owned.includes(b.id));
    const s = $('shop-sort').value;
    const cmp = { price: (a, b) => a.price - b.price, 'price-d': (a, b) => b.price - a.price, ps: (a, b) => b.ps - a.ps, top: (a, b) => b.top - a.top, name: (a, b) => a.name.localeCompare(b.name) }[s];
    list.sort(cmp);
  }
  if (!list.length) { grid.innerHTML = `<div class="empty">${view === 'garage' ? 'Keine Motorräder in dieser Klasse. Schau beim Händler vorbei!' : 'Nichts gefunden.'}</div>`; return; }
  for (const b of list) {
    const owned = user.owned.includes(b.id);
    const card = document.createElement('div');
    card.className = 'card' + (b.id === previewId ? ' sel' : '');
    card.innerHTML = `
      ${owned ? `<div class="badge ${b.id === user.selected ? 'on' : ''}">${b.id === user.selected ? 'AKTIV' : 'IN BESITZ'}</div>` : ''}
      <div class="thumb" data-id="${b.id}"><div class="ph"></div></div>
      <div class="info">
        <div class="nm">${b.name}</div>
        <div class="cl">${b.className} · ${b.ps} PS · ${b.top} km/h</div>
        <div class="meta"><span>${b.cc} ccm</span>${owned ? '<span>✓</span>' : `<span class="price ${b.price > user.coins ? 'no' : ''}">${b.price ? formatCoins(b.price) + ' 🪙' : 'Gratis'}</span>`}</div>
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
  $('d-class').textContent = `${b.className} · #${b.id + 1} von 100`;
  $('d-name').textContent = b.name;
  $('d-swatch').style.background = '#' + new THREE.Color(b.color).getHexString();
  $('d-colorname').textContent = b.colorName;
  $('d-specs').innerHTML = [
    [b.ps, 'PS'], [b.top, 'km/h max'], [zeroToHundred(b).toFixed(1) + ' s', '0–100 km/h'],
    [b.kg, 'kg'], [b.cc, 'ccm'], [b.cylinders + ' Zyl.', b.gears === 1 ? 'Automatik' : b.gears + ' Gänge'],
  ].map(([v, l]) => `<div class="spec"><b>${v}</b><span>${l}</span></div>`).join('');
  const r = bikeRatings(b);
  $('d-bars').innerHTML = [['Beschleunigung', r.accel], ['Topspeed', r.speed], ['Handling', r.handling], ['Bremsen', r.brakes], ['Gelände', r.offroad]]
    .map(([l, v]) => `<div class="bar"><span>${l}</span><div class="track"><div class="fill" style="width:${v.toFixed(0)}%"></div></div><b>${v.toFixed(0)}</b></div>`).join('');
  const btn = $('d-action');
  btn.disabled = false;
  btn.classList.remove('confirm');
  $('d-note').textContent = '';
  if (owned) {
    if (b.id === user.selected) { btn.textContent = '✓ Ausgewählt'; btn.disabled = true; $('d-note').textContent = 'Mit diesem Motorrad fährst du los.'; }
    else btn.textContent = 'Dieses Motorrad fahren';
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
  confirmBuy = false;
  Store.save();
  updateCoins();
  toast(`🎉 Glückwunsch! Die ${b.name} gehört jetzt dir.`, 3000);
  renderDetail(); renderGrid();
});

function selectBike(id) {
  user.selected = id;
  Store.save();
  toast(`${BIKES[id].name} ausgewählt`);
  renderDetail(); renderGrid();
}

function renderStats() {
  const s = user.stats;
  const value = user.owned.reduce((a, id) => a + BIKES[id].price, 0);
  $('stats-view').innerHTML = `
    <div class="stat-grid">
      <div class="spec"><b>${formatCoins(user.coins)}</b><span>Münzen</span></div>
      <div class="spec"><b>${user.owned.length} / 100</b><span>Motorräder</span></div>
      <div class="spec"><b>${(s.distance / 1000).toFixed(1)} km</b><span>Gefahren</span></div>
      <div class="spec"><b>${s.rides}</b><span>Fahrten</span></div>
      <div class="spec"><b>${Math.round(s.topSpeed)} km/h</b><span>Höchstgeschwindigkeit</span></div>
      <div class="spec"><b>${s.bestLap ? formatTime(s.bestLap) : '–'}</b><span>Beste Runde</span></div>
      <div class="spec"><b>${formatCoins(s.earned)}</b><span>Münzen verdient</span></div>
      <div class="spec"><b>${formatCoins(value)}</b><span>Wert der Garage</span></div>
    </div>
    <div class="progress"><span style="font-size:13px;color:var(--muted)">Sammlung: ${user.owned.length}%</span><div class="track"><div class="fill" style="width:${user.owned.length}%"></div></div></div>
    <div class="howto">
      <b>So verdienst du Münzen</b><br>
      🪙 Münzen auf der Strecke: <b>+10</b><br>
      🏁 Runde fahren: <b>+150</b>, neue Bestzeit: <b>+250 extra</b><br>
      🛣️ Alle 100 m: <b>+2</b> · über 150 km/h: <b>+1/s</b> (über 250: +2/s)<br>
      🤸 Wheelie (Shift + Gas): <b>+3/s</b><br>
      📅 Täglicher Login-Bonus: <b>+500</b><br><br>
      <b>Steuerung</b><br>
      W/↑ Gas · S/↓ Bremse (im Stand: rückwärts) · A/D bzw. ←/→ Lenken<br>
      Leertaste Hinterradbremse · Shift Wheelie · C Kamera · R zurück auf die Strecke · M Ton · Esc Pause<br>
      Gamepad wird auch unterstützt (RT Gas, LT Bremse, linker Stick Lenken).
    </div>`;
}

// ---------- Admin-Panel ----------
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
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
$('admin-unlock').addEventListener('click', () => { user.owned = BIKES.map((b) => b.id); adminChanged(); toast('Alle 100 Motorräder freigeschaltet 🏍️'); });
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
$('go').addEventListener('click', startRide);

function applyQuality(q) {
  const pr = q === 'high' ? Math.min(devicePixelRatio, 2) : q === 'medium' ? Math.min(devicePixelRatio, 1.25) : Math.min(devicePixelRatio, 0.85);
  renderer.setPixelRatio(pr);
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = q !== 'low';
}

function startRide() {
  $('loading-text').textContent = 'Strecke wird aufgebaut …';
  show('loading');
  setTimeout(() => {
    const spec = BIKES[user.selected];
    applyQuality(user.settings.quality);
    showroom.active = false;
    ride = new Ride(renderer, spec, { ...user.settings, coinMult: Store.config().coinMult, bestLap: user.stats.bestLap ?? Infinity }, {
      onCoins: (n) => { user.coins += n; user.stats.earned += n; saveSoon(); },
      onBestLap: (t) => { if (!user.stats.bestLap || t < user.stats.bestLap) user.stats.bestLap = t; saveSoon(); },
      onSetting: (k, v) => { user.settings[k] = v; saveSoon(); },
      onPause: () => togglePause(),
    });
    // Shader vorkompilieren
    ride.update(0.016);
    renderer.compile(ride.scene, ride.camera);
    mode = 'ride';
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
$('p-resume').addEventListener('click', () => togglePause(false));
$('p-camera').addEventListener('click', () => ride?.cycleCamera());
$('p-mute').addEventListener('click', () => ride?.toggleMute());
$('p-lobby').addEventListener('click', endRide);

function endRide() {
  if (!ride) return;
  const sum = ride.summary();
  const s = user.stats;
  s.distance += sum.distance; s.rides++; s.topSpeed = Math.max(s.topSpeed, sum.topSpeed);
  Store.save();
  ride.dispose();
  ride = null;
  show('pause', false); show('hud', false);
  $('sum-coins').textContent = `+${formatCoins(sum.earned)} 🪙`;
  $('sum-grid').innerHTML = [
    [(sum.distance / 1000).toFixed(2) + ' km', 'Strecke'], [sum.laps, 'Runden'],
    [Math.round(sum.topSpeed) + ' km/h', 'Topspeed'], [isFinite(sum.best) ? formatTime(sum.best) : '–', 'Bestzeit'],
  ].map(([v, l]) => `<div class="spec"><b>${v}</b><span>${l}</span></div>`).join('');
  show('summary');
  enterLobby(user);
  showroom.active = true;
}
$('sum-ok').addEventListener('click', () => show('summary', false));

// ---------- Schleife ----------
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (mode === 'ride' && ride) { ride.update(dt); ride.render(); }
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
window.motoDebug = { showroom, BIKES, get ride() { return ride; } };
showroom.resize(innerWidth, innerHeight);
const resumed = Store.resume();
if (resumed) {
  enterLobby(resumed.user);
  if (resumed.bonus) toast(`Tagesbonus: +${resumed.bonus} 🪙`, 3000);
} else showLogin();
requestAnimationFrame(loop);
setTimeout(() => show('loading', false), 300);
