// =============================================================
//  Inselstadt Online – Hauptprogramm
// =============================================================
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Environment, DAY_LENGTH } from './env.js';
import { buildCity } from './city.js';
import { buildNature } from './nature.js';
import { buildInteriors } from './interiors.js';
import { Human, VEHICLES, DEFAULT_OUTFIT, SKINS, HAIRS, makeIceCream } from './models.js';
import { Vehicle, worldVehicleSpawns, SHOP_SPAWN } from './vehicles.js';
import { NPCManager, randomOutfit } from './npcs.js';
import { Audio } from './audio.js';
import { setAnisotropy } from './textures.js';
import {
  heightAt, groundHeight, floorAt, resolveCircle, collidersNear, specials, special, houses, treasures, landmarks,
  SPAWN, CITY_H, SEA_LEVEL, blocks, ROADS_X, ROADS_Z, ROAD_W, MOUNTAIN_ROAD, buildings, WORLD_HALF, isInCity,
} from './layout.js';

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const fmt = (n) => '€ ' + Math.round(n).toLocaleString('de-DE');

// ------------------------------------------------------------
//  Speicherstand
// ------------------------------------------------------------
const SAVE_KEY = 'inselstadt_save_v1';
const save = Object.assign(
  { name: '', money: 5000, vehicles: [], houses: [], outfit: { ...DEFAULT_OUTFIT }, treasures: [], spawnHouse: null, quality: 'high', server: '', arrests: 0, lastBankRob: 0 },
  (() => {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    } catch {
      return {};
    }
  })(),
);
const persist = () => {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {}
};

// ------------------------------------------------------------
//  Grafik-Qualität
// ------------------------------------------------------------
const DPR = window.devicePixelRatio || 1;
const QUALITY = {
  low: { pr: Math.min(DPR, 1) * 0.75, shadows: 0, terrainSeg: 240, waterSeg: 60, trees: 0.3, peds: 14, traffic: 8, bloom: false },
  medium: { pr: Math.min(DPR, 1), shadows: 1024, terrainSeg: 340, waterSeg: 100, trees: 0.55, peds: 24, traffic: 12, bloom: true },
  high: { pr: Math.min(DPR, 1.5), shadows: 2048, terrainSeg: 440, waterSeg: 150, trees: 0.9, peds: 34, traffic: 16, bloom: true },
  ultra: { pr: Math.min(DPR, 2), shadows: 4096, terrainSeg: 540, waterSeg: 200, trees: 1.3, peds: 48, traffic: 22, bloom: true },
};
const quality = QUALITY[save.quality] || QUALITY.high;

// ------------------------------------------------------------
//  Globale Spielwelt
// ------------------------------------------------------------
const G = {
  vehicles: new Map(), // geteilte Fahrzeuge (Welt + Spieler)
  extraVehicles: [], // lokale (Polizei-KI)
  wanted: 0,
  boost: 0,
  online: false,
  myId: 0,
  room: null,
  remotes: new Map(),
  mission: null,
  onDuty: false,
  interior: null, // {key, R}
  started: false,
};

async function progress(p, text) {
  $('loadbar').style.width = p + '%';
  $('loadtext').textContent = text;
  await sleep(20);
}

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(quality.pr);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.6;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = quality.shadows > 0;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('game').appendChild(renderer.domElement);
setAnisotropy(Math.min(8, renderer.capabilities.getMaxAnisotropy()));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.2, 12000);
G.scene = scene;
G.camera = camera;
G.renderer = renderer;
G.audio = new Audio();

let composer = null, bloom = null;
function setupComposer() {
  if (!quality.bloom) return;
  const rt = new THREE.WebGLRenderTarget(innerWidth * quality.pr, innerHeight * quality.pr, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.3, 0.5, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer && composer.setSize(innerWidth, innerHeight);
});

// ------------------------------------------------------------
//  Spieler
// ------------------------------------------------------------
const player = {
  human: null,
  pos: new THREE.Vector3(SPAWN.x, CITY_H + 0.15, SPAWN.z),
  vy: 0,
  ry: SPAWN.ry,
  speed: 0,
  grounded: true,
  swimming: false,
  flying: false,
  vehicle: null,
  outsidePos: null,
};
G.player = player;

G.vehicleList = () => {
  const out = [];
  for (const v of G.vehicles.values()) out.push(v);
  if (G.npc) {
    for (const t of G.npc.traffic) out.push(t.v);
    for (const p of G.npc.police) out.push(p.v);
  }
  return out;
};
G.removeLocalVehicle = (v) => {
  const i = G.extraVehicles.indexOf(v);
  if (i >= 0) G.extraVehicles.splice(i, 1);
};

// ------------------------------------------------------------
//  Kamera
// ------------------------------------------------------------
const cam = { yaw: Math.PI, pitch: 0.25, dist: 5, lastMouse: 0, menuAngle: 0 };

// ------------------------------------------------------------
//  Eingabe
// ------------------------------------------------------------
const keys = {};
let chatOpen = false;
function uiBlocking() {
  return chatOpen || !$('panel').classList.contains('hidden') || !$('bigmap').classList.contains('hidden') || !G.started;
}
addEventListener('keydown', (e) => {
  if (!G.started) return;
  if (chatOpen) {
    if (e.key === 'Enter') {
      const t = $('chatinput').value.trim();
      if (t) {
        if (G.online) net.send({ t: 'chat', text: t });
        else addChat(save.name, t);
      }
      closeChat();
    } else if (e.key === 'Escape') closeChat();
    return;
  }
  if (e.code === 'Escape') {
    closePanel();
    $('bigmap').classList.add('hidden');
    return;
  }
  if (e.code === 'Tab') {
    e.preventDefault();
    $('players').classList.remove('hidden');
    renderPlayerList();
    return;
  }
  if (e.code === 'F1') {
    e.preventDefault();
    showHelp();
    return;
  }
  if (!$('panel').classList.contains('hidden')) return;
  if (e.code === 'KeyM') {
    $('bigmap').classList.toggle('hidden');
    drawBigMap();
    return;
  }
  if (!$('bigmap').classList.contains('hidden')) return;
  keys[e.code] = true;
  G.audio.resume();
  if (e.repeat) return;
  switch (e.code) {
    case 'KeyT':
    case 'Enter':
      e.preventDefault();
      openChat();
      break;
    case 'KeyF':
      toggleVehicle();
      break;
    case 'KeyE':
      interact();
      break;
    case 'KeyV':
      if (!player.vehicle && !G.interior) {
        player.flying = !player.flying;
        notify(player.flying ? '🦸 Flugmodus AN – Leertaste hoch, C runter, Shift schnell' : 'Flugmodus AUS');
      }
      break;
    case 'KeyP':
      openPhone();
      break;
    case 'KeyH':
      G.audio.horn();
      break;
    case 'KeyL':
      if (player.vehicle && player.vehicle.police) player.vehicle.sirenOn = !player.vehicle.sirenOn;
      break;
  }
});
addEventListener('keyup', (e) => {
  keys[e.code] = false;
  if (e.code === 'Tab') $('players').classList.add('hidden');
});
addEventListener('blur', () => {
  for (const k in keys) keys[k] = false;
});
renderer.domElement.addEventListener('click', () => {
  if (G.started && !uiBlocking()) {
    try {
      const r = renderer.domElement.requestPointerLock();
      if (r && r.catch) r.catch(() => {});
    } catch {}
  }
  G.audio.resume();
});
document.addEventListener('pointerlockchange', () => {
  $('clickhint').classList.toggle('hidden', !!document.pointerLockElement || !G.started);
});
addEventListener('mousemove', (e) => {
  // ohne Mausfang: mit gedrückter Maustaste ziehen
  if (document.pointerLockElement !== renderer.domElement && !(G.started && (e.buttons & 1) && e.target === renderer.domElement)) return;
  cam.yaw -= e.movementX * 0.0025;
  cam.pitch = Math.max(-0.9, Math.min(1.35, cam.pitch + e.movementY * 0.0025));
  cam.lastMouse = performance.now();
});
addEventListener('wheel', (e) => {
  if (!G.started) return;
  cam.zoom = Math.max(0.5, Math.min(3, (cam.zoom || 1) * (e.deltaY > 0 ? 1.1 : 0.9)));
});

function openChat() {
  chatOpen = true;
  $('chatinput').classList.remove('hidden');
  $('chatinput').focus();
  document.exitPointerLock();
  for (const k in keys) keys[k] = false;
}
function closeChat() {
  chatOpen = false;
  $('chatinput').value = '';
  $('chatinput').classList.add('hidden');
  $('chatinput').blur();
}

// ------------------------------------------------------------
//  UI-Helfer
// ------------------------------------------------------------
function notify(text, type = '') {
  const d = document.createElement('div');
  d.className = 'note ' + type;
  d.textContent = text;
  $('notes').appendChild(d);
  setTimeout(() => d.remove(), 4500);
  while ($('notes').children.length > 4) $('notes').firstChild.remove();
}
G.notify = notify;
function addChat(name, text, sys = false) {
  const d = document.createElement('div');
  if (sys) {
    d.className = 'sys';
    d.textContent = text;
  } else {
    const b = document.createElement('b');
    b.textContent = name + ': ';
    d.appendChild(b);
    d.appendChild(document.createTextNode(text));
  }
  $('chatlog').appendChild(d);
  while ($('chatlog').children.length > 9) $('chatlog').firstChild.remove();
}
function flash(color) {
  const f = $('flash');
  f.style.background = color;
  f.style.transition = 'none';
  f.style.opacity = 0.5;
  requestAnimationFrame(() => {
    f.style.transition = 'opacity .8s';
    f.style.opacity = 0;
  });
}
function addMoney(n, why) {
  save.money = Math.max(0, save.money + n);
  persist();
  if (n > 0) {
    G.audio.cash();
    notify(`+${fmt(n)}  ${why || ''}`, 'good');
  } else if (n < 0) notify(`${fmt(n)}  ${why || ''}`, 'bad');
}
function addWanted(n, why) {
  if (G.onDuty && n > 0 && why !== 'force') return; // Polizisten im Dienst werden nicht gesucht
  const before = G.wanted;
  G.wanted = Math.max(0, Math.min(5, G.wanted + n));
  G.wantedCalm = 0;
  if (G.wanted > before) {
    notify(`🚨 Fahndungslevel ${'★'.repeat(G.wanted)}${why && why !== 'force' ? ' – ' + why : ''}`, 'bad');
    flash('#ff000044');
  }
}
G.addWanted = addWanted;

