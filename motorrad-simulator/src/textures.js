// Prozedurale Texturen (Canvas)
import * as THREE from 'three';
import { mulberry32 } from './util.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function finish(c, renderer, repeat = true, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = renderer ? renderer.capabilities.getMaxAnisotropy() : 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function speckle(g, w, h, n, colors, rnd, size = [1, 2]) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[Math.floor(rnd() * colors.length)];
    const s = size[0] + rnd() * (size[1] - size[0]);
    g.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

// Straße: u = quer (0..1), v = längs. Kachel = 14m breit x 28m lang
export function roadTexture(renderer) {
  const rnd = mulberry32(7);
  const W = 512, H = 1024;
  const [c, g] = canvas(W, H);
  g.fillStyle = '#3b3d40';
  g.fillRect(0, 0, W, H);
  speckle(g, W, H, 60000, ['#2c2e31', '#46484b', '#505256', '#333538', '#5c5d60'], rnd, [1, 2.5]);
  // Fahrspuren abgefahren (dunkler)
  for (const x of [0.25, 0.75]) {
    const grd = g.createLinearGradient(W * (x - 0.12), 0, W * (x + 0.12), 0);
    grd.addColorStop(0, 'rgba(20,20,22,0)');
    grd.addColorStop(0.5, 'rgba(20,20,22,0.22)');
    grd.addColorStop(1, 'rgba(20,20,22,0)');
    g.fillStyle = grd;
    g.fillRect(W * (x - 0.12), 0, W * 0.24, H);
  }
  // Risse / Flicken
  g.strokeStyle = 'rgba(20,20,20,0.5)';
  for (let i = 0; i < 12; i++) {
    g.lineWidth = 1 + rnd();
    g.beginPath();
    let x = rnd() * W, y = rnd() * H;
    g.moveTo(x, y);
    for (let k = 0; k < 8; k++) { x += (rnd() - 0.5) * 30; y += rnd() * 25; g.lineTo(x, y); }
    g.stroke();
  }
  // Randlinien
  g.fillStyle = '#e9e9e4';
  g.fillRect(W * 0.03, 0, W * 0.018, H);
  g.fillRect(W * 0.952, 0, W * 0.018, H);
  // Mittellinie gestrichelt (6m Strich, 6m Lücke -> 2 pro Kachel)
  for (let k = 0; k < 2; k++) g.fillRect(W * 0.492, k * H / 2 + H * 0.04, W * 0.016, H * 0.21);
  // Abrieb über Linien
  speckle(g, W, H, 9000, ['rgba(60,60,60,0.5)', 'rgba(40,40,40,0.4)'], rnd, [1, 2]);
  return finish(c, renderer);
}

export function curbTexture(renderer) {
  const [c, g] = canvas(64, 256);
  for (let i = 0; i < 4; i++) {
    g.fillStyle = i % 2 ? '#f3f3f0' : '#c8161d';
    g.fillRect(0, i * 64, 64, 64);
  }
  return finish(c, renderer);
}

export function grassTexture(renderer) {
  const rnd = mulberry32(11);
  const S = 512;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#4f7a2c';
  g.fillRect(0, 0, S, S);
  // große Flecken
  for (let i = 0; i < 120; i++) {
    const x = rnd() * S, y = rnd() * S, r = 20 + rnd() * 60;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const col = rnd() < 0.5 ? 'rgba(90,130,50,0.35)' : 'rgba(55,85,30,0.35)';
    grd.addColorStop(0, col); grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) { g.save(); g.translate(ox, oy); g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); }
  }
  // Grashalme
  for (let i = 0; i < 26000; i++) {
    const x = rnd() * S, y = rnd() * S;
    const l = 2 + rnd() * 5;
    const hue = 70 + rnd() * 40, light = 22 + rnd() * 28;
    g.strokeStyle = `hsla(${hue},55%,${light}%,0.8)`;
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 2, y - l); g.stroke();
  }
  return finish(c, renderer);
}

