// 3D-Showroom in der Lobby
import * as THREE from 'three';
import { RoomEnvironment } from '../vendor/addons/RoomEnvironment.js';
import { createVehicleModel as createBikeModel } from './vehicleModel.js';
import { floorTexture } from './textures.js';
import { damp } from './util.js';

export class Showroom {
  constructor(renderer) {
    this.renderer = renderer;
    const scene = (this.scene = new THREE.Scene());
    scene.background = new THREE.Color(0x0b0c10);
    scene.fog = new THREE.Fog(0x0b0c10, 22, 48);
    const pm = new THREE.PMREMGenerator(renderer);
    this.envRT = pm.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = 0.55;
    pm.dispose();

    this.camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.1, 100);

    // Boden
    const ft = floorTexture(renderer);
    ft.repeat.set(6, 6);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.32, metalness: 0.2, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Drehteller
    this.turntable = new THREE.Group();
    scene.add(this.turntable);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.2, 0.12, 96), new THREE.MeshPhysicalMaterial({ color: 0x1a1b1f, metalness: 0.8, roughness: 0.25, clearcoat: 1 }));
    disc.position.y = 0.06; disc.receiveShadow = true; disc.castShadow = true;
    this.turntable.add(disc);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.17, 0.018, 8, 128), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff6a1a, emissiveIntensity: 3 }));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.1;
    scene.add(ring);
    this.ring = ring;

    // Wände mit Leuchtstreifen
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x131419, roughness: 0.7, metalness: 0.2 });
    const stripMat = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveIntensity: 1.6 });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(12.2, 9, 0.3), wallMat);
      panel.position.set(Math.sin(a) * 19, 4.5, Math.cos(a) * 19);
      panel.lookAt(0, 4.5, 0);
      scene.add(panel);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 8, 0.05), stripMat);
      strip.position.copy(panel.position).multiplyScalar(0.985);
      strip.position.y = 4.5;
      strip.lookAt(0, 4.5, 0);
      strip.translateX(6);
      scene.add(strip);
    }

    // Licht
    scene.add(new THREE.HemisphereLight(0xb8c4ff, 0x1a1410, 0.5));
    const key = new THREE.SpotLight(0xffffff, 240, 34, 0.78, 0.5, 1.5);
    key.position.set(3.5, 7.5, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0002;
    key.shadow.normalBias = 0.02;
    key.shadow.radius = 4;
    scene.add(key, key.target);
    const rim = new THREE.SpotLight(0xff8a3c, 140, 25, 0.6, 0.6, 1.5);
    rim.position.set(-5, 4, -4);
    scene.add(rim, rim.target);
    const rim2 = new THREE.SpotLight(0x3c8aff, 110, 25, 0.6, 0.6, 1.5);
    rim2.position.set(5, 3, -5);
    scene.add(rim2, rim2.target);
    const top = new THREE.RectAreaLight ? null : null;
    void top;

    this.bike = null;
    this.spin = 0.25;
    this.angle = -0.7;
    this.drag = null;
    this.camT = 0;
    this.zoom = 1;
    this.target = new THREE.Vector3(0, 0.75, 0);
    this._bind(renderer.domElement);
  }

  _bind(el) {
    this._pd = (e) => { if (!this.active) return; this.drag = { x: e.clientX, a: this.angle }; this.spin = 0; };
    this._pm = (e) => { if (!this.drag) return; this.angle = this.drag.a + (e.clientX - this.drag.x) * 0.008; };
    this._pu = () => { if (this.drag) { this.drag = null; this.spinResume = 2.5; } };
    this._wh = (e) => { if (!this.active) return; this.zoom = Math.min(1.5, Math.max(0.65, this.zoom + e.deltaY * 0.0008)); };
    el.addEventListener('pointerdown', this._pd);
    addEventListener('pointermove', this._pm);
    addEventListener('pointerup', this._pu);
    el.addEventListener('wheel', this._wh, { passive: true });
  }

  setBike(spec) {
    if (this.bike) { this.turntable.remove(this.bike.group); this.bike.dispose(); }
    this.bike = createBikeModel(spec, { rider: false });
    this.bike.group.position.y = 0.12;
    this.turntable.add(this.bike.group);
    const size = new THREE.Box3().setFromObject(this.bike.group).getSize(new THREE.Vector3());
    this.fit = Math.max(0.75, Math.max(size.z, size.x, size.y * 1.3) / 2.3);
    this.turntable.scale.setScalar(Math.max(1, size.z / 3.8));
    this.target.y = Math.min(1.1, size.y * 0.5);
    this.ring.material.emissive.setHex(spec.color === 0x141414 ? 0xff6a1a : spec.color);
    this.pop = 0;
  }

  update(dt) {
    if (this.spinResume) { this.spinResume -= dt; if (this.spinResume <= 0) { this.spinResume = 0; this.spin = 0.25; } }
    this.angle += this.spin * dt;
    this.turntable.rotation.y = this.angle;
    this.camT += dt;
    if (this.bike) {
      this.pop = Math.min(1, (this.pop ?? 1) + dt * 3);
      const s = 0.9 + 0.1 * (1 - Math.pow(1 - this.pop, 3));
      this.bike.group.scale.setScalar(s);
    }
    const narrow = innerWidth < 900;
    const r = Math.min(16, (narrow ? 8 : 6.6) * this.zoom * (this.fit || 1));
    const a = 0.35 + Math.sin(this.camT * 0.15) * 0.08;
    this.camera.position.set(Math.sin(a) * r, 1.6 * Math.sqrt(this.fit || 1) + Math.sin(this.camT * 0.2) * 0.08, Math.cos(a) * r);
    const tgt = this.target.clone();
    if (narrow) tgt.y = 0.2;
    this.camera.lookAt(tgt);
  }

  render() {
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.render(this.scene, this.camera);
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
}
