// Procedural HD 3D meshes for all 6 ingredients, cookware, plates, assembled dishes, and fire extinguisher
// Uses shared geoCache, matCache, and 256x256 procedural PBR CanvasTextures (zero GC churn per frame).
import * as THREE from 'three';

const matCache = new Map();
const texCache = new Map();
const geoCache = new Map();

function stdMat(key, opts) {
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial(opts));
  }
  return matCache.get(key);
}
function physMat(key, opts) {
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshPhysicalMaterial(opts));
  }
  return matCache.get(key);
}
function cachedGeo(key, factory) {
  if (!geoCache.has(key)) {
    geoCache.set(key, factory());
  }
  return geoCache.get(key);
}

// =============================================================================
// 1. HD TOMATO TEXTURES & SCULPTED GEOMETRIES
// =============================================================================
function getTomatoSkinTexture() {
  const key = 'tomatoSkinTex';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#c8421b');
  grad.addColorStop(0.12, '#de201d');
  grad.addColorStop(0.48, '#c8141a');
  grad.addColorStop(0.84, '#a60e14');
  grad.addColorStop(1.0, '#850a10');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 24; i++) {
    const x = (i / 24) * 256;
    const sg = ctx.createLinearGradient(0, 0, 0, 42);
    sg.addColorStop(0, i % 2 === 0 ? 'rgba(118, 184, 24, 0.28)' : 'rgba(245, 132, 46, 0.22)');
    sg.addColorStop(1, 'rgba(200, 20, 26, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x, 0, 4 + (i % 3) * 3, 42);
  }
  for (let i = 0; i < 120; i++) {
    const rx = (i * 73 + 19) % 256;
    const ry = 20 + ((i * 53 + 11) % 216);
    const rad = 6 + (i % 12);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 128, 102, 0.085)' : 'rgba(110, 10, 16, 0.1)';
    ctx.beginPath();
    ctx.ellipse(rx, ry, rad * 1.2, rad * 0.85, (i * 0.5) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = 'rgba(255, 225, 198, 0.14)';
    ctx.fillRect((i * 97 + 13) % 256, 16 + ((i * 67 + 7) % 224), 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getTomatoSliceTextures() {
  const key = 'tomatoSlicePack';
  if (texCache.has(key)) return texCache.get(key);
  const size = 256;
  const cx = 128;
  const cy = 128;
  const cMap = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cMap.width = cBump.width = size;
  cMap.height = cBump.height = size;
  const ctx = cMap.getContext('2d');
  const bCtx = cBump.getContext('2d');

  ctx.fillStyle = '#a81418';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#d8d8d8';
  bCtx.fillRect(0, 0, size, size);

  const fg = ctx.createRadialGradient(cx, cy, 16, cx, cy, 118);
  fg.addColorStop(0.0, '#fca5a5');
  fg.addColorStop(0.3, '#f87171');
  fg.addColorStop(0.78, '#dc2626');
  fg.addColorStop(0.94, '#b91c1c');
  fg.addColorStop(1.0, '#991b1b');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  const chambers = 5;
  for (let i = 0; i < chambers; i++) {
    const a = (i / chambers) * Math.PI * 2 + 0.18;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);

    const gg = ctx.createRadialGradient(64, 0, 6, 64, 0, 36);
    gg.addColorStop(0, '#7f1d1d');
    gg.addColorStop(0.65, '#991b1b');
    gg.addColorStop(1, '#c81e1e');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.bezierCurveTo(38, -32, 86, -42, 98, -14);
    ctx.quadraticCurveTo(104, 0, 98, 14);
    ctx.bezierCurveTo(86, 42, 38, 32, 28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 202, 202, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();

    bCtx.save();
    bCtx.translate(cx, cy);
    bCtx.rotate(a);
    bCtx.fillStyle = '#484848';
    bCtx.beginPath();
    bCtx.moveTo(28, 0);
    bCtx.bezierCurveTo(38, -32, 86, -42, 98, -14);
    bCtx.quadraticCurveTo(104, 0, 98, 14);
    bCtx.bezierCurveTo(86, 42, 38, 32, 28, 0);
    bCtx.closePath();
    bCtx.fill();

    const seeds = [
      [50, -12, -0.35],
      [68, -18, -0.15],
      [82, -6, 0.1],
      [78, 13, 0.35],
      [54, 13, 0.45],
    ];
    for (const [sx, sy, rot] of seeds) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rot);
      ctx.fillStyle = '#fef08a';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.2, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      bCtx.save();
      bCtx.translate(sx, sy);
      bCtx.rotate(rot);
      bCtx.fillStyle = '#ffffff';
      bCtx.beginPath();
      bCtx.ellipse(0, 0, 6.5, 3.8, 0, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }
    bCtx.restore();
    ctx.restore();
  }

  const coreG = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
  coreG.addColorStop(0, '#ffe4e6');
  coreG.addColorStop(0.65, '#fca5a5');
  coreG.addColorStop(1, 'rgba(248, 113, 113, 0)');
  ctx.fillStyle = coreG;
  ctx.beginPath();
  ctx.arc(cx, cy, 24, 0, Math.PI * 2);
  ctx.fill();

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.anisotropy = 8;
  const pack = { map, bumpMap };
  texCache.set(key, pack);
  return pack;
}

function getCharredTexture(tag = 'tomato') {
  const key = `charredTex_${tag}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = tag === 'onion' ? '#1f1d1e' : '#191615';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = i % 3 === 0 ? 'rgba(54, 46, 44, 0.52)' : 'rgba(10, 8, 8, 0.65)';
    ctx.beginPath();
    ctx.arc((i * 53 + 11) % 128, (i * 79 + 5) % 128, 3 + (i % 6), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(72, 34, 20, 0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(16, 30);
  ctx.lineTo(54, 56);
  ctx.lineTo(96, 38);
  ctx.moveTo(32, 98);
  ctx.lineTo(74, 72);
  ctx.lineTo(112, 90);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

function getSculptedTomatoBodyGeo() {
  return cachedGeo('tomatoBodyHD', () => {
    const geo = new THREE.SphereGeometry(0.245, 24, 18);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const theta = Math.atan2(z, x);
      const ny = y / 0.245;
      const eq = Math.max(0, 1 - ny * ny);
      const rib = 1.0 + 0.045 * Math.cos(theta * 5.0) * eq;
      x *= 1.06 * rib;
      z *= 1.06 * rib;
      y *= 0.85;
      if (ny > 0.65) {
        const cr = (ny - 0.65) / 0.35;
        y -= cr * cr * 0.036;
      }
      if (ny < -0.78) {
        const fl = (-0.78 - ny) / 0.22;
        y += fl * 0.018;
      }
      pos.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    return geo;
  });
}

function getTomatoCalyxGeo() {
  return cachedGeo('tomatoCalyxHD', () => {
    const positions = [];
    const indices = [];
    const leaves = 5;
    const segs = 4;
    for (let l = 0; l < leaves; l++) {
      const angle = (l / leaves) * Math.PI * 2 + (l % 2 ? 0.09 : -0.06);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);
      const perpX = -sinA;
      const perpZ = cosA;
      const len = 0.128 + (l % 3) * 0.014;
      const baseIdx = positions.length / 3;
      positions.push(0, 0.008, 0);
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const r = 0.012 + t * len;
        const w = Math.sin(t * Math.PI) * 0.034 * (1 - t * 0.2);
        const archY = 0.01 + Math.sin(t * Math.PI * 0.8) * 0.016 - t * t * 0.038;
        const cx = cosA * r;
        const cz = sinA * r;
        positions.push(cx - perpX * w, archY - 0.005, cz - perpZ * w);
        positions.push(cx, archY + 0.006, cz);
        positions.push(cx + perpX * w, archY - 0.005, cz + perpZ * w);
      }
      const tipR = 0.012 + len;
      positions.push(cosA * tipR, -0.012 + (l % 2) * 0.008, sinA * tipR);
      const tipIdx = baseIdx + 1 + (segs - 1) * 3;
      indices.push(baseIdx, baseIdx + 2, baseIdx + 1);
      indices.push(baseIdx, baseIdx + 3, baseIdx + 2);
      for (let s = 0; s < segs - 2; s++) {
        const r0 = baseIdx + 1 + s * 3;
        const r1 = r0 + 3;
        indices.push(r0, r0 + 1, r1, r0 + 1, r1 + 1, r1);
        indices.push(r0 + 1, r0 + 2, r1 + 1, r0 + 2, r1 + 2, r1 + 1);
      }
      const lastRow = baseIdx + 1 + (segs - 2) * 3;
      indices.push(lastRow, lastRow + 1, tipIdx, lastRow + 1, lastRow + 2, tipIdx);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  });
}

function getTomatoStemGeo() {
  return cachedGeo('tomatoStemHD', () => {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.012, 0.042, 0.006),
      new THREE.Vector3(0.028, 0.072, 0.014)
    );
    return new THREE.TubeGeometry(curve, 6, 0.013, 7, false);
  });
}

function getTomatoSliceMaterials(isBurned = false) {
  if (isBurned) {
    const burnedMat = stdMat('tomato_burned', {
      color: '#ffffff',
      map: getCharredTexture('tomato'),
      roughness: 0.92,
      metalness: 0.04,
    });
    return [burnedMat, burnedMat, burnedMat];
  }
  const sliceTex = getTomatoSliceTextures();
  const sideMat = physMat('tomatoSliceSideHD', {
    color: '#b91c1c',
    roughness: 0.24,
    metalness: 0.02,
    clearcoat: 0.78,
    clearcoatRoughness: 0.16,
  });
  const topMat = physMat('tomatoSliceTopHD', {
    color: '#ffffff',
    map: sliceTex.map,
    bumpMap: sliceTex.bumpMap,
    bumpScale: 0.014,
    roughness: 0.2,
    metalness: 0.01,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
  });
  return [sideMat, topMat, topMat];
}

// =============================================================================
// 2. HD ONION TEXTURES & SCULPTED BULB / CONCENTRIC RINGS
// =============================================================================
function getOnionSkinTextures() {
  const key = 'onionSkinPack';
  if (texCache.has(key)) return texCache.get(key);
  const cMap = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cMap.width = cBump.width = 256;
  cMap.height = cBump.height = 256;
  const ctx = cMap.getContext('2d');
  const bCtx = cBump.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#b5742c');
  g.addColorStop(0.18, '#dca04c');
  g.addColorStop(0.55, '#e8b35e');
  g.addColorStop(0.85, '#c48335');
  g.addColorStop(1.0, '#8f581e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 256);

  // Authentic vertical papery golden-brown onion skin veins
  for (let i = 0; i < 42; i++) {
    const x = (i / 42) * 256 + ((i * 7) % 5);
    const dark = i % 2 === 0;
    ctx.strokeStyle = dark ? 'rgba(128, 72, 22, 0.34)' : 'rgba(255, 232, 184, 0.32)';
    ctx.lineWidth = 1.5 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(x + 4, 85, x - 4, 170, x, 256);
    ctx.stroke();

    bCtx.strokeStyle = dark ? '#585858' : '#adadad';
    bCtx.lineWidth = 2;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x, 256);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(cMap);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(cBump);
  const pack = { map, bumpMap };
  texCache.set(key, pack);
  return pack;
}

function getOnionSliceTexture() {
  const key = 'onionSliceTex';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const cx = 128;
  const cy = 128;
  ctx.fillStyle = '#f5ecd4';
  ctx.fillRect(0, 0, 256, 256);

  const rings = [
    [120, '#d99b43'],
    [110, '#fff9eb'],
    [94, '#eadcb9'],
    [82, '#fffdf5'],
    [66, '#e5d4ad'],
    [52, '#fffaf0'],
    [36, '#e2ce9e'],
    [22, '#f8efc8'],
  ];
  for (const [r, col] of rings) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getOnionBulbGeo() {
  return cachedGeo('onionBulbHD', () => {
    // Organic teardrop onion silhouette with natural root base & tapered top neck
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.11, 0.01),
      new THREE.Vector2(0.21, 0.09),
      new THREE.Vector2(0.245, 0.2),
      new THREE.Vector2(0.22, 0.31),
      new THREE.Vector2(0.14, 0.4),
      new THREE.Vector2(0.055, 0.48),
      new THREE.Vector2(0.025, 0.55),
      new THREE.Vector2(0.0, 0.56),
    ];
    return new THREE.LatheGeometry(pts, 24);
  });
}

// =============================================================================
// 3. HD LETTUCE TEXTURE & RUFFLED VEINED LEAVES
// =============================================================================
function getLettuceTexture() {
  const key = 'lettuceTexHD';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(128, 210, 18, 128, 118, 165);
  g.addColorStop(0.0, '#bef264');
  g.addColorStop(0.35, '#4ade80');
  g.addColorStop(0.75, '#16a34a');
  g.addColorStop(1.0, '#15803d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Organic pale central rib & branching crisp leaf veins
  ctx.strokeStyle = 'rgba(220, 252, 180, 0.72)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(128, 252);
  ctx.quadraticCurveTo(124, 145, 128, 28);
  ctx.stroke();

  ctx.lineWidth = 2.6;
  for (let i = 0; i < 6; i++) {
    const sy = 225 - i * 32;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(128, sy);
      ctx.quadraticCurveTo(128 + s * 48, sy - 14, 128 + s * (82 + (i % 2) * 18), sy - 38);
      ctx.stroke();
    }
  }
  // Soft ruffled edge mottling
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(134, 239, 172, 0.14)' : 'rgba(20, 83, 45, 0.14)';
    ctx.beginPath();
    ctx.arc((i * 67) % 256, (i * 43) % 256, 6 + (i % 10), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getRuffledLeafGeo() {
  return cachedGeo('lettuceLeafCupHD', () => {
    const geo = new THREE.SphereGeometry(0.21, 14, 10, 0, Math.PI * 1.15, 0.25, Math.PI * 0.7);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const wave = 1.0 + 0.085 * Math.sin(a * 7.0 + y * 12.0);
      pos.setXYZ(i, x * wave, y * 0.96, z * wave);
    }
    geo.computeVertexNormals();
    return geo;
  });
}

function getLettuceBurgerSheetGeo() {
  return cachedGeo('lettuceBurgerSheetHD', () => {
    const geo = new THREE.CylinderGeometry(0.3, 0.3, 0.032, 22, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      const a = Math.atan2(z, x);
      if (r > 0.1) {
        const ruffle = Math.sin(a * 8.0) * 0.022 + Math.cos(a * 5.0) * 0.012;
        const radMod = 1.0 + 0.08 * Math.sin(a * 7.0);
        pos.setXYZ(i, x * radMod, y + ruffle, z * radMod);
      }
    }
    geo.computeVertexNormals();
    return geo;
  });
}

// =============================================================================
// 4. HD BRIOCHE BUN & SWISS/MELTED CHEESE TEXTURES & GEOMETRIES
// =============================================================================
function getBriocheTexture() {
  const key = 'briocheTexHD';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  // Top-to-bottom toasted brioche gradient (rich golden-caramel crown -> warm creamy rim)
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#b8621c');
  g.addColorStop(0.38, '#d9842c');
  g.addColorStop(0.74, '#eaa94d');
  g.addColorStop(0.92, '#f5d494');
  g.addColorStop(1.0, '#fae6be');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle baked bread pore freckles
  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 56, 12, 0.11)' : 'rgba(255, 240, 200, 0.12)';
    ctx.beginPath();
    ctx.arc((i * 59 + 11) % 256, (i * 83 + 7) % 256, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getCheeseTexture() {
  const key = 'cheeseTexHD';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#fbbf24');
  g.addColorStop(0.55, '#f59e0b');
  g.addColorStop(1, '#eab308');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Authentic shaded Swiss/Emmental cheese holes
  const holes = [
    [54, 62, 18], [138, 48, 14], [204, 88, 22],
    [82, 146, 24], [166, 134, 16], [42, 206, 13],
    [126, 212, 19], [206, 194, 15],
  ];
  for (const [hx, hy, hr] of holes) {
    const hg = ctx.createRadialGradient(hx - hr * 0.2, hy - hr * 0.2, 2, hx, hy, hr);
    hg.addColorStop(0, '#b45309');
    hg.addColorStop(0.7, '#d97706');
    hg.addColorStop(1, '#f59e0b');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.5)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getCheeseWedgeGeo() {
  return cachedGeo('cheeseWedgeHD', () => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.22, -0.17);
    shape.lineTo(0.24, -0.14);
    shape.quadraticCurveTo(0.26, 0.02, 0.02, 0.23);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.016,
      bevelSegments: 2,
    });
    geo.rotateX(Math.PI / 2);
    return geo;
  });
}

function getMeltedCheeseGeo() {
  return cachedGeo('cheeseMeltedHD', () => {
    const geo = new THREE.BoxGeometry(0.41, 0.028, 0.41, 6, 1, 6);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const cornerDist = Math.max(0, Math.hypot(x, z) - 0.16);
      // Corners droop gently downward like melted cheddar hugging a hot burger patty!
      const droop = cornerDist * cornerDist * 1.45;
      pos.setY(i, y - droop);
    }
    geo.computeVertexNormals();
    return geo;
  });
}

// =============================================================================
// 5. HD SOUP BROTH TEXTURE (SWIRLING CREAM + HERB FLECKS)
// =============================================================================
function getSoupBrothTexture(kind = 'tomato') {
  const key = `soupBroth_${kind}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const cx = 128;
  const cy = 128;

  const isOnion = kind === 'onion';
  const isNeutral = kind === 'pot';
  const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 128);
  if (isNeutral) {
    // Neutral luminance-rich spiral so pot liquid tinting works for BOTH tomato & onion soup!
    g.addColorStop(0.0, '#ffffff');
    g.addColorStop(0.55, '#ece4dc');
    g.addColorStop(0.9, '#cfc4b8');
    g.addColorStop(1.0, '#a89c90');
  } else if (isOnion) {
    g.addColorStop(0.0, '#fbbf24');
    g.addColorStop(0.58, '#d97706');
    g.addColorStop(0.9, '#b45309');
    g.addColorStop(1.0, '#92400e');
  } else {
    g.addColorStop(0.0, '#f87171');
    g.addColorStop(0.58, '#dc2626');
    g.addColorStop(0.9, '#b91c1c');
    g.addColorStop(1.0, '#991b1b');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Velvety spiral cream swirl
  ctx.strokeStyle = isNeutral ? 'rgba(255, 252, 245, 0.55)' : 'rgba(255, 249, 235, 0.78)';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < 60; i++) {
    const t = i / 60;
    const a = t * Math.PI * 3.4;
    const r = 10 + t * 78;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Scattered fresh green parsley/chive herb flecks
  if (!isNeutral) {
    for (let i = 0; i < 26; i++) {
      const a = i * 2.39;
      const r = 14 + ((i * 37) % 82);
      ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#22c55e';
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4.5, 2.2, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Tiny glistening golden oil droplets
  for (let i = 0; i < 18; i++) {
    const a = i * 1.9 + 0.4;
    const r = 24 + ((i * 29) % 84);
    ctx.fillStyle = 'rgba(255, 242, 196, 0.48)';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

// =============================================================================
// 6. HD MEAT TEXTURES & SCULPTED PATTY
// =============================================================================
function getMeatTexture(state) {
  const key = `meatTex_${state}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');

  if (state === 'raw' || state === 'chopped') {
    ctx.fillStyle = state === 'raw' ? '#c2242c' : '#cb383e';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(120, 14, 20, 0.38)' : 'rgba(255, 224, 226, 0.3)';
      const rx = (i * 47) % 128;
      const ry = (i * 83) % 128;
      ctx.beginPath();
      ctx.ellipse(rx, ry, 5 + (i % 7), 2 + (i % 4), (i * 0.7) % Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    if (state === 'raw') {
      ctx.strokeStyle = 'rgba(255, 242, 238, 0.76)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(18, 26);
      ctx.quadraticCurveTo(64, 52, 108, 28);
      ctx.moveTo(22, 86);
      ctx.quadraticCurveTo(66, 66, 104, 96);
      ctx.stroke();
    }
  } else if (state === 'cooked') {
    ctx.fillStyle = '#682c12';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(48, 18, 6, 0.42)' : 'rgba(168, 92, 42, 0.32)';
      ctx.beginPath();
      ctx.arc((i * 37) % 128, (i * 61) % 128, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(24, 10, 4, 0.88)';
    for (let y = 18; y < 118; y += 26) {
      ctx.fillRect(6, y, 116, 9);
    }
  } else {
    ctx.fillStyle = '#191514';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(234, 88, 12, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(20, 30);
    ctx.lineTo(54, 58);
    ctx.lineTo(88, 42);
    ctx.moveTo(42, 92);
    ctx.lineTo(78, 70);
    ctx.lineTo(108, 86);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

function buildSculptedPatty(state = 'cooked', radius = 0.25, height = 0.1) {
  const g = new THREE.Group();
  const isBurned = state === 'burned';
  const geo = cachedGeo(`pattyGeo_${radius}_${height}`, () => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.88, 0),
      new THREE.Vector2(radius, height * 0.28),
      new THREE.Vector2(radius, height * 0.72),
      new THREE.Vector2(radius * 0.88, height),
      new THREE.Vector2(0, height),
    ];
    return new THREE.LatheGeometry(pts, 22);
  });
  const pMat = physMat(`pattyHD_${state}`, {
    color: isBurned ? '#292524' : '#ffffff',
    map: getMeatTexture(state),
    roughness: state === 'cooked' ? 0.34 : isBurned ? 0.92 : 0.38,
    metalness: 0.02,
    clearcoat: isBurned ? 0.0 : state === 'cooked' ? 0.52 : 0.35,
    clearcoatRoughness: 0.22,
  });
  const mesh = new THREE.Mesh(geo, pMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);

  if (state === 'cooked') {
    const grillMat = stdMat('grillMark', { color: '#220e06', roughness: 0.72 });
    const barGeo = cachedGeo(`grillBar_${radius}`, () => new THREE.BoxGeometry(radius * 1.45, 0.012, 0.028));
    for (const zOff of [-0.095, 0, 0.095]) {
      const bar = new THREE.Mesh(barGeo, grillMat);
      bar.position.set(0, height + 0.002, zOff);
      bar.scale.x = zOff === 0 ? 1.0 : 0.82;
      g.add(bar);
    }
  }
  return g;
}

function buildBriocheCrown(radius = 0.255, yPos = 0.1) {
  const crown = new THREE.Group();
  const topGeo = cachedGeo(`bunTopGeo_${radius}`, () => {
    const g = new THREE.SphereGeometry(radius, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.52);
    g.scale(1, 0.74, 1);
    return g;
  });
  const bunTopMat = physMat('bunTopHD', {
    color: '#ffffff',
    map: getBriocheTexture(),
    roughness: 0.44,
    metalness: 0.0,
    clearcoat: 0.46,
    clearcoatRoughness: 0.28,
  });
  const dome = new THREE.Mesh(topGeo, bunTopMat);
  dome.castShadow = true;
  dome.receiveShadow = true;
  crown.add(dome);

  // 11 natural golden-ivory teardrop sesame seeds hugging the toasted brioche crown
  const seedGeo = cachedGeo('sesameGeoHD', () => {
    const s = new THREE.SphereGeometry(0.017, 7, 5);
    s.scale(1.6, 0.52, 0.85);
    return s;
  });
  const seedMat = stdMat('sesameHD', { color: '#fef3c7', roughness: 0.42 });
  const rings = [
    { count: 7, r: radius * 0.62, y: radius * 0.56 },
    { count: 4, r: radius * 0.3, y: radius * 0.7 },
  ];
  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const a = (i / ring.count) * Math.PI * 2 + ring.r * 2.5;
      const seed = new THREE.Mesh(seedGeo, seedMat);
      seed.position.set(Math.cos(a) * ring.r, ring.y, Math.sin(a) * ring.r);
      seed.rotation.set(Math.sin(a) * 0.35, -a, -Math.cos(a) * 0.35);
      crown.add(seed);
    }
  }
  crown.position.y = yPos;
  return crown;
}

// =============================================================================
// 7. MAIN INGREDIENT BUILDER (ALL 6 INGREDIENTS IN FULL HD)
// =============================================================================
export function createIngredientMesh(type, state = 'raw') {
  const g = new THREE.Group();
  const isBurned = state === 'burned';

  if (type === 'tomato') {
    if (state === 'raw') {
      const skinMat = physMat('tomatoSkinHD', {
        color: '#ffffff',
        map: getTomatoSkinTexture(),
        roughness: 0.2,
        metalness: 0.02,
        clearcoat: 0.85,
        clearcoatRoughness: 0.14,
        sheen: 0.15,
        sheenColor: new THREE.Color('#ff9e80'),
      });
      const body = new THREE.Mesh(getSculptedTomatoBodyGeo(), skinMat);
      body.position.y = 0.2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const calyx = new THREE.Mesh(
        getTomatoCalyxGeo(),
        stdMat('tomatoCalyxLeaf', { color: '#166534', roughness: 0.54, side: THREE.DoubleSide })
      );
      calyx.position.y = 0.376;
      calyx.castShadow = true;
      g.add(calyx);

      const stem = new THREE.Mesh(
        getTomatoStemGeo(),
        stdMat('tomatoStem', { color: '#3f6212', roughness: 0.68 })
      );
      stem.position.y = 0.382;
      g.add(stem);

      const dewGeo = cachedGeo('tomatoDewdropGeo', () => new THREE.SphereGeometry(0.013, 8, 6));
      const dewMat = physMat('tomatoDewdrop', {
        color: '#fff5f5',
        roughness: 0.04,
        clearcoat: 1.0,
        transparent: true,
        opacity: 0.62,
      });
      const d1 = new THREE.Mesh(dewGeo, dewMat);
      d1.scale.set(1.0, 0.72, 1.0);
      d1.position.set(0.142, 0.344, 0.125);
      const d2 = new THREE.Mesh(dewGeo, dewMat);
      d2.scale.set(0.75, 0.55, 0.75);
      d2.position.set(0.182, 0.316, 0.104);
      g.add(d1, d2);
    } else {
      const sliceGeo = cachedGeo('tomatoSliceHDGeo', () => new THREE.CylinderGeometry(0.19, 0.19, 0.052, 24));
      const sliceMats = getTomatoSliceMaterials(isBurned);
      const layouts = [
        { x: -0.09, y: 0.032, z: 0.045, rx: 0.06, ry: 0.25, rz: -0.14 },
        { x: 0.075, y: 0.062, z: -0.05, rx: -0.08, ry: 1.15, rz: 0.18 },
        { x: -0.005, y: 0.105, z: 0.008, rx: 0.12, ry: 2.35, rz: -0.08 },
      ];
      for (const l of layouts) {
        const s = new THREE.Mesh(sliceGeo, sliceMats);
        s.position.set(l.x, l.y, l.z);
        s.rotation.set(l.rx, l.ry, l.rz);
        s.castShadow = true;
        s.receiveShadow = true;
        g.add(s);
      }
    }
  } else if (type === 'onion') {
    const burnedMat = stdMat('onion_burned', {
      color: '#ffffff',
      map: getCharredTexture('onion'),
      roughness: 0.92,
      metalness: 0.04,
    });
    if (state === 'raw') {
      const skin = getOnionSkinTextures();
      const oMat = isBurned
        ? burnedMat
        : physMat('onionSkinHD', {
            color: '#ffffff',
            map: skin.map,
            bumpMap: skin.bumpMap,
            bumpScale: 0.012,
            roughness: 0.42,
            clearcoat: 0.25,
            clearcoatRoughness: 0.35,
          });
      const bulb = new THREE.Mesh(getOnionBulbGeo(), oMat);
      bulb.castShadow = true;
      bulb.receiveShadow = true;
      g.add(bulb);
      // Tiny crisp green sprout tip
      if (!isBurned) {
        const sprout = new THREE.Mesh(
          cachedGeo('onionSproutGeo', () => new THREE.ConeGeometry(0.028, 0.09, 8)),
          stdMat('onionSprout', { color: '#65a30d', roughness: 0.58 })
        );
        sprout.position.y = 0.56;
        g.add(sprout);
      }
    } else {
      // Crisp concentric translucent-cream sliced onion rings
      const sliceGeo = cachedGeo('onionSliceHDGeo', () => new THREE.CylinderGeometry(0.175, 0.175, 0.046, 22));
      const sideMat = isBurned
        ? burnedMat
        : stdMat('onionRingSideHD', { color: '#d99b43', roughness: 0.45 });
      const topMat = isBurned
        ? burnedMat
        : physMat('onionRingTopHD', {
            color: '#ffffff',
            map: getOnionSliceTexture(),
            roughness: 0.26,
            clearcoat: 0.65,
            clearcoatRoughness: 0.18,
          });
      const mats = [sideMat, topMat, topMat];
      const layouts = [
        { x: -0.08, y: 0.028, z: 0.04, rx: 0.06, rz: -0.14 },
        { x: 0.07, y: 0.06, z: -0.045, rx: -0.09, rz: 0.16 },
        { x: 0.0, y: 0.098, z: 0.01, rx: 0.1, rz: -0.06 },
      ];
      for (const l of layouts) {
        const s = new THREE.Mesh(sliceGeo, mats);
        s.position.set(l.x, l.y, l.z);
        s.rotation.set(l.rx, l.x * 10, l.rz);
        s.castShadow = true;
        s.receiveShadow = true;
        g.add(s);
      }
    }
  } else if (type === 'lettuce') {
    const leafMat = physMat('lettuceLeafHD', {
      color: '#ffffff',
      map: getLettuceTexture(),
      roughness: 0.44,
      clearcoat: 0.28,
      clearcoatRoughness: 0.32,
      side: THREE.DoubleSide,
    });
    const coreMat = stdMat('lettuceHeartHD', { color: '#bef264', roughness: 0.5 });
    if (state === 'raw') {
      const heart = new THREE.Mesh(cachedGeo('lettuceCoreGeo', () => new THREE.SphereGeometry(0.16, 14, 12)), coreMat);
      heart.position.y = 0.2;
      g.add(heart);
      const leafGeo = getRuffledLeafGeo();
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.position.set(Math.cos(a) * 0.055, 0.21 + (i % 2) * 0.028, Math.sin(a) * 0.055);
        leaf.rotation.set(0.28 * Math.sin(a), a, 0.28 * Math.cos(a));
        leaf.scale.setScalar(1.0 + (i % 2) * 0.12);
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        g.add(leaf);
      }
    } else {
      // Fresh wavy shredded lettuce ribbons
      const shredGeo = cachedGeo('lettuceShredGeo', () => {
        const geo = new THREE.PlaneGeometry(0.26, 0.15, 5, 2);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          pos.setZ(i, Math.sin(x * 16.0) * 0.028 + Math.cos(y * 14.0) * 0.015);
        }
        geo.rotateX(-Math.PI / 2);
        geo.computeVertexNormals();
        return geo;
      });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const shred = new THREE.Mesh(shredGeo, leafMat);
        shred.position.set(Math.cos(a) * 0.085, 0.045 + i * 0.018, Math.sin(a) * 0.08);
        shred.rotation.set(0.18 * ((i % 3) - 1), a + 0.4, 0.16 * (i % 2 ? 1 : -1));
        shred.castShadow = true;
        g.add(shred);
      }
    }
  } else if (type === 'meat') {
    if (state === 'raw') {
      const fatGeo = cachedGeo('steakFatGeoHD', () => {
        const s = new THREE.Shape();
        s.moveTo(-0.22, -0.06);
        s.bezierCurveTo(-0.26, 0.14, -0.06, 0.2, 0.12, 0.15);
        s.bezierCurveTo(0.28, 0.1, 0.26, -0.1, 0.12, -0.16);
        s.bezierCurveTo(-0.04, -0.22, -0.18, -0.2, -0.22, -0.06);
        const geo = new THREE.ExtrudeGeometry(s, {
          depth: 0.12,
          bevelEnabled: true,
          bevelThickness: 0.028,
          bevelSize: 0.028,
          bevelSegments: 3,
        });
        geo.rotateX(Math.PI / 2);
        return geo;
      });
      const meatGeo = cachedGeo('steakMeatGeoHD', () => {
        const s = new THREE.Shape();
        s.moveTo(-0.22, -0.06);
        s.bezierCurveTo(-0.26, 0.14, -0.06, 0.2, 0.12, 0.15);
        s.bezierCurveTo(0.28, 0.1, 0.26, -0.1, 0.12, -0.16);
        s.bezierCurveTo(-0.04, -0.22, -0.18, -0.2, -0.22, -0.06);
        const geo = new THREE.ExtrudeGeometry(s, {
          depth: 0.132,
          bevelEnabled: true,
          bevelThickness: 0.02,
          bevelSize: 0.015,
          bevelSegments: 3,
        });
        geo.rotateX(Math.PI / 2);
        geo.scale(0.86, 1.0, 0.86);
        return geo;
      });
      const fatMesh = new THREE.Mesh(fatGeo, stdMat('meatFatRim', { color: '#fff1f2', roughness: 0.45 }));
      fatMesh.position.y = 0.145;
      fatMesh.castShadow = true;
      const meatMesh = new THREE.Mesh(
        meatGeo,
        physMat('meatRawHD', {
          map: getMeatTexture('raw'),
          roughness: 0.34,
          clearcoat: 0.55,
          clearcoatRoughness: 0.22,
        })
      );
      meatMesh.position.y = 0.155;
      meatMesh.castShadow = true;
      g.add(fatMesh, meatMesh);
    } else {
      const patty = buildSculptedPatty(state, 0.25, state === 'chopped' ? 0.115 : 0.1);
      patty.position.y = 0.015;
      g.add(patty);
    }
  } else if (type === 'bun') {
    const botMat = stdMat('bunBottomHD', { color: '#e6b15c', roughness: 0.62 });
    const bot = new THREE.Mesh(
      cachedGeo('bunBotGeoHD', () => new THREE.CylinderGeometry(0.252, 0.238, 0.085, 22)),
      botMat
    );
    bot.position.y = 0.045;
    bot.castShadow = true;
    bot.receiveShadow = true;
    const crown = buildBriocheCrown(0.255, 0.095);
    g.add(bot, crown);
  } else if (type === 'cheese') {
    if (state === 'raw') {
      const cRawMat = physMat('cheeseRawHD', {
        color: '#ffffff',
        map: getCheeseTexture(),
        roughness: 0.38,
        clearcoat: 0.22,
        clearcoatRoughness: 0.32,
      });
      const wedge = new THREE.Mesh(getCheeseWedgeGeo(), cRawMat);
      wedge.position.y = 0.16;
      wedge.rotation.y = 0.4;
      wedge.castShadow = true;
      wedge.receiveShadow = true;
      g.add(wedge);
    } else {
      const cSliceMat = physMat('cheeseChoppedHD', {
        color: '#ffffff',
        map: getCheeseTexture(),
        roughness: 0.36,
        clearcoat: 0.28,
        clearcoatRoughness: 0.28,
      });
      const slice = new THREE.Mesh(
        cachedGeo('cheeseSliceGeoHD', () => new THREE.BoxGeometry(0.38, 0.036, 0.38)),
        cSliceMat
      );
      slice.position.y = 0.025;
      slice.rotation.y = Math.PI / 4;
      slice.castShadow = true;
      slice.receiveShadow = true;
      g.add(slice);
    }
  }

  return g;
}

// =============================================================================
// 8. COOKWARE (POT WITH SWIRLING BROTH + PAN)
// =============================================================================
export function createCookwareMesh(kind, steelTex) {
  const g = new THREE.Group();
  const bodyMat = steelTex
    ? stdMat('cwSteel', {
        color: '#dde3ea',
        map: steelTex.map,
        bumpMap: steelTex.bumpMap,
        bumpScale: 0.015,
        roughnessMap: steelTex.roughnessMap,
        metalness: 0.88,
        roughness: 0.28,
      })
    : stdMat('cwSteelFallback', { color: '#d4dce6', metalness: 0.88, roughness: 0.26 });

  const darkHandleMat = stdMat('handle', { color: '#1f2937', roughness: 0.55, metalness: 0.2 });

  if (kind === 'pot') {
    const body = new THREE.Mesh(
      cachedGeo('potBodyGeo', () => {
        const potPts = [
          new THREE.Vector2(0, 0),
          new THREE.Vector2(0.34, 0),
          new THREE.Vector2(0.38, 0.06),
          new THREE.Vector2(0.39, 0.42),
          new THREE.Vector2(0.42, 0.45),
          new THREE.Vector2(0.35, 0.45),
          new THREE.Vector2(0.34, 0.06),
          new THREE.Vector2(0, 0.06),
        ];
        return new THREE.LatheGeometry(potPts, 24);
      }),
      bodyMat
    );
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const hGeo = cachedGeo('potHandleGeo', () => new THREE.TorusGeometry(0.11, 0.028, 8, 12, Math.PI));
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(hGeo, darkHandleMat);
      h.position.set(s * 0.39, 0.33, 0);
      h.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      g.add(h);
    }

    // Dynamic liquid surface with velvety swirl texture + simmer bubbles (keeps .name = 'liquid' for kitchenMesh sync!)
    const liquid = new THREE.Mesh(
      cachedGeo('potLiquidGeo', () => new THREE.CircleGeometry(0.34, 24)),
      new THREE.MeshPhysicalMaterial({
        color: '#e53935',
        map: getSoupBrothTexture('pot'),
        roughness: 0.14,
        clearcoat: 0.92,
        clearcoatRoughness: 0.08,
        emissive: '#000000',
        emissiveIntensity: 0,
      })
    );
    liquid.rotation.x = -Math.PI / 2;
    liquid.position.y = 0.25;
    liquid.visible = false;
    liquid.name = 'liquid';

    // Cute tiny simmer bubbles attached to the liquid surface
    const bubGeo = cachedGeo('simmerBubGeo', () => new THREE.SphereGeometry(0.032, 8, 6));
    const bubMat = physMat('simmerBubMat', { color: '#fffbeb', roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.65 });
    for (const [bx, by, sc] of [[0.11, 0.08, 1.0], [-0.14, -0.05, 0.85], [0.02, -0.15, 0.72]]) {
      const b = new THREE.Mesh(bubGeo, bubMat);
      b.position.set(bx, by, 0.012);
      b.scale.set(sc, sc, sc * 0.55);
      liquid.add(b);
    }
    g.add(liquid);
  } else {
    const panMat = stdMat('panDark', { color: '#272c35', metalness: 0.72, roughness: 0.36 });
    const base = new THREE.Mesh(cachedGeo('panBaseGeo', () => new THREE.CylinderGeometry(0.38, 0.33, 0.11, 24)), panMat);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const rim = new THREE.Mesh(cachedGeo('panRimGeo', () => new THREE.TorusGeometry(0.36, 0.032, 10, 24)), bodyMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.12;
    g.add(rim);

    const handle = new THREE.Mesh(cachedGeo('panHandleGeo', () => new THREE.CylinderGeometry(0.035, 0.042, 0.44, 10)), darkHandleMat);
    handle.rotation.z = Math.PI / 2 - 0.18;
    handle.position.set(0.56, 0.16, 0);
    handle.castShadow = true;
    g.add(handle);

    const slot = new THREE.Group();
    slot.position.y = 0.09;
    slot.name = 'panSlot';
    g.add(slot);
  }

  return g;
}

// =============================================================================
// 9. PLATES & HD ASSEMBLED DISHES (SOUP BOWL, GOURMET BURGER, GARDEN SALAD)
// =============================================================================
export function createPlateMesh(plateState) {
  const g = new THREE.Group();
  const isDirty = plateState.dirty;
  const ceramic = physMat(isDirty ? 'plateDirty' : 'plateClean', {
    color: isDirty ? '#b8a99a' : '#ffffff',
    roughness: isDirty ? 0.65 : 0.12,
    metalness: 0.02,
    clearcoat: isDirty ? 0.1 : 1.0,
    clearcoatRoughness: 0.08,
  });

  const dish = new THREE.Mesh(
    cachedGeo('plateDishGeo', () => {
      const rimPts = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.28, 0),
        new THREE.Vector2(0.42, 0.06),
        new THREE.Vector2(0.45, 0.09),
        new THREE.Vector2(0.41, 0.1),
        new THREE.Vector2(0.26, 0.045),
        new THREE.Vector2(0, 0.045),
      ];
      return new THREE.LatheGeometry(rimPts, 24);
    }),
    ceramic
  );
  dish.castShadow = true;
  dish.receiveShadow = true;
  g.add(dish);

  const stripe = new THREE.Mesh(
    cachedGeo('plateStripeGeo', () => new THREE.TorusGeometry(0.39, 0.012, 8, 24)),
    stdMat(isDirty ? 'plateRimDirty' : 'plateRimClean', { color: isDirty ? '#78716c' : '#2563eb', roughness: 0.25 })
  );
  stripe.rotation.x = Math.PI / 2;
  stripe.position.y = 0.082;
  g.add(stripe);

  if (isDirty) {
    const stainMat = stdMat('stain', { color: '#6b4c35', roughness: 0.78 });
    for (let i = 0; i < 4; i++) {
      const a = i * 1.65;
      const blot = new THREE.Mesh(new THREE.CylinderGeometry(0.09 + (i % 2) * 0.04, 0.09, 0.01, 10), stainMat);
      blot.position.set(Math.cos(a) * 0.14, 0.052, Math.sin(a) * 0.14);
      g.add(blot);
    }
    return g;
  }

  const contents = plateState.contents || [];
  if (!contents.length) return g;

  // 1) HD Gourmet Soup Bowl (swirling cream bisque + parsley herbs + glossy broth)
  const soupItem = contents.find((c) => (c.type === 'tomato' || c.type === 'onion') && c.state === 'cooked');
  if (soupItem) {
    const bowlMat = physMat('soupBowl', { color: '#fff8eb', roughness: 0.16, clearcoat: 0.92 });
    const bowl = new THREE.Mesh(
      cachedGeo('soupBowlGeo', () => {
        const pts = [
          new THREE.Vector2(0, 0),
          new THREE.Vector2(0.2, 0),
          new THREE.Vector2(0.27, 0.08),
          new THREE.Vector2(0.31, 0.21),
          new THREE.Vector2(0.33, 0.23),
          new THREE.Vector2(0.285, 0.23),
          new THREE.Vector2(0.26, 0.07),
          new THREE.Vector2(0, 0.07),
        ];
        return new THREE.LatheGeometry(pts, 24);
      }),
      bowlMat
    );
    bowl.position.y = 0.04;
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    g.add(bowl);

    const broth = new THREE.Mesh(
      cachedGeo('soupBrothCircleGeo', () => new THREE.CircleGeometry(0.29, 24)),
      physMat(`brothHD_${soupItem.type}`, {
        color: '#ffffff',
        map: getSoupBrothTexture(soupItem.type),
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    );
    broth.rotation.x = -Math.PI / 2;
    broth.position.y = 0.245;
    g.add(broth);

    // 3D floating herb leaf + cream dollop center garnish
    const herb = new THREE.Mesh(
      cachedGeo('soupHerbGeo', () => new THREE.BoxGeometry(0.065, 0.012, 0.035)),
      stdMat('soupHerbMat', { color: '#16a34a', roughness: 0.45 })
    );
    herb.position.set(0.03, 0.254, -0.02);
    herb.rotation.y = 0.6;
    const herb2 = herb.clone();
    herb2.position.set(-0.035, 0.254, 0.025);
    herb2.rotation.y = -0.8;
    g.add(herb, herb2);
    return g;
  }

  // 2) HD Gourmet Burger (toasted brioche + ruffled lettuce + seared patty + melted cheese + juicy tomato + toothpick)
  const hasBun = contents.some((c) => c.type === 'bun');
  if (hasBun) {
    const botBun = new THREE.Mesh(
      cachedGeo('burgerBotBunGeo', () => new THREE.CylinderGeometry(0.262, 0.248, 0.08, 22)),
      stdMat('bunBottomHD', { color: '#e6b15c', roughness: 0.62 })
    );
    botBun.position.y = 0.09;
    botBun.castShadow = true;
    botBun.receiveShadow = true;
    g.add(botBun);

    let y = 0.135;
    const order = ['lettuce', 'meat', 'cheese', 'tomato'];
    for (const type of order) {
      if (!contents.some((c) => c.type === type)) continue;
      if (type === 'lettuce') {
        const lm = new THREE.Mesh(
          getLettuceBurgerSheetGeo(),
          physMat('lettuceLeafHD', {
            color: '#ffffff',
            map: getLettuceTexture(),
            roughness: 0.44,
            clearcoat: 0.28,
            side: THREE.DoubleSide,
          })
        );
        lm.position.y = y + 0.016;
        lm.castShadow = true;
        g.add(lm);
        y += 0.038;
      } else if (type === 'meat') {
        const pm = buildSculptedPatty('cooked', 0.265, 0.09);
        pm.position.y = y;
        g.add(pm);
        y += 0.092;
      } else if (type === 'cheese') {
        const ch = new THREE.Mesh(
          getMeltedCheeseGeo(),
          physMat('cheeseMeltedHD', {
            color: '#ffffff',
            map: getCheeseTexture(),
            roughness: 0.26,
            clearcoat: 0.58,
            clearcoatRoughness: 0.18,
          })
        );
        ch.position.y = y + 0.016;
        ch.rotation.y = Math.PI / 4;
        ch.castShadow = true;
        g.add(ch);
        y += 0.032;
      } else if (type === 'tomato') {
        const tm = new THREE.Mesh(
          cachedGeo('tomatoBurgerSliceHDGeo', () => new THREE.CylinderGeometry(0.23, 0.23, 0.046, 24)),
          getTomatoSliceMaterials(false)
        );
        tm.position.set(0.016, y + 0.022, 0.012);
        tm.rotation.y = 0.55;
        tm.castShadow = true;
        g.add(tm);
        y += 0.048;
      }
    }

    // Subtle glossy ketchup drizzle ring right under the brioche crown
    const sauce = new THREE.Mesh(
      cachedGeo('burgerSauceGeo', () => new THREE.TorusGeometry(0.16, 0.016, 7, 18)),
      physMat('ketchupSauceHD', { color: '#dc2626', roughness: 0.12, clearcoat: 1.0 })
    );
    sauce.rotation.x = Math.PI / 2;
    sauce.position.y = y + 0.005;
    g.add(sauce);

    const crown = buildBriocheCrown(0.265, y + 0.008);
    g.add(crown);

    // Classic restaurant wooden cocktail pick + tiny red olive topper on deluxe/assembled burgers
    if (contents.length >= 3) {
      const pick = new THREE.Mesh(
        cachedGeo('burgerPickGeo', () => new THREE.CylinderGeometry(0.008, 0.008, 0.18, 6)),
        stdMat('toothpickWood', { color: '#e7c896', roughness: 0.7 })
      );
      pick.position.set(0.02, y + 0.24, 0.01);
      pick.rotation.z = -0.1;
      const olive = new THREE.Mesh(
        cachedGeo('burgerOliveGeo', () => new THREE.SphereGeometry(0.032, 10, 8)),
        physMat('burgerOliveMat', { color: '#16a34a', roughness: 0.22, clearcoat: 0.85 })
      );
      olive.position.set(0.03, y + 0.31, 0.01);
      g.add(pick, olive);
    }
    return g;
  }

  // 3) HD Garden Salad / Stacked Chopped Items
  let oy = 0.055;
  for (const c of contents) {
    const m = createIngredientMesh(c.type, c.state);
    m.scale.setScalar(0.9);
    m.position.y = oy;
    g.add(m);
    oy += 0.052;
  }
  return g;
}

export function createExtinguisherMesh() {
  const g = new THREE.Group();
  const extMat = physMat('extRed', { color: '#dc2626', roughness: 0.25, metalness: 0.35, clearcoat: 0.85 });
  const body = new THREE.Mesh(cachedGeo('extBodyGeo', () => new THREE.CylinderGeometry(0.17, 0.17, 0.56, 16)), extMat);
  body.position.y = 0.28;
  body.castShadow = true;
  g.add(body);

  const cap = new THREE.Mesh(
    cachedGeo('extCapGeo', () => new THREE.SphereGeometry(0.17, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5)),
    extMat
  );
  cap.position.y = 0.56;
  g.add(cap);

  const valve = new THREE.Mesh(
    cachedGeo('extValveGeo', () => new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10)),
    stdMat('brass', { color: '#eab308', metalness: 0.85, roughness: 0.25 })
  );
  valve.position.y = 0.74;
  g.add(valve);

  const hose = new THREE.Mesh(
    cachedGeo('extHoseGeo', () => new THREE.CylinderGeometry(0.032, 0.048, 0.34, 10)),
    stdMat('handle', { color: '#1f2937', roughness: 0.55 })
  );
  hose.rotation.z = Math.PI / 2 - 0.35;
  hose.position.set(0.18, 0.68, 0.06);
  g.add(hose);

  const label = new THREE.Mesh(
    cachedGeo('extLabelGeo', () => new THREE.CylinderGeometry(0.174, 0.174, 0.16, 16)),
    stdMat('extLabel', { color: '#fef2f2', roughness: 0.4 })
  );
  label.position.y = 0.31;
  g.add(label);

  return g;
}

export function createItemMesh(item, steelTex) {
  if (!item) return null;
  if (item.kind === 'ingredient') return createIngredientMesh(item.type, item.state);
  if (item.kind === 'pot' || item.kind === 'pan') return createCookwareMesh(item.kind, steelTex);
  if (item.kind === 'plate') return createPlateMesh(item);
  if (item.kind === 'extinguisher') return createExtinguisherMesh();
  return null;
}

// Generate a quick signature key to avoid rebuilding meshes unnecessarily each frame
export function getItemVisualKey(item) {
  if (!item) return 'none';
  if (item.kind === 'ingredient') return `ing:${item.type}:${item.state}`;
  if (item.kind === 'plate') {
    const cs = (item.contents || []).map((c) => `${c.type}:${c.state}`).join(',');
    return `plate:${item.dirty ? 1 : 0}:${cs}`;
  }
  if (item.kind === 'pot' || item.kind === 'pan') {
    const cs = (item.ingredients || []).map((c) => c.type).join(',');
    return `${item.kind}:${cs}:${item.burned ? 1 : 0}:${item.cookProgress >= 1 ? 1 : 0}`;
  }
  return item.kind;
}
