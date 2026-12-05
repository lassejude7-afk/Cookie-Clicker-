// Prozedural erzeugte Texturen (keine externen Dateien nötig)
import * as THREE from 'three';
import { mulberry32 } from './noise.js';

let maxAniso = 8;
export function setAnisotropy(a) {
  maxAniso = a;
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function tex(c, repeat = true, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = maxAniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function noiseFill(ctx, w, h, base, amount, seed, size = 1) {
  const r = mulberry32(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y += size)
    for (let x = 0; x < w; x += size) {
      const v = (r() - 0.5) * amount;
      for (let yy = 0; yy < size; yy++)
        for (let xx = 0; xx < size; xx++) {
          const i = ((y + yy) * w + (x + xx)) * 4;
          d[i] += v;
          d[i + 1] += v;
          d[i + 2] += v;
        }
    }
  ctx.putImageData(img, 0, 0);
}

const cache = {};
function cached(key, fn) {
  if (!cache[key]) cache[key] = fn();
  return cache[key];
}

// Asphalt mit Mittellinie (u = Breite, v = Länge)
export function roadTexture() {
  return cached('road', () => {
    const [c, g] = canvas(256, 512);
    noiseFill(g, 256, 512, '#3a3c40', 26, 1);
    // Flecken
    const r = mulberry32(5);
    for (let i = 0; i < 40; i++) {
      g.fillStyle = `rgba(20,20,22,${r() * 0.15})`;
      g.beginPath();
      g.arc(r() * 256, r() * 512, 5 + r() * 25, 0, Math.PI * 2);
      g.fill();
    }
    // Randlinien
    g.fillStyle = '#d8d8d0';
    g.fillRect(10, 0, 5, 512);
    g.fillRect(241, 0, 5, 512);
    // Mittellinie gestrichelt
    g.fillStyle = '#e8c547';
    for (let y = 0; y < 512; y += 128) g.fillRect(124, y, 8, 70);
    return tex(c);
  });
}

export function intersectionTexture() {
  return cached('inter', () => {
    const [c, g] = canvas(256, 256);
    noiseFill(g, 256, 256, '#3a3c40', 26, 2);
    // Zebrastreifen
    g.fillStyle = '#e0e0dc';
    for (let i = 0; i < 9; i++) {
      g.fillRect(30 + i * 22, 2, 12, 22);
      g.fillRect(30 + i * 22, 232, 12, 22);
      g.fillRect(2, 30 + i * 22, 22, 12);
      g.fillRect(232, 30 + i * 22, 22, 12);
    }
    return tex(c, false);
  });
}

export function sidewalkTexture() {
  return cached('side', () => {
    const [c, g] = canvas(256, 256);
    noiseFill(g, 256, 256, '#a9a59d', 18, 3);
    g.strokeStyle = 'rgba(70,65,60,0.55)';
    g.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
    return tex(c);
  });
}

export function grassDetailTexture() {
  return cached('grass', () => {
    const [c, g] = canvas(512, 512);
    noiseFill(g, 512, 512, '#bdbdbd', 70, 4);
    const r = mulberry32(8);
    for (let i = 0; i < 3500; i++) {
      const v = 150 + r() * 105;
      g.strokeStyle = `rgba(${v},${v},${v},0.5)`;
      const x = r() * 512, y = r() * 512;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (r() - 0.5) * 4, y - 3 - r() * 6);
      g.stroke();
    }
    return tex(c, true, false);
  });
}

export function sandTexture() {
  return cached('sand', () => {
    const [c, g] = canvas(256, 256);
    noiseFill(g, 256, 256, '#d9c79a', 30, 9);
    return tex(c);
  });
}

export function woodTexture() {
  return cached('wood', () => {
    const [c, g] = canvas(256, 256);
    noiseFill(g, 256, 256, '#8a6440', 20, 10);
    const r = mulberry32(11);
    for (let i = 0; i < 8; i++) {
      g.fillStyle = 'rgba(40,25,10,0.7)';
      g.fillRect(0, i * 32, 256, 2);
      for (let k = 0; k < 30; k++) {
        g.fillStyle = `rgba(60,40,20,${r() * 0.3})`;
        g.fillRect(0, i * 32 + r() * 30, 256, 1);
      }
    }
    return tex(c);
  });
}

// Fassaden: style 0 = Glas-Hochhaus, 1 = Backstein, 2 = Putz
// Kachel = 8x8 Fenster. Liefert {map, emissive}
export function facadeTextures(style) {
  return cached('facade' + style, () => {
    const S = 512, n = 8, cell = S / n;
    const [c, g] = canvas(S, S);
    const [ce, ge] = canvas(S, S);
    const r = mulberry32(100 + style);
    ge.fillStyle = '#000';
    ge.fillRect(0, 0, S, S);
    if (style === 0) {
      noiseFill(g, S, S, '#c9ced4', 8, 12 + style);
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const grd = g.createLinearGradient(x * cell, y * cell, x * cell + cell, y * cell + cell);
          grd.addColorStop(0, '#5f86a8');
          grd.addColorStop(0.5, '#2b4660');
          grd.addColorStop(1, '#6d93b5');
          g.fillStyle = grd;
          g.fillRect(x * cell + 3, y * cell + 3, cell - 6, cell - 8);
          if (r() < 0.35) {
            const w = 200 + r() * 55;
            ge.fillStyle = `rgb(${w},${w * 0.85},${w * 0.55})`;
            ge.fillRect(x * cell + 3, y * cell + 3, cell - 6, cell - 8);
          }
        }
    } else {
      noiseFill(g, S, S, style === 1 ? '#9a5a44' : '#e6e0d4', style === 1 ? 30 : 14, 13 + style, style === 1 ? 2 : 1);
      if (style === 1) {
        g.strokeStyle = 'rgba(200,190,180,0.25)';
        for (let y = 0; y < S; y += 8) {
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(S, y);
          g.stroke();
        }
      }
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const wx = x * cell + cell * 0.22, wy = y * cell + cell * 0.2, ww = cell * 0.56, wh = cell * 0.55;
          g.fillStyle = style === 1 ? '#e8e2d8' : '#7a746a';
          g.fillRect(wx - 3, wy - 3, ww + 6, wh + 8);
          const grd = g.createLinearGradient(wx, wy, wx + ww, wy + wh);
          grd.addColorStop(0, '#7d9cb8');
          grd.addColorStop(1, '#22313f');
          g.fillStyle = grd;
          g.fillRect(wx, wy, ww, wh);
          g.fillStyle = 'rgba(255,255,255,0.6)';
          g.fillRect(wx + ww / 2 - 1, wy, 2, wh);
          if (r() < 0.4) {
            const w = 190 + r() * 65;
            ge.fillStyle = `rgb(${w},${w * 0.8},${w * 0.5})`;
            ge.fillRect(wx, wy, ww, wh);
          }
        }
    }
    return { map: tex(c), emissive: tex(ce) };
  });
}

