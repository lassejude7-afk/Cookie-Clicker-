// Die Fahrwelt: Rennstrecke, Landschaft, Himmel, Licht, Münzen
import * as THREE from 'three';
import { Sky } from '../vendor/addons/Sky.js';
import { mulberry32, makeNoise2D, smoothstep } from './util.js';
import * as TX from './textures.js';
import { trackById, THEMES } from './tracks.js';

export const ROAD_HALF = 7;
const TIMES = {
  day: { elev: 42, azi: 150, turb: 2.5, rayleigh: 1.2, exposure: 0.62, sun: 3.2, hemi: 0.75, fog: 0xbcd0e2, fogD: 0.00035, env: 1.0 },
  sunset: { elev: 3.5, azi: 250, turb: 6, rayleigh: 2.8, exposure: 0.5, sun: 2.6, hemi: 0.45, fog: 0xd69a6c, fogD: 0.0004, env: 0.8 },
  night: { elev: -6, azi: 200, turb: 1, rayleigh: 0.3, exposure: 0.75, sun: 0.55, hemi: 0.32, fog: 0x0a0e18, fogD: 0.0012, env: 0.2 },
};

export class World {
  constructor(renderer, time = 'day', quality = 'high', trackId = 'alpenring') {
    this.renderer = renderer;
    this.def = trackById(trackId);
    this.trackId = this.def.id;
    this.theme = THEMES[this.def.theme];
    this.gripMul = this.theme.grip;
    this.time = time;
    this.quality = quality;
    this.scene = new THREE.Scene();
    this.obstacles = new Map(); // Raster für Kollisionen
    this.cell = 20;
    this.disposables = [];
    const T = { ...(TIMES[time] || TIMES.day) };
    if (this.theme.fogMul) T.fogD *= this.theme.fogMul;
    if (this.theme.fogDay && time === 'day') T.fog = this.theme.fogDay;
    this.T = T;

    this._buildTrack();
    this._buildSky(T);
    this._buildLights(T);
    this._buildGround();
    this._buildRoad();
    this._buildStartArea();
    this._buildLamps();
    if (this.theme.city) this._buildCity();
    if (this.theme.flora === 'desert') this._buildDesert(); else this._buildTrees();
    if (this.theme.village) this._buildVillage();
    this._buildCoins();
  }

