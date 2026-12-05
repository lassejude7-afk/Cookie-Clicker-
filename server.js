// =============================================================
//  Inselstadt Online – Spielserver
//  Liefert das Spiel aus (HTTP) und synchronisiert alle Spieler
//  über WebSockets. Es gibt einen öffentlichen Server und beliebig
//  viele Privatserver (per Code).
// =============================================================
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const THREE_DIR = path.join(__dirname, 'node_modules', 'three');
const MAX_PLAYERS_PER_ROOM = 40;
const TICK_RATE = 15; // Zustands-Updates pro Sekunde
const START_TIME = Date.now();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
};

function serveFile(res, file) {
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 – nicht gefunden');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  let url = decodeURIComponent((req.url || '/').split('?')[0]);
  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size, players: countPlayers() }));
    return;
  }
  if (url === '/api/rooms') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' });
    res.end(JSON.stringify(publicRoomList()));
    return;
  }
  let base = PUBLIC_DIR;
  if (url.startsWith('/vendor/three/')) {
    base = THREE_DIR;
    url = url.slice('/vendor/three'.length);
  }
  if (url.endsWith('/')) url += 'index.html';
  const file = path.normalize(path.join(base, url));
  if (!file.startsWith(base)) {
    res.writeHead(403);
    res.end();
    return;
  }
  serveFile(res, file);
});

// ------------------------------------------------------------
//  Räume
// ------------------------------------------------------------
const rooms = new Map(); // code -> room
let nextPlayerId = 1;

function makeCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c;
  do {
    c = '';
    for (let i = 0; i < 5; i++) c += chars[Math.floor(Math.random() * chars.length)];
  } while (rooms.has(c));
  return c;
}

function getRoom(code, isPublic) {
  let room = rooms.get(code);
  if (!room) {
    room = {
      code,
      isPublic,
      players: new Map(), // id -> {ws, name, state}
      vehicles: new Map(), // vid -> {id,type,color,x,y,z,ry,driver,owner}
      houses: {}, // houseId -> ownerName
      removed: new Set(), // gelöschte Welt-Fahrzeuge
    };
    rooms.set(code, room);
  }
  return room;
}

function countPlayers() {
  let n = 0;
  for (const r of rooms.values()) n += r.players.size;
  return n;
}

function publicRoomList() {
  const list = [];
  for (const r of rooms.values()) {
    if (r.isPublic) list.push({ code: r.code, players: r.players.size, max: MAX_PLAYERS_PER_ROOM });
  }
  if (!list.length) list.push({ code: 'PUBLIC', players: 0, max: MAX_PLAYERS_PER_ROOM });
  return list;
}

function findPublicRoom() {
  // Öffentliche Räume werden bei Überfüllung automatisch aufgeteilt
  let i = 0;
  while (true) {
    const code = i === 0 ? 'PUBLIC' : 'PUBLIC' + (i + 1);
    const r = getRoom(code, true);
    if (r.players.size < MAX_PLAYERS_PER_ROOM) return r;
    i++;
  }
}

function send(ws, msg) {
  if (ws.readyState === 1) ws.send(JSON.stringify(msg));
}

function broadcast(room, msg, exceptId) {
  const data = JSON.stringify(msg);
  for (const [id, p] of room.players) {
    if (id !== exceptId && p.ws.readyState === 1) p.ws.send(data);
  }
}

function clean(str, max) {
  return String(str || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, max);
}

const num = (v, d = 0) => (typeof v === 'number' && isFinite(v) ? v : d);

