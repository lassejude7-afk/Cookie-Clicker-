// Begehbare Innenräume (eigene Szenen)
import * as THREE from 'three';
import { Human, makeVehicle } from './models.js';
import { tileTexture, parkettTexture, labelTexture, woodTexture } from './textures.js';

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...o });

function room(W, D, H, opts) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101010);
  const floorTex = opts.floor.clone();
  floorTex.repeat.set(W / 4, D / 4);
  floorTex.needsUpdate = true;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D).rotateX(-Math.PI / 2), std(0xffffff, { map: floorTex, roughness: opts.floorRough ?? 0.4 }));
  floor.receiveShadow = true;
  scene.add(floor);
  const walls = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), std(opts.wall, { side: THREE.BackSide, roughness: 0.9 }));
  walls.position.y = H / 2;
  walls.receiveShadow = true;
  scene.add(walls);
  // Sockelleiste
  const base = new THREE.Mesh(new THREE.BoxGeometry(W - 0.02, 0.15, D - 0.02), std(0x333333, { side: THREE.BackSide }));
  base.position.y = 0.075;
  scene.add(base);
  // Lichter
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.1));
  const lp = opts.lights || [[0, 0]];
  for (const [x, z] of lp) {
    const l = new THREE.PointLight(opts.lightColor || 0xfff1e0, 25, 30, 1.5);
    l.position.set(x, H - 0.4, z);
    scene.add(l);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 1.6), std(0xffffff, { emissive: 0xfff6e0, emissiveIntensity: 2 }));
    panel.position.set(x, H - 0.03, z);
    scene.add(panel);
  }
  const key = new THREE.DirectionalLight(0xffffff, 0.8);
  key.position.set(3, H, 5);
  scene.add(key);
  // Tür (Ausgang)
  const door = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.8), std(0x2a3540, { metalness: 0.6, roughness: 0.2, emissive: 0x99bbdd, emissiveIntensity: 0.4 }));
  door.position.set(0, 1.4, D / 2 - 0.02);
  door.rotation.y = Math.PI;
  scene.add(door);
  const exitSign = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.3), std(0xffffff, { map: labelTexture('AUSGANG', { bg: '#0a8f3c', w: 256, h: 80, font: 'bold 50px Arial' }), emissive: 0xffffff, emissiveMap: labelTexture('AUSGANG', { bg: '#0a8f3c', w: 256, h: 80, font: 'bold 50px Arial' }), emissiveIntensity: 0.8 }));
  exitSign.position.set(0, 3.1, D / 2 - 0.03);
  exitSign.rotation.y = Math.PI;
  scene.add(exitSign);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4fc3ff, transparent: true, opacity: 0.6 }));
  ring.position.set(0, 0.02, D / 2 - 1.2);
  scene.add(ring);
  return {
    scene, W, D, H,
    spawn: { x: 0, z: D / 2 - 2.4, ry: Math.PI },
    colliders: [],
    actions: [{ x: 0, z: D / 2 - 1.2, r: 1.3, action: 'exit', label: 'Verlassen' }],
    updaters: [],
  };
}

function addBox(R, x, y, z, w, h, d, material, collide = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y + h / 2, z);
  m.castShadow = m.receiveShadow = true;
  R.scene.add(m);
  if (collide) R.colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });
  return m;
}

function npc(R, outfit, x, z, ry = 0) {
  const h = new Human(outfit);
  h.root.position.set(x, 0, z);
  h.root.rotation.y = ry;
  R.scene.add(h.root);
  R.updaters.push((dt) => h.animate(dt, 0, 'walk'));
  return h;
}

function sign(R, text, x, y, z, w, h, bg, fg = '#fff', ry = 0) {
  const t = labelTexture(text, { bg, fg });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), std(0xffffff, { map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.5 }));
  m.position.set(x, y, z);
  m.rotation.y = ry;
  R.scene.add(m);
  return m;
}