// Panel / Menüs
function openPanel(title, build) {
  document.exitPointerLock();
  for (const k in keys) keys[k] = false;
  $('panel-title').textContent = title;
  const body = $('panel-body');
  body.innerHTML = '';
  build(body);
  $('panel').classList.remove('hidden');
  G.audio.ui();
}
function closePanel() {
  $('panel').classList.add('hidden');
}
$('panel-close').onclick = closePanel;
function itemRow(body, title, sub, price, btnText, onClick, disabled = false) {
  const d = document.createElement('div');
  d.className = 'item';
  d.innerHTML = `<div class="t"></div><div class="p"></div>`;
  d.querySelector('.t').textContent = title;
  if (sub) {
    const s = document.createElement('small');
    s.textContent = sub;
    d.querySelector('.t').appendChild(s);
  }
  d.querySelector('.p').textContent = price === null ? '' : typeof price === 'number' ? fmt(price) : price;
  const b = document.createElement('button');
  b.textContent = btnText;
  b.disabled = disabled;
  b.onclick = () => {
    G.audio.ui();
    onClick(b);
  };
  d.appendChild(b);
  body.appendChild(d);
  return d;
}
function swatches(body, colors, current, onPick) {
  const w = document.createElement('div');
  w.className = 'colors';
  for (const c of colors) {
    const s = document.createElement('div');
    s.className = 'swatch' + (c === current ? ' sel' : '');
    s.style.background = '#' + c.toString(16).padStart(6, '0');
    s.onclick = () => {
      w.querySelectorAll('.swatch').forEach((x) => x.classList.remove('sel'));
      s.classList.add('sel');
      onPick(c);
    };
    w.appendChild(s);
  }
  body.appendChild(w);
}
function heading(body, text) {
  const h = document.createElement('h3');
  h.textContent = text;
  h.style.margin = '14px 0 6px';
  body.appendChild(h);
}
function para(body, text) {
  const p = document.createElement('p');
  p.textContent = text;
  p.style.opacity = 0.85;
  body.appendChild(p);
}

function showHelp() {
  openPanel('Hilfe & Steuerung', (b) => {
    for (const t of [
      'WASD – laufen / fahren • Maus – umsehen • Mausrad – Zoom',
      'Shift – rennen (im Heli: sinken) • Leertaste – springen / Handbremse / Heli steigen',
      'F – in Fahrzeug einsteigen (oder klauen!) / aussteigen',
      'E – Türen, Shops, Schatztruhen, Festnahmen, Taschendiebstahl',
      'V – Superhelden-Flugmodus • C – im Flug sinken',
      'M – Karte • P – Handy (Garage, Haus, Job) • T – Chat • Tab – Spielerliste',
      'Jobs: In der Polizeiwache Dienst antreten, Einsätze erledigen, Geld verdienen.',
      'Mit dem Geld: Autos im Autohaus, Boote im Bootshop, Helikopter am Heliport, Häuser in der Villenstraße (Osten) kaufen.',
      'Erkunde die Insel: 14 versteckte Schatztruhen, Gipfelkreuz, Leuchtturm, Aussichtspunkt!',
    ])
      para(b, t);
  });
}

// ------------------------------------------------------------
//  Netzwerk
// ------------------------------------------------------------
const net = {
  ws: null,
  pending: new Map(),
  send(m) {
    if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(m));
  },
  connect(url, hello) {
    return new Promise((resolve, reject) => {
      let ws;
      try {
        ws = new WebSocket(url);
      } catch (e) {
        reject(new Error('Ungültige Serveradresse'));
        return;
      }
      this.ws = ws;
      const to = setTimeout(() => {
        reject(new Error('Server antwortet nicht'));
        ws.close();
      }, 7000);
      ws.onopen = () => ws.send(JSON.stringify({ t: 'hello', ...hello }));
      ws.onerror = () => {
        clearTimeout(to);
        reject(new Error('Keine Verbindung zum Server'));
      };
      ws.onmessage = (ev) => {
        const m = JSON.parse(ev.data);
        if (m.t === 'welcome') {
          clearTimeout(to);
          resolve(m);
        } else if (m.t === 'error' && !G.online) {
          clearTimeout(to);
          reject(new Error(m.msg));
        } else onNet(m);
      };
      ws.onclose = () => {
        if (G.online) {
          G.online = false;
          notify('⚠️ Verbindung zum Server verloren – du spielst jetzt offline.', 'bad');
          for (const r of G.remotes.values()) removeRemote(r.id);
        }
      };
    });
  },
  request(id, msg) {
    return new Promise((res) => {
      this.pending.set(id, res);
      this.send(msg);
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          res(null);
        }
      }, 4000);
    });
  },
};

function defaultServerUrl() {
  if (save.server) return save.server;
  if (location.protocol === 'file:') return 'ws://localhost:3000';
  return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host;
}

function onNet(m) {
  switch (m.t) {
    case 'join':
      addRemote(m.id, m.name, m.outfit);
      break;
    case 'leave':
      removeRemote(m.id);
      break;
    case 'outfit': {
      const r = G.remotes.get(m.id);
      if (r) r.human.setOutfit(m.outfit);
      break;
    }
    case 'chat':
      addChat(m.name, m.text);
      break;
    case 'sys':
      addChat('', m.msg, true);
      break;
    case 'states':
      for (const [id, s] of m.s) if (id !== G.myId) updateRemote(id, s);
      break;
    case 'vehSpawn':
      applyServerVehicle(m.v);
      break;
    case 'vehDriver': {
      const v = G.vehicles.get(m.id);
      if (v) v.remoteDriver = m.driver;
      break;
    }
    case 'vehUpdate': {
      applyServerVehicle(m.v);
      const v = G.vehicles.get(m.v.id);
      if (v) {
        v.remoteDriver = null;
        v.target = null;
      }
      break;
    }
    case 'vehRemove': {
      const v = G.vehicles.get(m.id);
      if (v && v !== player.vehicle) {
        v.remove();
        G.vehicles.delete(m.id);
      }
      break;
    }
    case 'vehEnterResult': {
      const res = net.pending.get('veh' + m.id);
      if (res) {
        net.pending.delete('veh' + m.id);
        res(m.ok);
      }
      break;
    }
    case 'house':
      G.city.setHouseOwner(m.id, m.owner, m.owner === save.name);
      break;
    case 'houseResult': {
      const res = net.pending.get('house' + m.id);
      if (res) {
        net.pending.delete('house' + m.id);
        res(m);
      }
      break;
    }
    case 'arrested':
      if (G.wanted > 0) {
        const stars = G.wanted;
        busted(`Festgenommen von ${m.by}!`);
        net.send({ t: 'arrestOk', cop: m.byId, stars });
      }
      break;
    case 'arrestReward':
      addMoney(800 * m.stars, `Festnahme: ${m.name}`);
      save.arrests++;
      persist();
      break;
  }
}

function applyServerVehicle(sv) {
  let v = G.vehicles.get(sv.id);
  if (!v) {
    v = new Vehicle(G, sv.id, sv.type, sv.color, sv.x, sv.y, sv.z, sv.ry, { owner: sv.owner, registered: true });
    G.vehicles.set(sv.id, v);
  } else if (v !== player.vehicle) {
    v.pos.set(sv.x, sv.y, sv.z);
    v.heading = sv.ry;
    v.speed = 0;
    v.vel.set(0, 0, 0);
  }
  v.registered = true;
  v.owner = sv.owner;
  v.remoteDriver = sv.driver && sv.driver !== G.myId ? sv.driver : null;
}

// ------------------------------------------------------------
//  Andere Spieler
// ------------------------------------------------------------
function addRemote(id, name, outfit) {
  if (G.remotes.has(id)) return G.remotes.get(id);
  const human = new Human(outfit || DEFAULT_OUTFIT);
  const label = document.createElement('div');
  label.className = 'label';
  $('labels').appendChild(label);
  const r = { id, name: name || 'Spieler', human, label, pos: new THREE.Vector3(), ry: 0, target: null, vid: null, interior: null, wanted: 0, cop: 0, speed: 0, pose: 'walk' };
  scene.add(human.root);
  G.remotes.set(id, r);
  return r;
}
function removeRemote(id) {
  const r = G.remotes.get(id);
  if (!r) return;
  r.human.root.removeFromParent();
  r.label.remove();
  if (r.vid) {
    const v = G.vehicles.get(r.vid);
    if (v && v.remoteDriver === id) v.remoteDriver = null;
  }
  G.remotes.delete(id);
}
function updateRemote(id, s) {
  const r = G.remotes.get(id) || addRemote(id, 'Spieler ' + id);
  if (s.n && s.n !== r.name) r.name = s.n;
  r.target = s;
  r.wanted = s.w || 0;
  r.cop = s.c || 0;
  r.interior = s.i || null;
  r.pose = s.a || 'walk';
  r.speed = s.s || 0;
  if (r.vid !== (s.v || null)) {
    const old = r.vid && G.vehicles.get(r.vid);
    if (old && old.remoteDriver === id) old.remoteDriver = null;
    r.vid = s.v || null;
  }
  if (r.vid) {
    const v = G.vehicles.get(r.vid);
    if (v && v !== player.vehicle) {
      v.remoteDriver = id;
      v.setTarget(s.p[0], s.p[1], s.p[2], s.r, s.s);
      v.sirenOn = !!s.sr;
    }
  }
}
const _seat = new THREE.Vector3();
const _proj = new THREE.Vector3();
function updateRemotes(dt) {
  const myKey = G.interior ? G.interior.key : null;
  for (const r of G.remotes.values()) {
    const s = r.target;
    if (!s) {
      r.human.root.visible = false;
      r.label.style.display = 'none';
      continue;
    }
    const sameSpace = (r.interior || null) === myKey;
    const v = r.vid && G.vehicles.get(r.vid);
    const wantParent = sameSpace ? (r.interior ? G.interior.R.scene : scene) : null;
    if (v && !r.interior) {
      if (r.human.root.parent !== v.mesh) {
        v.mesh.add(r.human.root);
      }
      const se = v.def.seat;
      r.human.root.position.set(se[0], se[1] - (v.kind === 'car' ? 0.5 : 0), se[2]);
      r.human.root.rotation.set(0, 0, 0);
      r.human.animate(dt, 0, v.def.pose);
      r.human.root.visible = true;
      r.pos.copy(v.pos);
    } else {
      if (r.human.root.parent !== wantParent) {
        r.human.root.removeFromParent();
        if (wantParent) wantParent.add(r.human.root);
      }
      const k = Math.min(1, dt * 10);
      if (r.pos.distanceTo(_seat.set(s.p[0], s.p[1], s.p[2])) > 20) r.pos.copy(_seat);
      r.pos.lerp(_seat.set(s.p[0], s.p[1], s.p[2]), k);
      r.ry += wrapA(s.r - r.ry) * k;
      r.human.root.position.copy(r.pos);
      r.human.root.rotation.y = r.ry;
      r.human.animate(dt, r.speed, r.pose, s.g !== 0);
    }
    // Namensschild
    if (!sameSpace) {
      r.label.style.display = 'none';
      continue;
    }
    _proj.copy(r.pos);
    _proj.y += 2.2;
    const d = _proj.distanceTo(camera.position);
    _proj.project(camera);
    if (_proj.z < 1 && d < 150) {
      r.label.style.display = 'block';
      r.label.style.left = ((_proj.x + 1) / 2) * innerWidth + 'px';
      r.label.style.top = ((1 - _proj.y) / 2) * innerHeight + 'px';
      r.label.className = 'label' + (r.cop ? ' cop' : '');
      r.label.innerHTML = '';
      r.label.appendChild(document.createTextNode((r.cop ? '👮 ' : '') + r.name));
      if (r.wanted) {
        const st = document.createElement('div');
        st.className = 'stars';
        st.textContent = '★'.repeat(r.wanted);
        r.label.appendChild(st);
      }
    } else r.label.style.display = 'none';
  }
}

