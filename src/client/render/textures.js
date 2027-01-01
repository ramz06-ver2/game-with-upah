// Procedural PBR Canvas texture generator + Studio PMREM environment map
import * as THREE from 'three';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTex(canvas, isSRGB = false, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  if (isSRGB) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makeWoodTextures(baseHex = '#c88c4b', seed = 11) {
  const S = 512;
  const [ac, a] = makeCanvas(S, S);
  const [bc, b] = makeCanvas(S, S);
  const [rc, r] = makeCanvas(S, S);
  const R = mulberry32(seed);

  a.fillStyle = baseHex;
  a.fillRect(0, 0, S, S);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, S, S);
  r.fillStyle = '#9e9e9e';
  r.fillRect(0, 0, S, S);

  const planks = 6;
  const ph = S / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph;
    const tone = (R() - 0.5) * 26;
    a.fillStyle = `rgba(${tone > 0 ? 255 : 40}, ${tone > 0 ? 225 : 20}, ${tone > 0 ? 170 : 10}, ${Math.abs(tone) / 190})`;
    a.fillRect(0, y0, S, ph);

    // Roughness variance per plank
    const rv = Math.round(118 + R() * 58);
    r.fillStyle = `rgb(${rv},${rv},${rv})`;
    r.fillRect(0, y0, S, ph);

    // Wood grain streaks
    for (let i = 0; i < 65; i++) {
      const gy = y0 + R() * ph;
      const dark = R() < 0.65;
      a.strokeStyle = dark ? `rgba(74, 38, 12, ${0.08 + R() * 0.14})` : `rgba(255, 224, 178, ${0.06 + R() * 0.11})`;
      a.lineWidth = 1 + R() * 2.5;
      a.beginPath();
      a.moveTo(0, gy);
      const amp = (R() - 0.5) * 6;
      a.bezierCurveTo(S * 0.33, gy + amp, S * 0.66, gy - amp, S, gy + (R() - 0.5) * 2);
      a.stroke();

      b.strokeStyle = dark ? 'rgba(95,95,95,0.35)' : 'rgba(155,155,155,0.3)';
      b.lineWidth = 1.2;
      b.stroke();
    }

    // Plank seam
    a.fillStyle = 'rgba(42, 22, 10, 0.5)';
    a.fillRect(0, y0, S, 3);
    b.fillStyle = '#202020';
    b.fillRect(0, y0, S, 4);
    r.fillStyle = '#efefef';
    r.fillRect(0, y0, S, 4);
  }

  return {
    map: toTex(ac, true),
    bumpMap: toTex(bc, false),
    roughnessMap: toTex(rc, false),
  };
}

export function makeFloorTileTextures(hexA = '#f5e8d3', hexB = '#d97b54', seed = 23) {
  const S = 512;
  const [ac, a] = makeCanvas(S, S);
  const [bc, b] = makeCanvas(S, S);
  const [rc, r] = makeCanvas(S, S);
  const R = mulberry32(seed);

  const half = S / 2;
  const drawTile = (x, y, hex) => {
    a.fillStyle = hex;
    a.fillRect(x, y, half, half);

    // Subtle ceramic speckle
    for (let i = 0; i < 90; i++) {
      const dark = R() < 0.5;
      a.fillStyle = dark ? `rgba(60,40,30,${0.02 + R() * 0.04})` : `rgba(255,255,255,${0.03 + R() * 0.05})`;
      const s = 4 + R() * 14;
      a.fillRect(x + R() * (half - s), y + R() * (half - s), s, s);
    }

    // Glossy ceramic with soft inner bevel highlight matching crisp stylized diorama tiles
    const g = a.createLinearGradient(x, y, x + half, y + half);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    g.addColorStop(1, 'rgba(65,30,15,0.12)');
    a.fillStyle = g;
    a.fillRect(x, y, half, half);

    // Subtle crisp bevel rim
    a.strokeStyle = 'rgba(255,255,255,0.22)';
    a.lineWidth = 3;
    a.strokeRect(x + 3, y + 3, half - 6, half - 6);

    // Bump height
    b.fillStyle = '#dadada';
    b.fillRect(x + 6, y + 6, half - 12, half - 12);

    // Roughness (ceramic is fairly smooth with warm sheen)
    const rv = Math.round(70 + R() * 22);
    r.fillStyle = `rgb(${rv},${rv},${rv})`;
    r.fillRect(x + 5, y + 5, half - 10, half - 10);
  };

  // Warm ceramic grout base
  a.fillStyle = '#a67f62';
  a.fillRect(0, 0, S, S);
  b.fillStyle = '#202020';
  b.fillRect(0, 0, S, S);
  r.fillStyle = '#f2f2f2';
  r.fillRect(0, 0, S, S);

  drawTile(4, 4, hexA);
  drawTile(half + 4, 4, hexB);
  drawTile(4, half + 4, hexB);
  drawTile(half + 4, half + 4, hexA);

  const maps = {
    map: toTex(ac, true),
    bumpMap: toTex(bc, false),
    roughnessMap: toTex(rc, false),
  };
  maps.map.anisotropy = 16;
  maps.bumpMap.anisotropy = 16;
  maps.roughnessMap.anisotropy = 16;
  return maps;
}

