// E-Scooter City Simulator – Hauptspiel
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { World, P } from './world.js';
import { SCOOTERS, BRANDS, buildScooter } from './scooters.js';
import { Human } from './human.js';
import { Traffic, Pedestrians } from './traffic.js';
import { Sound } from './audio.js';
import { Multiplayer } from './multiplayer.js';

// ---------- Konstanten ----------
const MONEY_PER_M = 1.5;      // € pro gefahrenem Meter
const SAVE_KEY = 'escooter-sim-v1';
const $ = (id) => document.getElementById(id);
const fmt = (v) => '€' + v.toLocaleString('de-DE', { minimumFractionDigits: v >= 10000 ? 0 : 2, maximumFractionDigits: v >= 10000 ? 0 : 2 });

// ---------- Spielstand ----------
const PLAYER_COLORS = ['#ff4d4d', '#ffd23d', '#3ddc84', '#3dc3ff', '#b07dff', '#ff7ac8', '#ff8a1a', '#7dffea'];
const save = Object.assign({ money: 0, owned: ['xiaomi-4lite'], selected: 'xiaomi-4lite', battery: 1, bestWheelie: 0, totalDist: 0,
  name: 'Fahrer' + Math.floor(100 + Math.random() * 900), color: PLAYER_COLORS[Math.floor(Math.random() * PLAYER_COLORS.length)] },
  (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch { return {}; } })());
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* kein Speicher verfügbar */ } };
setInterval(persist, 3000);

// ---------- Renderer / Szene ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
const IS_TOUCH = 'ontouchstart' in window;
let ultra = !IS_TOUCH;
renderer.setPixelRatio(Math.min(window.devicePixelRatio, ultra ? 2 : 1.25));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.85;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 3000);

// Himmel
const sky = new Sky();
sky.scale.setScalar(10000);
const su = sky.material.uniforms;
su.turbidity.value = 5; su.rayleigh.value = 1.6; su.mieCoefficient.value = 0.004; su.mieDirectionalG.value = 0.85;
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - 22), THREE.MathUtils.degToRad(215));
su.sunPosition.value.copy(sunDir);
scene.add(sky);

// Umgebungs-Reflexionen aus dem Himmel
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
const sky2 = new Sky(); sky2.scale.setScalar(10000);
Object.keys(su).forEach(k => { if (sky2.material.uniforms[k]) sky2.material.uniforms[k].value = su[k].value; });
envScene.add(sky2);
const groundDisk = new THREE.Mesh(new THREE.CircleGeometry(5000, 16), new THREE.MeshBasicMaterial({ color: 0x4a4a48 }));
groundDisk.rotation.x = -Math.PI / 2; groundDisk.position.y = -2; envScene.add(groundDisk);
let envRT = pmrem.fromScene(envScene, 0.02);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.8;
scene.fog = new THREE.Fog(0xcfd6dc, 120, 820);

const hemi = new THREE.HemisphereLight(0xc4dcff, 0x6b5a45, 0.7);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0b5, 3.2);
sun.castShadow = true;
sun.shadow.mapSize.set(IS_TOUCH ? 2048 : 4096, IS_TOUCH ? 2048 : 4096);
const SC = sun.shadow.camera;
SC.left = -55; SC.right = 55; SC.top = 55; SC.bottom = -55; SC.near = 1; SC.far = 400;
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