function renderPlayerList() {
  const p = $('players');
  p.innerHTML = '';
  const h = document.createElement('h3');
  h.style.margin = '0 0 8px';
  h.textContent = G.online ? `Server ${G.room}${G.isPublic ? ' (öffentlich)' : ' (privat – Code teilen!)'}` : 'Offline';
  p.appendChild(h);
  const me = document.createElement('div');
  me.textContent = `⭐ ${save.name} (du)${G.onDuty ? ' 👮' : ''}`;
  p.appendChild(me);
  for (const r of G.remotes.values()) {
    const d = document.createElement('div');
    d.textContent = `• ${r.name}${r.cop ? ' 👮' : ''}${r.wanted ? ' ' + '★'.repeat(r.wanted) : ''}`;
    p.appendChild(d);
  }
}

// ------------------------------------------------------------
//  Fahrzeuge: Einsteigen / Klauen / Aussteigen
// ------------------------------------------------------------
let spawnCounter = 0;
function nearestVehicle(maxD = 4) {
  let best = null, bd = 1e9;
  for (const v of G.vehicleList()) {
    if (v.remoteDriver) continue;
    const d = v.pos.distanceTo(player.pos) - v.def.radius;
    if (d < maxD && d < bd) {
      bd = d;
      best = v;
    }
  }
  return best;
}

function witnesses() {
  let n = 0;
  for (const p of G.npc.peds) if (p.human.root.visible && p.pos.distanceTo(player.pos) < 35) n++;
  return n;
}

async function toggleVehicle() {
  if (G.interior) return;
  if (player.vehicle) return exitVehicle();
  let v = nearestVehicle();
  if (!v) return;
  let stolen = false, why = '';
  // KI-Verkehr klauen
  if (v.npc) {
    const wasCop = G.npc.isPoliceUnit(v);
    if (wasCop) {
      const c = G.npc.police.find((p) => p.v === v);
      c.officer.root.removeFromParent();
      G.npc.police.splice(G.npc.police.indexOf(c), 1);
      v.npc = false;
      why = 'Streifenwagen geklaut';
      addWanted(2, why);
    } else {
      G.npc.releaseTraffic(v);
      why = 'Auto geklaut (Carjacking)';
      addWanted(1, why);
    }
    // in geteiltes Fahrzeug umwandeln
    v.id = 'p' + (G.myId || 0) + '_' + Date.now().toString(36) + '_' + spawnCounter++;
    G.vehicles.set(v.id, v);
    registerVehicle(v);
    stolen = true;
  } else {
    if (G.online) {
      if (!v.registered) registerVehicle(v);
      const ok = await net.request('veh' + v.id, { t: 'vehEnter', id: v.id });
      if (!ok) {
        notify('Jemand anderes fährt dieses Fahrzeug.', 'bad');
        return;
      }
    }
    if (v.owner && v.owner !== save.name) {
      addWanted(1, `Fahrzeug von ${v.owner} geklaut`);
      stolen = true;
    } else if (v.police && !G.onDuty) {
      addWanted(2, 'Streifenwagen geklaut');
      stolen = true;
    } else if (!v.owner && v.kind !== 'scooter' && witnesses() > 0 && Math.random() < 0.6) {
      addWanted(1, 'Fahrzeugdiebstahl beobachtet');
      stolen = true;
    }
  }
  if (G.online && v.npc === false && stolen && v.id.startsWith('p')) net.send({ t: 'vehEnter', id: v.id });
  takeSeat(v);
  if (stolen) notify('🔑 Geklaut: ' + v.def.name);
}

function registerVehicle(v) {
  v.registered = true;
  if (G.online) net.send({ t: 'vehRegister', v: { id: v.id, type: v.type, color: v.color, x: v.pos.x, y: v.pos.y, z: v.pos.z, ry: v.heading, owner: v.owner, police: v.police } });
}

function takeSeat(v) {
  player.vehicle = v;
  player.flying = false;
  v.localDriver = true;
  v.remoteDriver = null;
  v.mesh.add(player.human.root);
  const s = v.def.seat;
  player.human.root.position.set(s[0], s[1] - (v.kind === 'car' ? 0.5 : 0), s[2]);
  player.human.root.rotation.set(0, 0, 0);
  if (v.kind === 'heli') v.vel.set(0, 0, 0);
  cam.yaw = v.heading;
  $('speedo').classList.remove('hidden');
  $('vname').textContent = v.def.name;
}

function exitVehicle(force = false) {
  const v = player.vehicle;
  if (!v) return;
  if (!force && v.kind !== 'heli' && Math.abs(v.speed) > 12) {
    notify('Zu schnell zum Aussteigen!');
    return;
  }
  v.localDriver = false;
  player.vehicle = null;
  scene.add(player.human.root);
  player.human.root.rotation.set(0, 0, 0);
  // links neben dem Fahrzeug
  const f = v.forward;
  const side = v.kind === 'scooter' ? 0.8 : (v.def.wid || 2.4) / 2 + 0.8;
  let x = v.pos.x + f.z * side, z = v.pos.z - f.x * side;
  if (v.kind === 'boat') {
    // nächsten Steg/Ufer suchen, sonst schwimmen
    for (let d = 2; d < 14; d += 1) {
      const tx = v.pos.x + f.z * d, tz = v.pos.z - f.x * d;
      const fl = floorAt(tx, tz, 5);
      if (fl > 0.5) {
        x = tx;
        z = tz;
        break;
      }
    }
  }
  const r = resolveCircle(x, z, v.pos.y, 0.4);
  if (r) [x, z] = r;
  player.pos.set(x, Math.max(v.pos.y, floorAt(x, z, v.pos.y + 1)), z);
  player.vy = 0;
  player.ry = v.heading;
  $('speedo').classList.add('hidden');
  if (G.online && v.registered) net.send({ t: 'vehExit', id: v.id, x: v.pos.x, y: v.pos.y, z: v.pos.z, ry: v.heading });
}

function spawnOwnedVehicle(type, color, near = false) {
  const def = VEHICLES[type];
  // alte Instanz desselben Fahrzeugs entfernen
  for (const [id, v] of G.vehicles) {
    if (v.ownedKey === type + color && v.owner === save.name && v !== player.vehicle) {
      v.remove();
      G.vehicles.delete(id);
      if (G.online) net.send({ t: 'vehRemove', id });
    }
  }
  let sp = SHOP_SPAWN[def.kind]();
  if (near && !G.interior) {
    const f = new THREE.Vector3(Math.sin(cam.yaw), 0, Math.cos(cam.yaw));
    const x = player.pos.x + f.x * 6, z = player.pos.z + f.z * 6;
    const g = groundHeight(x, z);
    const ok = def.kind === 'boat' ? g < -1 : def.kind === 'heli' ? true : g > 0.3;
    if (ok && !resolveCircle(x, z, player.pos.y, 2)) sp = { x, z, ry: cam.yaw };
    else if (def.kind !== 'heli') notify('Hier ist kein Platz – das Fahrzeug steht am Händler.');
  }
  const id = 'p' + (G.myId || 0) + '_' + Date.now().toString(36) + '_' + spawnCounter++;
  const y = def.kind === 'boat' ? SEA_LEVEL : floorAt(sp.x, sp.z, 200);
  const v = new Vehicle(G, id, type, color, sp.x, y, sp.z, sp.ry, { owner: save.name });
  v.ownedKey = type + color;
  G.vehicles.set(id, v);
  registerVehicle(v);
  return v;
}

// ------------------------------------------------------------
//  Interaktion (E)
// ------------------------------------------------------------
function findInteraction() {
  if (G.interior) {
    const R = G.interior.R;
    for (const a of R.actions) if (Math.hypot(player.pos.x - a.x, player.pos.z - a.z) < a.r) return { kind: 'iaction', a, label: a.label };
    return null;
  }
  if (player.vehicle) return null;
  const p = player.pos;
  for (const s of specials) if (Math.hypot(p.x - s.door.x, p.z - s.door.z) < 2.2) return { kind: 'enter', s, label: `${s.name} betreten` };
  for (const h of houses)
    if (Math.hypot(p.x - h.door.x, p.z - h.door.z) < 2.2) {
      if (!h.owner) return { kind: 'buyhouse', h, label: `${h.name} kaufen – ${fmt(h.price)}` };
      if (h.owner === save.name) return { kind: 'enterhouse', h, label: 'Mein Haus betreten' };
      return { kind: 'none', label: `Gehört ${h.owner}` };
    }
  for (const t of treasures)
    if (!save.treasures.includes(t.id) && Math.hypot(p.x - t.x, p.z - t.z) < 2.5) return { kind: 'treasure', t, label: 'Schatztruhe öffnen' };
  const m = G.mission;
  if (m && m.type === 'arrest' && m.criminal && m.criminal.pos.distanceTo(p) < 2.6) return { kind: 'arrestnpc', label: 'Verdächtigen festnehmen' };
  if (G.onDuty)
    for (const r of G.remotes.values())
      if (r.wanted > 0 && !r.vid && !r.interior && r.pos.distanceTo(p) < 3) return { kind: 'arrestplayer', r, label: `${r.name} festnehmen` };
  for (const ped of G.npc.peds)
    if (ped.state !== 'down' && ped.human.root.visible && ped.pos.distanceTo(p) < 1.8) return { kind: 'pickpocket', ped, label: 'Taschendiebstahl' };
  return null;
}

async function interact() {
  const it = findInteraction();
  if (!it) return;
  switch (it.kind) {
    case 'enter':
      enterInterior(it.s.id, it.s.id);
      break;
    case 'enterhouse':
      enterInterior('house', 'house:' + it.h.id, it.h);
      break;
    case 'buyhouse':
      openPanel(it.h.name, (b) => {
        para(b, `Ein ${it.h.w > 15 ? 'großzügige Villa' : 'gemütliches Haus'} in der Villenstraße. Als Besitzer kannst du hier spawnen und dich zuhause einrichten.`);
        itemRow(b, it.h.name, 'Eigentum für immer', it.h.price, 'Kaufen', async () => {
          if (save.money < it.h.price) return notify('Nicht genug Geld!', 'bad');
          if (G.online) {
            const res = await net.request('house' + it.h.id, { t: 'buyHouse', id: it.h.id });
            if (!res || !res.ok) return notify('Das Haus wurde gerade von jemand anderem gekauft.', 'bad');
          }
          addMoney(-it.h.price, it.h.name);
          save.houses.push(it.h.id);
          save.spawnHouse = it.h.id;
          persist();
          G.city.setHouseOwner(it.h.id, save.name, true);
          notify('🏠 Glückwunsch zum neuen Zuhause!', 'good');
          closePanel();
        }, save.money < it.h.price);
      });
      break;
    case 'treasure':
      save.treasures.push(it.t.id);
      persist();
      G.city.chestObjs[it.t.id].visible = false;
      addMoney(it.t.value, `💰 Schatz gefunden! (${save.treasures.length}/${treasures.length})`);
      flash('#ffd54f55');
      break;
    case 'arrestnpc':
      completeMission();
      break;
    case 'arrestplayer':
      net.send({ t: 'arrest', target: it.r.id });
      notify(`Festnahme von ${it.r.name} …`);
      break;
    case 'pickpocket': {
      const ped = it.ped;
      if (ped.robbed) {
        notify('Die Person hat nichts mehr.');
        break;
      }
      ped.robbed = true;
      addMoney(ped.money, 'Taschendiebstahl');
      ped.flee(player.pos, 6);
      if (Math.random() < 0.4) addWanted(1, 'Taschendieb!');
      break;
    }
    case 'iaction':
      interiorAction(it.a);
      break;
  }
}

