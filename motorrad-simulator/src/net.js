// Online: Lobby, öffentlicher Server, private Server – über die "room"-Fähigkeit des Artefakts.
// Alles läuft über Präsenz (jeder sendet nur seinen eigenen Zustand). Der "Host" eines Servers
// ist, wer am längsten drin ist; er bestimmt Strecke, Runden und startet Rennen.
import { VEHICLES } from './vehicles.js';
import { TRACKS } from './tracks.js';

const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const str = (v, max = 16) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').slice(0, max) : '');
const TRACK_IDS = new Set(TRACKS.map((t) => t.id));

export class Net {
  constructor() {
    this.room = null;       // Lobby (alle, die das Spiel offen haben)
    this.server = null;     // beigetretener Server (NamedRoom)
    this.serverName = null; // 'public' oder 5-stelliger Code
    this.joinedAt = 0;
    this.status = 'connecting'; // connecting | online | offline
    this.listeners = new Set();
    this.lastRaceId = null;
    this.me = { n: '', v: 0, st: 'lobby' };
    this.cfg = null;
    this._cache = new WeakMap();
    this._init();
  }

  async _init() {
    try {
      for (let i = 0; i < 30 && !window.claude?.use; i++) await new Promise((r) => setTimeout(r, 100));
      if (!window.claude?.use) throw new Error('kein claude');
      const room = await window.claude.use('room');
      if (!room) throw new Error('kein room');
      this.room = room;
      room.onConnection((c) => { this.connected = c; if (this.status !== 'offline') this.status = 'online'; this._emit(); }, () => { this.status = 'offline'; this._emit(); });
      room.onPeers(() => this._emit(), () => { this.status = 'offline'; this._emit(); });
      this.status = 'online';
      this._pushLobby();
    } catch (e) {
      this.status = 'offline';
    }
    this._emit();
  }

