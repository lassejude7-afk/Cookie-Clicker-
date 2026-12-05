// E-Scooter City Simulator – Hauptspiel
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { World, P } from './world.js';
import { SCOOTERS, buildScooter } from './scooters.js';
import { Human } from './human.js';
import { Traffic, Pedestrians } from './traffic.js';
import { Sound } from './audio.js';

// ---------- Konstanten ----------
const MONEY_PER_M = 0.25;     // € pro gefahrenem Meter
const SAVE_KEY = 'escooter-sim-v1';
const $ = (id) => document.getElementById(id);
const fmt = (v) => '€' + v.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------- Spielstand ----------
const save = Object.assign({ money: 0, owned: ['xiaomi-4lite'], selected: 'xiaomi-4lite', battery: 1, bestWheelie: 0, totalDist: 0 },
  (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || '{}'); } catch { return {}; } })());
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* kein Speicher verfügbar */ } };
setInterval(persist, 3000);

// ---------- Renderer / Szene ----------
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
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
scene.environment = pmrem.fromScene(envScene, 0.02).texture;
scene.environmentIntensity = 0.8;
scene.fog = new THREE.Fog(0xcfd6dc, 120, 820);

const hemi = new THREE.HemisphereLight(0xc4dcff, 0x6b5a45, 0.7);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe0b5, 3.2);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
const SC = sun.shadow.camera;
SC.left = -55; SC.right = 55; SC.top = 55; SC.bottom = -55; SC.near = 1; SC.far = 400;
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.04;
scene.add(sun, sun.target);

// Post-Processing (MSAA + Bloom)
const rt = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 });
const composer = new EffectComposer(renderer, rt);
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.32, 0.5, 0.92);
composer.addPass(bloom);
composer.addPass(new OutputPass());

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight); composer.setSize(innerWidth, innerHeight);
});

// ---------- Welt ----------
const world = new World(scene);
const traffic = new Traffic(scene, 24);
const peds = new Pedestrians(scene, world, 28);
const sound = new Sound();

// ---------- Spieler ----------
const player = {
  root: new THREE.Group(), leanG: new THREE.Group(), pitchPivot: new THREE.Group(), body: new THREE.Group(),
  x: 30, z: 20, y: 0.12, vy: 0, yaw: Math.PI / 2, speed: 0, steer: 0, lean: 0,
  pitch: 0, pitchVel: 0, groundPitch: 0, airborne: false, airTime: 0, airPitch: 0,
  crashT: 0, crashSide: 1, wheelieT: 0, wheelieDist: 0, pending: 0, visY: 0.12,
};
player.root.add(player.leanG); player.leanG.add(player.pitchPivot); player.pitchPivot.add(player.body);
scene.add(player.root);
const rider = new Human({ skin: 0xe0ac87, hair: 0x3a2618, shirt: 0x23272e, pants: 0x2c3e5c, shoes: 0xf0f0f0, helmet: 0x1c1c1e, female: false });
player.body.add(rider.group);

let scooter = null, spec = null;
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

// ---------- Eingabe ----------
const keys = {};
addEventListener('keydown', (e) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys[e.code] = true;
  if (!started) return;
  if (e.code === 'KeyG') toggleGarage();
  if (e.code === 'KeyC') camMode = (camMode + 1) % 3;
  if (e.code === 'KeyR' && !garageOpen) respawn();
  if (e.code === 'KeyM') { sound.enabled = !sound.enabled; toast(sound.enabled ? 'Ton an' : 'Ton aus'); }
  if (e.code === 'KeyH') $('help').classList.toggle('hidden');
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
  if (success && player.wheelieT > 0.6) {
    const mult = wheelieMult();
    const bonus = player.wheelieT * 4 * mult;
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

function wheelieMult() { return Math.min(10, 1 + player.wheelieT * 0.6) * spec.wheelieBonus; }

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
        const bonus = Math.pow(p.airTime, 1.5) * 25 * spec.wheelieBonus;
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

  // Wheelie-Physik
  const G = 7.5, pb = spec.balance;
  const canLift = p.speed > 1.5 && (p.pitch > 0 || !p.airborne);
  if (p.pitch > 0 || (wheelieIn && canLift)) {
    let acc = G * Math.sin(p.pitch - pb) * 1.15;
    if (wheelieIn && canLift) acc += 1.75 * G * pb;
    else acc -= 0.45 * G * pb;
    if (throttle && canLift) acc += 0.35 * G * pb * (1 - Math.min(1, p.speed / vmax));
    if (brake) acc -= 2.2 * G * pb;
    acc -= 2.2 * p.pitchVel;
    p.pitchVel += acc * dt;
    p.pitch += p.pitchVel * dt;
    if (p.pitch < 0) { p.pitch = 0; p.pitchVel = 0; }
    if (p.pitch > pb + 0.42) crash('Überschlagen! Wheelie zu steil.');
  }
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

// ---------- Garage ----------
let previewId = null;
function bar(v, max) { return `<div class="bar"><i style="width:${Math.min(100, v / max * 100)}%"></i></div>`; }
function renderGarage() {
  const list = $('garageList');
  list.innerHTML = '';
  for (const s of SCOOTERS) {
    const owned = save.owned.includes(s.id);
    const el = document.createElement('div');
    el.className = 'card' + (s.id === previewId ? ' sel' : '') + (s.id === save.selected ? ' active' : '');
    el.innerHTML = `
      <div class="brand b-${s.brand.toLowerCase()}">${s.brand}</div>
      <div class="name">${s.name}</div>
      <div class="desc">${s.desc}</div>
      <div class="st"><span>Speed</span>${bar(s.vmax, 80)}<em>${s.vmax} km/h</em></div>
      <div class="st"><span>Power</span>${bar(s.accel, 7)}<em>${s.accel.toFixed(1)}</em></div>
      <div class="st"><span>Akku</span>${bar(s.range, 90)}<em>${s.range} km</em></div>
      <div class="st"><span>Wheelie</span>${bar(s.wheelieBonus, 2)}<em>×${s.wheelieBonus.toFixed(2)}</em></div>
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

// ---------- Start ----------
$('startBtn').addEventListener('click', () => {
  started = true;
  $('start').classList.add('hidden');
  sound.start();
  toast('Fahr los und verdiene Geld! Wheelies (Leertaste) = Multiplikator 💸', 'good');
});

// Debug-Zugriff (Konsole)
window.__game = { player, save, world, traffic };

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
  traffic.update(dt, [{ x: player.x, z: player.z }]);
  peds.update(dt, camera.position);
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