export function buildInteriors() {
  const I = {};

  // ---------------- Eisdiele ----------------
  {
    const R = room(14, 12, 4.2, { floor: tileTexture('#ffffff', '#f7c6d9'), wall: 0xffe6f0, lights: [[-3, 0], [3, 0]] });
    const glass = std(0xaaddff, { transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.3 });
    addBox(R, 0, 0, -2.5, 9, 1, 1.2, std(0xffffff, { roughness: 0.3 }));
    addBox(R, 0, 1, -2.5, 9, 0.35, 1.2, glass, false);
    const flavors = [0xfff1c9, 0x8b4a2b, 0xff6f91, 0x9be37b, 0xffd54f, 0xb39ddb, 0x4fc3f7, 0xff8a65];
    flavors.forEach((c, i) => {
      const tub = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 0.7), std(c, { roughness: 0.5 }));
      tub.position.set(-3.6 + i * 1.03, 1.05, -2.5);
      R.scene.add(tub);
    });
    sign(R, 'GELATO • EIS • SORBET', 0, 3.2, -5.95, 8, 1.2, '#ff7eb6');
    addBox(R, 0, 0, -5.3, 10, 2.2, 1, std(0xf8f8f8));
    // Tische
    for (const [x, z] of [[-4, 3], [4, 3], [-4, 0.5], [4, 0.5]]) {
      addBox(R, x, 0, z, 1.1, 0.78, 1.1, std(0xffffff, { roughness: 0.2 }));
      for (const s of [-1, 1]) addBox(R, x + s * 1, 0, z, 0.45, 0.45, 0.45, std(0xff7eb6), false);
    }
    npc(R, { skin: 0xf5d0b5, shirt: 0xffffff, pants: 0xff7eb6, hair: 0x3b2414, hat: 'cap' }, 0, -3.6, 0);
    R.actions.push({ x: 0, z: -1.4, r: 1.6, action: 'eisdiele', label: 'Eis bestellen' });
    R.actions.push({ x: 3.5, z: -1.4, r: 1.2, action: 'rob', label: 'Kasse ausrauben', value: [200, 600], stars: 2 });
    I.eisdiele = R;
  }

  // ---------------- Autohaus ----------------
  {
    const R = room(34, 26, 7, { floor: tileTexture('#f2f2f2', '#e6e6e6'), wall: 0xf4f4f4, lights: [[-8, -4], [8, -4], [-8, 5], [8, 5], [0, 0]], floorRough: 0.15 });
    const cars = [['sportwagen', 0xffd400, -10, -5], ['supersport', 0x00c853, 0, -6], ['suv', 0x263238, 10, -5], ['limousine', 0xb71c1c, -9, 4], ['scooter', 0x2a2c30, 6, 5], ['scootermax', 0x1e88e5, 8, 5]];
    for (const [t, c, x, z] of cars) {
      const plat = new THREE.Mesh(new THREE.CylinderGeometry(t.startsWith('scooter') ? 1 : 3.3, t.startsWith('scooter') ? 1 : 3.3, 0.2, 40), std(0x222222, { metalness: 0.8, roughness: 0.2 }));
      plat.position.set(x, 0.1, z);
      R.scene.add(plat);
      const v = makeVehicle(t, c);
      v.group.position.set(x, 0.2, z);
      R.scene.add(v.group);
      R.updaters.push((dt) => (v.group.rotation.y += dt * 0.3));
      R.colliders.push({ x0: x - 2.6, x1: x + 2.6, z0: z - 2.6, z1: z + 2.6 });
    }
    sign(R, 'AUTOHAUS PREMIUM', 0, 5.3, -12.95, 14, 2, '#111');
    addBox(R, 0, 0, 1, 4, 1.05, 1.4, std(0xffffff, { roughness: 0.2 }));
    npc(R, { skin: 0xc68863, shirt: 0x222222, pants: 0x222222, hair: 0x111111 }, 0, 0, Math.PI);
    R.actions.push({ x: 0, z: 2.6, r: 1.8, action: 'autohaus', label: 'Fahrzeug kaufen' });
    I.autohaus = R;
  }

  // ---------------- Polizeiwache ----------------
  {
    const R = room(22, 18, 4, { floor: tileTexture('#d5dbe3', '#c3cad4'), wall: 0xdfe6ee, lights: [[-5, -3], [5, -3], [0, 4]], lightColor: 0xe8f0ff });
    sign(R, 'POLIZEI – EINSATZZENTRALE', 0, 3, -8.95, 10, 1.3, '#0b3d91');
    addBox(R, 0, 0, -3, 6, 1.1, 1.2, std(0x37474f));
    for (const [x, z] of [[-7, -1], [-7, 3], [7, -1], [7, 3]]) {
      addBox(R, x, 0, z, 2.4, 0.78, 1.2, std(0x8d6e63));
      const pc = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.05), std(0x111111, { emissive: 0x1e88e5, emissiveIntensity: 0.6 }));
      pc.position.set(x, 1.05, z - 0.3);
      R.scene.add(pc);
    }
    // Zellen
    const bars = std(0x555555, { metalness: 0.9, roughness: 0.3 });
    for (let i = 0; i < 12; i++) addBox(R, -10.9 + 0.01, 0, -8 + i * 0.4, 0.06, 3.5, 0.06, bars, false);
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.5), bars);
      b.position.set(-9 + i * 0.4, 1.75, -5.2);
      R.scene.add(b);
    }
    R.colliders.push({ x0: -11, x1: -5.5, z0: -9, z1: -5.2 });
    npc(R, { skin: 0xe0ac85, shirt: 0x1d3b7a, pants: 0x10204a, hair: 0x555555, hat: 'police' }, 0, -4.2, 0);
    R.actions.push({ x: 0, z: -1.6, r: 1.8, action: 'police', label: 'Mit dem Polizeichef sprechen' });
    I.police = R;
  }

  // ---------------- Modeladen ----------------
  {
    const R = room(16, 14, 4, { floor: parkettTexture(), wall: 0xefe6fa, lights: [[-4, 0], [4, 0]] });
    sign(R, 'MODE & STYLE', 0, 3, -6.95, 6, 1.2, '#5b2a86');
    for (let r = 0; r < 3; r++) {
      const x = -5 + r * 5;
      addBox(R, x, 1.6, 1, 3, 0.05, 0.05, std(0xaaaaaa, { metalness: 1 }), false);
      for (let k = 0; k < 7; k++) {
        const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 0.5), std(new THREE.Color().setHSL((r * 7 + k) / 21, 0.7, 0.5)));
        shirt.position.set(x - 1.3 + k * 0.43, 1.2, 1);
        R.scene.add(shirt);
      }
      R.colliders.push({ x0: x - 1.6, x1: x + 1.6, z0: 0.6, z1: 1.4 });
    }
    const mirror = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.6), std(0xffffff, { metalness: 1, roughness: 0.02 }));
    mirror.position.set(7.95, 1.5, -3);
    mirror.rotation.y = -Math.PI / 2;
    R.scene.add(mirror);
    addBox(R, 0, 0, -4.5, 3, 1.05, 1, std(0xffffff));
    npc(R, { skin: 0xf5d0b5, shirt: 0x5b2a86, pants: 0x111111, hair: 0xe6c46a }, 0, -5.5, 0);
    R.actions.push({ x: 0, z: -3.2, r: 1.8, action: 'mode', label: 'Outfit ändern' });
    R.actions.push({ x: 1.8, z: -3.2, r: 1, action: 'rob', label: 'Kasse ausrauben', value: [300, 900], stars: 2 });
    I.mode = R;
  }

  // ---------------- Bootshop ----------------
  {
    const R = room(18, 14, 5, { floor: woodTexture(), wall: 0xe3f2fd, lights: [[-4, 0], [4, 0]] });
    sign(R, 'BOOTSHOP – BOOTE & JETSKIS', 0, 3.6, -6.95, 9, 1.2, '#0a6fb5');
    const b = makeVehicle('speedboot', 0x0a6fb5);
    b.group.position.set(-4, 0.6, 1);
    b.group.rotation.y = 0.6;
    R.scene.add(b.group);
    const j = makeVehicle('jetski', 0xff1744);
    j.group.position.set(5, 0.4, 2);
    j.group.rotation.y = -0.5;
    R.scene.add(j.group);
    R.colliders.push({ x0: -7, x1: -1, z0: -2.5, z1: 4.5 }, { x0: 3.8, x1: 6.2, z0: 0.5, z1: 3.5 });
    addBox(R, 2, 0, -4.5, 3.5, 1.05, 1, std(0xffffff));
    npc(R, { skin: 0x8d5a3b, shirt: 0xffffff, pants: 0x0a6fb5, hair: 0x111111, hat: 'cap' }, 2, -5.5, 0);
    R.actions.push({ x: 2, z: -3.2, r: 1.8, action: 'bootshop', label: 'Boot kaufen' });
    I.bootshop = R;
  }

  // ---------------- Heliport ----------------
  {
    const R = room(24, 20, 9, { floor: tileTexture('#9e9e9e', '#8e8e8e'), wall: 0xc0c4c8, lights: [[-5, 0], [5, 0]] });
    sign(R, 'HELIPORT', 0, 6, -9.95, 8, 1.6, '#333', '#ffd400');
    const h = makeVehicle('heli', 0xd32f2f);
    h.group.position.set(-3, 0, -2);
    h.group.rotation.y = 0.5;
    R.scene.add(h.group);
    R.colliders.push({ x0: -6, x1: 0, z0: -8, z1: 2 });
    addBox(R, 6, 0, -3, 3, 1.05, 1, std(0xffffff));
    npc(R, { skin: 0xe0ac85, shirt: 0xff9800, pants: 0x333333, hair: 0x8a5a2b }, 6, -4, 0);
    R.actions.push({ x: 6, z: -1.6, r: 1.8, action: 'heliport', label: 'Helikopter kaufen' });
    I.heliport = R;
  }

  // ---------------- Bank ----------------
  {
    const R = room(20, 16, 6, { floor: tileTexture('#f4efe4', '#e2dccd'), wall: 0xf5efe0, lights: [[-5, 0], [5, 0]], floorRough: 0.1 });
    sign(R, 'STADTBANK', 0, 4.8, -7.95, 7, 1.4, '#1d4d2b', '#f2d16b');
    addBox(R, 0, 0, -3, 12, 1.1, 0.8, std(0x5d4037, { roughness: 0.4 }));
    addBox(R, 0, 1.1, -3, 12, 1.2, 0.05, std(0xaaddff, { transparent: true, opacity: 0.3 }), false);
    for (const x of [-3, 3]) npc(R, { skin: 0xf5d0b5, shirt: 0xffffff, pants: 0x222222, hair: 0x3b2414 }, x, -4, 0);
    const vault = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.4, 40), std(0x9e9e9e, { metalness: 1, roughness: 0.25 }));
    vault.rotation.x = Math.PI / 2;
    vault.position.set(8, 2, -7.7);
    R.scene.add(vault);
    const wheelV = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.06, 8, 24), std(0xffd700, { metalness: 1, roughness: 0.2 }));
    wheelV.position.set(8, 2, -7.4);
    R.scene.add(wheelV);
    R.updaters.push((dt) => (wheelV.rotation.z += dt * 0.2));
    R.actions.push({ x: 0, z: -1.8, r: 1.8, action: 'bank', label: 'Zum Bankschalter' });
    R.actions.push({ x: 8, z: -6.2, r: 1.6, action: 'robbank', label: 'TRESOR KNACKEN' });
    I.bank = R;
  }

  // ---------------- Haus ----------------
  {
    const R = room(14, 12, 3.2, { floor: parkettTexture(), wall: 0xf7f1e6, lights: [[-3, 0], [3, 0]], lightColor: 0xffe2b8 });
    // Sofa
    const sofaM = std(0x37474f, { roughness: 0.95 });
    addBox(R, -3, 0, -4, 4, 0.5, 1.2, sofaM);
    addBox(R, -3, 0.5, -4.5, 4, 0.6, 0.3, sofaM, false);
    // TV
    addBox(R, -3, 0, 0, 3, 0.5, 0.6, std(0x5d4037));
    const tv = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.3, 0.08), std(0x050505, { emissive: 0x3a6ea5, emissiveIntensity: 0.4 }));
    tv.position.set(-3, 1.2, 0);
    R.scene.add(tv);
    // Bett
    addBox(R, 4, 0, -3.5, 2.4, 0.5, 3.2, std(0xffffff));
    addBox(R, 4, 0.5, -4.8, 2.4, 0.4, 0.6, std(0x90caf9), false);
    addBox(R, 4, 0, -5.2, 2.6, 1.2, 0.2, std(0x6d4c41));
    // Küche
    addBox(R, 5.5, 0, 2.5, 2.4, 0.95, 4, std(0xeeeeee));
    // Pflanze
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.25, 0.5), std(0xbf6c3a));
    pot.position.set(-6, 0.25, 4.5);
    const plant = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 1), std(0x2e7d32, { flatShading: true }));
    plant.position.set(-6, 1, 4.5);
    R.scene.add(pot, plant);
    R.actions.push({ x: -3, z: -2.8, r: 1.6, action: 'house', label: 'Zuhause-Menü' });
    I.house = R;
  }

  for (const k in I) I[k].id = k;
  return I;
}