// ------------------------------------------------------------
//  Innenräume
// ------------------------------------------------------------
function enterInterior(id, key, house) {
  const R = G.interiors[id];
  if (!R) return;
  if (G.wanted >= 3 && id === 'police') return notify('Mit so vielen Sternen gehst du besser nicht zur Polizei…', 'bad');
  player.outsidePos = { x: player.pos.x, y: player.pos.y, z: player.pos.z, ry: player.ry, house };
  G.interior = { id, key, R };
  R.scene.add(player.human.root);
  player.pos.set(R.spawn.x, 0, R.spawn.z);
  player.ry = R.spawn.ry;
  player.flying = false;
  cam.yaw = Math.PI;
  cam.pitch = 0.3;
  for (const t of G.npc.traffic) t.v.mesh.visible = false;
  flash('#000000aa');
}
function leaveInterior() {
  const o = player.outsidePos;
  G.interior = null;
  scene.add(player.human.root);
  player.pos.set(o.x, o.y, o.z);
  player.ry = o.ry;
  cam.yaw = o.ry;
  flash('#000000aa');
}

function interiorAction(a) {
  switch (a.action) {
    case 'exit':
      leaveInterior();
      break;
    case 'eisdiele':
      openPanel('🍦 Eisdiele Venezia', (b) => {
        const flavors = [['Vanille', 0xfff1c9], ['Schokolade', 0x8b4a2b], ['Erdbeere', 0xff6f91], ['Pistazie', 0x9be37b], ['Mango', 0xffd54f], ['Blaubeere', 0xb39ddb], ['Schlumpfeis', 0x4fc3f7], ['Melone', 0xff8a65]];
        para(b, 'Ein Eis gibt dir 90 Sekunden lang einen Energie-Boost (schneller rennen & fahren)!');
        for (const [n, c] of flavors)
          itemRow(b, n, '1 Kugel in der Waffel', 2.5, 'Kaufen', () => {
            if (save.money < 2.5) return notify('Nicht genug Geld!', 'bad');
            addMoney(-2.5, 'Eis ' + n);
            player.human.hold(makeIceCream(c));
            G.boost = 90;
            closePanel();
          });
        heading(b, 'Job');
        itemRow(b, 'Eis-Lieferant', 'Liefere Eis schnell zu Kunden in der Stadt', 'bis 600 €', 'Starten', () => {
          closePanel();
          startMission('delivery');
        });
      });
      break;
    case 'autohaus':
    case 'bootshop':
    case 'heliport': {
      const kinds = a.action === 'autohaus' ? ['car', 'scooter'] : a.action === 'bootshop' ? ['boat'] : ['heli'];
      const titles = { autohaus: '🚗 Autohaus Premium', bootshop: '🚤 Bootshop', heliport: '🚁 Heliport' };
      openPanel(titles[a.action], (b) => {
        let color = 0xc0392b;
        para(b, 'Wähle eine Lackfarbe:');
        swatches(b, [0xc0392b, 0x111111, 0xf5f5f5, 0x1e88e5, 0x00c853, 0xffd400, 0xff6d00, 0x8e24aa, 0x607d8b, 0xff4081, 0x00bcd4, 0x795548], color, (c) => (color = c));
        for (const [type, def] of Object.entries(VEHICLES)) {
          if (!kinds.includes(def.kind) || !def.price || def.police) continue;
          const owned = save.vehicles.some((x) => x.type === type);
          itemRow(b, def.name, `Spitze ${Math.round(def.speed * 3.6)} km/h${owned ? ' • bereits in deiner Garage' : ''}`, def.price, 'Kaufen', () => {
            if (save.money < def.price) return notify('Nicht genug Geld! Verdiene Geld mit Jobs.', 'bad');
            addMoney(-def.price, def.name);
            save.vehicles.push({ type, color });
            persist();
            spawnOwnedVehicle(type, color);
            notify(`🔑 ${def.name} gekauft! Es steht draußen bereit (und ist über das Handy [P] rufbar).`, 'good');
            closePanel();
          });
        }
      });
      break;
    }
    case 'mode':
      openPanel('👕 Mode & Style', (b) => {
        const o = { ...save.outfit };
        const apply = () => {
          player.human.setOutfit(o);
        };
        const parts = [
          ['Oberteil', 'shirt', [0x2f6fd6, 0xd32f2f, 0x388e3c, 0xfbc02d, 0x7b1fa2, 0x111111, 0xffffff, 0xff7043, 0x00acc1, 0xec407a]],
          ['Hose', 'pants', [0x2b2b3a, 0x1f2a44, 0x5d4037, 0x9e9e9e, 0x3e4a3d, 0xd7ccc8, 0x111111, 0x0d47a1]],
          ['Schuhe', 'shoes', [0x222222, 0xffffff, 0x6d4c41, 0xd32f2f, 0x1e88e5]],
          ['Haare', 'hair', HAIRS],
          ['Hautfarbe', 'skin', SKINS],
        ];
        for (const [label, key, cols] of parts) {
          heading(b, label);
          swatches(b, cols, o[key], (c) => {
            o[key] = c;
            apply();
          });
        }
        heading(b, 'Kopfbedeckung');
        const row = document.createElement('div');
        row.className = 'row';
        for (const [n, v] of [['Keine', 'none'], ['Cap', 'cap'], ['Zylinder', 'top'], ['Krone (5.000 €)', 'crown']]) {
          const bt = document.createElement('button');
          bt.textContent = n;
          bt.onclick = () => {
            o.hat = v;
            apply();
          };
          row.appendChild(bt);
        }
        b.appendChild(row);
        heading(b, ' ');
        itemRow(b, 'Outfit kaufen', 'Neues Outfit übernehmen', o.hat === 'crown' && save.outfit.hat !== 'crown' ? 5000 : 150, 'Kaufen', () => {
          const cost = o.hat === 'crown' && save.outfit.hat !== 'crown' ? 5000 : 150;
          if (save.money < cost) return notify('Nicht genug Geld!', 'bad');
          addMoney(-cost, 'Neues Outfit');
          save.outfit = { ...o };
          persist();
          if (G.online) net.send({ t: 'outfit', outfit: save.outfit });
          closePanel();
        });
        $('panel-close').onclick = () => {
          player.human.setOutfit(G.onDuty ? copOutfit() : save.outfit);
          closePanel();
          $('panel-close').onclick = closePanel;
        };
      });
      break;
    case 'police':
      openPanel('👮 Polizeiwache – Einsatzzentrale', (b) => {
        if (G.wanted > 0) {
          para(b, '„Du wirst selbst gesucht! Verschwinde, bevor ich dich festnehme!"');
          return;
        }
        if (!G.onDuty) {
          para(b, '„Willkommen! Wir suchen Verstärkung. Tritt deinen Dienst an, dann bekommst du Uniform, Streifenwagen und Einsätze."');
          itemRow(b, 'Dienst antreten', 'Uniform + Streifenwagen vor der Wache', 'Job', 'Los', () => {
            G.onDuty = true;
            player.human.setOutfit(copOutfit());
            if (G.online) net.send({ t: 'outfit', outfit: copOutfit() });
            const pol = special('police');
            const id = 'p' + (G.myId || 0) + '_cop' + spawnCounter++;
            const v = new Vehicle(G, id, 'polizei', 0xf4f4f4, pol.x, CITY_H, pol.z - pol.d / 2 - 22, Math.PI, { owner: save.name });
            G.vehicles.set(id, v);
            registerVehicle(v);
            notify('👮 Dienst angetreten! Dein Streifenwagen steht vor der Wache. [L] = Sirene', 'good');
            closePanel();
            startMission(Math.random() < 0.6 ? 'arrest' : 'speeder');
          });
        } else {
          para(b, `Festnahmen bisher: ${save.arrests}. Gesuchte Spieler (mit ★) kannst du mit [E] festnehmen!`);
          itemRow(b, 'Einsatz: Verdächtigen festnehmen', 'Finde und schnapp den Flüchtigen', '800 €+', 'Annehmen', () => {
            closePanel();
            startMission('arrest');
          });
          itemRow(b, 'Einsatz: Raser stoppen', 'Bleib dem Raser 4 Sekunden dicht auf den Fersen', '1.200 €', 'Annehmen', () => {
            closePanel();
            startMission('speeder');
          });
          itemRow(b, 'Dienst beenden', '', null, 'Beenden', () => {
            endDuty();
            closePanel();
          });
        }
      });
      break;
    case 'bank':
      openPanel('🏦 Stadtbank', (b) => {
        para(b, `Kontostand: ${fmt(save.money)}`);
        para(b, `Fahrzeuge: ${save.vehicles.length} • Häuser: ${save.houses.length} • Schätze: ${save.treasures.length}/${treasures.length}`);
        para(b, 'Tipp: Geld verdienst du mit Jobs (Polizei, Eis-Lieferung), Schatzsuche – oder auf die harte Tour…');
      });
      break;
    case 'robbank': {
      const cd = 5 * 60 * 1000 - (Date.now() - save.lastBankRob);
      if (cd > 0) return notify(`Der Tresor ist leer. Wieder voll in ${Math.ceil(cd / 60000)} Min.`, 'bad');
      if (G.onDuty) return notify('Als Polizist raubst du keine Bank aus!', 'bad');
      save.lastBankRob = Date.now();
      const loot = 8000 + Math.floor(Math.random() * 12000);
      G.audio.alarm();
      addMoney(loot, '💰 BANKRAUB!');
      addWanted(4, 'Bankraub!');
      flash('#ff000066');
      break;
    }
    case 'rob': {
      if (G.onDuty) return notify('Als Polizist raubst du nichts aus!', 'bad');
      const k = 'rob_' + G.interior.id;
      if (G[k] && Date.now() - G[k] < 120000) return notify('Die Kasse ist leer.');
      G[k] = Date.now();
      const v = a.value[0] + Math.floor(Math.random() * (a.value[1] - a.value[0]));
      addMoney(v, 'Kasse ausgeraubt');
      addWanted(a.stars, 'Raubüberfall');
      G.audio.alarm();
      break;
    }
    case 'house':
      openPanel('🏠 Zuhause', (b) => {
        const h = player.outsidePos.house;
        itemRow(b, 'Hier wohnen', 'Spawnpunkt beim Betreten des Spiels', null, save.spawnHouse === h.id ? '✓ Aktiv' : 'Festlegen', () => {
          save.spawnHouse = h.id;
          persist();
          notify('Spawnpunkt gesetzt.', 'good');
          closePanel();
        });
        itemRow(b, 'Ausruhen', 'Fahndung verfällt sofort (du versteckst dich)', null, 'Schlafen', () => {
          G.wanted = 0;
          notify('😴 Du hast dich ausgeruht. Die Polizei hat deine Spur verloren.', 'good');
          closePanel();
        });
      });
      break;
  }
}

function copOutfit() {
  return { ...save.outfit, shirt: 0x1d3b7a, pants: 0x10204a, shoes: 0x111111, hat: 'police' };
}
function endDuty() {
  G.onDuty = false;
  player.human.setOutfit(save.outfit);
  if (G.online) net.send({ t: 'outfit', outfit: save.outfit });
  cancelMission();
  notify('Dienst beendet.');
}