export function roofTexture() {
  return cached('roof', () => {
    const [c, g] = canvas(256, 256);
    noiseFill(g, 256, 256, '#6d6d6d', 30, 20, 2);
    return tex(c);
  });
}

// Text-Schild
export function labelTexture(text, opts = {}) {
  const { bg = '#123', fg = '#fff', w = 1024, h = 256, font = 'bold 150px Arial', border = null } = opts;
  const [c, g] = canvas(w, h);
  if (bg) {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
  }
  if (border) {
    g.strokeStyle = border;
    g.lineWidth = 16;
    g.strokeRect(8, 8, w - 16, h - 16);
  }
  g.fillStyle = fg;
  g.font = font;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = parseInt(font.match(/(\d+)px/)[1]);
  while (g.measureText(text).width > w * 0.9 && size > 10) {
    size -= 6;
    g.font = font.replace(/\d+px/, size + 'px');
  }
  g.fillText(text, w / 2, h / 2 + 4);
  const t = tex(c, false);
  return t;
}

// Kachel-Boden für Innenräume
export function tileTexture(a = '#f0f0f0', b = '#d8d8d8') {
  return cached('tile' + a + b, () => {
    const [c, g] = canvas(256, 256);
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 4; x++) {
        g.fillStyle = (x + y) % 2 ? a : b;
        g.fillRect(x * 64, y * 64, 64, 64);
      }
    g.strokeStyle = 'rgba(0,0,0,0.15)';
    for (let i = 0; i <= 256; i += 64) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
    return tex(c);
  });
}

export function parkettTexture() {
  return cached('parkett', () => {
    const [c, g] = canvas(256, 256);
    const r = mulberry32(31);
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 2; x++) {
        const v = 140 + r() * 40;
        g.fillStyle = `rgb(${v},${v * 0.7},${v * 0.42})`;
        const off = y % 2 ? 64 : 0;
        g.fillRect(x * 128 + off - (off && x === 1 ? 256 : 0), y * 32, 128, 32);
        g.fillRect(x * 128 + off, y * 32, 128, 32);
        g.strokeStyle = 'rgba(40,25,10,0.5)';
        g.strokeRect(x * 128 + off, y * 32, 128, 32);
      }
    return tex(c);
  });
}

// Normalmap aus Rauschen (für Gelände-Details)
export function noiseNormalTexture() {
  return cached('nn', () => {
    const S = 256;
    const [c, g] = canvas(S, S);
    const r = mulberry32(55);
    const hgt = new Float32Array(S * S);
    for (let i = 0; i < S * S; i++) hgt[i] = r();
    // weichzeichnen
    for (let pass = 0; pass < 2; pass++)
      for (let y = 0; y < S; y++)
        for (let x = 0; x < S; x++) {
          let s = 0;
          for (let k = -1; k <= 1; k++) for (let m = -1; m <= 1; m++) s += hgt[((y + k + S) % S) * S + ((x + m + S) % S)];
          hgt[y * S + x] = s / 9;
        }
    const img = g.createImageData(S, S);
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++) {
        const dx = (hgt[y * S + ((x + 1) % S)] - hgt[y * S + ((x - 1 + S) % S)]) * 6;
        const dy = (hgt[((y + 1) % S) * S + x] - hgt[((y - 1 + S) % S) * S + x]) * 6;
        const l = Math.hypot(dx, dy, 1);
        const i = (y * S + x) * 4;
        img.data[i] = (-dx / l * 0.5 + 0.5) * 255;
        img.data[i + 1] = (-dy / l * 0.5 + 0.5) * 255;
        img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
        img.data[i + 3] = 255;
      }
    g.putImageData(img, 0, 0);
    return tex(c, true, false);
  });
}