export function dirtTexture(renderer) {
  const rnd = mulberry32(5);
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#7a6244';
  g.fillRect(0, 0, S, S);
  speckle(g, S, S, 14000, ['#6b5538', '#8a7150', '#5d4930', '#9a8260'], rnd, [1, 3]);
  return finish(c, renderer);
}

export function floorTexture(renderer) {
  const rnd = mulberry32(3);
  const S = 1024;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#2a2b2e';
  g.fillRect(0, 0, S, S);
  speckle(g, S, S, 30000, ['#25262a', '#303135', '#28292c'], rnd, [1, 3]);
  g.strokeStyle = 'rgba(0,0,0,0.6)';
  g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * S / 4, 0); g.lineTo(i * S / 4, S); g.stroke();
    g.beginPath(); g.moveTo(0, i * S / 4); g.lineTo(S, i * S / 4); g.stroke();
  }
  return finish(c, renderer);
}

export function coinTexture(renderer) {
  const [c, g] = canvas(256, 256);
  const grd = g.createRadialGradient(110, 100, 10, 128, 128, 128);
  grd.addColorStop(0, '#fff3a0'); grd.addColorStop(0.6, '#f2b705'); grd.addColorStop(1, '#a86d00');
  g.fillStyle = grd; g.beginPath(); g.arc(128, 128, 126, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#a86d00'; g.lineWidth = 10; g.beginPath(); g.arc(128, 128, 100, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#9c6200'; g.font = 'bold 120px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('M', 128, 136);
  return finish(c, renderer, false);
}

export function bannerTexture(renderer, text, bg = '#111', fg = '#fff') {
  const [c, g] = canvas(1024, 128);
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 128);
  // Schachbrett
  for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) {
    g.fillStyle = (i + j) % 2 ? '#fff' : '#000';
    g.fillRect(i * 16, j * 64, 16, 64); g.fillRect(1024 - 256 + i * 16, j * 64, 16, 64);
  }
  g.fillStyle = fg; g.font = 'bold 80px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 512, 68);
  return finish(c, renderer, false);
}

export function sandTexture(renderer) {
  const rnd = mulberry32(21);
  const S = 512;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#d8b884';
  g.fillRect(0, 0, S, S);
  // Rippel
  for (let y = 0; y < S; y += 6) {
    g.strokeStyle = `rgba(150,110,60,${0.05 + rnd() * 0.08})`;
    g.lineWidth = 2;
    g.beginPath();
    for (let x = 0; x <= S; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + y) * 2);
    g.stroke();
  }
  speckle(g, S, S, 30000, ['#cfae78', '#e3c896', '#b89462', '#ecd6a8'], rnd, [1, 2]);
  return finish(c, renderer);
}

export function snowTexture(renderer) {
  const rnd = mulberry32(22);
  const S = 512;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#eef3f8';
  g.fillRect(0, 0, S, S);
  speckle(g, S, S, 20000, ['#e1e9f2', '#ffffff', '#d6e0ec', '#f6f9fc'], rnd, [1, 3]);
  return finish(c, renderer);
}

// Hausfassade: Kachel = 1 Fenster (4 m breit, 3.5 m hoch)
export function facadeTexture(renderer, lit) {
  const rnd = mulberry32(lit ? 31 : 30);
  const [c, g] = canvas(256, 256);
  g.fillStyle = lit ? '#000' : '#8d9198';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const x = i * 64, y = j * 64;
    if (lit) {
      g.fillStyle = rnd() < 0.45 ? `hsl(${35 + rnd() * 15},90%,${50 + rnd() * 25}%)` : '#000';
    } else {
      const sh = 25 + rnd() * 25;
      g.fillStyle = `rgb(${sh},${sh + 10},${sh + 22})`;
    }
    g.fillRect(x + 12, y + 14, 40, 38);
    if (!lit) { g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(x + 12, y + 14, 40, 6); }
  }
  return finish(c, renderer);
}