// ------------------------------------------------------------
//  Missionen / Jobs
// ------------------------------------------------------------
const markerMat = new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
const marker = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 300, 16, 1, true), markerMat);
marker.visible = false;
scene.add(marker);

function randomCityPoint(minD = 120) {
  for (let i = 0; i < 200; i++) {
    const b = blocks[Math.floor(Math.random() * blocks.length)];
    const side = Math.floor(Math.random() * 4);
    const t = Math.random();
    let x = side < 2 ? b.x0 + (b.x1 - b.x0) * t : side === 2 ? b.x0 + 2.5 : b.x1 - 2.5;
    let z = side >= 2 ? b.z0 + (b.z1 - b.z0) * t : side === 0 ? b.z0 + 2.5 : b.z1 - 2.5;
    if (Math.hypot(x - player.pos.x, z - player.pos.z) > minD && !resolveCircle(x, z, CITY_H, 0.6)) return new THREE.Vector3(x, CITY_H + 0.15, z);
  }
  return new THREE.Vector3(0, CITY_H + 0.15, 200);
}
function randomLandPoint() {
  for (let i = 0; i < 300; i++) {
    const x = (Math.random() - 0.5) * 1100, z = -150 - Math.random() * 500;
    const h = heightAt(x, z);
    if (h > 2 && h < 60 && !resolveCircle(x, z, h, 0.8)) return new THREE.Vector3(x, h, z);
  }
  return randomCityPoint();
}

function startMission(type) {
  cancelMission();
  const m = { type, timer: 0 };
  if (type === 'arrest') {
    m.title = '🚔 Verdächtigen festnehmen';
    const pos = Math.random() < 0.7 ? randomCityPoint(150) : randomLandPoint();
    const h = new Human({ ...randomOutfit(), shirt: 0xb71c1c, pants: 0x212121, hat: 'cap' });
    scene.add(h.root);
    m.criminal = { human: h, pos, ry: 0, fleeing: false, speed: 0 };
    h.root.position.copy(pos);
    m.reward = 800 + Math.round(pos.distanceTo(player.pos) * 2);
    m.desc = 'Ein Verdächtiger wurde gemeldet. Fahr hin, steig aus und nimm ihn mit [E] fest!';
  } else if (type === 'speeder') {
    m.title = '🚨 Raser stoppen';
    const cars = G.npc.traffic.filter((t) => t.v.pos.distanceTo(player.pos) > 80);
    const tc = cars[Math.floor(Math.random() * cars.length)] || G.npc.traffic[0];
    if (!tc) return;
    tc.maxOverride = 24;
    m.tc = tc;
    m.close = 0;
    m.reward = 1200;
    m.desc = 'Ein Raser rast durch die Stadt! Bleib 4 Sekunden lang dicht (< 12 m) an ihm dran.';
  } else if (type === 'delivery') {
    m.title = '🍦 Eis-Lieferung';
    const h = houses[Math.floor(Math.random() * houses.length)];
    const tgt = Math.random() < 0.5 ? new THREE.Vector3(h.door.x, CITY_H + 0.15, h.door.z) : randomCityPoint(150);
    m.target = tgt;
    m.timeLeft = 30 + tgt.distanceTo(player.pos) / 5;
    m.reward = 200 + Math.round(tgt.distanceTo(player.pos));
    m.desc = 'Bring das Eis zum Kunden, bevor es schmilzt! Tipp: Nimm einen Segway-Scooter.';
    player.human.hold(makeIceCream(0xff6f91));
  }
  G.mission = m;
  marker.visible = true;
  $('mission').classList.remove('hidden');
  notify('Neuer Auftrag: ' + m.title);
}
function cancelMission() {
  const m = G.mission;
  if (!m) return;
  if (m.criminal) m.criminal.human.root.removeFromParent();
  if (m.tc) {
    m.tc.maxOverride = 0;
    m.tc.stopped = false;
  }
  G.mission = null;
  marker.visible = false;
  $('mission').classList.add('hidden');
}
function completeMission() {
  const m = G.mission;
  if (!m) return;
  addMoney(m.reward, m.title + ' erledigt!');
  if (m.type === 'arrest' || m.type === 'speeder') {
    save.arrests++;
    persist();
  }
  if (m.type === 'speeder') {
    m.tc.stopped = true;
    m.tc.maxOverride = 0;
    setTimeout(() => (m.tc.stopped = false), 8000);
    m.tc = null;
  }
  if (m.type === 'delivery') player.human.hold(null);
  const t = m.type;
  cancelMission();
  if (t !== 'delivery' && G.onDuty) setTimeout(() => G.onDuty && !G.mission && startMission(Math.random() < 0.6 ? 'arrest' : 'speeder'), 4000);
}
function updateMission(dt) {
  const m = G.mission;
  if (!m) return;
  let tgt = null, info = '';
  if (m.type === 'arrest') {
    const c = m.criminal;
    tgt = c.pos;
    const d = c.pos.distanceTo(player.pos);
    if (d < 28 && !c.fleeing) {
      c.fleeing = true;
      notify('Der Verdächtige flüchtet!');
    }
    if (c.fleeing) {
      const dx = c.pos.x - player.pos.x, dz = c.pos.z - player.pos.z, l = Math.hypot(dx, dz) || 1;
      const sp = d < 40 ? 6.2 : 0;
      c.ry = Math.atan2(dx, dz) + Math.sin(performance.now() / 900) * 0.6;
      c.pos.x += Math.sin(c.ry) * sp * dt;
      c.pos.z += Math.cos(c.ry) * sp * dt;
      const r = resolveCircle(c.pos.x, c.pos.z, c.pos.y, 0.4);
      if (r) {
        c.pos.x = r[0];
        c.pos.z = r[1];
      }
      c.pos.y = Math.max(floorAt(c.pos.x, c.pos.z, c.pos.y + 0.6), SEA_LEVEL - 1);
      c.speed = sp;
    }
    c.human.root.position.copy(c.pos);
    c.human.root.rotation.y = c.ry;
    c.human.animate(dt, c.speed, 'walk');
    info = `Entfernung: ${Math.round(d)} m${d < 10 && player.vehicle ? ' – steig aus [F]!' : ''}`;
  } else if (m.type === 'speeder') {
    const v = m.tc.v;
    tgt = v.pos;
    const d = v.pos.distanceTo(player.pos);
    if (d < 12) m.close += dt;
    info = `Entfernung: ${Math.round(d)} m • Dran geblieben: ${m.close.toFixed(1)} / 4 s`;
    if (m.close >= 4) return completeMission();
  } else if (m.type === 'delivery') {
    tgt = m.target;
    m.timeLeft -= dt;
    const d = tgt.distanceTo(player.pos);
    info = `Entfernung: ${Math.round(d)} m • Zeit: ${Math.max(0, Math.ceil(m.timeLeft))} s`;
    if (d < 4.5) return completeMission();
    if (m.timeLeft <= 0) {
      notify('Das Eis ist geschmolzen… Auftrag fehlgeschlagen.', 'bad');
      player.human.hold(null);
      return cancelMission();
    }
  }
  marker.position.set(tgt.x, tgt.y + 150, tgt.z);
  const el = $('mission');
  el.innerHTML = '';
  const h = document.createElement('h3');
  h.textContent = m.title + ` (${fmt(m.reward)})`;
  const p = document.createElement('div');
  p.textContent = m.desc;
  const i = document.createElement('div');
  i.style.marginTop = '6px';
  i.style.color = '#ffd54f';
  i.textContent = info;
  el.append(h, p, i);
  G.missionTarget = tgt;
}

// ------------------------------------------------------------
//  Festnahme durch KI-Polizei
// ------------------------------------------------------------
function busted(reason) {
  const fine = Math.min(save.money, Math.max(250, Math.round(save.money * 0.1)));
  if (player.vehicle) exitVehicle(true);
  G.wanted = 0;
  cancelMission();
  const pol = special('police');
  player.pos.set(pol.door.x, CITY_H + 0.15, pol.door.z - 3);
  player.ry = Math.PI;
  player.flying = false;
  save.money -= fine;
  persist();
  flash('#1e3cff77');
  notify(`🚔 FESTGENOMMEN! ${reason || ''} Strafe: ${fmt(fine)}`, 'bad');
}
G.bustTimer = 0;
function updateWanted(dt) {
  if (G.wanted <= 0) {
    G.bustTimer = 0;
    return;
  }
  const near = G.nearestCop ?? 1e9;
  const sp = player.vehicle ? Math.abs(player.vehicle.speed) : player.speed;
  if (near < 7 && sp < 3 && !G.interior && !(player.vehicle && player.vehicle.kind === 'heli' && player.vehicle.pos.y - groundHeight(player.pos.x, player.pos.z) > 4)) {
    G.bustTimer += dt;
    if (G.bustTimer > 2.5) busted('');
  } else G.bustTimer = Math.max(0, G.bustTimer - dt);
  // Polizei abhängen
  if (near > 90 || G.interior) G.wantedCalm = (G.wantedCalm || 0) + dt;
  else G.wantedCalm = 0;
  if (G.wantedCalm > 18) {
    G.wanted--;
    G.wantedCalm = 0;
    notify(G.wanted ? `Fahndung sinkt: ${'★'.repeat(G.wanted)}` : '✅ Du hast die Polizei abgehängt!', 'good');
  }
}

G.onPedHit = () => {
  if (Math.random() < 0.7) addWanted(1, 'Fußgänger angefahren');
};
let lastCrash = 0;
G.onCrash = (v, speed) => {
  if (v !== player.vehicle) return;
  const t = performance.now();
  if (t - lastCrash > 600) {
    G.audio.crash();
    lastCrash = t;
    if (speed > 20) flash('#ffffff44');
  }
};

