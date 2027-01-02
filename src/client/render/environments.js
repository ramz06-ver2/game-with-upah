// Rich themed 3D outer environments for all 3 stages:
// 1) bistro_sunlit  -> Cozy Outdoor Garden Cafe (pergola, fairy lights, cobblestone, umbrellas, flowers)
// 2) burger_express -> Modern Shopping Mall Atrium (upper walkway corridor + 5 illuminated storefronts + shoppers)
// 3) inferno_split  -> Grand Luxury Fine-Dining Ballroom (upper corridor + mahogany walls, chandeliers, VIP ropes)
// Built once on stage load with InstancedMesh + cached procedural CanvasTextures + castShadow=false on far decor.
import * as THREE from 'three';

const envTexCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function cachedEnvTex(key, builder, { repeatX = 1, repeatY = 1, isSRGB = true } = {}) {
  if (envTexCache.has(key)) return envTexCache.get(key);
  const canvas = builder();
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isSRGB) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  envTexCache.set(key, tex);
  return tex;
}

function makeGrassTex() {
  return cachedEnvTex(
    'env_grass',
    () => {
      const [c, ctx] = makeCanvas(256, 256);
      ctx.fillStyle = '#5c9142';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 420; i++) {
        const x = (i * 53 + 17) % 256;
        const y = (i * 89 + 31) % 256;
        ctx.fillStyle =
          i % 3 === 0 ? 'rgba(130, 184, 78, 0.35)' : i % 3 === 1 ? 'rgba(66, 114, 44, 0.32)' : 'rgba(164, 206, 98, 0.22)';
        ctx.beginPath();
        ctx.ellipse(x, y, 6 + (i % 9), 3 + (i % 5), (i * 0.4) % Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      return c;
    },
    { repeatX: 16, repeatY: 16 }
  );
}

function makeCobbleTex() {
  return cachedEnvTex(
    'env_cobble',
    () => {
      const [c, ctx] = makeCanvas(256, 256);
      ctx.fillStyle = '#8b8272';
      ctx.fillRect(0, 0, 256, 256);
      const stones = [
        [24, 24, 34, 24], [86, 22, 38, 22], [156, 26, 36, 26], [220, 24, 32, 22],
        [44, 72, 38, 26], [116, 70, 34, 24], [184, 76, 40, 26], [244, 74, 22, 24],
        [20, 126, 32, 26], [82, 122, 42, 26], [154, 128, 36, 24], [218, 124, 34, 26],
        [48, 178, 38, 24], [120, 174, 36, 26], [188, 180, 38, 24], [14, 228, 36, 24],
        [86, 226, 40, 24], [158, 228, 36, 24], [224, 228, 30, 24],
      ];
      stones.forEach(([x, y, rw, rh], idx) => {
        const shade = 165 + ((idx * 19) % 34);
        ctx.fillStyle = `rgb(${shade}, ${shade - 8}, ${shade - 20})`;
        ctx.beginPath();
        ctx.ellipse(x, y, rw * 0.52, rh * 0.5, (idx % 3 - 1) * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(72, 66, 54, 0.45)';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      return c;
    },
    { repeatX: 5, repeatY: 2 }
  );
}

function makeMallFloorTex() {
  return cachedEnvTex(
    'env_mall_floor',
    () => {
      const [c, ctx] = makeCanvas(256, 256);
      ctx.fillStyle = '#efe7dc';
      ctx.fillRect(0, 0, 256, 256);
      const step = 128;
      for (let y = 0; y < 2; y++) {
        for (let x = 0; x < 2; x++) {
          const alt = (x + y) % 2 === 0;
          ctx.fillStyle = alt ? '#f3ece2' : '#e9dfd2';
          ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
          // Subtle warm reflection sheen
          const g = ctx.createLinearGradient(x * step, y * step, (x + 1) * step, (y + 1) * step);
          g.addColorStop(0, 'rgba(255,255,255,0.22)');
          g.addColorStop(1, 'rgba(160,140,120,0.06)');
          ctx.fillStyle = g;
          ctx.fillRect(x * step + 2, y * step + 2, step - 4, step - 4);
        }
      }
      ctx.strokeStyle = 'rgba(176, 160, 142, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(0, 0, 128, 128);
      ctx.strokeRect(128, 0, 128, 128);
      ctx.strokeRect(0, 128, 128, 128);
      ctx.strokeRect(128, 128, 128, 128);
      return c;
    },
    { repeatX: 16, repeatY: 16 }
  );
}

function makeHerringboneTex() {
  return cachedEnvTex(
    'env_herringbone',
    () => {
      const [c, ctx] = makeCanvas(256, 256);
      ctx.fillStyle = '#5e371f';
      ctx.fillRect(0, 0, 256, 256);
      const pw = 64;
      const ph = 20;
      const tones = ['#6e4124', '#7a492a', '#63381e', '#845230', '#5a321a'];
      for (let row = -2; row < 16; row++) {
        for (let col = -1; col < 6; col++) {
          const idx = Math.abs(row * 7 + col * 13) % tones.length;
          ctx.save();
          ctx.translate(col * 64, row * 24);
          ctx.rotate((col % 2 === 0 ? 1 : -1) * (Math.PI / 6));
          ctx.fillStyle = tones[idx];
          ctx.fillRect(-pw * 0.5, -ph * 0.5, pw - 2, ph - 2);
          ctx.strokeStyle = 'rgba(32, 16, 8, 0.42)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(-pw * 0.5, -ph * 0.5, pw - 2, ph - 2);
          ctx.restore();
        }
      }
      return c;
    },
    { repeatX: 14, repeatY: 14 }
  );
}

function makeMahoganyWallTex() {
  return cachedEnvTex(
    'env_mahogany_wall',
    () => {
      const [c, ctx] = makeCanvas(512, 256);
      ctx.fillStyle = '#472515';
      ctx.fillRect(0, 0, 512, 256);
      // Recessed wood architectural panels
      for (let i = 0; i < 4; i++) {
        const x = i * 128 + 10;
        ctx.fillStyle = '#572f1c';
        ctx.fillRect(x, 18, 108, 118);
        ctx.strokeStyle = '#2d150b';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, 18, 108, 118);
        ctx.strokeStyle = 'rgba(196, 145, 78, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 7, 25, 94, 104);

        // Lower wainscoting panel
        ctx.fillStyle = '#3d1f11';
        ctx.fillRect(x, 154, 108, 86);
        ctx.strokeStyle = '#251007';
        ctx.lineWidth = 4;
        ctx.strokeRect(x, 154, 108, 86);
      }
      // Chair rail molding
      ctx.fillStyle = '#6c3b22';
      ctx.fillRect(0, 140, 512, 10);
      ctx.fillStyle = 'rgba(218, 174, 96, 0.35)';
      ctx.fillRect(0, 140, 512, 2);
      return c;
    },
    { repeatX: 4, repeatY: 1 }
  );
}

function makeSignTex(title, subtitle, bgHex, fgHex = '#ffffff', accentHex = null) {
  return cachedEnvTex(`sign_${title}_${bgHex}`, () => {
    const [c, ctx] = makeCanvas(512, 128);
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 512, 128);
    if (accentHex) {
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, 512, 14);
      ctx.fillRect(0, 114, 512, 14);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 112);

    ctx.fillStyle = fgHex;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 44px system-ui, sans-serif';
    ctx.fillText(title, 256, subtitle ? 52 : 66);
    if (subtitle) {
      ctx.font = '700 22px system-ui, sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.86)';
      ctx.fillText(subtitle, 256, 94);
    }
    return c;
  });
}

function makeStoreInteriorTex(kind) {
  return cachedEnvTex(`store_int_${kind}`, () => {
    const [c, ctx] = makeCanvas(384, 256);
    if (kind === 'bookstore') {
      ctx.fillStyle = '#e7d5bc';
      ctx.fillRect(0, 0, 384, 256);
      // Warm wooden bookshelves packed with colorful books
      for (let shelf = 0; shelf < 4; shelf++) {
        const y = 26 + shelf * 56;
        ctx.fillStyle = '#6b4226';
        ctx.fillRect(14, y + 38, 356, 10);
        const palette = ['#c0392b', '#2980b9', '#27ae60', '#d35400', '#8e44ad', '#f1c40f', '#16a085'];
        let bx = 22;
        let idx = shelf * 7;
        while (bx < 354) {
          const bw = 12 + (idx % 10);
          const bh = 26 + ((idx * 5) % 12);
          ctx.fillStyle = palette[idx % palette.length];
          ctx.fillRect(bx, y + 38 - bh, bw - 2, bh);
          bx += bw;
          idx++;
        }
      }
    } else if (kind === 'toys') {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#fef08a');
      g.addColorStop(1, '#fed7aa');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 384, 256);
      // Playful shelves with pastel plushies & toy boxes
      const colors = ['#f472b6', '#60a5fa', '#4ade80', '#fb923c', '#c084fc', '#facc15'];
      for (let row = 0; row < 3; row++) {
        const y = 78 + row * 72;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(16, y, 352, 9);
        for (let i = 0; i < 6; i++) {
          const cx = 48 + i * 58;
          ctx.fillStyle = colors[(row * 3 + i) % colors.length];
          ctx.beginPath();
          ctx.arc(cx, y - 22, 18, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(cx - 12, y - 38, 7, 0, Math.PI * 2);
          ctx.arc(cx + 12, y - 38, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (kind === 'gadgets') {
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#e2e8f0');
      g.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 384, 256);
      // Sleek display tables & glowing blue tech screens
      for (let i = 0; i < 3; i++) {
        const x = 32 + i * 116;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x, 38, 86, 56);
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(x + 6, 44, 74, 44);
        // Display table
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(x - 6, 152, 98, 62);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.strokeRect(x - 6, 152, 98, 62);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(x + 12, 134, 28, 18);
        ctx.fillRect(x + 48, 138, 22, 14);
      }
    } else if (kind === 'gifts') {
      ctx.fillStyle = '#ffe4e6';
      ctx.fillRect(0, 0, 384, 256);
      const boxes = ['#fb7185', '#f472b6', '#fbbf24', '#34d399', '#a78bfa', '#60a5fa'];
      for (let r = 0; r < 3; r++) {
        const y = 78 + r * 72;
        ctx.fillStyle = '#fff1f2';
        ctx.fillRect(18, y, 348, 8);
        for (let i = 0; i < 5; i++) {
          const x = 34 + i * 68;
          ctx.fillStyle = boxes[(r * 2 + i) % boxes.length];
          ctx.fillRect(x, y - 34, 42, 34);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(x + 18, y - 34, 6, 34);
          ctx.fillRect(x, y - 20, 42, 6);
        }
      }
    } else {
      // Customer service desk
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(0, 0, 384, 256);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(24, 24, 336, 46);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 24px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('INFORMATION', 192, 54);
      // Service counter
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(36, 152, 312, 86);
      ctx.fillStyle = '#475569';
      ctx.fillRect(30, 144, 324, 14);
      // Friendly clerk silhouette behind counter
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath();
      ctx.arc(192, 146, 26, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#ffdbbe';
      ctx.beginPath();
      ctx.arc(192, 108, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  });
}

function makePaintingTex(variant = 0) {
  return cachedEnvTex(`painting_${variant}`, () => {
    const [c, ctx] = makeCanvas(192, 144);
    const g = ctx.createLinearGradient(0, 0, 0, 144);
    if (variant % 2 === 0) {
      g.addColorStop(0, '#f59e0b');
      g.addColorStop(0.55, '#d97706');
      g.addColorStop(1, '#365314');
    } else {
      g.addColorStop(0, '#7dd3fc');
      g.addColorStop(0.6, '#fde68a');
      g.addColorStop(1, '#3f6212');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 192, 144);
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(0, 110);
    ctx.quadraticCurveTo(56, 56, 116, 98);
    ctx.quadraticCurveTo(156, 68, 192, 104);
    ctx.lineTo(192, 144);
    ctx.lineTo(0, 144);
    ctx.fill();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(138, 42, 16, 0, Math.PI * 2);
    ctx.fill();
    return c;
  });
}

// Lightweight stylized chibi background NPC (6 primitives, castShadow=false -> virtually free!)
function makeBgPatron({ shirt = '#3b82f6', hair = '#3b2416', skin = '#ffdbbe', seated = false } = {}) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19, 0.24, seated ? 0.42 : 0.56, 10),
    new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.65 })
  );
  body.position.y = seated ? 0.54 : 0.42;
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 12, 10),
    new THREE.MeshStandardMaterial({ color: skin, roughness: 0.55 })
  );
  head.position.y = seated ? 0.96 : 0.92;
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.252, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({ color: hair, roughness: 0.7 })
  );
  cap.position.y = head.position.y + 0.02;
  g.add(body, head, cap);

  if (!seated) {
    const sh = new THREE.Mesh(
      new THREE.CircleGeometry(0.32, 10),
      new THREE.MeshBasicMaterial({ color: '#140c08', transparent: true, opacity: 0.28, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.02;
    g.add(sh);
  }
  return g;
}

function makePottedPlant(scale = 1.0, potColor = '#b4533c', leafColor = '#2d8a4e') {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32 * scale, 0.22 * scale, 0.46 * scale, 10),
    new THREE.MeshStandardMaterial({ color: potColor, roughness: 0.7 })
  );
  pot.position.y = 0.23 * scale;
  g.add(pot);
  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.58 });
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24 * scale, 0), leafMat);
    puff.position.set(Math.cos(a) * 0.14 * scale, 0.56 * scale + (i % 2) * 0.1 * scale, Math.sin(a) * 0.14 * scale);
    g.add(puff);
  }
  return g;
}