  // ---------- Strecke ----------
  _buildTrack() {
    const d = this.def;
    const rnd = mulberry32(d.seed);
    const ctrl = [];
    const n = d.n;
    const ph = rnd() * 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const base = d.R + d.a2 * Math.sin(2 * a + ph) + d.a3 * Math.cos(3 * a + ph * 0.5) + (d.a4 || 0) * Math.sin(4 * a + ph * 1.3);
      let r = base + (rnd() - 0.5) * d.jit;
      if (i === 0 || i === 1 || i === n - 1) r = base;
      ctrl.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(ctrl, true, 'centripetal', 0.5);
    const len = curve.getLength();
    const N = Math.round(len / 2);
    const pts = curve.getSpacedPoints(N);
    pts.pop();
    const px = new Float32Array(N), pz = new Float32Array(N), tx = new Float32Array(N), tz = new Float32Array(N), s = new Float32Array(N), curv = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      px[i] = pts[i].x; pz[i] = pts[i].z;
    }
    let acc = 0;
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N, k = (i - 1 + N) % N;
      let dx = px[j] - px[k], dz = pz[j] - pz[k];
      const l = Math.hypot(dx, dz);
      tx[i] = dx / l; tz[i] = dz / l;
      s[i] = acc;
      acc += Math.hypot(px[j] - px[i], pz[j] - pz[i]);
    }
    for (let i = 0; i < N; i++) {
      const j = (i + 2) % N, k = (i - 2 + N) % N;
      const cross = tx[k] * tz[j] - tz[k] * tx[j];
      curv[i] = cross / 8; // ~ 1/Radius
    }
    this.track = { px, pz, tx, tz, s, curv, N, length: acc };
    let maxR = 0;
    for (let i = 0; i < N; i++) maxR = Math.max(maxR, Math.hypot(px[i], pz[i]));
    this.flatR = maxR + 230;
    this.worldR = this.flatR - 12;
  }

  // nächster Streckenpunkt (lokale Suche um hint)
  nearest(x, z, hint = -1) {
    const { px, pz, N } = this.track;
    let best = -1, bd = Infinity;
    if (hint >= 0) {
      for (let o = -60; o <= 60; o++) {
        const i = (hint + o + N) % N;
        const d = (px[i] - x) ** 2 + (pz[i] - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
      if (bd < 40 * 40) return this._lat(best, x, z);
    }
    for (let i = 0; i < N; i += 2) {
      const d = (px[i] - x) ** 2 + (pz[i] - z) ** 2;
      if (d < bd) { bd = d; best = i; }
    }
    return this._lat(best, x, z);
  }
  _lat(i, x, z) {
    const { px, pz, tx, tz } = this.track;
    const dx = x - px[i], dz = z - pz[i];
    const lateral = dx * -tz[i] + dz * tx[i];
    return { index: i, lateral, dist: Math.abs(lateral) };
  }

  // ---------- Himmel ----------
  _buildSky(T) {
    const sky = new Sky();
    sky.scale.setScalar(20000);
    const u = sky.material.uniforms;
    u.turbidity.value = T.turb;
    u.rayleigh.value = T.rayleigh;
    u.mieCoefficient.value = 0.005;
    u.mieDirectionalG.value = 0.8;
    const phi = THREE.MathUtils.degToRad(90 - T.elev);
    const theta = THREE.MathUtils.degToRad(T.azi);
    this.sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
    u.sunPosition.value.copy(this.sunDir);
    this.scene.add(sky);
    this.sky = sky;

    // Umgebungs-Map aus dem Himmel (für Reflexionen)
    const pm = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    const sky2 = new Sky();
    sky2.scale.setScalar(1000);
    Object.assign(sky2.material.uniforms.turbidity, { value: T.turb });
    sky2.material.uniforms.rayleigh.value = T.rayleigh;
    sky2.material.uniforms.sunPosition.value.copy(this.sunDir);
    envScene.add(sky2);
    if (this.time === 'night') {
      envScene.background = new THREE.Color(0x0b1020);
      envScene.remove(sky2);
    }
    const rt = pm.fromScene(envScene, 0, 1, 2000);
    this.scene.environment = rt.texture;
    this.scene.environmentIntensity = T.env;
    this.disposables.push(rt, pm);

    if (this.time === 'night') {
      this.scene.background = new THREE.Color(0x05070d);
      this.scene.remove(sky);
      // Sterne
      const rnd = mulberry32(9);
      const n = 3000;
      const pos = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 0.95);
        pos.set([Math.sin(ph) * Math.cos(th) * 9000, Math.cos(ph) * 9000, Math.sin(ph) * Math.sin(th) * 9000], i * 3);
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false }));
      this.scene.add(stars);
      // Mond
      const moon = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f1e0, fog: false }));
      moon.position.set(-3000, 3500, -6000);
      this.scene.add(moon);
    }
    this.scene.fog = new THREE.FogExp2(T.fog, T.fogD);
  }

  _buildLights(T) {
    const hemi = new THREE.HemisphereLight(this.time === 'night' ? 0x334466 : 0xcfe3ff, this.time === 'night' ? 0x0a0a10 : 0x4a5a32, T.hemi);
    this.scene.add(hemi);
    const sunColor = this.time === 'sunset' ? 0xffa060 : this.time === 'night' ? 0x8fa8ff : 0xfff2df;
    const sun = new THREE.DirectionalLight(sunColor, T.sun);
    const dir = this.time === 'night' ? new THREE.Vector3(-0.4, 0.7, -0.6).normalize() : this.sunDir.clone();
    if (this.time === 'sunset') dir.y = Math.max(dir.y, 0.12);
    this.lightDir = dir.normalize();
    sun.castShadow = this.quality !== 'low';
    const ms = this.quality === 'high' ? 4096 : 2048;
    sun.shadow.mapSize.set(ms, ms);
    const sc = sun.shadow.camera;
    sc.left = -70; sc.right = 70; sc.top = 70; sc.bottom = -70; sc.near = 1; sc.far = 600;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.04;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    this.exposure = T.exposure;

    // Laternen-Lichter (werden nachts zum Spieler verschoben)
    this.lampLights = [];
    if (this.time === 'night') {
      for (let i = 0; i < 6; i++) {
        const l = new THREE.PointLight(0xffc477, 60, 45, 1.6);
        this.scene.add(l);
        this.lampLights.push(l);
      }
    }
  }

  // ---------- Gelände ----------
  heightAt(x, z) {
    const r = Math.hypot(x, z);
    const F = this.flatR;
    if (r < F) return 0;
    const n = this.noise(x * 0.0016, z * 0.0016);
    const ridged = 1 - Math.abs(n * 2 - 1);
    const k = this.theme.mtn;
    if (this.theme.flora === 'desert') {
      // Tafelberge
      const mesa = smoothstep(0.52, 0.58, n) * 260 + smoothstep(0.3, 0.6, n) * 40;
      return smoothstep(F, F + 500, r) * mesa * k + smoothstep(F + 300, F + 2500, r) * 200;
    }
    return smoothstep(F, F + 800, r) * (Math.pow(ridged, 1.6) * 480 + n * 130) * k + smoothstep(F + 400, F + 2400, r) * 240 * k;
  }

  _buildGround() {
    this.noise = makeNoise2D(123);
    const size = 9000, seg = this.quality === 'low' ? 160 : 260;
    const g = new THREE.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const det = makeNoise2D(77);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = this.heightAt(x, z);
      pos.setY(i, h);
      const v = det(x * 0.004, z * 0.004);
      const th = this.theme;
      if (h > 360 * th.mtn || (th.snowy && h > 60)) c.setRGB(...th.peak);
      else if (h > 120 * th.mtn) c.setRGB(th.rock[0] + v * 0.2, th.rock[1] + v * 0.2, th.rock[2] + v * 0.2);
      else c.setRGB(th.tint[0] + v * 0.45, th.tint[1] + v * 0.35, th.tint[2] + v * 0.25);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const gt = this.theme.ground;
    const tex = gt === 'sand' ? TX.sandTexture(this.renderer) : gt === 'snow' ? TX.snowTexture(this.renderer) : TX.grassTexture(this.renderer);
    tex.repeat.set(size / 9, size / 9);
    const mat = new THREE.MeshStandardMaterial({ map: tex, vertexColors: true, roughness: 0.95, metalness: 0 });
    const ground = new THREE.Mesh(g, mat);
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  // ---------- Straße ----------
  _buildRoad() {
    const { px, pz, tx, tz, s, curv, N, length } = this.track;
    const verts = [], uvs = [], idx = [];
    const tileLen = 28;
    const total = Math.round(length / tileLen); // ganze Kacheln -> nahtlos
    const scaleV = total / length;
    for (let i = 0; i <= N; i++) {
      const k = i % N;
      const nx = -tz[k], nz = tx[k];
      const v = (i === N ? length : s[k]) * scaleV;
      verts.push(px[k] + nx * ROAD_HALF, 0.03, pz[k] + nz * ROAD_HALF, px[k] - nx * ROAD_HALF, 0.03, pz[k] - nz * ROAD_HALF);
      uvs.push(0, v, 1, v);
      if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    const tex = TX.roadTexture(this.renderer);
    const road = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: this.time === 'night' ? 0.6 : 0.82, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: -2 }));
    road.receiveShadow = true;
    this.scene.add(road);

    // Randstreifen (Schotter) und Curbs in Kurven
    const sv = [], suv = [], si = [];
    const cv = [], cuv = [], ci = [];
    for (let i = 0; i <= N; i++) {
      const k = i % N;
      const nx = -tz[k], nz = tx[k];
      const sk = i === N ? length : s[k];
      for (const side of [1, -1]) {
        const o1 = ROAD_HALF, o2 = ROAD_HALF + 3.5;
        sv.push(px[k] + nx * o1 * side, 0.015, pz[k] + nz * o1 * side, px[k] + nx * o2 * side, 0.01, pz[k] + nz * o2 * side);
        suv.push(0, sk / 6, 0.6, sk / 6);
        const c1 = ROAD_HALF - 0.05, c2 = ROAD_HALF + 1.1;
        cv.push(px[k] + nx * c1 * side, 0.05, pz[k] + nz * c1 * side, px[k] + nx * c2 * side, 0.035, pz[k] + nz * c2 * side);
        cuv.push(0, sk / 8, 1, sk / 8);
      }
      if (i < N) {
        const a = i * 4;
        si.push(a, a + 4, a + 1, a + 1, a + 4, a + 5, a + 2, a + 3, a + 6, a + 3, a + 7, a + 6);
        const sharp = Math.abs(curv[k]) > 1 / 170;
        if (sharp) {
          // nur Kurvenaußen- und Innenseite: beide
          ci.push(a, a + 4, a + 1, a + 1, a + 4, a + 5, a + 2, a + 3, a + 6, a + 3, a + 7, a + 6);
        }
      }
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3));
    sg.setAttribute('uv', new THREE.Float32BufferAttribute(suv, 2));
    sg.setIndex(si); sg.computeVertexNormals();
    const dirt = TX.dirtTexture(this.renderer);
    const shoulder = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: dirt, color: this.theme.sidewalk ? 0x9a9a9a : this.theme.snowy ? 0xd8dee6 : 0xffffff, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 }));
    shoulder.receiveShadow = true;
    this.scene.add(shoulder);
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cv, 3));
    cg.setAttribute('uv', new THREE.Float32BufferAttribute(cuv, 2));
    cg.setIndex(ci); cg.computeVertexNormals();
    const curb = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ map: TX.curbTexture(this.renderer), roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3 }));
    curb.receiveShadow = true;
    this.scene.add(curb);
  }

  _addObstacle(x, z, r) {
    const key = `${Math.floor(x / this.cell)},${Math.floor(z / this.cell)}`;
    if (!this.obstacles.has(key)) this.obstacles.set(key, []);
    this.obstacles.get(key).push({ x, z, r });
  }

  // Kollision mit Hindernissen (Kreise). Gibt Hindernis zurück oder null
  collide(x, z, r) {
    const cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const arr = this.obstacles.get(`${cx + i},${cz + j}`);
      if (!arr) continue;
      for (const o of arr) {
        const d = Math.hypot(x - o.x, z - o.z);
        if (d < o.r + r) return { ...o, d };
      }
    }
    return null;
  }

  _farFromRoad(x, z, min) {
    const { px, pz, N } = this.track;
    const m2 = min * min;
    for (let i = 0; i < N; i += 3) {
      if ((px[i] - x) ** 2 + (pz[i] - z) ** 2 < m2) return false;
    }
    return true;
  }

  // ---------- Bäume ----------
  _buildTrees() {
    const rnd = mulberry32(99);
    const count = Math.round((this.quality === 'low' ? 1100 : 2400) * this.theme.trees);
    const RR = this.flatR * 1.75;
    const pine = [], leafy = [];
    let tries = 0;
    while (pine.length + leafy.length < count && tries < count * 6) {
      tries++;
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * RR;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      // Wälder-Cluster bevorzugen
      if (this.theme.trees < 2 && this.noise(x * 0.004 + 3, z * 0.004) < 0.42 && rnd() < 0.75) continue;
      if (Math.hypot(x - this.startPos.x, z - this.startPos.z) < 90) continue;
      if (this.theme.village && Math.hypot(x, z) < 160) continue; // Dorf
      if (this.collide(x, z, 3)) continue;
      if (!this._farFromRoad(x, z, 16)) continue;
      const y = this.heightAt(x, z);
      if (y > 300) continue;
      const sc = 0.7 + rnd() * 0.8;
      const item = { x, y, z, sc, rot: rnd() * Math.PI * 2, tint: rnd() };
      (rnd() < this.theme.pine ? pine : leafy).push(item);
      if (r < this.flatR) this._addObstacle(x, z, 0.6 * sc);
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
    const col = new THREE.Color();
    // Nadelbäume: Stamm + 3 Kegel
    const trunkG = new THREE.CylinderGeometry(0.18, 0.3, 4, 7); trunkG.translate(0, 2, 0);
    const trunkM = new THREE.MeshStandardMaterial({ color: 0x4a3426, roughness: 1 });
    const coneG = [];
    for (let k = 0; k < 3; k++) { const c = new THREE.ConeGeometry(2.6 - k * 0.6, 4.2 - k * 0.6, 9); c.translate(0, 3.6 + k * 2.4, 0); coneG.push(c); }
    const pineM = new THREE.MeshStandardMaterial({ color: 0x2c4a26, roughness: 0.9, flatShading: true });
    const addInst = (geo, mat, list, colFn) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((t, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot);
        m.compose(p.set(t.x, t.y, t.z), q, s.set(t.sc, t.sc * (0.9 + t.tint * 0.3), t.sc));
        im.setMatrixAt(i, m);
        if (colFn) { colFn(t, col); im.setColorAt(i, col); }
      });
      im.castShadow = true; im.receiveShadow = true;
      this.scene.add(im);
      return im;
    };
    addInst(trunkG, trunkM, pine);
    const snowy = this.theme.snowy;
    for (const cg of coneG) addInst(cg, pineM, pine, (t, c) => snowy ? c.setHSL(0.55, 0.15, 1.6 + t.tint * 0.4) : c.setHSL(0.3 + t.tint * 0.06, 0.45, 0.5 + t.tint * 0.25));
    // Laubbäume
    const lt = new THREE.CylinderGeometry(0.2, 0.32, 3.2, 7); lt.translate(0, 1.6, 0);
    addInst(lt, trunkM, leafy);
    const crown = new THREE.IcosahedronGeometry(2.6, 1);
    const pr = mulberry32(4);
    const cp = crown.attributes.position;
    for (let i = 0; i < cp.count; i++) {
      const f = 0.82 + pr() * 0.36;
      cp.setXYZ(i, cp.getX(i) * f, cp.getY(i) * f * 0.9, cp.getZ(i) * f);
    }
    crown.computeVertexNormals();
    crown.translate(0, 4.6, 0);
    const leafM = new THREE.MeshStandardMaterial({ color: 0x4f7a2e, roughness: 0.85, flatShading: true });
    addInst(crown, leafM, leafy, (t, c) => snowy ? c.setHSL(0.55, 0.1, 1.5) : c.setHSL(0.22 + t.tint * 0.08, 0.5, 0.55 + t.tint * 0.25));
  }

  // ---------- Wüste: Kakteen und Felsen ----------
  _buildDesert() {
    const rnd = mulberry32(55);
    const cact = [], rocks = [];
    const RR = this.flatR * 1.6;
    for (let k = 0; k < 2600 && cact.length + rocks.length < 1100; k++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * RR;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.hypot(x - this.startPos.x, z - this.startPos.z) < 90) continue;
      if (!this._farFromRoad(x, z, 15) || this.collide(x, z, 3)) continue;
      const y = this.heightAt(x, z);
      const item = { x, y, z, sc: 0.6 + rnd() * 0.9, rot: rnd() * 6.28, tint: rnd() };
      if (rnd() < 0.55) { cact.push(item); if (r < this.flatR) this._addObstacle(x, z, 0.5 * item.sc); }
      else { item.sc *= 1.8; rocks.push(item); if (r < this.flatR) this._addObstacle(x, z, 1.4 * item.sc); }
    }
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(), col = new THREE.Color();
    const inst = (geo, mat, list, colFn) => {
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((t, i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot); m.compose(p.set(t.x, t.y, t.z), q, s.setScalar(t.sc)); im.setMatrixAt(i, m); if (colFn) { colFn(t, col); im.setColorAt(i, col); } });
      im.castShadow = im.receiveShadow = true; this.scene.add(im);
    };
    const cm = new THREE.MeshStandardMaterial({ color: 0x4f7d3a, roughness: 0.8 });
    const trunk = new THREE.CapsuleGeometry(0.35, 3.2, 4, 10); trunk.translate(0, 1.95, 0);
    const armL = new THREE.CapsuleGeometry(0.22, 1.1, 4, 8); armL.translate(-0.75, 2.2, 0);
    const armLb = new THREE.CapsuleGeometry(0.2, 0.5, 4, 8); armLb.rotateZ(Math.PI / 2); armLb.translate(-0.45, 1.65, 0);
    const armR = new THREE.CapsuleGeometry(0.2, 0.9, 4, 8); armR.translate(0.7, 2.7, 0);
    const armRb = new THREE.CapsuleGeometry(0.18, 0.45, 4, 8); armRb.rotateZ(Math.PI / 2); armRb.translate(0.42, 2.25, 0);
    const cc = (t, c) => c.setHSL(0.28 + t.tint * 0.05, 0.4, 0.45 + t.tint * 0.2);
    for (const g of [trunk, armL, armLb, armR, armRb]) inst(g, cm, cact, cc);
    const rock = new THREE.DodecahedronGeometry(1, 0);
    const rp = rock.attributes.position, pr = mulberry32(8);
    for (let i = 0; i < rp.count; i++) rp.setXYZ(i, rp.getX(i) * (0.8 + pr() * 0.5), rp.getY(i) * (0.5 + pr() * 0.3), rp.getZ(i) * (0.8 + pr() * 0.5));
    rock.computeVertexNormals();
    inst(rock, new THREE.MeshStandardMaterial({ color: 0xb46a42, roughness: 0.95, flatShading: true }), rocks, (t, c) => c.setHSL(0.05 + t.tint * 0.04, 0.45, 0.45 + t.tint * 0.2));
  }

  // ---------- Stadt: Häuser entlang der Strecke ----------
  _buildCity() {
    const rnd = mulberry32(77);
    const { px, pz, tx, tz, N } = this.track;
    const day = TX.facadeTexture(this.renderer, false);
    const lit = TX.facadeTexture(this.renderer, true);
    const night = this.time === 'night', dusk = this.time === 'sunset';
    const wallCols = [0xc9c4bb, 0xb9bec6, 0xd9cbb2, 0x9aa3ad, 0xe2ddd3, 0x8f8a84];
    const mats = wallCols.map((c) => new THREE.MeshStandardMaterial({ color: c, map: day, emissive: 0xffffff, emissiveMap: lit, emissiveIntensity: night ? 1.4 : dusk ? 0.5 : 0, roughness: 0.75, metalness: 0.1 }));
    const roofM = new THREE.MeshStandardMaterial({ color: 0x3a3c40, roughness: 0.9 });
    const placed = [];
    const tryPlace = (x, z, w, d, h, ang) => {
      const hs = Math.max(w, d) / 2;
      if (Math.hypot(x - this.startPos.x, z - this.startPos.z) < 70 + hs) return;
      if (!this._farFromRoad(x, z, ROAD_HALF + 5 + hs)) return;
      for (const b of placed) if (Math.hypot(b.x - x, b.z - z) < b.hs + hs + 3) return;
      placed.push({ x, z, hs });
      const g = new THREE.BoxGeometry(w, h, d);
      const uv = g.attributes.uv;
      const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
        const i = f * 4 + v;
        uv.setXY(i, uv.getX(i) * faces[f][0] / 16, uv.getY(i) * faces[f][1] / 14);
      }
      const m = mats[placed.length % mats.length];
      const mesh = new THREE.Mesh(g, [m, m, roofM, roofM, m, m]);
      mesh.position.set(x, h / 2, z);
      mesh.rotation.y = ang;
      mesh.castShadow = mesh.receiveShadow = true;
      this.scene.add(mesh);
      for (let k = -1; k <= 1; k++) this._addObstacle(x + Math.sin(ang) * k * d * 0.3, z + Math.cos(ang) * k * d * 0.3, hs * 0.75);
    };
    for (let i = 0; i < N; i += 9) {
      for (const side of [1, -1]) {
        const w = 12 + rnd() * 14, d = 12 + rnd() * 14;
        const h = 8 + Math.pow(rnd(), 1.6) * 55;
        const off = ROAD_HALF + 7 + Math.max(w, d) / 2 + rnd() * 6;
        const nx = -tz[i] * side, nz = tx[i] * side;
        tryPlace(px[i] + nx * off, pz[i] + nz * off, w, d, h, Math.atan2(tx[i], tz[i]));
        // zweite Reihe, höher
        const off2 = off + 30 + rnd() * 10;
        tryPlace(px[i] + nx * off2, pz[i] + nz * off2, w, d, h * 1.5 + 10, Math.atan2(tx[i], tz[i]));
      }
    }
  }

  // ---------- Laternen ----------
  _buildLamps() {
    const { px, pz, tx, tz, N } = this.track;
    const list = [];
    for (let i = 0; i < N; i += 30) {
      const side = (i / 30) % 2 ? 1 : -1;
      const nx = -tz[i] * side, nz = tx[i] * side;
      const x = px[i] + nx * (ROAD_HALF + 4.2), z = pz[i] + nz * (ROAD_HALF + 4.2);
      list.push({ x, z, nx, nz });
      this._addObstacle(x, z, 0.25);
    }
    this.lamps = list;
    const pole = new THREE.CylinderGeometry(0.09, 0.13, 8, 8); pole.translate(0, 4, 0);
    const arm = new THREE.BoxGeometry(0.1, 0.1, 2.2); arm.translate(0, 7.9, 1.0);
    const head = new THREE.BoxGeometry(0.5, 0.18, 0.9); head.translate(0, 7.8, 2.0);
    const metal = new THREE.MeshStandardMaterial({ color: 0x6b7077, metalness: 0.8, roughness: 0.4 });
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffd08a, emissiveIntensity: this.time === 'night' ? 4 : 0.05 });
    const ims = [new THREE.InstancedMesh(pole, metal, list.length), new THREE.InstancedMesh(arm, metal, list.length), new THREE.InstancedMesh(head, bulbMat, list.length)];
    const m = new THREE.Matrix4();
    list.forEach((l, i) => {
      const ang = Math.atan2(-l.nx, -l.nz);
      m.makeRotationY(ang).setPosition(l.x, 0, l.z);
      ims.forEach((im) => im.setMatrixAt(i, m));
      l.lx = l.x - l.nx * 2; l.lz = l.z - l.nz * 2;
    });
    ims.forEach((im) => { im.castShadow = true; this.scene.add(im); });
  }

  // ---------- Start/Ziel ----------
  _buildStartArea() {
    const { px, pz, tx, tz } = this.track;
    const i = 0;
    const nx = -tz[i], nz = tx[i];
    this.startPos = new THREE.Vector3(px[i] - tx[i] * 30, 0, pz[i] - tz[i] * 30);
    this.startHeading = Math.atan2(tx[i], tz[i]);
    const ang = Math.atan2(tx[i], tz[i]);
    const gGroup = new THREE.Group();
    gGroup.position.set(px[i], 0, pz[i]);
    gGroup.rotation.y = ang;
    this.scene.add(gGroup);
    const steel = new THREE.MeshStandardMaterial({ color: 0x2b2e33, metalness: 0.7, roughness: 0.35 });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 8, 0.8), steel);
      p.position.set(s * (ROAD_HALF + 1.5), 4, 0);
      p.castShadow = true; gGroup.add(p);
      this._addObstacle(px[i] + nx * s * (ROAD_HALF + 1.5), pz[i] + nz * s * (ROAD_HALF + 1.5), 0.7);
    }
    const banner = new THREE.Mesh(new THREE.BoxGeometry(ROAD_HALF * 2 + 4, 1.6, 0.4), [steel, steel, steel, steel,
      new THREE.MeshStandardMaterial({ map: TX.bannerTexture(this.renderer, 'START / ZIEL'), emissive: 0xffffff, emissiveIntensity: this.time === 'night' ? 0.5 : 0, emissiveMap: null, roughness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: TX.bannerTexture(this.renderer, 'MOTO SIM'), roughness: 0.6 })]);
    banner.position.set(0, 7.4, 0);
    banner.rotation.y = Math.PI;
    banner.castShadow = true;
    gGroup.add(banner);
    // Startlinie (Schachbrett)
    const cl = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, 1.2), new THREE.MeshStandardMaterial({ map: (() => { const t = TX.bannerTexture(this.renderer, ''); return t; })(), roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -4 }));
    cl.rotation.x = -Math.PI / 2; cl.position.y = 0.04; gGroup.add(cl);

    // Tribüne
    const stand = new THREE.Group();
    stand.position.set(px[i] + nx * -(ROAD_HALF + 16), 0, pz[i] + nz * -(ROAD_HALF + 16));
    stand.rotation.y = ang;
    this.scene.add(stand);
    const concrete = new THREE.MeshStandardMaterial({ color: 0xa7a59f, roughness: 0.9 });
    const seatCols = [0xd23a2a, 0x2a62d2, 0xf2c230];
    for (let r = 0; r < 8; r++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(2, 0.6 + r * 0.8, 70), concrete);
      step.position.set(r * 2 + 1, (0.6 + r * 0.8) / 2, 0);
      step.castShadow = step.receiveShadow = true;
      stand.add(step);
      const seats = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.4, 69), new THREE.MeshStandardMaterial({ color: seatCols[r % 3], roughness: 0.6 }));
      seats.position.set(r * 2 + 1.4, 0.6 + r * 0.8 + 0.2, 0);
      stand.add(seats);
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.4, 74), steel);
    roof.position.set(9, 12.5, 0); roof.rotation.z = 0.08; roof.castShadow = true; stand.add(roof);
    for (const z of [-35, 0, 35]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 12), steel); c.position.set(17, 6, z); c.castShadow = true; stand.add(c); }
    for (let k = -35; k <= 35; k += 1) {
      const lx = px[i] + nx * -(ROAD_HALF + 16) - tx[i] * k, lz = pz[i] + nz * -(ROAD_HALF + 16) - tz[i] * k;
      if (k % 3 === 0) this._addObstacle(lx + nx * -8, lz + nz * -8, 9);
    }
    // Boxengebäude auf der anderen Seite
    const pit = new THREE.Mesh(new THREE.BoxGeometry(12, 7, 60), new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.5 }));
    pit.position.set(px[i] + nx * (ROAD_HALF + 20), 3.5, pz[i] + nz * (ROAD_HALF + 20));
    pit.rotation.y = ang; pit.castShadow = pit.receiveShadow = true;
    this.scene.add(pit);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(12.2, 2, 58), new THREE.MeshStandardMaterial({ color: 0x223344, metalness: 0.9, roughness: 0.05, emissive: 0x223344, emissiveIntensity: this.time === 'night' ? 1.5 : 0 }));
    glass.position.copy(pit.position).setY(5); glass.rotation.y = ang; this.scene.add(glass);
    for (let k = -28; k <= 28; k += 7) this._addObstacle(pit.position.x - tx[i] * k, pit.position.z - tz[i] * k, 6.5);
  }

  // ---------- Dorf im Innenfeld ----------
  _buildVillage() {
    const rnd = mulberry32(31);
    const wallCols = [0xf1e9d8, 0xe9d7b5, 0xd7c6a7, 0xf4f1ea, 0xc9b69a];
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x8f3b26, roughness: 0.8 });
    const winMat = new THREE.MeshStandardMaterial({ color: 0x1a2430, emissive: 0xffc070, emissiveIntensity: this.time === 'night' ? 1.2 : 0, roughness: 0.2, metalness: 0.4 });
    for (let k = 0; k < 26; k++) {
      const a = rnd() * Math.PI * 2, r = 20 + rnd() * 120;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (this.collide(x, z, 9)) continue;
      const w = 7 + rnd() * 5, l = 8 + rnd() * 6, h = 4 + rnd() * 3;
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rnd() * Math.PI;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), new THREE.MeshStandardMaterial({ color: wallCols[k % wallCols.length], roughness: 0.9 }));
      body.position.y = h / 2; body.castShadow = body.receiveShadow = true; g.add(body);
      const roofG = new THREE.CylinderGeometry(0.01, w * 0.75, 3.2, 4, 1);
      roofG.rotateY(Math.PI / 4);
      const roof = new THREE.Mesh(roofG, roofMat);
      roof.scale.set(1, 1, l / w);
      roof.position.y = h + 1.6; roof.castShadow = true; g.add(roof);
      for (const s of [-1, 1]) for (let wi = -1; wi <= 1; wi++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), winMat);
        win.position.set(s * (w / 2 + 0.02), h * 0.55, wi * l * 0.28);
        win.rotation.y = s * Math.PI / 2;
        g.add(win);
      }
      this.scene.add(g);
      this._addObstacle(x, z, Math.max(w, l) * 0.62);
    }
  }

  // ---------- Münzen ----------
  _buildCoins() {
    const { px, pz, tx, tz, N } = this.track;
    const list = [];
    for (let i = 20; i < N; i += 14) {
      const lat = Math.sin(i * 0.05) * (ROAD_HALF - 2);
      list.push({ x: px[i] - tz[i] * lat, z: pz[i] + tx[i] * lat, active: true, respawn: 0 });
    }
    this.coins = list;
    const geo = new THREE.CylinderGeometry(0.55, 0.55, 0.1, 32);
    geo.rotateX(Math.PI / 2);
    const tex = TX.coinTexture(this.renderer);
    const side = new THREE.MeshStandardMaterial({ color: 0xe0a800, metalness: 1, roughness: 0.25, emissive: 0x6a4500, emissiveIntensity: 0.4 });
    const face = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.9, roughness: 0.25, emissive: 0x6a4500, emissiveIntensity: 0.35, emissiveMap: tex });
    this.coinMesh = new THREE.InstancedMesh(geo, [side, face, face], list.length);
    this.coinMesh.castShadow = true;
    this.coinMesh.frustumCulled = false;
    this.scene.add(this.coinMesh);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._v = new THREE.Vector3(); this._s = new THREE.Vector3(); this._up = new THREE.Vector3(0, 1, 0);
  }

  // Münzen einsammeln. Gibt Anzahl gesammelter zurück
  updateCoins(dt, t, bx, bz) {
    let got = 0;
    const m = this._m;
    for (let i = 0; i < this.coins.length; i++) {
      const c = this.coins[i];
      if (!c.active) {
        c.respawn -= dt;
        if (c.respawn <= 0) c.active = true;
      } else if ((c.x - bx) ** 2 + (c.z - bz) ** 2 < 2.4 * 2.4) {
        c.active = false; c.respawn = 45; got++;
      }
      const sc = c.active ? 1 : 0.0001;
      this._q.setFromAxisAngle(this._up, t * 2.2 + i);
      m.compose(this._v.set(c.x, 1.1 + Math.sin(t * 3 + i) * 0.12, c.z), this._q, this._s.set(sc, sc, sc));
      this.coinMesh.setMatrixAt(i, m);
    }
    this.coinMesh.instanceMatrix.needsUpdate = true;
    return got;
  }

  // Licht/Schatten dem Spieler folgen lassen
  follow(x, z) {
    const d = this.lightDir;
    this.sun.position.set(x + d.x * 250, d.y * 250, z + d.z * 250);
    this.sun.target.position.set(x, 0, z);
    if (this.lampLights.length) {
      const sorted = this.lamps.map((l) => ({ l, d: (l.lx - x) ** 2 + (l.lz - z) ** 2 })).sort((a, b) => a.d - b.d);
      this.lampLights.forEach((L, i) => { const l = sorted[i].l; L.position.set(l.lx, 7.4, l.lz); });
    }
  }

  dispose() {
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach((mm) => { if (mm.userData?.shared) return; mm.map?.dispose(); mm.dispose(); });
      }
    });
    this.disposables.forEach((d) => d.dispose());
  }
}