// ------------------------------------------------------------
//  Spielerbewegung
// ------------------------------------------------------------
function updatePlayer(dt) {
  const k = uiBlocking() ? {} : keys;
  if (player.vehicle) {
    const v = player.vehicle;
    v.drive(dt, { f: k.KeyW || k.ArrowUp, b: k.KeyS || k.ArrowDown, l: k.KeyA || k.ArrowLeft, r: k.KeyD || k.ArrowRight, brake: k.Space && v.kind !== 'heli', jump: k.Space, sprint: k.ShiftLeft || k.ShiftRight, down: k.KeyC || k.ControlLeft });
    player.pos.copy(v.pos);
    player.human.animate(dt, 0, v.def.pose);
    if (v.sinking > 1.5) {
      notify('Dein Fahrzeug säuft ab! Raus hier!', 'bad');
      exitVehicle(true);
    }
    return;
  }
  const fwd = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
  const side = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
  const fx = Math.sin(cam.yaw), fz = Math.cos(cam.yaw);
  const rx = -fz, rz = fx;
  let mx = fx * fwd + rx * side, mz = fz * fwd + rz * side;
  const ml = Math.hypot(mx, mz);
  if (ml > 0) {
    mx /= ml;
    mz /= ml;
  }
  const sprint = k.ShiftLeft || k.ShiftRight;
  const p = player.pos;

  if (G.interior) {
    const R = G.interior.R;
    const sp = sprint ? 5 : 2.6;
    let nx = p.x + mx * sp * dt, nz = p.z + mz * sp * dt;
    nx = Math.max(-R.W / 2 + 0.4, Math.min(R.W / 2 - 0.4, nx));
    nz = Math.max(-R.D / 2 + 0.4, Math.min(R.D / 2 - 0.4, nz));
    for (const c of R.colliders) {
      if (nx > c.x0 - 0.35 && nx < c.x1 + 0.35 && nz > c.z0 - 0.35 && nz < c.z1 + 0.35) {
        if (p.x > c.x0 - 0.35 && p.x < c.x1 + 0.35) nz = p.z;
        else nx = p.x;
      }
    }
    p.x = nx;
    p.z = nz;
    p.y = 0;
    player.speed = ml > 0 ? sp : 0;
    if (ml > 0) player.ry += wrapA(Math.atan2(mx, mz) - player.ry) * Math.min(1, dt * 12);
    player.human.animate(dt, player.speed, 'walk');
    player.human.root.position.copy(p);
    player.human.root.rotation.y = player.ry;
    return;
  }

  if (player.flying) {
    const sp = sprint ? 70 : 22;
    const cp = Math.cos(cam.pitch), sp2 = Math.sin(cam.pitch);
    p.x += (fx * cp * fwd + rx * side) * sp * dt;
    p.z += (fz * cp * fwd + rz * side) * sp * dt;
    p.y += (-sp2 * fwd * sp + ((k.Space ? 1 : 0) - (k.KeyC || k.ControlLeft ? 1 : 0)) * sp * 0.7) * dt;
    const g = floorAt(p.x, p.z, p.y);
    if (p.y < g) p.y = g;
    p.y = Math.min(p.y, 1200);
    player.speed = ml > 0 ? sp : 0;
    if (ml > 0) player.ry += wrapA(Math.atan2(mx, mz) - player.ry) * Math.min(1, dt * 6);
    player.human.animate(dt, 0, ml > 0 ? 'fly' : 'walk', false);
    player.swimming = false;
  } else {
    const water = SEA_LEVEL - 1.25;
    const ground = floorAt(p.x, p.z, p.y);
    player.swimming = ground < water - 0.3 && p.y <= water + 0.1;
    let sp = player.swimming ? (sprint ? 4 : 2.4) : sprint ? 8.5 : 4.2;
    if (G.boost > 0 && !player.swimming) sp *= 1.35;
    p.x += mx * sp * dt;
    p.z += mz * sp * dt;
    player.speed = ml > 0 ? sp : 0;
    // Kollision
    const r = resolveCircle(p.x, p.z, p.y, 0.35);
    if (r) {
      p.x = r[0];
      p.z = r[1];
    }
    for (const v of G.vehicleList()) {
      if (v.kind === 'scooter') continue;
      const dx = p.x - v.pos.x, dz = p.z - v.pos.z, rr = v.def.radius * 0.55 + 0.3;
      const d = Math.hypot(dx, dz);
      if (d < rr && d > 0.01 && Math.abs(v.pos.y - p.y) < 1.8) {
        p.x = v.pos.x + (dx / d) * rr;
        p.z = v.pos.z + (dz / d) * rr;
        if (Math.abs(v.speed) > 6 && !v.localDriver) {
          player.vy = 6;
          flash('#ff000044');
        }
      }
    }
    // Schwerkraft
    const g = floorAt(p.x, p.z, p.y);
    if (player.swimming) {
      const wy = G.env.waveHeight(p.x, p.z) - 1.25;
      p.y += (wy - p.y) * Math.min(1, dt * 6);
      player.vy = 0;
      player.grounded = false;
    } else {
      player.vy -= 24 * dt;
      p.y += player.vy * dt;
      if (p.y <= g) {
        // Stufen hochsteigen (max 0.6m), sonst wurde oben schon kollidiert
        p.y = g;
        player.vy = 0;
        player.grounded = true;
      } else player.grounded = p.y - g < 0.1;
      if (p.y < water && g < water - 0.3) {
        p.y = Math.max(p.y, water - 0.5);
      }
      if (k.Space && player.grounded) {
        player.vy = 7.5;
        player.grounded = false;
      }
    }
    if (ml > 0) player.ry += wrapA(Math.atan2(mx, mz) - player.ry) * Math.min(1, dt * 12);
    player.human.animate(dt, player.speed, player.swimming ? 'swim' : 'walk', player.grounded || player.swimming);
  }
  const L = WORLD_HALF - 20;
  p.x = Math.max(-L, Math.min(L, p.x));
  p.z = Math.max(-L, Math.min(L, p.z));
  player.human.root.position.copy(p);
  player.human.root.rotation.y = player.ry;
}

// ------------------------------------------------------------
//  Kamera
// ------------------------------------------------------------
const camTarget = new THREE.Vector3();
const camWant = new THREE.Vector3();
function updateCamera(dt) {
  const v = player.vehicle;
  let dist = 4.5, h = 1.6;
  if (v) {
    dist = { scooter: 4, car: 7.5, boat: v.type === 'yacht' ? 30 : v.type === 'speedboot' ? 11 : 6, heli: 16 }[v.kind];
    h = { scooter: 1.6, car: 1.4, boat: v.type === 'yacht' ? 6 : 2, heli: 3 }[v.kind];
    // Kamera folgt der Fahrtrichtung
    if (performance.now() - cam.lastMouse > 1200) {
      const tgt = v.speed < -1 && v.kind !== 'heli' ? v.heading : v.heading;
      cam.yaw += wrapA(tgt - cam.yaw) * Math.min(1, dt * 2.5);
      cam.pitch += (0.18 - cam.pitch) * Math.min(1, dt * 2);
    }
  } else if (player.flying) dist = 6;
  dist *= cam.zoom || 1;
  const base = v ? v.pos : player.pos;
  camTarget.set(base.x, base.y + h, base.z);
  const cp = Math.cos(cam.pitch);
  camWant.set(camTarget.x - Math.sin(cam.yaw) * cp * dist, camTarget.y + Math.sin(cam.pitch) * dist, camTarget.z - Math.cos(cam.yaw) * cp * dist);
  if (G.interior) {
    const R = G.interior.R;
    camWant.x = Math.max(-R.W / 2 + 0.3, Math.min(R.W / 2 - 0.3, camWant.x));
    camWant.z = Math.max(-R.D / 2 + 0.3, Math.min(R.D / 2 - 0.3, camWant.z));
    camWant.y = Math.max(0.5, Math.min(R.H - 0.3, camWant.y));
  } else {
    // Kollision: Gebäude & Boden
    const steps = 20;
    let last = camTarget.clone();
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = camTarget.x + (camWant.x - camTarget.x) * t;
      const y = camTarget.y + (camWant.y - camTarget.y) * t;
      const z = camTarget.z + (camWant.z - camTarget.z) * t;
      let blocked = y < groundHeight(x, z) + 0.4;
      if (!blocked)
        for (const c of collidersNear(x, z))
          if (!c.platform && x > c.x0 && x < c.x1 && z > c.z0 && z < c.z1 && y < c.top && c.top - c.bottom > 3) {
            blocked = true;
            break;
          }
      if (blocked) {
        camWant.copy(last);
        break;
      }
      last.set(x, y, z);
    }
    camWant.y = Math.max(camWant.y, SEA_LEVEL + 0.4);
  }
  camera.position.copy(camWant);
  camera.lookAt(camTarget);
  const fovT = v && v.kind === 'car' ? 65 + Math.min(15, Math.abs(v.speed) * 0.25) : 65;
  camera.fov += (fovT - camera.fov) * Math.min(1, dt * 3);
  camera.updateProjectionMatrix();
}