// =============================================================================
// LEVEL 1: COZY OUTDOOR GARDEN CAFE (bistro_sunlit)
// =============================================================================
function buildGardenEnvironment(worldW, worldD, isLite) {
  const group = new THREE.Group();
  const animatables = [];
  const groundY = -0.4;

  // Vast sunlit grass lawn
  const lawn = new THREE.Mesh(
    new THREE.PlaneGeometry(110, 110),
    new THREE.MeshStandardMaterial({ map: makeGrassTex(), roughness: 0.92 })
  );
  lawn.rotation.x = -Math.PI / 2;
  lawn.position.y = groundY;
  lawn.receiveShadow = true;
  group.add(lawn);

  // Wooden deck border & stone retaining base around kitchen
  const woodDeckMat = new THREE.MeshStandardMaterial({ color: '#9c6639', roughness: 0.72 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#a89f91', roughness: 0.85 });
  const deckW = worldW + 1.5;
  const deckD = worldD + 1.5;

  const stoneBase = new THREE.Mesh(new THREE.BoxGeometry(deckW + 0.35, 0.44, deckD + 0.35), stoneMat);
  stoneBase.position.y = -0.22;
  stoneBase.receiveShadow = true;
  group.add(stoneBase);

  // Warm wooden perimeter rail posts framing the deck
  const railH = 0.28;
  const railFrontL = new THREE.Mesh(new THREE.BoxGeometry(deckW * 0.34, railH, 0.24), woodDeckMat);
  railFrontL.position.set(-deckW * 0.33, 0.12, deckD * 0.5);
  const railFrontR = railFrontL.clone();
  railFrontR.position.x = deckW * 0.33;
  const railBack = new THREE.Mesh(new THREE.BoxGeometry(deckW + 0.1, railH, 0.24), woodDeckMat);
  railBack.position.set(0, 0.12, -deckD * 0.5);
  const railLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, railH, deckD), woodDeckMat);
  railLeft.position.set(-deckW * 0.5, 0.12, 0);
  const railRight = new THREE.Mesh(new THREE.BoxGeometry(0.24, railH, deckD * 0.4), woodDeckMat);
  railRight.position.set(deckW * 0.5, 0.12, -deckD * 0.3);
  group.add(railFrontL, railFrontR, railBack, railLeft, railRight);

  // Stone front steps leading down from deck to garden path
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.15, 0.55), stoneMat);
    step.position.set(0, -0.06 - s * 0.13, deckD * 0.5 + 0.28 + s * 0.48);
    step.receiveShadow = true;
    group.add(step);
  }

  // Cobblestone garden pathways (front, left, right serving plaza)
  const cobbleMat = new THREE.MeshStandardMaterial({ map: makeCobbleTex(), roughness: 0.88 });
  const frontPath = new THREE.Mesh(new THREE.PlaneGeometry(worldW + 12, 3.2), cobbleMat);
  frontPath.rotation.x = -Math.PI / 2;
  frontPath.position.set(0, groundY + 0.02, deckD * 0.5 + 2.8);
  frontPath.receiveShadow = true;
  const leftPath = new THREE.Mesh(new THREE.PlaneGeometry(3.2, worldD + 9), cobbleMat);
  leftPath.rotation.x = -Math.PI / 2;
  leftPath.position.set(-deckW * 0.5 - 3.0, groundY + 0.02, 0);
  const rightPath = new THREE.Mesh(new THREE.PlaneGeometry(4.8, worldD + 10), cobbleMat);
  rightPath.rotation.x = -Math.PI / 2;
  rightPath.position.set(deckW * 0.5 + 2.9, groundY + 0.02, -0.5);
  group.add(frontPath, leftPath, rightPath);

  // Wooden perimeter garden fence
  const fenceMat = new THREE.MeshStandardMaterial({ color: '#8f5b34', roughness: 0.78 });
  const backFenceZ = -deckD * 0.5 - 6.8;
  const fenceBack = new THREE.Mesh(new THREE.BoxGeometry(worldW + 16, 1.5, 0.22), fenceMat);
  fenceBack.position.set(0, groundY + 0.75, backFenceZ);
  const fenceLeft = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.5, worldD + 14), fenceMat);
  fenceLeft.position.set(-deckW * 0.5 - 6.2, groundY + 0.75, -0.8);
  const fenceRight = fenceLeft.clone();
  fenceRight.position.x = deckW * 0.5 + 7.2;
  group.add(fenceBack, fenceLeft, fenceRight);

  // Back-left Wooden Pergola with warm hanging fairy lights
  const pergola = new THREE.Group();
  pergola.position.set(-worldW * 0.24, groundY, -deckD * 0.5 - 3.4);
  const pDeck = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.18, 3.8), woodDeckMat);
  pDeck.position.y = 0.09;
  pergola.add(pDeck);
  for (const px of [-2.6, 2.6]) {
    for (const pz of [-1.6, 1.6]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.1, 0.22), fenceMat);
      post.position.set(px, 1.55, pz);
      pergola.add(post);
    }
  }
  for (let b = -2.6; b <= 2.65; b += 0.85) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 4.1), fenceMat);
    beam.position.set(b, 3.1, 0);
    pergola.add(beam);
  }
  group.add(pergola);

  // Back-right Cozy Garden Cottage / Shed
  const shed = new THREE.Group();
  shed.position.set(worldW * 0.34, groundY, -deckD * 0.5 - 5.2);
  const shedBody = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.3, 2.6), new THREE.MeshStandardMaterial({ color: '#9a6840', roughness: 0.78 }));
  shedBody.position.y = 1.15;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.75, 1.45, 4), new THREE.MeshStandardMaterial({ color: '#5b4636', roughness: 0.82 }));
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 2.95;
  const shedDoor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.5, 0.08), new THREE.MeshStandardMaterial({ color: '#6b3e22', roughness: 0.75 }));
  shedDoor.position.set(-0.4, 0.8, 1.32);
  const shedWin = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.65, 0.85) }));
  shedWin.position.set(0.75, 1.35, 1.32);
  shed.add(shedBody, roof, shedDoor, shedWin);
  group.add(shed);

  // Left wooden garden rose trellis arch
  const arch = new THREE.Group();
  arch.position.set(-deckW * 0.5 - 3.0, groundY, -1.2);
  for (const ax of [-1.25, 1.25]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.4, 0.6), fenceMat);
    leg.position.set(ax, 1.2, 0);
    arch.add(leg);
  }
  const archTop = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.14, 8, 16, Math.PI), fenceMat);
  archTop.position.set(0, 2.35, 0);
  arch.add(archTop);
  group.add(arch);

  // Outdoor Café Tables + Cream Umbrellas + Seated Diners
  const umbrellaMat = new THREE.MeshStandardMaterial({ color: '#f5ead6', roughness: 0.65, side: THREE.DoubleSide });
  const tableWoodMat = new THREE.MeshStandardMaterial({ color: '#82522d', roughness: 0.65 });
  const cafeSpots = [
    { x: -worldW * 0.28, z: deckD * 0.5 + 3.0, umbrella: true, diners: 2 },
    { x: worldW * 0.28, z: deckD * 0.5 + 3.0, umbrella: false, diners: 2 },
    { x: 1.5, z: -deckD * 0.5 - 3.6, umbrella: true, diners: 2 },
    { x: worldW * 0.5 + 4.8, z: -deckD * 0.5 - 1.5, umbrella: true, diners: 1 },
    { x: -worldW * 0.24 - 1.2, z: -deckD * 0.5 - 3.4, umbrella: false, diners: 1 },
  ];
  const shirtPalette = ['#e06d44', '#48b2a0', '#6366f1', '#eab308', '#ec4899', '#10b981'];
  cafeSpots.forEach((sp, idx) => {
    if (isLite && idx > 2) return;
    const tGroup = new THREE.Group();
    tGroup.position.set(sp.x, groundY, sp.z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.78, 8), tableWoodMat);
    pole.position.y = 0.39;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.08, 16), tableWoodMat);
    top.position.y = 0.78;
    tGroup.add(pole, top);

    // Two tiny ceramic coffee cups on table
    for (const cx of [-0.24, 0.24]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.1, 8), umbrellaMat);
      cup.position.set(cx, 0.87, 0);
      tGroup.add(cup);
    }

    if (sp.umbrella) {
      const uPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.5, 8), tableWoodMat);
      uPole.position.y = 1.25;
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(1.55, 0.62, 8), umbrellaMat);
      canopy.position.y = 2.55;
      tGroup.add(uPole, canopy);
    }

    for (let d = 0; d < sp.diners; d++) {
      const side = d === 0 ? -1 : 1;
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.46), tableWoodMat);
      chair.position.set(side * 0.96, 0.22, 0);
      const patron = makeBgPatron({
        shirt: shirtPalette[(idx * 2 + d) % shirtPalette.length],
        hair: d === 0 ? '#3a2418' : '#d4a359',
        seated: true,
      });
      patron.position.set(side * 0.96, 0.08, 0);
      patron.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      tGroup.add(chair, patron);
    }
    group.add(tGroup);
  });

  // Two cute A-frame CAFE chalkboard signs on the right plaza
  const cafeSignMat = new THREE.MeshStandardMaterial({ map: makeSignTex('CAFE', 'FRESH', '#24292e', '#fef3c7') });
  for (const sz of [-0.5, 3.2]) {
    const sign = new THREE.Group();
    sign.position.set(deckW * 0.5 + 5.2, groundY, sz);
    sign.rotation.y = -0.35;
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.92, 0.08), cafeSignMat);
    board.position.y = 0.48;
    board.rotation.x = -0.18;
    sign.add(board);
    group.add(sign);
  }

  // Stylized Garden Trees (perimeter)
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6b4428', roughness: 0.85 });
  const canopyMat1 = new THREE.MeshStandardMaterial({ color: '#3b7a38', roughness: 0.72 });
  const canopyMat2 = new THREE.MeshStandardMaterial({ color: '#559c43', roughness: 0.7 });
  const treeCoords = [
    [-deckW * 0.5 - 4.4, -deckD * 0.5 - 3.6, 1.25],
    [0.2, -deckD * 0.5 - 5.9, 1.35],
    [deckW * 0.5 + 6.0, -deckD * 0.5 - 4.0, 1.2],
    [-deckW * 0.5 - 5.2, 1.6, 1.0],
    [deckW * 0.5 + 6.4, 2.0, 1.05],
  ];
  treeCoords.forEach(([tx, tz, sc], idx) => {
    const tree = new THREE.Group();
    tree.position.set(tx, groundY, tz);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * sc, 0.42 * sc, 2.2 * sc, 8), trunkMat);
    trunk.position.y = 1.1 * sc;
    tree.add(trunk);
    const puffs = [
      [0, 2.7, 0, 1.25],
      [-0.7, 2.3, 0.4, 0.95],
      [0.72, 2.35, -0.2, 0.92],
      [0.15, 2.4, 0.65, 0.85],
    ];
    puffs.forEach(([px, py, pz, pr], pi) => {
      const p = new THREE.Mesh(new THREE.DodecahedronGeometry(pr * sc, 1), pi % 2 ? canopyMat2 : canopyMat1);
      p.position.set(px * sc, py * sc, pz * sc);
      tree.add(p);
    });
    group.add(tree);
    animatables.push({ kind: 'sway', obj: tree, phase: idx * 1.4 });
  });

  // InstancedMesh colorful garden flower clusters & bushes (1 draw call for dozens of blooms!)
  const flowerSpots = [];
  const flowerColors = ['#ef4444', '#f472b6', '#60a5fa', '#c084fc', '#fbbf24', '#fb923c', '#ffffff'];
  // Along front deck edge
  for (let fx = -deckW * 0.46; fx <= deckW * 0.46; fx += 0.95) {
    if (Math.abs(fx) < 2.0) continue; // leave stone stairs clear
    flowerSpots.push([fx, groundY + 0.38, deckD * 0.5 + 0.55]);
  }
  // Along back deck & garden borders
  for (let fx = -deckW * 0.48; fx <= deckW * 0.48; fx += 1.25) {
    flowerSpots.push([fx, groundY + 0.34, -deckD * 0.5 - 0.65]);
  }
  // Left & right garden hedges
  for (let fz = -deckD * 0.4; fz <= deckD * 0.45; fz += 1.4) {
    flowerSpots.push([-deckW * 0.5 - 0.7, groundY + 0.36, fz]);
    flowerSpots.push([-deckW * 0.5 - 5.2, groundY + 0.45, fz]);
  }

  const bushCount = isLite ? Math.floor(flowerSpots.length * 0.5) : flowerSpots.length;
  const bushGeo = new THREE.DodecahedronGeometry(0.42, 0);
  const bushInst = new THREE.InstancedMesh(bushGeo, canopyMat2, bushCount);
  const bloomGeo = new THREE.SphereGeometry(0.14, 7, 6);
  const bloomMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55 });
  const bloomInst = new THREE.InstancedMesh(bloomGeo, bloomMat, bushCount * 3);

  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  for (let i = 0; i < bushCount; i++) {
    const [bx, by, bz] = flowerSpots[i];
    dummy.position.set(bx, by, bz);
    dummy.scale.set(1.1, 0.75, 1.1);
    dummy.rotation.set(0, i * 0.9, 0);
    dummy.updateMatrix();
    bushInst.setMatrixAt(i, dummy.matrix);

    col.set(flowerColors[i % flowerColors.length]);
    for (let k = 0; k < 3; k++) {
      const a = k * 2.1 + i;
      dummy.position.set(bx + Math.cos(a) * 0.24, by + 0.24 + (k % 2) * 0.08, bz + Math.sin(a) * 0.24);
      dummy.scale.setScalar(0.85 + (k % 2) * 0.25);
      dummy.updateMatrix();
      bloomInst.setMatrixAt(i * 3 + k, dummy.matrix);
      bloomInst.setColorAt(i * 3 + k, col);
    }
  }
  bushInst.instanceMatrix.needsUpdate = true;
  bloomInst.instanceMatrix.needsUpdate = true;
  if (bloomInst.instanceColor) bloomInst.instanceColor.needsUpdate = true;
  group.add(bushInst, bloomInst);

  // Warm glowing fairy lights strung across the back pergola & fence (1 InstancedMesh -> HDR bloom!)
  const bulbCoords = [];
  const lightSpan = worldW + 10;
  const bulbCount = isLite ? 14 : 26;
  for (let i = 0; i < bulbCount; i++) {
    const t = i / (bulbCount - 1);
    const x = -lightSpan * 0.5 + t * lightSpan;
    const sag = Math.sin(t * Math.PI * 3) * 0.45;
    bulbCoords.push([x, 2.75 - Math.abs(sag), -deckD * 0.5 - 3.6 - (t > 0.5 ? 1.2 : 0)]);
  }
  const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.0, 0.95) });
  const bulbInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 6), bulbMat, bulbCoords.length);
  bulbCoords.forEach(([bx, by, bz], idx) => {
    dummy.position.set(bx, by, bz);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    bulbInst.setMatrixAt(idx, dummy.matrix);
  });
  bulbInst.instanceMatrix.needsUpdate = true;
  group.add(bulbInst);
  animatables.push({ kind: 'pulseMat', mat: bulbMat, base: new THREE.Color(2.6, 2.0, 0.95) });

  return { group, animatables };
}

