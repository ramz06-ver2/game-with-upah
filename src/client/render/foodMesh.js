// Procedural 3D meshes for all ingredients, cookware, plates, assembled dishes, and fire extinguisher
// Uses Blender-authored KitchenChaos PBR models when loaded, with full procedural fallbacks.
import * as THREE from 'three';
import { cloneKitchenAsset, getKitchenAssetSize } from './assets.js';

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
// HD PROCEDURAL TOMATO TEXTURES & SCULPTED GEOMETRIES (Step 2A Prototype)
// =============================================================================
function getTomatoSkinTexture() {
  const key = 'tomatoSkinTex';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  // Sun-ripened heirloom red vertical gradient (warm shoulder -> rich crimson -> deep ruby base)
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#d95326');
  grad.addColorStop(0.11, '#e62a26');
  grad.addColorStop(0.45, '#dc1c22');
  grad.addColorStop(0.82, '#be141b');
  grad.addColorStop(1.0, '#991017');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Delicate subtle sunlit shoulder striation near the calyx crown
  for (let i = 0; i < 24; i++) {
    const x = (i / 24) * 256;
    const w = 4 + (i % 3) * 3;
    const sg = ctx.createLinearGradient(0, 0, 0, 44);
    sg.addColorStop(0, i % 2 === 0 ? 'rgba(132, 204, 22, 0.24)' : 'rgba(251, 146, 60, 0.22)');
    sg.addColorStop(1, 'rgba(220, 28, 34, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x, 0, w, 44);
  }

  // Soft natural organic mottling & micro-flecks so skin feels like real produce, not flat plastic
  for (let i = 0; i < 120; i++) {
    const rx = (i * 73 + 19) % 256;
    const ry = 22 + ((i * 53 + 11) % 212);
    const rad = 6 + (i % 12);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 138, 112, 0.085)' : 'rgba(127, 15, 22, 0.085)';
    ctx.beginPath();
    ctx.ellipse(rx, ry, rad * 1.2, rad * 0.85, (i * 0.5) % Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Tiny subtle golden-pink skin speckles
  for (let i = 0; i < 160; i++) {
    const sx = (i * 97 + 13) % 256;
    const sy = 16 + ((i * 67 + 7) % 224);
    ctx.fillStyle = 'rgba(255, 225, 200, 0.14)';
    ctx.fillRect(sx, sy, 1.5, 1.5);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

function getTomatoSkinBumpTexture() {
  const key = 'tomatoSkinBump';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 180; i++) {
    const x = (i * 41 + 7) % 128;
    const y = (i * 67 + 13) % 128;
    const v = 114 + (i % 28);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  texCache.set(key, tex);
  return tex;
}

function getTomatoSliceTextures() {
  const key = 'tomatoSlicePack';
  if (texCache.has(key)) return texCache.get(key);

  const size = 256;
  const cx = size / 2;
  const cy = size / 2;

  const cMap = document.createElement('canvas');
  const cBump = document.createElement('canvas');
  cMap.width = cBump.width = size;
  cMap.height = cBump.height = size;
  const ctx = cMap.getContext('2d');
  const bCtx = cBump.getContext('2d');

  // Base outer crimson peel
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#d8d8d8';
  bCtx.fillRect(0, 0, size, size);

  // Outer fleshy red pericarp wall
  const fleshGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 118);
  fleshGrad.addColorStop(0.0, '#fca5a5');
  fleshGrad.addColorStop(0.28, '#f87171');
  fleshGrad.addColorStop(0.78, '#ef3333');
  fleshGrad.addColorStop(0.93, '#dc2626');
  fleshGrad.addColorStop(1.0, '#b91c1c');
  ctx.fillStyle = fleshGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  bCtx.fillStyle = '#e0e0e0';
  bCtx.beginPath();
  bCtx.arc(cx, cy, 118, 0, Math.PI * 2);
  bCtx.fill();

  // 5 juicy recessed radial seed chambers (locules) + golden-cream seeds
  const chambers = 5;
  for (let i = 0; i < chambers; i++) {
    const a = (i / chambers) * Math.PI * 2 + 0.18;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);

    // Recessed wet ruby gel pocket (kidney/teardrop chamber)
    const gelGrad = ctx.createRadialGradient(64, 0, 6, 64, 0, 36);
    gelGrad.addColorStop(0, '#991b1b');
    gelGrad.addColorStop(0.65, '#b91c1c');
    gelGrad.addColorStop(1, '#dc2626');
    ctx.fillStyle = gelGrad;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.bezierCurveTo(38, -32, 86, -42, 98, -14);
    ctx.quadraticCurveTo(104, 0, 98, 14);
    ctx.bezierCurveTo(86, 42, 38, 32, 28, 0);
    ctx.closePath();
    ctx.fill();

    // Soft translucent membrane rim around chamber
    ctx.strokeStyle = 'rgba(254, 202, 202, 0.55)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Wet specular streak inside gel pocket
    ctx.fillStyle = 'rgba(255, 232, 232, 0.22)';
    ctx.beginPath();
    ctx.ellipse(68, -10, 14, 5, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Bump map: recessed wet gel chamber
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

    // 5 teardrop seeds nestled inside each chamber
    const seedCoords = [
      [50, -12, -0.35],
      [68, -18, -0.15],
      [82, -6, 0.1],
      [78, 13, 0.35],
      [54, 13, 0.45],
    ];
    for (const [sx, sy, rot] of seedCoords) {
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

    // Subtle light fleshy radial vein on septum spoke
    const spokeA = a + Math.PI / chambers;
    ctx.strokeStyle = 'rgba(255, 218, 218, 0.42)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(spokeA) * 14, cy + Math.sin(spokeA) * 14);
    ctx.lineTo(cx + Math.cos(spokeA) * 102, cy + Math.sin(spokeA) * 102);
    ctx.stroke();
  }

  // Pale rosy central core detail
  const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26);
  coreGrad.addColorStop(0, '#ffe4e6');
  coreGrad.addColorStop(0.65, '#fca5a5');
  coreGrad.addColorStop(1, 'rgba(248, 113, 113, 0)');
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 26, 0, Math.PI * 2);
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

function getTomatoBurnedTexture() {
  const key = 'tomatoBurnedTex';
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1b1817';
  ctx.fillRect(0, 0, 128, 128);
  // Matte blistered ash & soot patches
  for (let i = 0; i < 80; i++) {
    const x = (i * 53 + 11) % 128;
    const y = (i * 79 + 5) % 128;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(56, 48, 45, 0.55)' : 'rgba(12, 10, 9, 0.65)';
    ctx.beginPath();
    ctx.arc(x, y, 3 + (i % 6), 0, Math.PI * 2);
    ctx.fill();
  }
  // Faint charred skin cracks
  ctx.strokeStyle = 'rgba(72, 34, 20, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(18, 28);
  ctx.lineTo(52, 54);
  ctx.lineTo(96, 38);
  ctx.moveTo(34, 98);
  ctx.lineTo(72, 74);
  ctx.lineTo(110, 92);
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
      const rXZ = Math.hypot(x, z);
      const theta = Math.atan2(z, x);
      const ny = y / 0.245; // -1 (bottom) .. +1 (top)
      const equatorMask = Math.max(0, 1 - ny * ny);

      // Gentle 5-lobe heirloom tomato ribbing around equator
      const rib = 1.0 + 0.045 * Math.cos(theta * 5.0) * equatorMask;
      x *= 1.06 * rib;
      z *= 1.06 * rib;
      y *= 0.85;

      // Natural crown dimple at the top where the star calyx sits
      if (ny > 0.65) {
        const crown = (ny - 0.65) / 0.35;
        y -= crown * crown * 0.036;
      }
      // Subtle flattening on the bottom so tomato sits solidly on surfaces
      if (ny < -0.78) {
        const flat = (-0.78 - ny) / 0.22;
        y += flat * 0.018;
      }
      // Tiny natural asymmetry so silhouette feels hand-sculpted
      if (rXZ > 0.01) {
        y += Math.sin(theta * 2.0 + 0.6) * 0.004 * equatorMask;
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

      // Center root + cross-section rings (left, ridge, right) + pointed tip
      positions.push(0, 0.008, 0); // 0: root
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const r = 0.012 + t * len;
        const w = Math.sin(t * Math.PI) * 0.034 * (1 - t * 0.2);
        const archY = 0.01 + Math.sin(t * Math.PI * 0.8) * 0.016 - t * t * 0.038;
        const cx = cosA * r;
        const cz = sinA * r;

        positions.push(cx - perpX * w, archY - 0.005, cz - perpZ * w); // left
        positions.push(cx, archY + 0.006, cz); // center ridge
        positions.push(cx + perpX * w, archY - 0.005, cz + perpZ * w); // right
      }
      // Sharp leaf tip curling slightly upward
      const tipR = 0.012 + len;
      const tipY = -0.012 + (l % 2) * 0.008;
      positions.push(cosA * tipR, tipY, sinA * tipR);
      const tipIdx = baseIdx + 1 + (segs - 1) * 3;

      // Root fan triangles
      indices.push(baseIdx, baseIdx + 2, baseIdx + 1);
      indices.push(baseIdx, baseIdx + 3, baseIdx + 2);
      // Mid segment quads (split into left & right ridge strips)
      for (let s = 0; s < segs - 2; s++) {
        const r0 = baseIdx + 1 + s * 3;
        const r1 = r0 + 3;
        indices.push(r0, r0 + 1, r1);
        indices.push(r0 + 1, r1 + 1, r1);
        indices.push(r0 + 1, r0 + 2, r1 + 1);
        indices.push(r0 + 2, r1 + 2, r1 + 1);
      }
      // Tip fan triangles
      const lastRow = baseIdx + 1 + (segs - 2) * 3;
      indices.push(lastRow, lastRow + 1, tipIdx);
      indices.push(lastRow + 1, lastRow + 2, tipIdx);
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
      map: getTomatoBurnedTexture(),
      roughness: 0.92,
      metalness: 0.04,
    });
    return [burnedMat, burnedMat, burnedMat];
  }
  const sliceTex = getTomatoSliceTextures();
  const sideMat = physMat('tomatoSliceSideHD', {
    color: '#c81e1e',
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

function getMeatTexture(state) {
  const key = `meatTex_${state}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');

  if (state === 'raw' || state === 'chopped') {
    ctx.fillStyle = state === 'raw' ? '#c92e36' : '#d24349';
    ctx.fillRect(0, 0, 128, 128);
    // Rich beef speckles & marbling veins
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 3 === 0 ? 'rgba(130, 18, 24, 0.35)' : 'rgba(255, 224, 226, 0.28)';
      const rx = (i * 47) % 128;
      const ry = (i * 83) % 128;
      ctx.beginPath();
      ctx.ellipse(rx, ry, 5 + (i % 7), 2 + (i % 4), (i * 0.7) % Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    if (state === 'raw') {
      ctx.strokeStyle = 'rgba(255, 242, 238, 0.72)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(18, 26);
      ctx.quadraticCurveTo(64, 52, 108, 28);
      ctx.moveTo(22, 86);
      ctx.quadraticCurveTo(66, 66, 104, 96);
      ctx.stroke();
    }
  } else if (state === 'cooked') {
    ctx.fillStyle = '#6f3216';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 22, 8, 0.38)' : 'rgba(168, 92, 42, 0.3)';
      ctx.beginPath();
      ctx.arc((i * 37) % 128, (i * 61) % 128, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
    // Crisp dark seared grill marks
    ctx.fillStyle = 'rgba(28, 12, 6, 0.85)';
    for (let y = 18; y < 118; y += 26) {
      ctx.fillRect(6, y, 116, 9);
    }
  } else {
    ctx.fillStyle = '#1b1716';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(234, 88, 12, 0.45)';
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
  const pts = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(radius * 0.88, 0),
    new THREE.Vector2(radius, height * 0.28),
    new THREE.Vector2(radius, height * 0.72),
    new THREE.Vector2(radius * 0.88, height),
    new THREE.Vector2(0, height),
  ];
  const geo = new THREE.LatheGeometry(pts, 22);
  const pMat = physMat(`pattyHD_${state}`, {
    color: isBurned ? '#292524' : '#ffffff',
    map: getMeatTexture(state),
    roughness: state === 'cooked' ? 0.36 : isBurned ? 0.92 : 0.4,
    metalness: 0.02,
    clearcoat: isBurned ? 0.0 : state === 'cooked' ? 0.48 : 0.35,
    clearcoatRoughness: 0.25,
  });
  const mesh = new THREE.Mesh(geo, pMat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);

  if (state === 'cooked') {
    const grillMat = stdMat('grillMark', { color: '#241008', roughness: 0.72 });
    for (const zOff of [-0.095, 0, 0.095]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.45, 0.012, 0.028), grillMat);
      bar.position.set(0, height + 0.002, zOff);
      bar.scale.x = zOff === 0 ? 1.0 : 0.82;
      g.add(bar);
    }
  }
  return g;
}

export function createIngredientMesh(type, state = 'raw') {
  const g = new THREE.Group();
  const isBurned = state === 'burned';

  if (type === 'tomato') {
    if (state === 'raw') {
      const fbx = cloneKitchenAsset('tomato_raw');
      if (fbx) {
        g.add(fbx);
        return g;
      }
      const skinMat = physMat('tomatoSkinHD', {
        color: '#ffffff',
        map: getTomatoSkinTexture(),
        bumpMap: getTomatoSkinBumpTexture(),
        bumpScale: 0.006,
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

      // Sculpted 5-point star calyx hugging the top dimple + tiny curved stem
      const calyxMat = stdMat('tomatoCalyxLeaf', {
        color: '#166534',
        roughness: 0.56,
        side: THREE.DoubleSide,
      });
      const calyx = new THREE.Mesh(getTomatoCalyxGeo(), calyxMat);
      calyx.position.y = 0.376;
      calyx.castShadow = true;
      g.add(calyx);

      const stem = new THREE.Mesh(
        getTomatoStemGeo(),
        stdMat('tomatoStem', { color: '#3f6212', roughness: 0.68 })
      );
      stem.position.y = 0.382;
      stem.castShadow = true;
      g.add(stem);

      // Subtle glossy fresh water dewdrops on the upper shoulder
      const dewGeo = cachedGeo('tomatoDewdropGeo', () => new THREE.SphereGeometry(0.013, 8, 6));
      const dewMat = physMat('tomatoDewdrop', {
        color: '#fff5f5',
        roughness: 0.04,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        transparent: true,
        opacity: 0.62,
      });
      const dew1 = new THREE.Mesh(dewGeo, dewMat);
      dew1.scale.set(1.0, 0.72, 1.0);
      dew1.position.set(0.142, 0.344, 0.125);
      const dew2 = new THREE.Mesh(dewGeo, dewMat);
      dew2.scale.set(0.75, 0.55, 0.75);
      dew2.position.set(0.182, 0.316, 0.104);
      g.add(dew1, dew2);
    } else {
      if (!isBurned) {
        const fbx = cloneKitchenAsset('tomato_sliced');
        if (fbx) {
          g.add(fbx);
          return g;
        }
      }
      // Chopped or burned tomato slices (juicy radial seed chambers or matte charred)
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
    const onionMat = isBurned
      ? stdMat('onion_burned', {
          color: '#27272a',
          roughness: 0.92,
          metalness: 0.04,
        })
      : stdMat('onion', {
          color: '#f3c16c',
          roughness: 0.42,
        });
    if (state === 'raw') {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 14), onionMat);
      m.scale.set(1.0, 0.96, 1.0);
      m.position.y = 0.21;
      m.castShadow = true;
      g.add(m);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 10), onionMat);
      tip.position.y = 0.45;
      g.add(tip);
    } else {
      // Chopped or burned onion rings
      const ringMat = isBurned ? onionMat : stdMat('onionRing', { color: '#fef3c7', roughness: 0.35 });
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 16), ringMat);
        ring.position.set((i - 1) * 0.07, 0.05 + i * 0.045, (i % 2 ? -1 : 1) * 0.05);
        ring.rotation.x = Math.PI / 2 + (i - 1) * 0.15;
        ring.castShadow = true;
        g.add(ring);
      }
    }
  } else if (type === 'lettuce') {
    const fbxName = state === 'raw' ? 'lettuce_raw' : 'lettuce_sliced';
    const fbx = cloneKitchenAsset(fbxName);
    if (fbx) {
      g.add(fbx);
      return g;
    }
    const lMat = stdMat('lettuce', { color: '#22c55e', roughness: 0.52 });
    const lLight = stdMat('lettuceLight', { color: '#4ade80', roughness: 0.55 });
    if (state === 'raw') {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 1), i % 2 ? lMat : lLight);
        leaf.scale.set(1.0, 0.85, 0.8);
        leaf.position.set(Math.cos(a) * 0.09, 0.2 + (i % 2) * 0.05, Math.sin(a) * 0.09);
        leaf.castShadow = true;
        g.add(leaf);
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const shred = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.04, 0.13), i % 2 ? lMat : lLight);
        shred.position.set(Math.cos(a) * 0.09, 0.05 + i * 0.02, Math.sin(a) * 0.08);
        shred.rotation.set(0.2 * (i - 2), a, 0.18);
        shred.castShadow = true;
        g.add(shred);
      }
    }
  } else if (type === 'meat') {
    const fbxName = state === 'raw' || state === 'chopped' ? 'meat_raw' : state === 'cooked' ? 'meat_cooked' : 'meat_burned';
    const fbx = cloneKitchenAsset(fbxName);
    if (fbx) {
      g.add(fbx);
      return g;
    }
    if (state === 'raw') {
      // Sculpted organic ribeye/steak slab with glossy marbling & curved fat rim
      const steakShape = new THREE.Shape();
      steakShape.moveTo(-0.22, -0.06);
      steakShape.bezierCurveTo(-0.26, 0.14, -0.06, 0.2, 0.12, 0.15);
      steakShape.bezierCurveTo(0.28, 0.1, 0.26, -0.1, 0.12, -0.16);
      steakShape.bezierCurveTo(-0.04, -0.22, -0.18, -0.2, -0.22, -0.06);

      const fatGeo = new THREE.ExtrudeGeometry(steakShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelThickness: 0.028,
        bevelSize: 0.028,
        bevelSegments: 3,
      });
      fatGeo.rotateX(Math.PI / 2);
      const fatMesh = new THREE.Mesh(fatGeo, stdMat('meatFatRim', { color: '#fff1f2', roughness: 0.45 }));
      fatMesh.position.y = 0.145;
      fatMesh.castShadow = true;
      g.add(fatMesh);

      const meatGeo = new THREE.ExtrudeGeometry(steakShape, {
        depth: 0.132,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.015,
        bevelSegments: 3,
      });
      meatGeo.rotateX(Math.PI / 2);
      meatGeo.scale(0.86, 1.0, 0.86);
      const meatMesh = new THREE.Mesh(
        meatGeo,
        physMat('meatRawHD', {
          map: getMeatTexture('raw'),
          roughness: 0.34,
          clearcoat: 0.55,
          clearcoatRoughness: 0.22,
        })
      );
      meatMesh.position.set(0, 0.155, 0);
      meatMesh.castShadow = true;
      g.add(meatMesh);
    } else {
      const patty = buildSculptedPatty(state, 0.25, state === 'chopped' ? 0.115 : 0.1);
      patty.position.y = 0.015;
      g.add(patty);
    }
  } else if (type === 'bun') {
    const botFbx = cloneKitchenAsset('bread_bottom');
    const topFbx = cloneKitchenAsset('bread_top');
    if (botFbx && topFbx) {
      const botH = getKitchenAssetSize('bread_bottom')?.y ?? 0.1;
      topFbx.position.y = botH * 0.9;
      g.add(botFbx, topFbx);
      return g;
    }
    const bunMat = stdMat('bun', { color: '#e6a84c', roughness: 0.65 });
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.24, 0.09, 18), bunMat);
    bot.position.y = 0.05;
    bot.castShadow = true;
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), bunMat);
    top.scale.y = 0.72;
    top.position.y = 0.1;
    top.castShadow = true;
    g.add(bot, top);
    // Sesame seeds
    const seedMat = stdMat('sesame', { color: '#fef3c7', roughness: 0.5 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.2;
      const seed = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), seedMat);
      seed.scale.set(1.5, 0.6, 0.9);
      seed.position.set(Math.cos(a) * 0.12, 0.245, Math.sin(a) * 0.12);
      g.add(seed);
    }
  } else if (type === 'cheese') {
    const fbx = cloneKitchenAsset(state === 'raw' ? 'cheese_raw' : 'cheese_sliced');
    if (fbx) {
      g.add(fbx);
      return g;
    }
    if (state === 'raw') {
      const cRawMat = stdMat('cheeseRaw', { color: '#facc15', roughness: 0.38 });
      const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 3), cRawMat);
      wedge.position.y = 0.1;
      wedge.rotation.y = 0.4;
      wedge.castShadow = true;
      g.add(wedge);
    } else {
      const cChoppedMat = stdMat('cheeseChopped', { color: '#facc15', roughness: 0.38 });
      const slice = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.38), cChoppedMat);
      slice.position.y = 0.04;
      slice.rotation.y = Math.PI / 4;
      slice.castShadow = true;
      g.add(slice);
    }
  }

  return g;
}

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
    const body = new THREE.Mesh(new THREE.LatheGeometry(potPts, 24), bodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Side handles
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 12, Math.PI), darkHandleMat);
      h.position.set(s * 0.39, 0.33, 0);
      h.rotation.z = s > 0 ? -Math.PI / 2 : Math.PI / 2;
      g.add(h);
    }

    // Dynamic liquid surface
    const liquid = new THREE.Mesh(
      new THREE.CircleGeometry(0.34, 24),
      new THREE.MeshPhysicalMaterial({
        color: '#e53935',
        roughness: 0.14,
        clearcoat: 0.9,
        emissive: '#000000',
        emissiveIntensity: 0,
      })
    );
    liquid.rotation.x = -Math.PI / 2;
    liquid.position.y = 0.25;
    liquid.visible = false;
    liquid.name = 'liquid';
    g.add(liquid);
  } else {
    // Frying pan (prefer Blender PBR asset)
    const panFbx = cloneKitchenAsset('pan');
    if (panFbx) {
      g.add(panFbx);
      const slot = new THREE.Group();
      slot.position.set(0, 0.08, 0);
      slot.name = 'panSlot';
      g.add(slot);
      return g;
    }
    // Procedural fallback frying pan
    const panMat = stdMat('panDark', { color: '#272c35', metalness: 0.72, roughness: 0.36 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.33, 0.11, 24), panMat);
    base.position.y = 0.06;
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.032, 10, 24), bodyMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.12;
    g.add(rim);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.042, 0.44, 10), darkHandleMat);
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

export function createPlateMesh(plateState) {
  const g = new THREE.Group();
  const isDirty = plateState.dirty;
  let plateTopY = 0.06;

  const plateFbx = cloneKitchenAsset('plate');
  if (plateFbx) {
    if (isDirty) {
      // Slightly darken dirty ceramic without mutating shared PBR material
      plateFbx.traverse((c) => {
        if (c.isMesh) {
          c.material = physMat('plateDirtyFBX', {
            color: '#b8a99a',
            roughness: 0.65,
            metalness: 0.02,
            clearcoat: 0.1,
            clearcoatRoughness: 0.25,
          });
        }
      });
    }
    g.add(plateFbx);
    plateTopY = Math.max(0.05, (getKitchenAssetSize('plate')?.y ?? 0.09) * 0.62);
  } else {
    const ceramic = physMat(isDirty ? 'plateDirty' : 'plateClean', {
      color: isDirty ? '#b8a99a' : '#ffffff',
      roughness: isDirty ? 0.65 : 0.12,
      metalness: 0.02,
      clearcoat: isDirty ? 0.1 : 1.0,
      clearcoatRoughness: 0.08,
    });

    const rimPts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.28, 0),
      new THREE.Vector2(0.42, 0.06),
      new THREE.Vector2(0.45, 0.09),
      new THREE.Vector2(0.41, 0.1),
      new THREE.Vector2(0.26, 0.045),
      new THREE.Vector2(0, 0.045),
    ];
    const dish = new THREE.Mesh(new THREE.LatheGeometry(rimPts, 24), ceramic);
    dish.castShadow = true;
    dish.receiveShadow = true;
    g.add(dish);

    // Subtle decorative stripe on rim
    const stripe = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.012, 8, 24),
      stdMat('plateRim', { color: isDirty ? '#78716c' : '#3b82f6', roughness: 0.25 })
    );
    stripe.rotation.x = Math.PI / 2;
    stripe.position.y = 0.082;
    g.add(stripe);
  }

  if (isDirty) {
    const stainMat = stdMat('stain', { color: '#6b4c35', roughness: 0.75 });
    for (let i = 0; i < 4; i++) {
      const a = i * 1.65;
      const blot = new THREE.Mesh(new THREE.CylinderGeometry(0.09 + (i % 2) * 0.04, 0.09, 0.01, 10), stainMat);
      blot.position.set(Math.cos(a) * 0.14, plateTopY + 0.005, Math.sin(a) * 0.14);
      g.add(blot);
    }
    return g;
  }

  const contents = plateState.contents || [];
  if (!contents.length) return g;

  // Check if soup
  const soupItem = contents.find((c) => (c.type === 'tomato' || c.type === 'onion') && c.state === 'cooked');
  if (soupItem) {
    const bowlMat = physMat('soupBowl', { color: '#fef3c7', roughness: 0.18, clearcoat: 0.9 });
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.21, 0.22, 20), bowlMat);
    bowl.position.y = 0.15;
    bowl.castShadow = true;
    g.add(bowl);

    const brothCol = soupItem.type === 'tomato' ? '#ef4444' : '#f59e0b';
    const broth = new THREE.Mesh(
      new THREE.CircleGeometry(0.285, 20),
      physMat(`broth_${soupItem.type}`, { color: brothCol, roughness: 0.1, clearcoat: 1.0 })
    );
    broth.rotation.x = -Math.PI / 2;
    broth.position.y = 0.255;
    g.add(broth);

    // Cream swirl garnish
    const swirl = new THREE.Mesh(
      new THREE.TorusGeometry(0.09, 0.018, 6, 16),
      stdMat('cream', { color: '#fffbeb', roughness: 0.3 })
    );
    swirl.rotation.x = Math.PI / 2;
    swirl.position.y = 0.262;
    g.add(swirl);
    return g;
  }

  // Check if burger (has bun)
  const hasBun = contents.some((c) => c.type === 'bun');
  if (hasBun) {
    const botFbx = cloneKitchenAsset('bread_bottom');
    const topFbx = cloneKitchenAsset('bread_top');
    if (botFbx && topFbx) {
      let y = plateTopY;
      botFbx.position.y = y;
      g.add(botFbx);
      y += (getKitchenAssetSize('bread_bottom')?.y ?? 0.09) * 0.85;

      const order = ['lettuce', 'meat', 'cheese', 'tomato'];
      for (const type of order) {
        if (!contents.some((c) => c.type === type)) continue;
        if (type === 'lettuce') {
          const lf = cloneKitchenAsset('lettuce_flat');
          if (lf) {
            lf.position.y = y;
            g.add(lf);
            y += Math.max(0.035, (getKitchenAssetSize('lettuce_flat')?.y ?? 0.045) * 0.72);
          }
        } else if (type === 'meat') {
          const mf = cloneKitchenAsset('meat_cooked');
          if (mf) {
            mf.position.y = y;
            g.add(mf);
            y += Math.max(0.07, (getKitchenAssetSize('meat_cooked')?.y ?? 0.09) * 0.85);
          }
        } else if (type === 'cheese') {
          const cf = cloneKitchenAsset('cheese_sliced');
          if (cf) {
            cf.position.y = y;
            cf.rotation.y = Math.PI / 4;
            g.add(cf);
            y += Math.max(0.025, (getKitchenAssetSize('cheese_sliced')?.y ?? 0.032) * 0.75);
          }
        } else if (type === 'tomato') {
          const tf = cloneKitchenAsset('tomato_sliced');
          if (tf) {
            tf.position.y = y;
            g.add(tf);
            y += Math.max(0.038, (getKitchenAssetSize('tomato_sliced')?.y ?? 0.048) * 0.75);
          }
        }
      }

      topFbx.position.y = y;
      g.add(topFbx);
      return g;
    }

    const bunMat = stdMat('bun', { color: '#e6a84c', roughness: 0.65 });
    const botBun = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.08, 18), bunMat);
    botBun.position.y = 0.09;
    botBun.castShadow = true;
    g.add(botBun);

    let y = 0.14;
    const order = ['lettuce', 'meat', 'cheese', 'tomato'];
    for (const type of order) {
      if (!contents.some((c) => c.type === type)) continue;
      if (type === 'lettuce') {
        const lm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.28, 0.28, 0.035, 10),
          stdMat('lettuce', { color: '#22c55e', roughness: 0.52 })
        );
        lm.position.y = y + 0.015;
        g.add(lm);
        y += 0.04;
      } else if (type === 'meat') {
        const pm = buildSculptedPatty('cooked', 0.26, 0.09);
        pm.position.y = y;
        g.add(pm);
        y += 0.092;
      } else if (type === 'cheese') {
        const ch = new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.032, 0.38),
          stdMat('cheeseBurger', { color: '#facc15', roughness: 0.35 })
        );
        ch.position.y = y + 0.012;
        ch.rotation.y = Math.PI / 4;
        g.add(ch);
        y += 0.035;
      } else if (type === 'tomato') {
        const burgerTomGeo = cachedGeo('tomatoBurgerSliceHDGeo', () => new THREE.CylinderGeometry(0.23, 0.23, 0.046, 24));
        const tm = new THREE.Mesh(burgerTomGeo, getTomatoSliceMaterials(false));
        tm.position.set(0.018, y + 0.022, 0.014);
        tm.rotation.y = 0.55;
        tm.castShadow = true;
        tm.receiveShadow = true;
        g.add(tm);
        y += 0.048;
      }
    }

    const topBun = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      bunMat
    );
    topBun.scale.y = 0.7;
    topBun.position.y = y;
    topBun.castShadow = true;
    g.add(topBun);
    return g;
  }

  // Otherwise salad / stacked chopped items
  let oy = 0.06;
  for (const c of contents) {
    const m = createIngredientMesh(c.type, c.state);
    m.scale.setScalar(0.88);
    m.position.y = oy;
    g.add(m);
    oy += 0.05;
  }
  return g;
}

export function createExtinguisherMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.17, 0.17, 0.56, 16),
    physMat('extRed', { color: '#dc2626', roughness: 0.25, metalness: 0.35, clearcoat: 0.85 })
  );
  body.position.y = 0.28;
  body.castShadow = true;
  g.add(body);

  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    physMat('extRed', { color: '#dc2626', roughness: 0.25, metalness: 0.35, clearcoat: 0.85 })
  );
  cap.position.y = 0.56;
  g.add(cap);

  const valve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.12, 10),
    stdMat('brass', { color: '#eab308', metalness: 0.85, roughness: 0.25 })
  );
  valve.position.y = 0.74;
  g.add(valve);

  const hose = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.048, 0.34, 10),
    stdMat('handle', { color: '#1f2937', roughness: 0.55 })
  );
  hose.rotation.z = Math.PI / 2 - 0.35;
  hose.position.set(0.18, 0.68, 0.06);
  g.add(hose);

  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(0.174, 0.174, 0.16, 16),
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