// ------------------------------------------------------------
//  Minimap & Karte
// ------------------------------------------------------------
const MAP = { x0: -1450, z0: -1750, size: 2900, res: 2048 };
let mapBase = null;
function buildMapBase() {
  const lowRes = 384;
  const c1 = document.createElement('canvas');
  c1.width = c1.height = lowRes;
  const g1 = c1.getContext('2d');
  const img = g1.createImageData(lowRes, lowRes);
  for (let j = 0; j < lowRes; j++)
    for (let i = 0; i < lowRes; i++) {
      const x = MAP.x0 + (i / lowRes) * MAP.size, z = MAP.z0 + (j / lowRes) * MAP.size;
      const h = heightAt(x, z);
      let c;
      if (h < -8) c = [20, 70, 120];
      else if (h < 0) c = [40, 120, 160];
      else if (h < 1.8) c = [220, 205, 150];
      else if (h > 210) c = [240, 240, 245];
      else if (h > 100) c = [130, 125, 115];
      else c = [80 - h * 0.2, 130 - h * 0.3, 60];
      const k = (j * lowRes + i) * 4;
      img.data[k] = c[0];
      img.data[k + 1] = c[1];
      img.data[k + 2] = c[2];
      img.data[k + 3] = 255;
    }
  g1.putImageData(img, 0, 0);
  const c = document.createElement('canvas');
  c.width = c.height = MAP.res;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = true;
  g.drawImage(c1, 0, 0, MAP.res, MAP.res);
  const s = MAP.res / MAP.size;
  const X = (x) => (x - MAP.x0) * s, Z = (z) => (z - MAP.z0) * s;
  g.fillStyle = '#9a9a9a';
  for (const b of blocks) g.fillRect(X(b.x0), Z(b.z0), (b.x1 - b.x0) * s, (b.z1 - b.z0) * s);
  g.fillStyle = '#3a3a3a';
  for (const x of ROADS_X) g.fillRect(X(x - ROAD_W / 2), Z(ROADS_Z[0] - 7), ROAD_W * s, (ROADS_Z[4] - ROADS_Z[0] + 14) * s);
  for (const z of ROADS_Z) g.fillRect(X(ROADS_X[0] - 7), Z(z - ROAD_W / 2), (ROADS_X[6] - ROADS_X[0] + 14) * s, ROAD_W * s);
  g.strokeStyle = '#6b5f50';
  g.lineWidth = 10 * s;
  g.beginPath();
  MOUNTAIN_ROAD.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
  g.stroke();
  g.fillStyle = '#d8d2c6';
  for (const b of buildings) g.fillRect(X(b.x - b.w / 2), Z(b.z - b.d / 2), b.w * s, b.d * s);
  for (const h of houses) {
    g.fillStyle = '#e8c9a0';
    g.fillRect(X(h.x - h.w / 2), Z(h.z - h.d / 2), h.w * s, h.d * s);
  }
  for (const sp of specials) {
    g.fillStyle = '#4fc3ff';
    g.fillRect(X(sp.x - sp.w / 2), Z(sp.z - sp.d / 2), sp.w * s, sp.d * s);
  }
  mapBase = c;
}
const ICONS = { police: '👮', autohaus: '🚗', eisdiele: '🍦', mode: '👕', bootshop: '⛵', heliport: '🚁', bank: '🏦' };
function drawMinimap() {
  const c = $('minimap'), g = c.getContext('2d');
  const W = c.width, cx = W / 2;
  const scale = player.vehicle && player.vehicle.kind === 'heli' ? 0.35 : player.vehicle ? 0.55 : 0.8; // px pro Meter
  const s = MAP.res / MAP.size;
  g.save();
  g.clearRect(0, 0, W, W);
  g.beginPath();
  g.arc(cx, cx, cx, 0, Math.PI * 2);
  g.clip();
  g.fillStyle = '#143a5a';
  g.fillRect(0, 0, W, W);
  g.translate(cx, cx);
  g.rotate(cam.yaw + Math.PI);
  const k = scale / s;
  g.drawImage(mapBase, -(player.pos.x - MAP.x0) * s * k, -(player.pos.z - MAP.z0) * s * k, MAP.res * k, MAP.res * k);
  const P = (x, z) => [(x - player.pos.x) * scale, (z - player.pos.z) * scale];
  const dot = (x, z, col, r = 4) => {
    const [px, pz] = P(x, z);
    g.fillStyle = col;
    g.beginPath();
    g.arc(px, pz, r, 0, Math.PI * 2);
    g.fill();
  };
  for (const r of G.remotes.values()) if (!r.interior) dot(r.pos.x, r.pos.z, r.wanted ? '#ff5252' : '#ffffff', 4);
  if (G.npc) for (const pc of G.npc.police) dot(pc.v.pos.x, pc.v.pos.z, Math.floor(performance.now() / 250) % 2 ? '#2962ff' : '#ff1744', 5);
  for (const v of G.vehicles.values()) if (v.owner === save.name && v !== player.vehicle) dot(v.pos.x, v.pos.z, '#7dff8a', 3);
  g.restore();
  // Icons (aufrecht)
  const toScreen = (x, z) => {
    const dx = (x - player.pos.x) * scale, dz = (z - player.pos.z) * scale;
    const a = cam.yaw + Math.PI;
    const ca = Math.cos(a), sa = Math.sin(a);
    const xx = dx;
    return [cx + xx * ca - dz * sa, cx + xx * sa + dz * ca];
  };
  g.font = '14px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const sp of specials) {
    let [x, y] = toScreen(sp.x, sp.z);
    const d = Math.hypot(x - cx, y - cx);
    if (d > cx - 10) {
      x = cx + ((x - cx) / d) * (cx - 10);
      y = cx + ((y - cx) / d) * (cx - 10);
    }
    g.fillText(ICONS[sp.id], x, y);
  }
  if (G.mission && G.missionTarget) {
    let [x, y] = toScreen(G.missionTarget.x, G.missionTarget.z);
    const d = Math.hypot(x - cx, y - cx);
    if (d > cx - 8) {
      x = cx + ((x - cx) / d) * (cx - 8);
      y = cx + ((y - cx) / d) * (cx - 8);
    }
    g.fillStyle = '#ffd54f';
    g.beginPath();
    g.arc(x, y, 6, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#000';
    g.stroke();
  }
  // Spielerpfeil
  g.save();
  g.translate(cx, cx);
  g.rotate(-(player.vehicle ? player.vehicle.heading : player.ry) + cam.yaw);
  g.fillStyle = '#ffd54f';
  g.beginPath();
  g.moveTo(0, -8);
  g.lineTo(6, 7);
  g.lineTo(0, 3);
  g.lineTo(-6, 7);
  g.closePath();
  g.fill();
  g.restore();
  g.fillStyle = '#fff';
  g.font = 'bold 12px sans-serif';
  const [nx, ny] = toScreen(player.pos.x, player.pos.z - 1000);
  const nd = Math.hypot(nx - cx, ny - cx);
  g.fillText('N', cx + ((nx - cx) / nd) * (cx - 10), cx + ((ny - cx) / nd) * (cx - 10));
}
function drawBigMap() {
  if ($('bigmap').classList.contains('hidden')) return;
  const c = $('bigmapc'), g = c.getContext('2d');
  const W = c.width;
  // Ausschnitt: ganze Insel
  const view = { x0: -1300, z0: -1550, size: 2500 };
  const s = MAP.res / MAP.size;
  g.fillStyle = '#143a5a';
  g.fillRect(0, 0, W, W);
  g.drawImage(mapBase, (view.x0 - MAP.x0) * s, (view.z0 - MAP.z0) * s, view.size * s, view.size * s, 0, 0, W, W);
  const P = (x, z) => [((x - view.x0) / view.size) * W, ((z - view.z0) / view.size) * W];
  g.font = '20px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const sp of specials) {
    const [x, y] = P(sp.x, sp.z);
    g.fillText(ICONS[sp.id], x, y);
  }
  g.font = 'bold 12px sans-serif';
  g.fillStyle = '#fff';
  for (const l of landmarks) {
    const [x, y] = P(l.x, l.z);
    g.fillText('📍 ' + l.name, x, y);
  }
  for (const t of treasures)
    if (save.treasures.includes(t.id)) {
      const [x, y] = P(t.x, t.z);
      g.fillText('✓', x, y);
    }
  for (const h of houses)
    if (h.owner === save.name) {
      const [x, y] = P(h.x, h.z);
      g.fillText('🏠', x, y);
    }
  for (const r of G.remotes.values()) {
    const [x, y] = P(r.pos.x, r.pos.z);
    g.fillStyle = r.wanted ? '#ff5252' : '#fff';
    g.beginPath();
    g.arc(x, y, 5, 0, 7);
    g.fill();
    g.fillText(r.name, x, y - 12);
  }
  if (G.missionTarget && G.mission) {
    const [x, y] = P(G.missionTarget.x, G.missionTarget.z);
    g.fillStyle = '#ffd54f';
    g.beginPath();
    g.arc(x, y, 8, 0, 7);
    g.fill();
  }
  const [px, py] = P(player.pos.x, player.pos.z);
  g.fillStyle = '#ffd54f';
  g.strokeStyle = '#000';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(px, py, 8, 0, 7);
  g.fill();
  g.stroke();
  g.fillStyle = '#fff';
  g.font = 'bold 16px sans-serif';
  g.fillText('N ↑', 30, 24);
}

// ------------------------------------------------------------
//  Handy
// ------------------------------------------------------------
function openPhone() {
  openPanel('📱 Handy', (b) => {
    heading(b, 'Garage – Fahrzeug liefern lassen');
    if (!save.vehicles.length) para(b, 'Du hast noch keine Fahrzeuge. Kauf welche im Autohaus, Bootshop oder Heliport!');
    save.vehicles.forEach((o) => {
      const d = VEHICLES[o.type];
      itemRow(b, d.name, 'Lieferung in deine Nähe', null, 'Herbringen', () => {
        spawnOwnedVehicle(o.type, o.color, true);
        notify(`${d.name} wurde geliefert!`, 'good');
        closePanel();
      });
    });
    heading(b, 'Immobilien');
    if (!save.houses.length) para(b, 'Noch kein Haus. Häuser findest du in der Villenstraße im Osten der Stadt.');
    for (const id of save.houses) {
      const h = houses.find((x) => x.id === id);
      itemRow(b, h.name, 'Schnellreise', null, 'Hinreisen', () => {
        if (player.vehicle) exitVehicle(true);
        if (G.interior) leaveInterior();
        if (G.wanted > 0) return notify('Nicht während einer Fahndung!', 'bad');
        player.pos.set(h.door.x, CITY_H + 0.15, h.door.z + (h.face === 'n' ? -3 : 3));
        closePanel();
      });
    }
    heading(b, 'Job & Status');
    para(b, `Geld: ${fmt(save.money)} • Schätze: ${save.treasures.length}/${treasures.length} • Festnahmen: ${save.arrests}`);
    if (G.mission) itemRow(b, 'Aktuellen Auftrag abbrechen', G.mission.title, null, 'Abbrechen', () => {
      cancelMission();
      closePanel();
    });
    if (G.onDuty) itemRow(b, 'Polizeidienst beenden', '', null, 'Beenden', () => {
      endDuty();
      closePanel();
    });
    heading(b, 'Einstellungen');
    itemRow(b, 'Sound', G.audio.enabled ? 'An' : 'Aus', null, 'Umschalten', () => {
      G.audio.enabled = !G.audio.enabled;
      closePanel();
    });
    itemRow(b, 'Hilfe & Steuerung', '', null, 'Öffnen', showHelp);
    if (G.online && !G.isPublic) para(b, `Privatserver-Code: ${G.room} – schick ihn deinen Freunden!`);
  });
}

// ------------------------------------------------------------
//  Nachtlichter (wenige echte Lichter in Spielernähe)
// ------------------------------------------------------------
const lampPool = [];
let headLight = null;
function setupLights() {
  for (let i = 0; i < 6; i++) {
    const l = new THREE.PointLight(0xffd590, 0, 28, 1.6);
    scene.add(l);
    lampPool.push(l);
  }
  headLight = new THREE.SpotLight(0xfff2d0, 0, 60, 0.5, 0.5, 1.2);
  scene.add(headLight, headLight.target);
}
let lampTimer = 0;
function updateLights(dt, night) {
  lampTimer -= dt;
  if (lampTimer <= 0) {
    lampTimer = 0.5;
    const lamps = G.city.lampLights.map((p) => [p, p.distanceToSquared(player.pos)]).sort((a, b) => a[1] - b[1]);
    lampPool.forEach((l, i) => {
      if (lamps[i]) l.position.copy(lamps[i][0]);
    });
  }
  for (const l of lampPool) l.intensity = night > 0.3 && !G.interior ? night * 60 : 0;
  const v = player.vehicle;
  if (v && (v.kind === 'car' || v.kind === 'scooter' || v.kind === 'heli') && night > 0.3) {
    const f = v.forward;
    headLight.position.set(v.pos.x + f.x * 2, v.pos.y + 1, v.pos.z + f.z * 2);
    headLight.target.position.set(v.pos.x + f.x * 20, v.pos.y - (v.kind === 'heli' ? 15 : 0), v.pos.z + f.z * 20);
    headLight.intensity = 250 * night;
  } else headLight.intensity = 0;
}

// ------------------------------------------------------------
//  Hinweise im HUD
// ------------------------------------------------------------
function updateHint() {
  const hint = $('hint');
  let text = null;
  if (!uiBlocking()) {
    const it = findInteraction();
    if (it) text = it.kind === 'none' ? it.label : `<b>E</b> ${it.label}`;
    else if (player.vehicle) {
      text = player.vehicle.kind === 'heli' ? '<b>Leertaste</b> steigen • <b>Shift</b> sinken • <b>F</b> aussteigen' : null;
    } else if (!G.interior) {
      const v = nearestVehicle();
      if (v) {
        const mine = v.owner === save.name;
        const free = v.kind === 'scooter' && !v.owner;
        text = `<b>F</b> ${mine ? 'Einsteigen' : free ? 'Segway leihen' : v.npc ? '🔪 Auto klauen' : 'Einsteigen (klauen)'} – ${v.def.name}${v.owner && !mine ? ` (gehört ${v.owner})` : ''}`;
      }
    }
  }
  if (text) {
    hint.innerHTML = text;
    hint.style.display = 'block';
  } else hint.style.display = 'none';
}

function updateHUD() {
  $('money').textContent = fmt(save.money);
  $('wanted').textContent = '★'.repeat(G.wanted) + '☆'.repeat(Math.max(0, 5 - G.wanted)).replace(/☆/g, G.wanted ? '☆' : '');
  $('wanted').classList.toggle('flash', G.bustTimer > 0);
  const t = G.timeOfDay * 24;
  $('clock').textContent = `🕐 ${String(Math.floor(t)).padStart(2, '0')}:${String(Math.floor((t % 1) * 60)).padStart(2, '0')}${G.boost > 0 ? ` • ⚡ Boost ${Math.ceil(G.boost)}s` : ''}${G.onDuty ? ' • 👮 Im Dienst' : ''}`;
  $('server-info').textContent = G.online ? `${G.isPublic ? '🌍 Öffentlich' : '🔒 Privat: ' + G.room} • ${G.remotes.size + 1} Spieler` : '📴 Offline';
  if (player.vehicle) $('speed').textContent = Math.round(Math.abs(player.vehicle.speed) * 3.6);
}