// =============================================================================
// LEVEL 2: MODERN SHOPPING MALL FOOD COURT (burger_express)
// Includes a generous upper walkway corridor behind the kitchen!
// =============================================================================
function buildMallEnvironment(worldW, worldD, isLite) {
  const group = new THREE.Group();
  const animatables = [];
  const groundY = -0.38;

  // Polished bright cream shopping mall tile concourse
  const mallFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ map: makeMallFloorTex(), roughness: 0.34, metalness: 0.06 })
  );
  mallFloor.rotation.x = -Math.PI / 2;
  mallFloor.position.y = groundY;
  mallFloor.receiveShadow = true;
  group.add(mallFloor);

  // Clean food-court kiosk plinth framing the kitchen
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(worldW + 1.1, 0.42, worldD + 1.1),
    new THREE.MeshStandardMaterial({ color: '#6b4d3e', roughness: 0.68 })
  );
  plinth.position.y = -0.21;
  plinth.receiveShadow = true;
  group.add(plinth);

  // UPPER MALL WALKWAY CORRIDOR: 4.3 world units of open walkway between kitchen top & mall shops!
  const shopWallZ = -worldD * 0.5 - 4.7;
  const shopWallMat = new THREE.MeshStandardMaterial({ color: '#e6dfd5', roughness: 0.72 });
  const wallBack = new THREE.Mesh(new THREE.BoxGeometry(worldW + 22, 6.2, 0.5), shopWallMat);
  wallBack.position.set(0, groundY + 3.1, shopWallZ - 0.55);
  group.add(wallBack);

  // Subtle decorative floor runner along the upper corridor behind the kitchen
  const corridorStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW + 18, 1.3),
    new THREE.MeshStandardMaterial({ color: '#dfd4c5', roughness: 0.42 })
  );
  corridorStrip.rotation.x = -Math.PI / 2;
  corridorStrip.position.set(0, groundY + 0.015, -worldD * 0.5 - 2.35);
  group.add(corridorStrip);

  // 5 Illuminated Mall Storefronts across the back wall (matching reference screenshot!)
  const shops = [
    { id: 'bookstore', title: 'BOOKSTORE', sub: 'BOOKS', header: '#26615a', trim: '#1f4e48' },
    { id: 'toys', title: 'TOYS', sub: '', header: '#3b82f6', trim: '#2563eb' },
    { id: 'gadgets', title: 'GADGETS', sub: '', header: '#334155', trim: '#1e293b' },
    { id: 'gifts', title: 'GIFTS & SOUVENIRS', sub: '', header: '#e07a7a', trim: '#c25959' },
    { id: 'service', title: 'CUSTOMER SERVICE', sub: 'INFORMATION', header: '#2f6ea5', trim: '#1d4f7a' },
  ];
  const shopW = 4.6;
  const shopGap = 0.55;
  const totalShopSpan = shops.length * shopW + (shops.length - 1) * shopGap;
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#e0f2fe',
    roughness: 0.08,
    metalness: 0.1,
    transparent: true,
    opacity: 0.2,
  });

  shops.forEach((sh, idx) => {
    const sx = -totalShopSpan * 0.5 + shopW * 0.5 + idx * (shopW + shopGap);
    const sg = new THREE.Group();
    sg.position.set(sx, groundY, shopWallZ);

    // Interior HD illustrated backdrop
    const interior = new THREE.Mesh(
      new THREE.PlaneGeometry(shopW - 0.3, 2.9),
      new THREE.MeshBasicMaterial({ map: makeStoreInteriorTex(sh.id) })
    );
    interior.position.set(0, 1.55, -0.22);
    sg.add(interior);

    // Glass storefront window
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(shopW - 0.3, 2.9), glassMat);
    glass.position.set(0, 1.55, 0.02);
    sg.add(glass);

    // Side frame pillars & illuminated fascia sign
    const trimMat = new THREE.MeshStandardMaterial({ color: sh.trim, roughness: 0.5 });
    const leftP = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.3, 0.4), trimMat);
    leftP.position.set(-shopW * 0.5 + 0.12, 1.65, 0);
    const rightP = leftP.clone();
    rightP.position.x = shopW * 0.5 - 0.12;
    const fascia = new THREE.Mesh(
      new THREE.BoxGeometry(shopW + 0.08, 0.95, 0.46),
      new THREE.MeshStandardMaterial({ map: makeSignTex(sh.title, sh.sub, sh.header, '#ffffff'), roughness: 0.35 })
    );
    fascia.position.set(0, 3.55, 0.05);
    sg.add(leftP, rightP, fascia);
    group.add(sg);
  });

  // Left Concourse: Colorful Arcade/Claw Machines + Lounge Chairs + Potted Palms
  const leftX = -worldW * 0.5 - 3.6;
  const clawColors = ['#ec4899', '#f59e0b'];
  clawColors.forEach((cc, i) => {
    const cab = new THREE.Group();
    cab.position.set(leftX - 0.6 + i * 1.45, groundY, shopWallZ + 1.0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.15, 0.95), new THREE.MeshStandardMaterial({ color: cc, roughness: 0.45 }));
    body.position.y = 1.075;
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.85), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 2.1, 2.4) }));
    screen.position.set(0, 1.42, 0.49);
    cab.add(body, screen);
    group.add(cab);
  });

  // Mall Wooden Benches & Potted Palms around concourse (clear of customer serving windows!)
  const benchMat = new THREE.MeshStandardMaterial({ color: '#9c6b43', roughness: 0.62 });
  const benchMetal = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.7, roughness: 0.35 });
  const benchSpots = [
    [worldW * 0.5 + 4.3, -worldD * 0.5 - 1.5, 0],
    [worldW * 0.5 + 4.8, worldD * 0.5 + 1.2, 0],
    [leftX - 0.8, 0.6, Math.PI / 2],
  ];
  benchSpots.forEach(([bx, bz, rotY]) => {
    const b = new THREE.Group();
    b.position.set(bx, groundY, bz);
    b.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 0.68), benchMat);
    seat.position.y = 0.46;
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.48, 0.1), benchMat);
    back.position.set(0, 0.72, -0.28);
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.46, 0.62), benchMetal);
    l1.position.set(-0.78, 0.23, 0);
    const l2 = l1.clone();
    l2.position.x = 0.78;
    b.add(seat, back, l1, l2);
    group.add(b);
  });

  // Potted mall palms along storefront dividers & concourse corners
  const palmSpots = [
    [-worldW * 0.5 - 1.6, shopWallZ + 0.75],
    [worldW * 0.5 + 1.6, shopWallZ + 0.75],
    [worldW * 0.5 + 2.8, -worldD * 0.5 - 1.5],
    [worldW * 0.5 + 5.8, -worldD * 0.5 - 1.5],
    [leftX - 0.5, -1.6],
    [leftX - 0.5, 2.8],
  ];
  palmSpots.forEach(([px, pz], idx) => {
    if (isLite && idx % 2 === 1) return;
    const plant = makePottedPlant(1.15, '#d6cfc4', '#2f9e59');
    plant.position.set(px, groundY, pz);
    group.add(plant);
  });

  // Animated Mall Shoppers strolling calmly along the upper corridor behind the kitchen!
  const walkerCount = isLite ? 2 : 5;
  const shopperColors = ['#ef4444', '#3b82f6', '#a855f7', '#10b981', '#f97316'];
  for (let i = 0; i < walkerCount; i++) {
    const shopper = makeBgPatron({
      shirt: shopperColors[i % shopperColors.length],
      hair: i % 2 === 0 ? '#2b1e16' : '#8a5a32',
      seated: false,
    });
    const laneZ = -worldD * 0.5 - 1.8 - (i % 3) * 0.75;
    shopper.position.set(-worldW * 0.4 + i * 3.8, groundY, laneZ);
    group.add(shopper);
    animatables.push({
      kind: 'stroll',
      obj: shopper,
      minX: -worldW * 0.5 - 3.0,
      maxX: worldW * 0.5 + 3.0,
      z: laneZ,
      speed: 0.75 + (i % 3) * 0.22,
      dir: i % 2 === 0 ? 1 : -1,
      phase: i * 1.7,
    });
  }

  return { group, animatables };
}

