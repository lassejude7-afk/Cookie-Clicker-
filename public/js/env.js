// Himmel, Licht, Tag/Nacht, Gelände, Wasser
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { heightAt, SEA_LEVEL, isInCity, MOUNTAIN_ROAD } from './layout.js';
import { makeNoise } from './noise.js';
import { grassDetailTexture, noiseNormalTexture } from './textures.js';

const N2 = makeNoise(77);
export const DAY_LENGTH = 24 * 60; // Sekunden pro Spieltag (24 Minuten)

export class Environment {
  constructor(scene, renderer, quality) {
    this.scene = scene;
    this.renderer = renderer;
    this.quality = quality;
    this.time = 0.35; // Tageszeit 0..1
    this.night = 0;

    // ---------- Himmel ----------
    this.sky = new Sky();
    this.sky.scale.setScalar(20000);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 4;
    u.rayleigh.value = 1.2;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.82;
    scene.add(this.sky);

    // Sterne
    const sg = new THREE.BufferGeometry();
    const sp = [];
    for (let i = 0; i < 3000; i++) {
      const v = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.9 + 0.05, Math.random() - 0.5).normalize().multiplyScalar(9000);
      sp.push(v.x, v.y, v.z);
    }
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false }));
    scene.add(this.stars);

    // Mond
    this.moon = new THREE.Mesh(new THREE.SphereGeometry(180, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f1e0, fog: false }));
    scene.add(this.moon);

    // ---------- Licht ----------
    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = quality.shadows > 0;
    const ss = quality.shadows || 1024;
    this.sun.shadow.mapSize.set(ss, ss);
    const sc = this.sun.shadow.camera;
    sc.left = -90; sc.right = 90; sc.top = 90; sc.bottom = -90; sc.near = 1; sc.far = 900;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xbfd8ff, 0x5a5040, 1.0);
    scene.add(this.hemi);
    scene.fog = new THREE.FogExp2(0xbcd0e0, 0.00045);

    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envSky = new Sky();
    this.envSky.scale.setScalar(1000);
    this.envSky.material = this.sky.material;
    this.envScene.add(this.envSky);
    this.lastEnvTime = -1;
    this.envRT = null;

    this.buildTerrain();
    this.buildWater();
  }

  buildTerrain() {
    const size = 2900, seg = this.quality.terrainSeg;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -300);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, heightAt(x, z));
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal;
    const roadNear = (x, z) => {
      let best = 1e9;
      for (let k = 0; k < MOUNTAIN_ROAD.length - 1; k++) {
        const a = MOUNTAIN_ROAD[k], b = MOUNTAIN_ROAD[k + 1];
        const vx = b[0] - a[0], vz = b[1] - a[1];
        const t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz)));
        best = Math.min(best, Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t));
      }
      return best;
    };
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const slope = 1 - nrm.getY(i);
      const n = N2.fbm(x * 0.01, z * 0.01, 3);
      const n2 = N2.noise(x * 0.05, z * 0.05);
      if (y < -1) c.setRGB(0.55, 0.5, 0.38);
      else if (y < 1.6 && !isInCity(x, z)) c.setRGB(0.86 + n2 * 0.03, 0.78 + n2 * 0.03, 0.56);
      else {
        // Gras
        c.setRGB(0.25 + n * 0.08 + n2 * 0.03, 0.42 + n * 0.08, 0.14 + n * 0.04);
        if (n > 0.25) c.lerp(new THREE.Color(0.5, 0.5, 0.22), (n - 0.25) * 1.5);
        // Fels bei Steilheit oder Höhe
        const rock = Math.min(1, Math.max(0, (slope - 0.12) * 6) + Math.max(0, (y - 150) / 60));
        if (rock > 0) c.lerp(new THREE.Color(0.42 + n2 * 0.05, 0.4 + n2 * 0.05, 0.38), rock);
        // Schnee
        const snow = Math.max(0, Math.min(1, (y - 215 + n * 40) / 25)) * (slope < 0.45 ? 1 : 0.3);
        if (snow > 0) c.lerp(new THREE.Color(0.95, 0.96, 1.0), snow);
        // Feldweg an der Bergstraße
        if (z < -100 && z > -900 && roadNear(x, z) < 9) c.setRGB(0.36, 0.34, 0.31);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const detail = grassDetailTexture().clone();
    detail.repeat.set(size / 6, size / 6);
    detail.needsUpdate = true;
    const nmap = noiseNormalTexture().clone();
    nmap.repeat.set(size / 9, size / 9);
    nmap.needsUpdate = true;
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: detail,
      normalMap: nmap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.95,
      metalness: 0,
    });
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);

    // Meeresboden weit draußen
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30000, 30000).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x0a2a3a }));
    floor.position.y = -36;
    this.scene.add(floor);
  }

  buildWater() {
    // Höhentextur für Ufer-Schaum & Wasserfarbe
    const R = 512, x0 = -1450, z0 = -1750, sz = 2900;
    const data = new Uint8Array(R * R * 4);
    for (let j = 0; j < R; j++)
      for (let i = 0; i < R; i++) {
        const h = heightAt(x0 + (i / (R - 1)) * sz, z0 + (j / (R - 1)) * sz);
        const v = Math.max(0, Math.min(255, ((h + 30) / 40) * 255));
        const k = (j * R + i) * 4;
        data[k] = data[k + 1] = data[k + 2] = v;
        data[k + 3] = 255;
      }
    const ht = new THREE.DataTexture(data, R, R, THREE.RGBAFormat);
    ht.magFilter = THREE.LinearFilter;
    ht.minFilter = THREE.LinearFilter;
    ht.needsUpdate = true;

    this.waterUniforms = {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color(1, 1, 1) },
      uSkyTop: { value: new THREE.Color(0.25, 0.45, 0.8) },
      uSkyHorizon: { value: new THREE.Color(0.7, 0.8, 0.9) },
      uDeep: { value: new THREE.Color(0.01, 0.12, 0.22) },
      uShallow: { value: new THREE.Color(0.05, 0.55, 0.6) },
      uHeight: { value: ht },
      uBounds: { value: new THREE.Vector4(x0, z0, sz, sz) },
      uFogColor: { value: new THREE.Color() },
      uFogDensity: { value: 0.00045 },
      uLight: { value: 1 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      transparent: true,
      vertexShader: /* glsl */ `
        uniform float uTime;
        varying vec3 vWorld;
        varying float vDist;
        float wave(vec2 p){
          return sin(dot(p, vec2(0.12,0.05)) + uTime*1.1)*0.22
               + sin(dot(p, vec2(-0.07,0.13)) + uTime*0.9)*0.18
               + sin(dot(p, vec2(0.21,-0.17)) + uTime*1.7)*0.07;
        }
        void main(){
          vec4 w = modelMatrix * vec4(position,1.0);
          w.y += wave(w.xz);
          vWorld = w.xyz;
          vec4 mv = viewMatrix * w;
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uFogDensity, uLight;
        uniform vec3 uSunDir, uSunColor, uSkyTop, uSkyHorizon, uDeep, uShallow, uFogColor;
        uniform sampler2D uHeight;
        uniform vec4 uBounds;
        varying vec3 vWorld;
        varying float vDist;
        vec2 dwave(vec2 p, vec2 d, float a, float s){
          float f = dot(p,d) + uTime*s;
          return d * cos(f) * a;
        }
        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float vnoise(vec2 p){
          vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
        }
        void main(){
          vec2 p = vWorld.xz;
          vec2 g = dwave(p, vec2(0.12,0.05), 0.22, 1.1) + dwave(p, vec2(-0.07,0.13), 0.18, 0.9)
                 + dwave(p, vec2(0.21,-0.17), 0.07, 1.7)
                 + dwave(p, vec2(0.9,0.4), 0.035, 2.6) + dwave(p, vec2(-0.5,1.1), 0.03, 3.1)
                 + dwave(p, vec2(1.9,-1.3), 0.012, 4.3) + dwave(p, vec2(-2.7,-1.6), 0.008, 5.1);
          float fade = clamp(vDist/400.0, 0.0, 1.0);
          g *= mix(1.0, 0.35, fade);
          vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float fres = 0.02 + 0.98*pow(1.0 - max(dot(n,V),0.0), 5.0);
          vec3 R = reflect(-V, n);
          R.y = abs(R.y);
          vec3 sky = mix(uSkyHorizon, uSkyTop, pow(clamp(R.y,0.0,1.0),0.6));
          float sd = max(dot(R, uSunDir), 0.0);
          vec3 spec = uSunColor * (pow(sd, 900.0)*25.0 + pow(sd, 80.0)*0.5) * step(0.0, uSunDir.y);

          vec2 uv = (p - uBounds.xy) / uBounds.zw;
          float th = -30.0;
          if(uv.x>0.0 && uv.x<1.0 && uv.y>0.0 && uv.y<1.0) th = texture2D(uHeight, uv).r*40.0 - 30.0;
          float depth = vWorld.y - th;
          vec3 body = mix(uShallow, uDeep, smoothstep(0.0, 14.0, depth));
          float sss = pow(max(dot(V, -uSunDir)+0.4,0.0),2.0)*0.15;
          body = body * (0.25 + 0.75*uLight) + uShallow*sss*uLight;
          vec3 col = mix(body, sky, fres*0.85) + spec;
          // Schaum an der Küste
          float fn = vnoise(p*0.6 + uTime*0.3) * vnoise(p*1.7 - uTime*0.2);
          float foam = smoothstep(1.4, 0.0, depth) * smoothstep(0.15, 0.5, fn + 0.35*sin(depth*6.0 - uTime*2.0));
          col = mix(col, vec3(0.95)*(0.3+0.7*uLight), clamp(foam,0.0,0.8));
          float alpha = mix(0.6, 0.97, smoothstep(0.0, 5.0, depth));
          alpha = max(alpha, foam);
          alpha *= smoothstep(-0.4, 0.2, depth);
          float fog = 1.0 - exp(-uFogDensity*uFogDensity*vDist*vDist);
          col = mix(col, uFogColor, fog);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    const seg = this.quality.waterSeg;
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000, seg, seg).rotateX(-Math.PI / 2), mat);
    this.water.position.y = SEA_LEVEL;
    this.water.renderOrder = 2;
    this.scene.add(this.water);
  }

  // Wellenhöhe (identisch zum Shader)
  waveHeight(x, z) {
    const t = this.waterUniforms.uTime.value;
    return (
      SEA_LEVEL +
      Math.sin(0.12 * x + 0.05 * z + t * 1.1) * 0.22 +
      Math.sin(-0.07 * x + 0.13 * z + t * 0.9) * 0.18 +
      Math.sin(0.21 * x - 0.17 * z + t * 1.7) * 0.07
    );
  }

  update(dt, camera, focus, timeOfDay) {
    this.time = timeOfDay;
    this.waterUniforms.uTime.value += dt;
    // Sonnenstand
    const ang = (timeOfDay - 0.25) * Math.PI * 2; // 0.25 = 6 Uhr Sonnenaufgang
    const elev = Math.sin(ang);
    const sunDir = new THREE.Vector3(Math.cos(ang) * 0.8, elev, Math.cos(ang) * 0.35 - 0.45).normalize();
    this.sky.material.uniforms.sunPosition.value.copy(sunDir);
    const day = THREE.MathUtils.smoothstep(elev, -0.12, 0.15);
    this.night = 1 - day;
    const golden = THREE.MathUtils.smoothstep(elev, 0.35, 0.02) * day;

    // Lichtfarbe
    const sunCol = new THREE.Color(1, 0.97, 0.92).lerp(new THREE.Color(1, 0.55, 0.25), golden);
    const lightDir = elev > -0.05 ? sunDir.clone() : sunDir.clone().negate();
    if (lightDir.y < 0.15) lightDir.y = 0.15;
    lightDir.normalize();
    this.sun.color.copy(day > 0.02 ? sunCol : new THREE.Color(0.55, 0.65, 1));
    this.sun.intensity = 3.2 * day + 0.35 * this.night;
    this.hemi.intensity = 0.35 + 0.75 * day;
    this.hemi.color.set(day > 0.5 ? 0xbfd8ff : 0x6070a0);
    this.hemi.groundColor.set(day > 0.5 ? 0x6b5d45 : 0x202028);

    this.sun.position.copy(focus).addScaledVector(lightDir, 400);
    // Schatten-Kamera auf Texelraster einrasten (kein Flimmern)
    this.sun.target.position.copy(focus);
    this.sun.target.updateMatrixWorld();

    this.stars.material.opacity = this.night;
    this.stars.position.copy(camera.position);
    this.moon.position.copy(camera.position).addScaledVector(sunDir.clone().negate(), 8000);
    this.moon.visible = this.night > 0.1;
    this.sky.position.copy(camera.position);

    // Nebel & Horizont
    const fogDay = new THREE.Color(0.72, 0.8, 0.88).lerp(new THREE.Color(0.95, 0.68, 0.48), golden);
    const fogNight = new THREE.Color(0.03, 0.045, 0.08);
    const fogCol = fogNight.clone().lerp(fogDay, day);
    this.scene.fog.color.copy(fogCol);
    this.renderer.toneMappingExposure = 0.5 + 0.15 * day;

    const wu = this.waterUniforms;
    wu.uSunDir.value.copy(sunDir);
    wu.uSunColor.value.copy(sunCol).multiplyScalar(day);
    wu.uSkyHorizon.value.copy(fogCol).multiplyScalar(1.1);
    wu.uSkyTop.value.setRGB(0.12, 0.3, 0.65).multiplyScalar(0.15 + 0.85 * day);
    wu.uFogColor.value.copy(fogCol);
    wu.uFogDensity.value = this.scene.fog.density;
    wu.uLight.value = 0.15 + 0.85 * day;
    this.water.position.x = Math.round(camera.position.x / 100) * 100;
    this.water.position.z = Math.round(camera.position.z / 100) * 100;

    // Umgebungs-Map (Reflexionen) gelegentlich neu
    if (Math.abs(timeOfDay - this.lastEnvTime) > 0.004) {
      this.lastEnvTime = timeOfDay;
      if (this.envRT) this.envRT.dispose();
      this.envRT = this.pmrem.fromScene(this.envScene, 0, 1, 2000);
      this.scene.environment = this.envRT.texture;
      this.scene.environmentIntensity = 0.25 + 0.75 * day;
    }
  }
}