// ------------------------------------------------------------
//  Netzwerk-Zustand senden
// ------------------------------------------------------------
let sendTimer = 0;
function sendState(dt) {
  if (!G.online) return;
  sendTimer -= dt;
  if (sendTimer > 0) return;
  sendTimer = 1 / 15;
  const v = player.vehicle;
  const pos = v ? v.pos : player.pos;
  const r2 = (x) => Math.round(x * 100) / 100;
  const pose = v ? v.def.pose : player.swimming ? 'swim' : player.flying && player.speed > 0 ? 'fly' : 'walk';
  net.send({
    t: 'state',
    s: {
      p: [r2(pos.x), r2(pos.y), r2(pos.z)],
      r: r2(v ? v.heading : player.ry),
      v: v && v.registered ? v.id : null,
      i: G.interior ? G.interior.key : null,
      w: G.wanted,
      c: G.onDuty ? 1 : 0,
      a: pose,
      s: r2(v ? v.speed : player.speed),
      g: player.grounded || player.swimming || player.flying ? 1 : 0,
      sr: v && v.sirenOn ? 1 : 0,
      n: save.name,
    },
  });
}

// ------------------------------------------------------------
//  Hauptschleife
// ------------------------------------------------------------
const clock = new THREE.Clock();
let worldTimeBase = DAY_LENGTH * 0.05, worldTimeStart = performance.now();
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.05);
  const worldTime = worldTimeBase + (performance.now() - worldTimeStart) / 1000 + (G.timeOffset || 0);
  G.timeOfDay = (worldTime / DAY_LENGTH + 0.3) % 1;

  if (!G.started) {
    // Menü-Kamerafahrt
    cam.menuAngle += dt * 0.04;
    camera.position.set(Math.sin(cam.menuAngle) * 380, 150, 120 + Math.cos(cam.menuAngle) * 380);
    camera.lookAt(0, 20, 120);
    G.env.update(dt, camera, new THREE.Vector3(0, 0, 120), G.timeOfDay);
    G.city.update(dt, G.env.night);
    for (const v of G.vehicles.values()) v.update(dt, G.env.night);
    render();
    return;
  }

  if (G.boost > 0) G.boost -= dt;
  if (G.boost <= 0 && player.human.holdSlot.children.length && !(G.mission && G.mission.type === 'delivery')) player.human.hold(null);
  updatePlayer(dt);
  if (!G.interior) {
    for (const v of G.vehicles.values()) v.update(dt, G.env.night);
    G.npc.update(dt, player.pos, false);
    for (const t of G.npc.traffic) t.v.update(dt, G.env.night);
    for (const p of G.npc.police) p.v.update(dt, G.env.night);
  } else {
    for (const u of G.interior.R.updaters) u(dt);
    G.npc.update(dt, player.pos, true);
  }
  updateRemotes(dt);
  updateMission(dt);
  updateWanted(dt);
  updateCamera(dt);
  if (!G.interior) {
    G.env.update(dt, camera, player.pos, G.timeOfDay);
    G.city.update(dt, G.env.night);
    updateLights(dt, G.env.night);
  }
  // Treasure chests verstecken die gefunden wurden
  updateHint();
  updateHUD();
  drawMinimap();
  if (!$('bigmap').classList.contains('hidden')) drawBigMap();
  const v = player.vehicle;
  const sirenNear = G.npc.police.length ? Math.max(0, 1 - G.nearestCop / 150) : 0;
  G.audio.update(v ? v.kind : 'none', v ? v.speed : 0, v ? v.def.speed : 1, Math.max(sirenNear, v && v.sirenOn ? 0.6 : 0), player.flying && player.speed > 0 ? 1 : 0);
  sendState(dt);
  render();
}
function render() {
  if (G.interior) {
    renderer.toneMappingExposure = 1.0;
    renderer.render(G.interior.R.scene, camera);
    return;
  }
  if (bloom) bloom.strength = 0.25 + G.env.night * 0.55;
  if (composer) composer.render();
  else renderer.render(scene, camera);
}

// ------------------------------------------------------------
//  Start
// ------------------------------------------------------------
async function init() {
  await progress(5, 'Erzeuge Himmel & Insel …');
  G.env = new Environment(scene, renderer, quality);
  await progress(35, 'Baue die Stadt …');
  G.city = buildCity(scene, quality);
  await progress(55, 'Pflanze Wälder …');
  buildNature(scene, quality);
  await progress(70, 'Richte Shops ein …');
  G.interiors = buildInteriors();
  await progress(78, 'Parke Fahrzeuge …');
  for (const s of worldVehicleSpawns()) G.vehicles.set(s.id, new Vehicle(G, s.id, s.type, s.color, s.x, s.y, s.z, s.ry));
  await progress(85, 'Zeichne Karte …');
  buildMapBase();
  setupLights();
  setupComposer();
  for (const t of treasures) if (save.treasures.includes(t.id)) G.city.chestObjs[t.id].visible = false;
  await progress(100, 'Fertig!');
  G.env.update(0, camera, new THREE.Vector3(), 0.4);
  loop();
  $('loading').classList.add('hidden');
  showMenu();
}

function showMenu() {
  $('menu').classList.remove('hidden');
  $('m-name').value = save.name || 'Spieler' + Math.floor(Math.random() * 900 + 100);
  if (window.OFFLINE_ONLY) {
    for (const el of document.querySelectorAll('#b-public, #b-create, .servers .row, details')) el.classList.add('hidden');
    $('b-offline').textContent = '▶ Spiel starten';
    $('b-offline').classList.add('big');
    $('m-error').style.color = '#9fd7ff';
    $('m-error').textContent = 'Online mit Freunden: Spiel herunterladen und mit „npm start“ den Server starten (siehe README).';
  }
  $('m-server').value = save.server || '';
  // Farbauswahl
  const cols = [0x2f6fd6, 0xd32f2f, 0x388e3c, 0xfbc02d, 0x7b1fa2, 0x111111, 0xffffff, 0xff7043, 0x00acc1, 0xec407a];
  const mc = $('m-colors');
  mc.innerHTML = '';
  for (const c of cols) {
    const s = document.createElement('div');
    s.className = 'swatch' + (save.outfit.shirt === c ? ' sel' : '');
    s.style.background = '#' + c.toString(16).padStart(6, '0');
    s.onclick = () => {
      mc.querySelectorAll('.swatch').forEach((x) => x.classList.remove('sel'));
      s.classList.add('sel');
      save.outfit.shirt = c;
    };
    mc.appendChild(s);
  }
  document.querySelectorAll('#m-quality button').forEach((b) => {
    b.classList.toggle('sel', b.dataset.q === (save.quality || 'high'));
    b.onclick = () => {
      if (b.dataset.q === save.quality) return;
      save.quality = b.dataset.q;
      save.name = $('m-name').value.trim() || save.name;
      persist();
      location.reload();
    };
  });
  // Spielerzahl öffentlicher Server
  const httpBase = defaultServerUrl().replace(/^ws/, 'http');
  if (!window.OFFLINE_ONLY) fetch(httpBase + '/api/rooms').then((r) => r.json()).then((list) => {
    const n = list.reduce((a, r) => a + r.players, 0);
    $('pub-count').textContent = `${n} Spieler online`;
  }).catch(() => ($('pub-count').textContent = 'Server nicht erreichbar – Offline möglich'));

  const start = async (mode) => {
    const name = $('m-name').value.trim().slice(0, 18);
    if (!name) return ($('m-error').textContent = 'Bitte gib einen Namen ein.');
    save.name = name;
    save.server = $('m-server').value.trim();
    persist();
    $('m-error').textContent = '';
    if (mode !== 'offline') {
      $('m-error').textContent = 'Verbinde …';
      try {
        const w = await net.connect(defaultServerUrl(), { name, mode, room: $('m-code').value.trim().toUpperCase(), outfit: save.outfit });
        G.online = true;
        G.myId = w.id;
        G.room = w.room;
        G.isPublic = w.isPublic;
        worldTimeBase = w.worldTime + DAY_LENGTH * 0.05;
        worldTimeStart = performance.now();
        for (const p of w.players) {
          addRemote(p.id, p.name, p.outfit);
          if (p.s) updateRemote(p.id, p.s);
        }
        for (const id of w.removed) {
          const v = G.vehicles.get(id);
          if (v) {
            v.remove();
            G.vehicles.delete(id);
          }
        }
        for (const v of w.vehicles) applyServerVehicle(v);
        for (const [hid, owner] of Object.entries(w.houses)) G.city.setHouseOwner(hid, owner, owner === save.name);
        for (const hid of save.houses) {
          const h = houses.find((x) => x.id === hid);
          if (h && !h.owner) {
            net.send({ t: 'claimHouse', id: hid });
            G.city.setHouseOwner(hid, save.name, true);
          }
        }
      } catch (e) {
        $('m-error').textContent = '❌ ' + e.message;
        return;
      }
    } else {
      for (const hid of save.houses) G.city.setHouseOwner(hid, save.name, true);
    }
    startGame();
  };
  $('b-public').onclick = () => start('public');
  $('b-create').onclick = () => start('create');
  $('b-join').onclick = () => {
    if (!$('m-code').value.trim()) return ($('m-error').textContent = 'Bitte Code eingeben.');
    start('join');
  };
  $('b-offline').onclick = () => start('offline');
}

function startGame() {
  $('menu').classList.add('hidden');
  $('hud').classList.remove('hidden');
  G.npc = new NPCManager(G, quality);
  player.human = new Human(save.outfit);
  scene.add(player.human.root);
  // Spawn
  const home = save.spawnHouse && houses.find((h) => h.id === save.spawnHouse && save.houses.includes(h.id));
  if (home) player.pos.set(home.door.x, CITY_H + 0.15, home.door.z + (home.face === 'n' ? -3 : 3));
  cam.yaw = player.ry;
  // eigene Fahrzeuge zurückholen (das zuletzt gekaufte Auto)
  const lastCar = [...save.vehicles].reverse().find((v) => VEHICLES[v.type].kind === 'car');
  if (lastCar) spawnOwnedVehicle(lastCar.type, lastCar.color);
  G.started = true;
  G.audio.resume();
  $('clickhint').classList.remove('hidden');
  notify(`Willkommen in Inselstadt, ${save.name}! Drücke F1 für Hilfe.`, 'good');
  if (G.online) {
    addChat('', G.isPublic ? `Du bist auf dem öffentlichen Server (${G.room}).` : `🔒 Privatserver ${G.room} – schick deinen Freunden diesen Code!`, true);
    if (!G.isPublic) notify(`🔒 Dein Privatserver-Code: ${G.room}`, 'good');
  } else addChat('', 'Offline-Modus. Starte den Server (npm start) für Multiplayer.', true);
}

init().catch((e) => {
  console.error(e);
  $('loadtext').textContent = 'Fehler beim Laden: ' + e.message;
});

// Debug-Zugriff
window.G = G;
