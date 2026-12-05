// Vorschaubilder für den Shop (werden nach und nach gerendert)
import * as THREE from 'three';
import { RoomEnvironment } from '../vendor/addons/RoomEnvironment.js';
import { createVehicleModel as createBikeModel } from './vehicleModel.js';

let renderer, scene, camera;
const cache = new Map();
const queue = [];
let running = false;

function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(360, 225, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.8;
  const d = new THREE.DirectionalLight(0xffffff, 2.2);
  d.position.set(3, 5, 4);
  scene.add(d, new THREE.HemisphereLight(0xffffff, 0x333333, 0.6));
  camera = new THREE.PerspectiveCamera(30, 360 / 225, 0.1, 50);
  camera.position.set(3.6, 1.45, 3.2);
  camera.lookAt(0, 0.62, 0);
}

export function requestThumb(spec, cb) {
  if (cache.has(spec.id)) { cb(cache.get(spec.id)); return; }
  queue.push({ spec, cb });
  if (!running) { running = true; setTimeout(pump, 30); }
}

function pump() {
  if (!queue.length) { running = false; return; }
  if (!renderer) init();
  const { spec, cb } = queue.shift();
  if (cache.has(spec.id)) { cb(cache.get(spec.id)); setTimeout(pump, 0); return; }
  const m = createBikeModel(spec, { rider: false });
  m.group.rotation.y = -0.15;
  // Zentrieren je nach Größe
  const box = new THREE.Box3().setFromObject(m.group);
  const c = box.getCenter(new THREE.Vector3());
  m.group.position.x -= c.x * 0.5;
  m.group.position.z -= c.z;
  const size = box.getSize(new THREE.Vector3());
  const f = Math.max(1, Math.max(size.z, size.y * 1.6) / 2.2);
  camera.position.set(3.6 * f, 1.45 * f, 3.2 * f);
  camera.lookAt(0, size.y * 0.45, 0);
  scene.add(m.group);
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL('image/png');
  scene.remove(m.group);
  m.dispose();
  cache.set(spec.id, url);
  cb(url);
  setTimeout(pump, 16);
}