// =============================================================================
// LEVEL 3: GRAND LUXURY FINE-DINING BALLROOM (inferno_split)
// Includes a generous upper corridor behind the kitchen + chandeliers + VIP ropes!
// =============================================================================
function buildLuxuryBallroomEnvironment(worldW, worldD, isLite) {
  const group = new THREE.Group();
  const animatables = [];
  const groundY = -0.38;

  // Warm Herringbone Parquet Floor
  const parquet = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ map: makeHerringboneTex(), roughness: 0.42, metalness: 0.05 })
  );
  parquet.rotation.x = -Math.PI / 2;
  parquet.position.y = groundY;
  parquet.receiveShadow = true;
  group.add(parquet);

  // Elegant Dark Marble & Gold Border Frame around kitchen island
  const marbleBorder = new THREE.Mesh(
    new THREE.BoxGeometry(worldW + 2.0, 0.08, worldD + 2.0),
    new THREE.MeshStandardMaterial({ color: '#2b2523', roughness: 0.28, metalness: 0.15 })
  );
  marbleBorder.position.y = groundY + 0.04;
  marbleBorder.receiveShadow = true;
  group.add(marbleBorder);

  const goldMat = new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.88, roughness: 0.24 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: '#6b182a', roughness: 0.72 });
  const clothMat = new THREE.MeshStandardMaterial({ color: '#faf6ef', roughness: 0.52 });
  const mahoganyMat = new THREE.MeshStandardMaterial({ map: makeMahoganyWallTex(), roughness: 0.56 });

  // UPPER BALLROOM CORRIDOR: 4.3 world units of open room behind the kitchen island!
  const backWallZ = -worldD * 0.5 - 4.7;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(worldW + 22, 7.6, 0.55), mahoganyMat);
  backWall.position.set(0, groundY + 3.8, backWallZ);
  group.add(backWall);

  // Tall Arched Warm-Lit Ballroom Windows + Burgundy Velvet Curtains + Framed Paintings
  const winGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.55, 0.85) });
  const winPositions = [-worldW * 0.42, 0, worldW * 0.42];
  winPositions.forEach((wx) => {
    const wg = new THREE.Group();
    wg.position.set(wx, groundY + 3.3, backWallZ + 0.3);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.6), winGlowMat);
    wg.add(glass);
    // Dark wood window mullions
    const mV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3.6, 0.08), new THREE.MeshStandardMaterial({ color: '#2b150b' }));
    const mH1 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.08), new THREE.MeshStandardMaterial({ color: '#2b150b' }));
    mH1.position.y = 0.6;
    const mH2 = mH1.clone();
    mH2.position.y = -0.6;
    wg.add(mV, mH1, mH2);
    // Velvet curtains flanking each window
    for (const sx of [-1, 1]) {
      const curt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 3.9, 10), velvetMat);
      curt.position.set(sx * 1.48, 0, 0.18);
      wg.add(curt);
    }
    group.add(wg);
  });

  // Framed Oil Paintings & Glowing Wall Sconces between windows
  const sconceGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.8, 2.1, 1.0) });
  [-worldW * 0.21, worldW * 0.21].forEach((px, i) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.65, 0.12), goldMat);
    frame.position.set(px, groundY + 3.5, backWallZ + 0.32);
    const art = new THREE.Mesh(
      new THREE.PlaneGeometry(1.92, 1.38),
      new THREE.MeshStandardMaterial({ map: makePaintingTex(i), roughness: 0.55 })
    );
    art.position.set(px, groundY + 3.5, backWallZ + 0.39);
    group.add(frame, art);

    // Pair of warm brass wall sconces
    for (const sx of [-1.45, 1.45]) {
      const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), sconceGlowMat);
      sconce.position.set(px + sx, groundY + 3.6, backWallZ + 0.45);
      group.add(sconce);
    }
  });

  // 3 Ornate Glowing Crystal Chandeliers along the upper hall (catches HDR bloom!)
  const chandPositions = [-worldW * 0.28, 0, worldW * 0.28];
  chandPositions.forEach((cx, idx) => {
    if (isLite && idx !== 1) return;
    const ch = new THREE.Group();
    ch.position.set(cx, 5.9, backWallZ + 1.9);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.4, 6), goldMat);
    chain.position.y = 1.2;
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.06, 8, 20), goldMat);
    ring1.rotation.x = Math.PI / 2;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.05, 8, 16), goldMat);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = 0.38;
    ch.add(chain, ring1, ring2);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), sconceGlowMat);
      bulb.position.set(Math.cos(a) * 0.88, 0.14, Math.sin(a) * 0.88);
      ch.add(bulb);
    }
    group.add(ch);
  });

  // Left Fine-Dining Tables (white tablecloths, warm candles & formally dressed guests)
  const leftDiningX = -worldW * 0.5 - 4.4;
  const tableZs = [-worldD * 0.32, 0.5, worldD * 0.36];
  tableZs.forEach((tz, idx) => {
    if (isLite && idx === 1) return;
    const tg = new THREE.Group();
    tg.position.set(leftDiningX, groundY, tz);
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.84, 16), clothMat);
    skirt.position.y = 0.42;
    const candle = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), sconceGlowMat);
    candle.position.y = 0.94;
    tg.add(skirt, candle);

    for (const side of [-1, 1]) {
      const guest = makeBgPatron({
        shirt: side < 0 ? '#1e293b' : idx % 2 === 0 ? '#9f1239' : '#1d4ed8',
        hair: side < 0 ? '#2b1e16' : '#c08457',
        seated: true,
      });
      guest.position.set(side * 1.15, 0.08, 0);
      guest.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      tg.add(guest);
    }
    group.add(tg);
  });

  // Right VIP Foyer: Reception Podium + Maître d' + Red Carpet + Brass/Velvet Rope Stanchions
  const rightFoyerX = worldW * 0.5 + 3.8;
  // Reception podium in upper-right corridor
  const podium = new THREE.Group();
  podium.position.set(rightFoyerX, groundY, -worldD * 0.5 - 2.3);
  const pBody = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.15, 0.65), new THREE.MeshStandardMaterial({ color: '#4a2515', roughness: 0.55 }));
  pBody.position.y = 0.575;
  const maitre = makeBgPatron({ shirt: '#111827', hair: '#1f2937', seated: false });
  maitre.position.set(0, 0, -0.75);
  podium.add(pBody, maitre);
  group.add(podium);

  // Red velvet VIP carpet runner & brass rope stanchions framing the right customer queue
  const carpet = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.2), velvetMat);
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.set(worldW * 0.5 + 3.2, groundY + 0.025, 1.1);
  group.add(carpet);

  const stanchionXs = [worldW * 0.5 + 1.6, worldW * 0.5 + 3.4, worldW * 0.5 + 5.2];
  for (const rz of [-0.35, 2.55]) {
    stanchionXs.forEach((sx, si) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.92, 8), goldMat);
      post.position.set(sx, groundY + 0.46, rz);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), goldMat);
      knob.position.set(sx, groundY + 0.94, rz);
      group.add(post, knob);
      if (si < stanchionXs.length - 1) {
        const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.8, 6), velvetMat);
        rope.rotation.z = Math.PI / 2;
        rope.position.set(sx + 0.9, groundY + 0.72, rz);
        group.add(rope);
      }
    });
  }

  // Potted indoor palms framing the back corridor
  [-worldW * 0.5 - 0.6, worldW * 0.5 + 0.6].forEach((px) => {
    const p = makePottedPlant(1.2, '#4a2515', '#1f6f43');
    p.position.set(px, groundY, backWallZ + 0.95);
    group.add(p);
  });

  // Animated Waiter strolling along the upper ballroom walkway behind the kitchen!
  const waiter = makeBgPatron({ shirt: '#18181b', hair: '#27272a', seated: false });
  waiter.position.set(0, groundY, -worldD * 0.5 - 2.2);
  group.add(waiter);
  animatables.push({
    kind: 'stroll',
    obj: waiter,
    minX: -worldW * 0.45,
    maxX: worldW * 0.45,
    z: -worldD * 0.5 - 2.2,
    speed: 0.9,
    dir: 1,
    phase: 0.5,
  });

  return { group, animatables };
}