  onChange(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  _emit() { for (const fn of this.listeners) try { fn(); } catch (e) { console.error(e); } }

  setMe(patch) {
    Object.assign(this.me, patch);
    this._pushLobby();
    this._pushServer(patch);
  }

  _pushLobby() {
    if (!this.room) return;
    this.room.presence({ n: this.me.n, v: this.me.v, st: this.me.st, srv: this.serverName ? (this.serverName === 'public' ? 'public' : 'private') : null }).catch(() => {});
  }

  _pushServer(patch) {
    if (!this.server) return;
    this.server.presence(patch).catch(() => {});
  }

  // ----- Lobby-Infos -----
  lobbyPeers() {
    if (!this.room) return [];
    return this.room.peers().filter((p) => p.kind === 'viewer').map((p) => ({ peer: p.peer, me: p.sameTab, name: str(p.presence.n) || 'Fahrer', v: num(p.presence.v), st: str(p.presence.st, 8), srv: str(p.presence.srv, 8) }));
  }

  // ----- Server -----
  async join(name) {
    if (!this.room) throw new Error('Online ist hier nicht verfügbar.');
    await this.leave();
    const roomName = name === 'public' ? 'srv-public' : 'priv-' + name.toLowerCase();
    const srv = await this.room.join(roomName);
    this.server = srv;
    this.serverName = name === 'public' ? 'public' : name.toUpperCase();
    this.joinedAt = Date.now();
    this.cfg = null;
    srv.onPeers(() => this._onServerPeers(), () => { if (this.server === srv) { this.server = null; this.serverName = null; this._emit(); } });
    await srv.presence({ ...this.me, j: this.joinedAt, cfg: null });
    // Läuft schon ein Rennen? Nicht mittendrin einsteigen.
    this._firstPeers = true;
    this._pushLobby();
    this._emit();
  }

  async leave() {
    if (!this.server) return;
    const s = this.server;
    this.server = null; this.serverName = null; this.cfg = null; this.lastRaceId = null; this._lastCfg = null;
    try { await s.leave(); } catch (e) { /* egal */ }
    this._pushLobby();
    this._emit();
  }

  serverPeers() {
    if (!this.server) return [];
    return this.server.peers().filter((p) => p.kind === 'viewer').map((p) => {
      const q = p.presence || {};
      const hit = this._cache.get(q);
      if (hit && hit.peer === p.peer) return hit;
      const v = Math.floor(num(q.v));
      const out = {
        peer: p.peer, me: p.sameTab, guest: p.guest,
        name: str(q.n) || 'Fahrer', v: VEHICLES[v] ? v : 0, j: num(q.j, Infinity), st: str(q.st, 8),
        trk: TRACK_IDS.has(q.trk) ? q.trk : null,
        x: num(q.x), z: num(q.z), h: num(q.h), l: num(q.l), p: num(q.p), s: num(q.s), st2: num(q.st2),
        prog: num(q.prog, -1e9), fin: q.fin === null || q.fin === undefined ? null : num(q.fin, null),
        raceId: typeof q.raceId === 'string' ? q.raceId.slice(0, 20) : null,
        cfg: q.cfg && typeof q.cfg === 'object' ? q.cfg : null,
      };
      this._cache.set(q, out);
      return out;
    });
  }

  host() {
    const ps = this.serverPeers();
    if (!ps.length) return null;
    return ps.slice().sort((a, b) => a.j - b.j || (a.peer < b.peer ? -1 : 1))[0];
  }

  isHost() { const h = this.host(); return !!h && h.me; }

  // Einstellungen des Servers (vom Host)
  serverCfg() {
    const h = this.host();
    if (h?.cfg) this._lastCfg = h.cfg;
    const c = h?.cfg || this._lastCfg || {};
    return {
      track: TRACK_IDS.has(c.track) ? c.track : 'kart',
      time: ['day', 'sunset', 'night'].includes(c.time) ? c.time : 'day',
      laps: Math.max(1, Math.min(10, Math.floor(num(c.laps, 3)))),
      raceId: typeof c.raceId === 'string' ? c.raceId.slice(0, 20) : null,
      startAt: num(c.startAt),
    };
  }

  setCfg(patch) {
    if (!this.isHost()) return;
    const cur = this.serverCfg();
    const cfg = { ...cur, ...patch };
    this.me.cfg = cfg;
    this._pushServer({ cfg });
    this._emit();
  }

  startRace() {
    if (!this.isHost()) return;
    this.setCfg({ raceId: Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), startAt: Date.now() });
    this._ignoreUntil = 0;
    this._onServerPeers();
  }

  _onServerPeers() {
    const cfg = this.serverCfg();
    if (this._firstPeers) {
      // Erst nach 1,5 s Rennen akzeptieren, damit wir nicht in ein altes Rennen springen
      this._firstPeers = false;
      this.lastRaceId = cfg.raceId;
      this._ignoreUntil = Date.now() + 1500;
    }
    if (Date.now() < (this._ignoreUntil || 0)) this.lastRaceId = cfg.raceId;
    if (cfg.raceId && cfg.raceId !== this.lastRaceId) {
      this.lastRaceId = cfg.raceId;
      const order = this.serverPeers().sort((a, b) => a.j - b.j || (a.peer < b.peer ? -1 : 1));
      const slot = Math.max(0, order.findIndex((p) => p.me));
      this.onRaceStart?.({ ...cfg, slot, total: order.length });
    }
    this._emit();
  }

  // für die Fahrt: Zustand senden (max ~15 mal pro Sekunde)
  sendRide(state) {
    if (!this.server) return;
    const now = performance.now();
    if (now - (this._lastSend || 0) < 66) return;
    this._lastSend = now;
    this.server.presence(state).catch(() => {});
  }

  remotes() {
    return this.serverPeers().filter((p) => !p.me);
  }
}

export function randomCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 5; i++) s += A[Math.floor(Math.random() * A.length)];
  return s;
}