export function makeSteelTextures(seed = 31) {
  const S = 256;
  const [ac, a] = makeCanvas(S, S);
  const [bc, b] = makeCanvas(S, S);
  const [rc, r] = makeCanvas(S, S);
  const R = mulberry32(seed);

  a.fillStyle = '#cfd6de';
  a.fillRect(0, 0, S, S);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, S, S);
  r.fillStyle = '#5c5c5c';
  r.fillRect(0, 0, S, S);

  for (let i = 0; i < 420; i++) {
    const y = R() * S;
    const bright = R() < 0.5;
    a.fillStyle = bright ? 'rgba(255,255,255,0.08)' : 'rgba(60,72,88,0.08)';
    a.fillRect(0, y, S, 1 + R() * 1.4);
    b.fillStyle = bright ? 'rgba(155,155,155,0.3)' : 'rgba(95,95,95,0.3)';
    b.fillRect(0, y, S, 1);
    const rv = Math.round(58 + R() * 48);
    r.fillStyle = `rgb(${rv},${rv},${rv})`;
    r.fillRect(0, y, S, 1.5);
  }

  return {
    map: toTex(ac, true),
    bumpMap: toTex(bc, false),
    roughnessMap: toTex(rc, false),
  };
}

export function makeCrateTextures(seed = 44) {
  const S = 256;
  const [ac, a] = makeCanvas(S, S);
  const [bc, b] = makeCanvas(S, S);
  const R = mulberry32(seed);

  a.fillStyle = '#b97a3e';
  a.fillRect(0, 0, S, S);
  b.fillStyle = '#8c8c8c';
  b.fillRect(0, 0, S, S);

  for (let i = 0; i < 4; i++) {
    const y = i * (S / 4);
    a.fillStyle = `rgba(${i % 2 ? 255 : 50}, ${i % 2 ? 210 : 25}, 12, 0.08)`;
    a.fillRect(0, y, S, S / 4);
    for (let g = 0; g < 18; g++) {
      a.fillStyle = `rgba(60, 30, 8, ${0.06 + R() * 0.1})`;
      a.fillRect(0, y + R() * (S / 4), S, 1.5);
    }
    a.fillStyle = '#4a2912';
    a.fillRect(0, y, S, 4);
    b.fillStyle = '#181818';
    b.fillRect(0, y, S, 5);
  }

  // Border frame
  a.strokeStyle = '#8c5523';
  a.lineWidth = 22;
  a.strokeRect(11, 11, S - 22, S - 22);
  b.strokeStyle = '#d8d8d8';
  b.lineWidth = 22;
  b.strokeRect(11, 11, S - 22, S - 22);

  // Corner nails
  for (const [nx, ny] of [
    [22, 22],
    [S - 22, 22],
    [22, S - 22],
    [S - 22, S - 22],
  ]) {
    a.fillStyle = '#333b44';
    a.beginPath();
    a.arc(nx, ny, 6, 0, Math.PI * 2);
    a.fill();
  }

  return {
    map: toTex(ac, true),
    bumpMap: toTex(bc, false),
  };
}

export function makeConveyorTextures() {
  const S = 256;
  const [ac, a] = makeCanvas(S, S);
  const [bc, b] = makeCanvas(S, S);

  a.fillStyle = '#2c333d';
  a.fillRect(0, 0, S, S);
  b.fillStyle = '#606060';
  b.fillRect(0, 0, S, S);

  // Ribs
  for (let x = 0; x < S; x += 32) {
    a.fillStyle = '#1e242c';
    a.fillRect(x, 0, 8, S);
    b.fillStyle = '#222222';
    b.fillRect(x, 0, 8, S);
  }

  // Bright amber directional chevrons
  a.strokeStyle = '#fbbf24';
  a.lineWidth = 14;
  a.lineCap = 'round';
  a.lineJoin = 'round';
  for (let x = -32; x < S + 64; x += 128) {
    a.beginPath();
    a.moveTo(x + 28, S * 0.24);
    a.lineTo(x + 76, S * 0.5);
    a.lineTo(x + 28, S * 0.76);
    a.stroke();
  }

  return {
    map: toTex(ac, true),
    bumpMap: toTex(bc, false),
  };
}

export function makeAwningTextures(colorA = '#e11d48', colorB = '#fff7ed') {
  const S = 256;
  const [ac, a] = makeCanvas(S, S);
  const stripes = 6;
  const sw = S / stripes;
  for (let i = 0; i < stripes; i++) {
    a.fillStyle = i % 2 === 0 ? colorA : colorB;
    a.fillRect(i * sw, 0, sw + 1, S);
  }
  const g = a.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(40,12,12,0.18)');
  a.fillStyle = g;
  a.fillRect(0, 0, S, S);
  return { map: toTex(ac, true) };
}

export function makeStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  // Soft warm-to-cool dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(30, 24, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: 'varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `
        varying vec3 vPos;
        void main(){
          float h = clamp(normalize(vPos).y * 0.5 + 0.5, 0.0, 1.0);
          vec3 bot = vec3(0.35, 0.22, 0.14);
          vec3 mid = vec3(0.85, 0.78, 0.68);
          vec3 top = vec3(0.70, 0.85, 1.05);
          vec3 col = h < 0.45 ? mix(bot, mid, h/0.45) : mix(mid, top, (h-0.45)/0.55);
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  envScene.add(dome);

  // Warm overhead softbox panels balanced so metals gleam without washing out the scene
  const softboxMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.65, 1.25) });
  const warmPanel = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), softboxMat);
  warmPanel.position.set(0, 16, 4);
  warmPanel.rotation.x = Math.PI / 2;
  envScene.add(warmPanel);

  const sunPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.8, 1.05) })
  );
  sunPanel.position.set(16, 8, -10);
  sunPanel.lookAt(0, 0, 0);
  envScene.add(sunPanel);

  const coolPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.8, 1.1, 1.7) })
  );
  coolPanel.position.set(-16, 7, 10);
  coolPanel.lookAt(0, 0, 0);
  envScene.add(coolPanel);

  const tex = pmrem.fromScene(envScene, 0.04).texture;
  pmrem.dispose();
  return tex;
}