export function buildStageEnvironment(levelId, worldW, worldD, qualityMode = 'hd') {
  const isLite = qualityMode === 'lite';
  let res;
  if (levelId === 'burger_express') {
    res = buildMallEnvironment(worldW, worldD, isLite);
  } else if (levelId === 'inferno_split') {
    res = buildLuxuryBallroomEnvironment(worldW, worldD, isLite);
  } else {
    res = buildGardenEnvironment(worldW, worldD, isLite);
  }

  function update(dt, time) {
    for (const item of res.animatables) {
      if (item.kind === 'sway') {
        item.obj.rotation.z = Math.sin(time * 1.1 + item.phase) * 0.02;
      } else if (item.kind === 'pulseMat') {
        const s = 0.92 + Math.sin(time * 2.4) * 0.08;
        item.mat.color.copy(item.base).multiplyScalar(s);
      } else if (item.kind === 'stroll') {
        item.obj.position.x += item.dir * item.speed * dt;
        if (item.obj.position.x > item.maxX) {
          item.obj.position.x = item.maxX;
          item.dir = -1;
        } else if (item.obj.position.x < item.minX) {
          item.obj.position.x = item.minX;
          item.dir = 1;
        }
        item.obj.rotation.y = item.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        item.obj.position.y = -0.38 + Math.abs(Math.sin(time * 6.5 + item.phase)) * 0.06;
      }
    }
  }

  return { group: res.group, update };
}