// ------------------------------------------------------------
//  WebSocket
// ------------------------------------------------------------
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  let me = null; // {id, room}
  ws.isAlive = true;
  ws.on('pong', () => (ws.isAlive = true));

  ws.on('message', (raw) => {
    if (raw.length > 20000) return;
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (!msg || typeof msg.t !== 'string') return;

    if (msg.t === 'hello' && !me) {
      let room;
      const wanted = clean(msg.room, 12).toUpperCase();
      if (msg.mode === 'create') {
        room = getRoom(makeCode(), false);
      } else if (msg.mode === 'join' && wanted) {
        room = rooms.get(wanted);
        if (!room) {
          send(ws, { t: 'error', msg: `Privatserver „${wanted}“ existiert nicht.` });
          return;
        }
        if (room.players.size >= MAX_PLAYERS_PER_ROOM) {
          send(ws, { t: 'error', msg: 'Der Server ist voll.' });
          return;
        }
      } else {
        room = findPublicRoom();
      }
      const id = nextPlayerId++;
      const name = clean(msg.name, 18) || 'Spieler' + id;
      const player = { ws, id, name, outfit: msg.outfit || {}, state: null };
      room.players.set(id, player);
      me = { id, room };

      send(ws, {
        t: 'welcome',
        id,
        room: room.code,
        isPublic: room.isPublic,
        worldTime: (Date.now() - START_TIME) / 1000,
        players: [...room.players.values()]
          .filter((p) => p.id !== id)
          .map((p) => ({ id: p.id, name: p.name, outfit: p.outfit, s: p.state })),
        vehicles: [...room.vehicles.values()],
        removed: [...room.removed],
        houses: room.houses,
      });
      broadcast(room, { t: 'join', id, name, outfit: player.outfit }, id);
      broadcast(room, { t: 'sys', msg: `${name} ist dem Server beigetreten.` }, id);
      console.log(`[${room.code}] + ${name} (${room.players.size} Spieler)`);
      return;
    }

    if (!me) return;
    const room = me.room;
    const player = room.players.get(me.id);
    if (!player) return;

    switch (msg.t) {
      case 'state': {
        const s = msg.s;
        if (!s || !Array.isArray(s.p)) return;
        player.state = s;
        // Fahrzeugposition serverseitig mitführen (für spätere Spieler)
        if (s.v && room.vehicles.has(s.v)) {
          const v = room.vehicles.get(s.v);
          if (v.driver === me.id) {
            v.x = num(s.p[0]);
            v.y = num(s.p[1]);
            v.z = num(s.p[2]);
            v.ry = num(s.r);
          }
        }
        break;
      }
      case 'outfit':
        player.outfit = msg.outfit || {};
        broadcast(room, { t: 'outfit', id: me.id, outfit: player.outfit }, me.id);
        break;
      case 'chat': {
        const text = clean(msg.text, 160);
        if (text) broadcast(room, { t: 'chat', id: me.id, name: player.name, text });
        break;
      }
      case 'vehRegister': {
        // Ein Welt-Fahrzeug wird zum ersten Mal benutzt -> Server merkt es sich
        const vid = clean(msg.v && msg.v.id, 40);
        if (!vid || room.vehicles.has(vid) || room.removed.has(vid)) break;
        const v = msg.v;
        room.vehicles.set(vid, {
          id: vid,
          type: clean(v.type, 20),
          color: num(v.color, 0xffffff),
          x: num(v.x), y: num(v.y), z: num(v.z), ry: num(v.ry),
          driver: null,
          owner: clean(v.owner, 18) || null,
          police: !!v.police,
        });
        if (room.vehicles.size > 400) {
          // älteste, unbenutzte Spieler-Fahrzeuge aufräumen
          for (const [k, veh] of room.vehicles) {
            if (!veh.driver && k.startsWith('p')) {
              room.vehicles.delete(k);
              broadcast(room, { t: 'vehRemove', id: k });
              break;
            }
          }
        }
        broadcast(room, { t: 'vehSpawn', v: room.vehicles.get(vid) }, me.id);
        break;
      }
      case 'vehEnter': {
        const v = room.vehicles.get(msg.id);
        const ok = !!v && (!v.driver || !room.players.has(v.driver));
        if (ok) v.driver = me.id;
        send(ws, { t: 'vehEnterResult', id: msg.id, ok });
        if (ok) broadcast(room, { t: 'vehDriver', id: msg.id, driver: me.id }, me.id);
        break;
      }
      case 'vehExit': {
        const v = room.vehicles.get(msg.id);
        if (v && v.driver === me.id) {
          v.driver = null;
          v.x = num(msg.x, v.x);
          v.y = num(msg.y, v.y);
          v.z = num(msg.z, v.z);
          v.ry = num(msg.ry, v.ry);
          broadcast(room, { t: 'vehUpdate', v }, me.id);
        }
        break;
      }
      case 'vehRemove': {
        const id = clean(msg.id, 40);
        const v = room.vehicles.get(id);
        if (v && v.driver && v.driver !== me.id && room.players.has(v.driver)) break;
        room.vehicles.delete(id);
        if (id.startsWith('w')) room.removed.add(id);
        broadcast(room, { t: 'vehRemove', id }, me.id);
        break;
      }
      case 'buyHouse': {
        const hid = clean(msg.id, 20);
        const owner = room.houses[hid];
        const ok = !owner || owner === player.name;
        if (ok) {
          room.houses[hid] = player.name;
          broadcast(room, { t: 'house', id: hid, owner: player.name });
        }
        send(ws, { t: 'houseResult', id: hid, ok, owner: room.houses[hid] });
        break;
      }
      case 'claimHouse': {
        // Spieler besitzt das Haus lokal bereits (gespeichert) -> auf diesem Server eintragen
        const hid = clean(msg.id, 20);
        if (!room.houses[hid]) {
          room.houses[hid] = player.name;
          broadcast(room, { t: 'house', id: hid, owner: player.name });
        }
        break;
      }
      case 'arrest': {
        // Polizist nimmt gesuchten Spieler fest
        const target = room.players.get(msg.target);
        if (target) send(target.ws, { t: 'arrested', by: player.name, byId: me.id });
        break;
      }
      case 'arrestOk': {
        const cop = room.players.get(msg.cop);
        if (cop) send(cop.ws, { t: 'arrestReward', name: player.name, stars: num(msg.stars, 1) });
        broadcast(room, { t: 'sys', msg: `🚔 ${player.name} wurde festgenommen!` });
        break;
      }
      case 'ping':
        send(ws, { t: 'pong', c: msg.c });
        break;
    }
  });

  ws.on('close', () => {
    if (!me) return;
    const room = me.room;
    const p = room.players.get(me.id);
    room.players.delete(me.id);
    for (const v of room.vehicles.values()) if (v.driver === me.id) v.driver = null;
    broadcast(room, { t: 'leave', id: me.id });
    if (p) broadcast(room, { t: 'sys', msg: `${p.name} hat den Server verlassen.` });
    console.log(`[${room.code}] - ${p ? p.name : me.id} (${room.players.size} Spieler)`);
    if (room.players.size === 0 && !room.isPublic) {
      // Privatserver 10 Minuten offen halten
      setTimeout(() => {
        if (room.players.size === 0) rooms.delete(room.code);
      }, 10 * 60 * 1000);
    }
  });
});

// Zustände aller Spieler gebündelt verschicken
setInterval(() => {
  for (const room of rooms.values()) {
    if (room.players.size < 2) continue;
    const states = [];
    for (const p of room.players.values()) if (p.state) states.push([p.id, p.state]);
    const data = JSON.stringify({ t: 'states', s: states });
    for (const p of room.players.values()) if (p.ws.readyState === 1) p.ws.send(data);
  }
}, 1000 / TICK_RATE);

// tote Verbindungen entfernen
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    ws.ping();
  }
}, 15000);

server.listen(PORT, () => {
  const nets = require('os').networkInterfaces();
  console.log('==============================================');
  console.log('  Inselstadt Online – Server läuft!');
  console.log(`  Lokal:     http://localhost:${PORT}`);
  for (const list of Object.values(nets)) {
    for (const n of list || []) {
      if (n.family === 'IPv4' && !n.internal) console.log(`  Im WLAN:   http://${n.address}:${PORT}`);
    }
  }
  console.log('==============================================');
});