// Post-Processing (MSAA + Bloom)
const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, innerWidth, innerHeight);
gtao.output = GTAOPass.OUTPUT.Default;
gtao.blendIntensity = 0.9;
gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1.5, scale: 1.2, samples: 12 });
gtao.enabled = ultra;
composer.addPass(gtao);
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.38, 0.55, 0.9);
composer.addPass(bloom);
composer.addPass(new OutputPass());
// Vignette + leichte Farbsättigung (Kino-Look)
composer.addPass(new ShaderPass({
  uniforms: { tDiffuse: { value: null }, strength: { value: 0.55 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float strength; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - 0.5; c.rgb *= 1.0 - dot(d, d) * strength;
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(vec3(l), c.rgb, 1.12);
      c.rgb = c.rgb * vec3(1.02, 1.0, 0.97); gl_FragColor = c; }`,
}));
function setQuality(u) {
  ultra = u; gtao.enabled = u;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, u ? 2 : 1.25));
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(innerWidth, innerHeight);
  $('qualityBtn').textContent = u ? '✨ Grafik: Ultra' : '⚡ Grafik: Schnell';
}

// Wolken
{
  const cc = document.createElement('canvas'); cc.width = 256; cc.height = 128;
  const g = cc.getContext('2d');
  for (let i = 0; i < 26; i++) {
    const x = 40 + Math.random() * 176, y = 50 + Math.random() * 40, r = 18 + Math.random() * 34;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.55)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  const ct = new THREE.CanvasTexture(cc); ct.colorSpace = THREE.SRGBColorSpace;
  for (let i = 0; i < 40; i++) {
    const sm = new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, fog: false, color: new THREE.Color().setHSL(0.08, 0.4, 0.92 + Math.random() * 0.08), opacity: 0.75 + Math.random() * 0.25 });
    const sp = new THREE.Sprite(sm);
    const a = Math.random() * Math.PI * 2, d = 700 + Math.random() * 1400;
    sp.position.set(Math.cos(a) * d, 220 + Math.random() * 260, Math.sin(a) * d);
    const s = 300 + Math.random() * 500; sp.scale.set(s, s * 0.4, 1);
    sp.renderOrder = -1;
    scene.add(sp);
  }
}

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
});

// ---------- Welt ----------
const world = new World(scene);
const traffic = new Traffic(scene, 24, world);
const peds = new Pedestrians(scene, world, 28);
const sound = new Sound();
const mp = new Multiplayer(scene);

// Sterne (nachts)
const stars = (() => {
  const n = 2500, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const v = new THREE.Vector3().randomDirection(); v.y = Math.abs(v.y) * 0.9 + 0.08; v.normalize().multiplyScalar(2500);
    pos.set([v.x, v.y, v.z], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const p = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.9 }));
  p.visible = false; scene.add(p); return p;
})();

// ---------- Geld zum Einsammeln ----------
const pickups = [];
{
  const nc = document.createElement('canvas'); nc.width = 256; nc.height = 128;
  const g = nc.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 256, 128); grd.addColorStop(0, '#2f9e55'); grd.addColorStop(1, '#5fd38a');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 128);
  g.strokeStyle = '#d9ffe6'; g.lineWidth = 6; g.strokeRect(8, 8, 240, 112);
  g.fillStyle = '#eafff1'; g.font = 'bold 80px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('€', 128, 68);
  const nt = new THREE.CanvasTexture(nc); nt.colorSpace = THREE.SRGBColorSpace;
  const noteM = new THREE.MeshStandardMaterial({ map: nt, roughness: 0.6, emissive: 0x1a6b38, emissiveIntensity: 0.4 });
  const goldM = new THREE.MeshStandardMaterial({ color: 0xffc83d, metalness: 1, roughness: 0.2, emissive: 0x7a4c00, emissiveIntensity: 0.6 });
  const beamM = new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false });
  const beamGoldM = beamM.clone(); beamGoldM.color.set(0xffd23d);
  const noteG = new THREE.BoxGeometry(0.9, 0.04, 0.45);
  const coinG = new THREE.CylinderGeometry(0.45, 0.45, 0.08, 32); coinG.rotateX(Math.PI / 2);
  const beamG = new THREE.CylinderGeometry(0.35, 0.6, 14, 16, 1, true); beamG.translate(0, 7, 0);
  for (let i = 0; i < 90; i++) {
    const gold = i % 9 === 0;
    const grp = new THREE.Group();
    const item = new THREE.Group();
    if (gold) item.add(new THREE.Mesh(coinG, goldM));
    else for (let k = 0; k < 3; k++) { const n = new THREE.Mesh(noteG, noteM); n.position.y = k * 0.06 - 0.06; n.rotation.y = k * 0.35; item.add(n); }
    item.traverse(o => { if (o.isMesh) o.castShadow = true; });
    grp.add(item);
    grp.add(new THREE.Mesh(beamG, gold ? beamGoldM : beamM));
    scene.add(grp);
    pickups.push({ grp, item, gold, active: true, timer: 0, x: 0, z: 0, y: 0 });
  }
}
function placePickup(pk) {
  const k = Math.floor(Math.random() * 7) - 3;
  const along = (Math.random() - 0.5) * 6 * P;
  const lat = (Math.random() - 0.5) * 9;
  if (Math.random() < 0.5) { pk.x = k * P + lat; pk.z = along; } else { pk.x = along; pk.z = k * P + lat; }
  if (Math.random() < 0.18 && world.ramps.length) { // über Rampen-Sprüngen schweben
    const r = world.ramps[Math.floor(Math.random() * world.ramps.length)];
    pk.x = r.x + r.dx * (r.len / 2 + 3); pk.z = r.z + r.dz * (r.len / 2 + 3);
    pk.y = 2.6;
  } else pk.y = world.heightAt(pk.x, pk.z) + 1.0;
  pk.value = pk.gold ? 2500 + Math.random() * 5000 : 150 + Math.random() * 850;
  pk.active = true; pk.grp.visible = true;
  pk.grp.position.set(pk.x, pk.y, pk.z);
}
pickups.forEach(placePickup);
function updatePickups(dt, t) {
  for (const pk of pickups) {
    if (!pk.active) { pk.timer -= dt; if (pk.timer <= 0) placePickup(pk); continue; }
    pk.item.rotation.y += dt * 2.5;
    pk.item.position.y = Math.sin(t * 3 + pk.x) * 0.15;
    if (!started || player.crashT > 0) continue;
    const dx = player.x - pk.x, dz = player.z - pk.z, dy = (player.y + 0.9) - pk.y;
    if (dx * dx + dz * dz < 2.6 && Math.abs(dy) < 1.6) {
      pk.active = false; pk.grp.visible = false; pk.timer = 25;
      const v = pk.value * (player.pitch > 0.12 ? 2 : 1);
      addMoney(v); sound.cash();
      floatMoney(`${pk.gold ? '💰 GOLD' : '💵 CASH'}${player.pitch > 0.12 ? ' ×2' : ''}<br><b>+${fmt(v)}</b>`, pk.gold ? 'air' : 'good');
    }
  }
}

// ---------- Spieler ----------
const player = {
  root: new THREE.Group(), leanG: new THREE.Group(), pitchPivot: new THREE.Group(), body: new THREE.Group(),
  x: 30, z: 20, y: 0.12, vy: 0, yaw: Math.PI / 2, speed: 0, steer: 0, lean: 0,
  pitch: 0, pitchVel: 0, groundPitch: 0, airborne: false, airTime: 0, airPitch: 0,
  crashT: 0, crashSide: 1, wheelieT: 0, wheelieDist: 0, pending: 0, visY: 0.12,
};
player.root.add(player.leanG); player.leanG.add(player.pitchPivot); player.pitchPivot.add(player.body);
scene.add(player.root);
const rider = new Human({ skin: 0xe0ac87, hair: 0x3a2618, shirt: 0x23272e, pants: 0x2c3e5c, shoes: 0xf0f0f0, helmet: new THREE.Color(save.color).getHex(), female: false });
player.body.add(rider.group);

let scooter = null, spec = null;
const playerBeam = (() => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 128, 0, 0); grd.addColorStop(0, 'rgba(255,244,220,0.95)'); grd.addColorStop(1, 'rgba(255,244,220,0)');
  g.fillStyle = grd; g.beginPath(); g.moveTo(28, 128); g.lineTo(36, 128); g.lineTo(64, 0); g.lineTo(0, 0); g.closePath(); g.fill();
  const b = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 10), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.7 }));
  b.rotation.set(-Math.PI / 2, 0, Math.PI); b.position.set(0, 0.07, 5.6); b.renderOrder = 2; b.visible = false;
  return b;
})();
player.root.add(playerBeam);
const headlight = new THREE.SpotLight(0xfff1d6, 25, 35, 0.5, 0.5, 1.5);
function setScooter(id) {
  if (scooter) player.body.remove(scooter.group);
  spec = SCOOTERS.find(s => s.id === id) || SCOOTERS[0];
  scooter = buildScooter(spec);
  player.body.add(scooter.group);
  const rearZ = -spec.wheelbase / 2;
  player.pitchPivot.position.z = rearZ;
  player.body.position.z = -rearZ;
  // Scheinwerfer
  scooter.lampWorldAnchor.parent.add(headlight);
  headlight.position.copy(scooter.lampWorldAnchor.position);
  headlight.target.position.set(0, -1.2, 8);
  scooter.lampWorldAnchor.parent.add(headlight.target);
  $('scooterName').textContent = `${spec.brand} ${spec.name}`;
}
setScooter(save.selected);

// ---------- Tageszeiten ----------
const D2R = THREE.MathUtils.degToRad;
const TIMES = {
  day: { name: '☀️ Tag', elev: 38, skyElev: 38, az: 200, col: 0xfff3e0, I: 3.4, hemi: 0.85, hemiCol: 0xc4dcff, turb: 3, ray: 1.0, mie: 0.003, fog: 0xc6d4e0, fogN: 150, fogF: 900, exp: 0.8, win: 0.12, lamp: 0.25, pools: 0, shop: 0.3, bloom: 0.3, env: 1.0, head: 15, night: false },
  sunset: { name: '🌇 Abend', elev: 9, skyElev: 7, az: 245, col: 0xffa860, I: 2.9, hemi: 0.5, hemiCol: 0xb0b8e0, turb: 8, ray: 2.8, mie: 0.006, fog: 0xd9a888, fogN: 100, fogF: 750, exp: 0.9, win: 0.8, lamp: 1.8, pools: 0.12, shop: 0.9, bloom: 0.45, env: 0.6, head: 150, night: false },
  night: { name: '🌙 Nacht', elev: 50, skyElev: -6, az: 120, col: 0x8fa8ff, I: 0.45, hemi: 0.22, hemiCol: 0x4a5a8a, turb: 1.2, ray: 0.5, mie: 0.002, fog: 0x0a1020, fogN: 60, fogF: 600, exp: 1.05, win: 1.8, lamp: 6, pools: 0.38, shop: 2, bloom: 0.8, env: 0.3, head: 300, night: true },
};
let timeKey = 'day';
function setTime(key) {
  const T = TIMES[key]; timeKey = key;
  su.sunPosition.value.setFromSphericalCoords(1, D2R(90 - T.skyElev), D2R(T.az));
  su.turbidity.value = T.turb; su.rayleigh.value = T.ray; su.mieCoefficient.value = T.mie;
  for (const k of Object.keys(su)) if (sky2.material.uniforms[k]) sky2.material.uniforms[k].value = su[k].value;
  sunDir.setFromSphericalCoords(1, D2R(90 - T.elev), D2R(T.az));
  sun.color.set(T.col); sun.intensity = T.I;
  hemi.intensity = T.hemi; hemi.color.set(T.hemiCol);
  scene.fog.color.set(T.fog); scene.fog.near = T.fogN; scene.fog.far = T.fogF;
  renderer.toneMappingExposure = T.exp;
  for (const mat of world.facadeMats) mat.emissiveIntensity = T.win;
  world.lampMat.emissiveIntensity = T.lamp;
  world.poolMat.opacity = T.pools; world.pools.visible = T.pools > 0;
  world.shopMat.emissiveIntensity = T.shop;
  bloom.strength = T.bloom; scene.environmentIntensity = T.env;
  traffic.setNight(T.night); stars.visible = T.night;
  headlight.intensity = T.head; playerBeam.visible = T.night;
  playerBeam.material.opacity = 0.32;
  envRT.dispose(); envRT = pmrem.fromScene(envScene, 0.02); scene.environment = envRT.texture;
  const btn = $('timeBtn'); if (btn) btn.textContent = T.name;
}
function cycleTime() { setTime(timeKey === 'day' ? 'sunset' : timeKey === 'sunset' ? 'night' : 'day'); }

// ---------- Eingabe ----------
const keys = {};
addEventListener('keydown', (e) => {
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys[e.code] = true;
  if (!started) return;
  if (e.code === 'KeyG') toggleGarage();
  if (e.code === 'KeyC') camMode = (camMode + 1) % 3;
  if (e.code === 'KeyR' && !garageOpen) respawn();
  if (e.code === 'KeyM') { sound.enabled = !sound.enabled; toast(sound.enabled ? 'Ton an' : 'Ton aus'); }
  if (e.code === 'KeyH') $('help').classList.toggle('hidden');
  if (e.code === 'KeyF') toggleFullscreen();
  if (e.code === 'KeyQ') setQuality(!ultra);
  if (e.code === 'KeyN') cycleTime();
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
let camYawOff = 0, camPitchOff = 0, dragging = false, lastMX = 0, lastMY = 0, dragIdle = 0;
renderer.domElement.addEventListener('mousedown', (e) => { dragging = true; lastMX = e.clientX; lastMY = e.clientY; });
addEventListener('mouseup', () => { dragging = false; });
addEventListener('mousemove', (e) => {
  if (!dragging) return;
  camYawOff -= (e.clientX - lastMX) * 0.006; camPitchOff = THREE.MathUtils.clamp(camPitchOff + (e.clientY - lastMY) * 0.004, -0.4, 0.9);
  lastMX = e.clientX; lastMY = e.clientY; dragIdle = 0;
});
// Touch-Steuerung
const touch = { left: false, right: false, gas: false, brake: false, wheelie: false };
document.querySelectorAll('[data-touch]').forEach(b => {
  const k = b.dataset.touch;
  const on = (e) => { e.preventDefault(); touch[k] = true; b.classList.add('on'); };
  const off = (e) => { e.preventDefault(); touch[k] = false; b.classList.remove('on'); };
  b.addEventListener('touchstart', on); b.addEventListener('touchend', off); b.addEventListener('touchcancel', off);
  b.addEventListener('mousedown', on); b.addEventListener('mouseup', off); b.addEventListener('mouseleave', off);
});
if ('ontouchstart' in window) document.body.classList.add('touch');

// ---------- HUD-Helfer ----------
let toastTimer = 0;
function toast(text, cls = '') {
  const el = $('toast');
  el.innerHTML = text; el.className = 'show ' + cls;
  toastTimer = 2.4;
}
function floatMoney(text, cls = '') {
  const el = document.createElement('div');
  el.className = 'float ' + cls; el.innerHTML = text;
  $('floats').appendChild(el);
  setTimeout(() => el.remove(), 2200);
}
function addMoney(v) { save.money += v; }

// ---------- Minikarte ----------
const MAP_S = 0.5; // px pro Meter
const mapExt = (3 + 1) * P + 60;
const mapBase = document.createElement('canvas');
mapBase.width = mapBase.height = Math.ceil(mapExt * 2 * MAP_S);
{
  const g = mapBase.getContext('2d');
  g.fillStyle = '#3c4a3a'; g.fillRect(0, 0, mapBase.width, mapBase.height);
  const toC = (x, z) => [(-x + mapExt) * MAP_S, (-z + mapExt) * MAP_S];
  g.fillStyle = '#5a5c60';
  const [ax, ay] = toC(4 * P, 4 * P); g.fillRect(ax, ay, 8 * P * MAP_S, 8 * P * MAP_S);
  for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
    const t = world.blockType(i, j);
    g.fillStyle = t === 'park' ? '#4f7a3a' : t === 'plaza' ? '#9a958c' : '#8a8780';
    const [x, y] = toC((i + 1) * P - 7, (j + 1) * P - 7);
    g.fillRect(x, y, 80 * MAP_S, 80 * MAP_S);
  }
  g.fillStyle = '#c9c3b8';
  for (const c of world.colliders) { const [x, y] = toC(c.maxX, c.maxZ); g.fillRect(x, y, (c.maxX - c.minX) * MAP_S, (c.maxZ - c.minZ) * MAP_S); }
  for (const r of world.ramps) { const [x, y] = toC(r.x, r.z); g.fillStyle = '#ffb02e'; g.fillRect(x - 2, y - 2, 4, 4); }
  for (const s of world.stations) {
    const [x, y] = toC(s.x, s.z);
    g.fillStyle = '#00ff88'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill();
  }
}
const mapCtx = $('minimap').getContext('2d');
function drawMap() {
  const c = $('minimap'), g = mapCtx, W = c.width;
  g.save();
  g.clearRect(0, 0, W, W);
  g.beginPath(); g.arc(W / 2, W / 2, W / 2, 0, 7); g.clip();
  g.translate(W / 2, W / 2);
  g.rotate(player.yaw);
  g.scale(2, 2);
  g.drawImage(mapBase, -(-player.x + mapExt) * MAP_S, -(-player.z + mapExt) * MAP_S);
  for (const pk of pickups) {
    if (!pk.active) continue;
    g.fillStyle = pk.gold ? '#ffd23d' : '#7dffb0';
    g.fillRect(-(pk.x - player.x) * MAP_S - 1.5, -(pk.z - player.z) * MAP_S - 1.5, 3, 3);
  }
  for (const r of mp.list()) {
    g.fillStyle = r.color; g.strokeStyle = '#000'; g.lineWidth = 1;
    g.beginPath(); g.arc(-(r.x - player.x) * MAP_S, -(r.z - player.z) * MAP_S, 3.2, 0, 7); g.fill(); g.stroke();
  }
  g.fillStyle = '#ff4d4d';
  for (const car of traffic.cars) {
    const dx = -(car.pos.x - player.x) * MAP_S, dy = -(car.pos.z - player.z) * MAP_S;
    g.fillRect(dx - 1.2, dy - 1.2, 2.4, 2.4);
  }
  g.restore();
  // Spielerpfeil
  g.fillStyle = '#ffd23d'; g.strokeStyle = '#000'; g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(W / 2, W / 2 - 9); g.lineTo(W / 2 + 6, W / 2 + 7); g.lineTo(W / 2, W / 2 + 3); g.lineTo(W / 2 - 6, W / 2 + 7); g.closePath();
  g.fill(); g.stroke();
}

// ---------- Spiel-Logik ----------
let started = false, garageOpen = false, camMode = 0;
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
const posObj = { x: 0, z: 0 };

function respawn() {
  player.x = 30; player.z = 20; player.yaw = Math.PI / 2;
  player.speed = 0; player.pitch = 0; player.pitchVel = 0; player.crashT = 0; player.airborne = false;
  player.y = world.heightAt(player.x, player.z); player.vy = 0; player.lean = 0;
  endWheelie(false);
}

function crash(reason) {
  if (player.crashT > 0) return;
  player.crashT = 2.4;
  player.crashSide = player.lean !== 0 ? Math.sign(player.lean) : (Math.random() < 0.5 ? -1 : 1);
  sound.crash();
  const lost = player.pending;
  endWheelie(false);
  toast(`💥 ${reason}` + (lost > 0.5 ? `<br><small>Wheelie-Bonus verloren: ${fmt(lost)}</small>` : ''), 'bad');
  shake = 0.6;
}

function endWheelie(success) {
  if (success && player.wheelieT > 0.4) {
    const mult = wheelieMult();
    const bonus = player.wheelieT * 25 * mult;
    const total = player.pending + bonus;
    addMoney(total);
    sound.cash();
    floatMoney(`WHEELIE ${player.wheelieT.toFixed(1)}s ×${mult.toFixed(1)}<br><b>+${fmt(total)}</b>`, 'good');
    if (player.wheelieT > save.bestWheelie) { save.bestWheelie = player.wheelieT; setTimeout(() => toast('🏆 Neuer Wheelie-Rekord!', 'good'), 400); }
  } else if (success) {
    addMoney(player.pending);
  }
  player.wheelieT = 0; player.pending = 0; player.wheelieDist = 0;
}

function wheelieMult() { return Math.min(25, 1 + player.wheelieT * 1.2) * spec.wheelieBonus; }

let shake = 0;
function updatePlayer(dt) {
  const p = player;
  const vmaxBase = spec.vmax / 3.6;
  const vmax = save.battery > 0 ? vmaxBase : 6 / 3.6;

  if (p.crashT > 0) {
    p.crashT -= dt;
    p.speed *= Math.exp(-dt * 2.5);
    p.lean += (p.crashSide * 1.4 - p.lean) * Math.min(1, dt * 7);
    p.pitch = Math.max(0, p.pitch - dt * 2); p.pitchVel = 0;
    p.x += Math.sin(p.yaw) * p.speed * dt; p.z += Math.cos(p.yaw) * p.speed * dt;
    posObj.x = p.x; posObj.z = p.z; world.collide(posObj, 0.45); p.x = posObj.x; p.z = posObj.z;
    if (p.crashT <= 0) { p.lean = 0; p.speed = 0; p.crashT = 0; }
    return;
  }

  const throttle = (keys.KeyW || keys.ArrowUp || touch.gas) ? 1 : 0;
  const brake = (keys.KeyS || keys.ArrowDown || touch.brake) ? 1 : 0;
  const steerIn = ((keys.KeyD || keys.ArrowRight || touch.right) ? 1 : 0) - ((keys.KeyA || keys.ArrowLeft || touch.left) ? 1 : 0);
  const wheelieIn = keys.Space || keys.ShiftLeft || touch.wheelie;
  p.throttle = throttle;
  scooter.mats.tail.emissiveIntensity = brake ? 6 : 1.5;

  // Längsdynamik
  let a = 0;
  if (throttle && !p.airborne) {
    const r = Math.max(0, p.speed) / vmax;
    a += spec.accel * Math.max(0, 1 - r * r) * (save.battery > 0 ? 1 : 0.4);
    if (p.speed < 0) a += 6;
  }
  if (brake && !p.airborne) {
    if (p.speed > 0.3) a -= 7.5;
    else if (p.speed > -1.6) a -= 1.8;
  }
  a -= 0.35 * Math.sign(p.speed) * (Math.abs(p.speed) > 0.05 ? 1 : 0) + 0.0035 * p.speed * Math.abs(p.speed);
  if (p.speed > vmax) a -= (p.speed - vmax) * 2;
  p.speed += a * dt;
  if (!throttle && !brake && Math.abs(p.speed) < 0.08) p.speed = 0;

  // Lenkung
  const maxSteer = 0.5 / (1 + Math.abs(p.speed) * 0.16);
  p.steer += (steerIn * maxSteer - p.steer) * Math.min(1, dt * 7);
  const grip = p.airborne ? 0 : (p.pitch > 0.1 ? 0.55 : 1);
  const yawRate = -p.speed * Math.tan(p.steer) / spec.wheelbase * grip;
  p.yaw += yawRate * dt;
  const leanT = THREE.MathUtils.clamp(Math.atan(p.speed * -yawRate / 9.81), -0.55, 0.55);
  p.lean += (leanT - p.lean) * Math.min(1, dt * 6);

  // Bewegung
  const ox = p.x, oz = p.z;
  const dist = p.speed * dt;
  p.x += Math.sin(p.yaw) * dist; p.z += Math.cos(p.yaw) * dist;

  // Hindernisse auf Bodenhöhe (Rampenkanten)
  const g0 = world.heightAt(p.x, p.z);
  if (!p.airborne && g0 - p.y > 0.3) {
    p.x = ox; p.z = oz;
    if (Math.abs(p.speed) > 5) crash('Gegen die Rampe gefahren!');
    p.speed *= -0.2;
  }

  posObj.x = p.x; posObj.z = p.z;
  const hit = world.collide(posObj, 0.42);
  p.x = posObj.x; p.z = posObj.z;
  if (hit) {
    const impact = -p.speed * (Math.sin(p.yaw) * hit.nx + Math.cos(p.yaw) * hit.nz);
    if (impact > 6) crash('Unfall! Gegen ein Hindernis gekracht.');
    else if (impact > 0.3) p.speed *= 0.4;
  }
  // Autos & Fußgänger
  tmpV.set(p.x + Math.sin(p.yaw) * 0.4, 0, p.z + Math.cos(p.yaw) * 0.4);
  const car = traffic.hit(tmpV, 0.35) || traffic.hit(posObj, 0.35);
  if (car && p.y < 1.4) {
    if (Math.abs(p.speed) > 2 || car.speed > 3) { crash('Mit einem Auto kollidiert!'); }
    p.x = ox; p.z = oz; p.speed = 0;
  }
  const ped = peds.hit(posObj, 0.35);
  if (ped && p.y < 1.4) {
    if (Math.abs(p.speed) > 3) { crash('Fußgänger umgefahren! −€50'); save.money = Math.max(0, save.money - 50); }
    p.x = ox; p.z = oz; p.speed = 0;
  }

  // Vertikal / Sprünge
  const ground = world.heightAt(p.x, p.z);
  if (!p.airborne) {
    if (ground < p.y - 0.09) {
      p.airborne = true; p.airTime = 0; p.airPitch = p.groundPitch;
    } else {
      const vyNew = (ground - p.y) / dt;
      p.vy = (ground - p.y > 0.05) ? 0 : THREE.MathUtils.clamp(vyNew, -3, 9);
      p.y = ground;
    }
  }
  if (p.airborne) {
    p.airTime += dt;
    p.vy -= 9.81 * dt;
    p.y += p.vy * dt;
    p.airPitch += (-0.15 - p.airPitch) * Math.min(1, dt * 1.2);
    p.groundPitch = p.airPitch;
    if (p.y <= ground) {
      p.airborne = false;
      const hard = p.vy < -9;
      p.y = ground; p.vy = 0;
      if (hard) crash('Zu harte Landung!');
      else if (p.airTime > 0.35) {
        const bonus = Math.pow(p.airTime, 1.5) * 300 * spec.wheelieBonus;
        addMoney(bonus); sound.cash();
        floatMoney(`AIR ${p.airTime.toFixed(2)}s<br><b>+${fmt(bonus)}</b>`, 'air');
      }
      shake = Math.min(0.3, p.airTime * 0.2);
    }
  } else {
    const fx = Math.sin(p.yaw), fz = Math.cos(p.yaw), hw = spec.wheelbase / 2;
    const hF = world.heightAt(p.x + fx * hw, p.z + fz * hw), hR = world.heightAt(p.x - fx * hw, p.z - fz * hw);
    const gp = Math.atan2(hF - hR, spec.wheelbase);
    p.groundPitch += (gp - p.groundPitch) * Math.min(1, dt * 18);
  }

  // Wheelie-Physik (einfach): Leertaste halten = Vorderrad hoch, Balance hält sich automatisch
  const pb = spec.balance;
  const canLift = Math.abs(p.speed) > 0.8;
  const target = (wheelieIn && canLift) ? pb + Math.sin(performance.now() / 500) * 0.035 : 0;
  const pacc = 42 * (target - p.pitch) - 10 * p.pitchVel;
  p.pitchVel += pacc * dt; p.pitch += p.pitchVel * dt;
  if (p.pitch < 0) { p.pitch = 0; p.pitchVel = Math.max(0, p.pitchVel); }
  const inWheelie = p.pitch > 0.12 && !p.airborne;

  // Geld & Akku
  const meters = Math.abs(dist);
  if (meters > 0) {
    save.totalDist += meters;
    save.battery = Math.max(0, save.battery - meters / (spec.range * 1000 / 6) * (inWheelie ? 1.3 : 1));
    if (p.speed > 0.5) {
      if (inWheelie) {
        p.wheelieT += dt; p.wheelieDist += meters;
        p.pending += meters * MONEY_PER_M * wheelieMult();
      } else {
        addMoney(meters * MONEY_PER_M);
      }
    }
  }
  if (!inWheelie && p.wheelieT > 0 && p.pitch < 0.04 && p.crashT <= 0) endWheelie(true);
}

let chargingNear = false;
function updateCharging(dt) {
  chargingNear = false;
  for (const s of world.stations) {
    s.bolt.rotation.y += dt * 1.5;
    const d = Math.hypot(player.x - s.x, player.z - s.z);
    if (d < 1.8 && Math.abs(player.speed) < 1.5) {
      chargingNear = true;
      if (save.battery < 1) save.battery = Math.min(1, save.battery + dt * 0.15);
    }
  }
}

// ---------- Darstellung Spieler ----------
const gripL = new THREE.Vector3(), gripR = new THREE.Vector3();
function updatePlayerVisual(dt) {
  const p = player;
  p.visY += (p.y - p.visY) * Math.min(1, dt * (p.airborne ? 60 : 25));
  p.root.position.set(p.x, p.visY, p.z);
  p.root.rotation.y = p.yaw;
  p.leanG.rotation.z = p.lean;
  p.pitchPivot.rotation.x = -(p.groundPitch + p.pitch);
  scooter.steer.rotation.y = -p.steer * 1.2;
  const spin = p.speed * dt / spec.wheelR;
  scooter.rearWheel.rotation.x += spin;
  if (p.pitch < 0.05 || p.airborne) scooter.frontWheel.rotation.x += spin;
  else scooter.frontWheel.rotation.x += spin * 0.98;
  // Griffe in Körper-Koordinaten
  p.root.updateMatrixWorld(true);
  scooter.grips.L.getWorldPosition(gripL); p.body.worldToLocal(gripL);
  scooter.grips.R.getWorldPosition(gripR); p.body.worldToLocal(gripR);
  rider.poseRiding({ L: gripL, R: gripR }, scooter.deckTop, scooter.deckCenterZ, {
    crouch: 0.04 + Math.min(0.1, Math.abs(p.speed) * 0.004) + (p.airborne ? 0.12 : 0),
    pitch: p.pitch,
  });
  rider.head.visible = camMode !== 2;
}

// ---------- Kamera ----------
let garageAngle = 0;
const camTarget = new THREE.Vector3();
function updateCamera(dt) {
  const p = player;
  if (!dragging) { dragIdle += dt; if (dragIdle > 1.5) { camYawOff *= Math.exp(-dt * 2); camPitchOff *= Math.exp(-dt * 2); } }
  let fov = 60;
  if (garageOpen) {
    garageAngle += dt * 0.35;
    const r = 5;
    tmpV.set(p.x + Math.sin(p.yaw + garageAngle) * r, p.y + 1.4, p.z + Math.cos(p.yaw + garageAngle) * r);
    camera.position.lerp(tmpV, Math.min(1, dt * 3));
    camTarget.set(p.x, p.y + 0.3, p.z);
    camera.lookAt(camTarget);
  } else if (camMode === 2) {
    tmpV.copy(rider.j.headC); tmpV.y += 0.04; tmpV.z += 0.06;
    player.body.localToWorld(tmpV);
    camera.position.copy(tmpV);
    tmpV2.set(0, rider.j.headC.y - 0.35, 10);
    player.body.localToWorld(tmpV2);
    camera.lookAt(tmpV2);
    fov = 75 + Math.min(15, Math.abs(p.speed) * 0.5);
  } else {
    const dist = (camMode === 0 ? 4.3 : 2.6) + Math.abs(p.speed) * 0.05;
    const h = (camMode === 0 ? 1.85 : 1.55) + camPitchOff * 2.5;
    const yaw = p.yaw + camYawOff + (p.speed < -0.5 ? Math.PI : 0) * 0;
    tmpV.set(p.x - Math.sin(yaw) * dist, p.visY + h, p.z - Math.cos(yaw) * dist);
    const gy = world.heightAt(tmpV.x, tmpV.z) + 0.3;
    if (tmpV.y < gy) tmpV.y = gy;
    const k = 1 - Math.exp(-dt * 6);
    camera.position.lerp(tmpV, k);
    camTarget.set(p.x + Math.sin(p.yaw) * 1.5, p.visY + 1.15, p.z + Math.cos(p.yaw) * 1.5);
    camera.lookAt(camTarget);
    fov = 60 + Math.min(22, Math.abs(p.speed) * 0.7);
  }
  if (shake > 0) {
    shake = Math.max(0, shake - dt);
    camera.position.x += (Math.random() - 0.5) * shake * 0.4;
    camera.position.y += (Math.random() - 0.5) * shake * 0.4;
  }
  // leichtes Vibrieren bei hoher Geschwindigkeit
  const vib = Math.min(1, Math.abs(p.speed) / 20) * 0.006 * (camMode === 2 ? 2 : 1);
  camera.position.y += (Math.random() - 0.5) * vib;
  camera.fov += (fov - camera.fov) * Math.min(1, dt * 3);
  camera.updateProjectionMatrix();

  // Schatten folgen dem Spieler (auf Texel gerastert, damit sie nicht flimmern)
  const texel = 110 / 2048;
  const cx = Math.round(p.x / texel) * texel, cz = Math.round(p.z / texel) * texel;
  sun.target.position.set(cx, 0, cz);
  sun.position.set(cx + sunDir.x * 200, sunDir.y * 200, cz + sunDir.z * 200);
}

// ---------- HUD ----------
function updateHUD(dt) {
  const p = player;
  $('money').textContent = fmt(save.money);
  const kmh = Math.abs(p.speed) * 3.6;
  $('speed').textContent = Math.round(kmh);
  const frac = Math.min(1, kmh / spec.vmax);
  const arc = $('speedArc');
  arc.style.strokeDasharray = `${(frac * 188).toFixed(1)} 251`;
  arc.style.stroke = frac < 0.6 ? '#3ddc84' : frac < 0.9 ? '#ffd23d' : '#ff4d4d';
  const bat = save.battery;
  $('batFill').style.width = (bat * 100).toFixed(0) + '%';
  $('batFill').style.background = bat > 0.5 ? '#3ddc84' : bat > 0.2 ? '#ffc53d' : '#ff4d4d';
  $('batText').textContent = (bat * 100).toFixed(0) + '%' + (chargingNear && bat < 1 ? ' ⚡ lädt…' : '');
  $('batWarn').classList.toggle('hidden', bat > 0.12);
  // Wheelie
  const wm = $('wheelie');
  const showW = p.pitch > 0.02 && p.crashT <= 0;
  wm.classList.toggle('active', showW);
  if (showW) {
    const pb = spec.balance, max = pb + 0.42;
    $('wMarker').style.bottom = (Math.min(1, p.pitch / max) * 100) + '%';
    $('wZone').style.bottom = ((pb - 0.1) / max * 100) + '%';
    $('wZone').style.height = (0.2 / max * 100) + '%';
    $('wMult').textContent = '×' + wheelieMult().toFixed(1);
    $('wTime').textContent = p.wheelieT.toFixed(1) + 's';
    $('wPending').textContent = '+' + fmt(p.pending);
  }
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) $('toast').className = ''; }
  $('stats').textContent = `Strecke: ${(save.totalDist / 1000).toFixed(2)} km · Bester Wheelie: ${save.bestWheelie.toFixed(1)} s`;
}

// ---------- Spielerliste (Mehrspieler) ----------
function renderPlayers() {
  const box = $('players');
  const list = mp.list();
  box.classList.toggle('hidden', !mp.room);
  if (!mp.room) return;
  box.replaceChildren();
  const head = document.createElement('div'); head.className = 'ph';
  head.textContent = (mp.online ? '🟢 Online' : '🟡 Verbinde…') + ` · ${list.length + 1} Spieler`;
  box.appendChild(head);
  const all = [{ name: save.name + ' (du)', color: save.color, money: save.money, me: true }, ...list].sort((a, b) => b.money - a.money).slice(0, 10);
  for (const p of all) {
    const row = document.createElement('div'); row.className = 'pr' + (p.me ? ' me' : '');
    const dot = document.createElement('i'); dot.style.background = p.color;
    const nm = document.createElement('span'); nm.textContent = p.name;
    const mo = document.createElement('em'); mo.textContent = fmt(p.money);
    row.append(dot, nm, mo); box.appendChild(row);
  }
}
mp.onListChange = renderPlayers;
setInterval(renderPlayers, 1000);

// ---------- Garage ----------
let previewId = null, garageBrand = 'Alle';
function bar(v, max) { return `<div class="bar"><i style="width:${Math.min(100, v / max * 100)}%"></i></div>`; }
function renderGarage() {
  const tabs = $('garageTabs');
  tabs.innerHTML = '';
  for (const b of ['Alle', ...BRANDS]) {
    const t = document.createElement('button');
    t.className = 'tab' + (b === garageBrand ? ' on' : '');
    t.textContent = b;
    t.addEventListener('click', () => { garageBrand = b; renderGarage(); });
    tabs.appendChild(t);
  }
  const list = $('garageList');
  list.innerHTML = '';
  for (const s of SCOOTERS) {
    if (garageBrand !== 'Alle' && s.brand !== garageBrand) continue;
    const owned = save.owned.includes(s.id);
    const el = document.createElement('div');
    el.className = 'card' + (s.id === previewId ? ' sel' : '') + (s.id === save.selected ? ' active' : '');
    el.innerHTML = `
      <div class="brand" style="color:${s.colors.text === '#ffffff' || s.colors.text === '#222222' ? '#ffd23d' : s.colors.text}">${s.brand}</div>
      <div class="name">${s.name}</div>
      <div class="desc">${s.desc}</div>
      <div class="st"><span>Speed</span>${bar(s.vmax, 110)}<em>${s.vmax} km/h</em></div>
      <div class="st"><span>Power</span>${bar(s.accel, 9)}<em>${s.accel.toFixed(1)}</em></div>
      <div class="st"><span>Akku</span>${bar(s.range, 150)}<em>${s.range} km</em></div>
      <div class="st"><span>Wheelie</span>${bar(s.wheelieBonus, 3)}<em>×${s.wheelieBonus.toFixed(2)}</em></div>
      <button>${s.id === save.selected ? '✔ Ausgewählt' : owned ? 'Fahren' : (save.money >= s.price ? 'Kaufen ' : '🔒 ') + fmt(s.price)}</button>`;
    el.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') {
        if (owned) { save.selected = s.id; previewId = s.id; persist(); toggleGarage(); return; }
        if (save.money >= s.price) {
          save.money -= s.price; save.owned.push(s.id); save.selected = s.id; previewId = s.id; persist();
          sound.cash(); toast(`🎉 ${s.brand} ${s.name} gekauft!`, 'good');
          setScooter(s.id); renderGarage(); return;
        }
        toast(`Dir fehlen noch ${fmt(s.price - save.money)}`, 'bad');
        return;
      }
      previewId = s.id; setScooter(s.id); renderGarage();
    });
    list.appendChild(el);
  }
}
function toggleGarage() {
  garageOpen = !garageOpen;
  $('garage').classList.toggle('hidden', !garageOpen);
  if (garageOpen) {
    previewId = save.selected; garageAngle = 0.6; player.speed = 0; player.pitch = 0;
    renderGarage();
  } else {
    if (spec.id !== save.selected) setScooter(save.selected);
  }
}
$('garageBtn').addEventListener('click', () => { if (started) toggleGarage(); });
$('garageClose').addEventListener('click', () => toggleGarage());

// ---------- Vollbild ----------
function toggleFullscreen(force) {
  try {
    const el = document.documentElement;
    if (!document.fullscreenElement || force) (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el)?.catch?.(() => {});
    else document.exitFullscreen?.();
  } catch { /* nicht erlaubt */ }
}
$('fsBtn').addEventListener('click', () => toggleFullscreen());
$('qualityBtn').addEventListener('click', () => setQuality(!ultra));
setQuality(ultra);

// ---------- Start ----------
$('startBtn').addEventListener('click', () => {
  const nm = $('nameInput').value.replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 16);
  if (nm) save.name = nm;
  persist();
  started = true;
  toggleFullscreen(true);
  $('start').classList.add('hidden');
  sound.start();
  toast('Sammle 💵 Geldscheine ein! Leertaste halten = Wheelie mit Multiplikator', 'good');
});

// Debug-Zugriff (Konsole)
window.__game = { player, save, world, traffic };

$('nameInput').value = save.name;
$('timeBtn').addEventListener('click', () => cycleTime());
setTime('day');

// ---------- Hauptschleife ----------
respawn();
const clock = new THREE.Clock();
let introAngle = 0;
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, clock.getDelta());
  if (started && !garageOpen) {
    const steps = dt > 0.02 ? 2 : 1;
    for (let i = 0; i < steps; i++) updatePlayer(dt / steps);
    updateCharging(dt);
  }
  traffic.update(dt, [{ x: player.x, z: player.z }, ...mp.list()]);
  world.updateSignals(clock.elapsedTime);
  mp.update(dt);
  if (started) mp.send({ x: player.x, y: player.visY, z: player.z, yaw: player.yaw, lean: player.lean, pitch: player.pitch, gp: player.groundPitch,
    steer: player.steer, speed: player.speed, scooter: spec.id, name: save.name, color: save.color, money: save.money, air: player.airborne, crash: player.crashT > 0 }, performance.now());
  scooter.updateDisplay(Math.abs(player.speed) * 3.6, save.battery);
  peds.update(dt, camera.position);
  updatePickups(dt, clock.elapsedTime);
  updatePlayerVisual(dt);
  if (!started) {
    introAngle += dt * 0.15;
    camera.position.set(player.x + Math.sin(introAngle) * 6, player.y + 1.6, player.z + Math.cos(introAngle) * 6);
    camera.lookAt(player.x, player.y + 0.8, player.z);
  } else updateCamera(dt);
  sound.update(Math.abs(player.speed), player.throttle || 0, spec.vmax / 3.6);
  updateHUD(dt);
  drawMap();
  composer.render();
}
loop();
