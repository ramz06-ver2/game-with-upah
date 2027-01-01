// Procedural 3D meshes for all ingredients, cookware, plates, assembled dishes, and fire extinguisher
import * as THREE from 'three';

const matCache = new Map();
const texCache = new Map();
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
    const bodyMat = physMat(isBurned ? 'burned' : 'tomato', {
      color: isBurned ? '#1c1917' : '#dc1f1f',
      roughness: 0.22,
      metalness: 0.02,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    });
    if (state === 'raw') {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), bodyMat);
      m.scale.set(1.08, 0.86, 1.08);
      m.position.y = 0.2;
      m.castShadow = true;
      g.add(m);
      // Green stem
      const stem = new THREE.Mesh(
        new THREE.ConeGeometry(0.1, 0.08, 5),
        stdMat('leafDark', { color: '#15803d', roughness: 0.6 })
      );
      stem.position.y = 0.41;
      stem.rotation.x = Math.PI;
      g.add(stem);
    } else {
      // Chopped tomato slices
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 14), bodyMat);
        s.position.set((i - 1) * 0.08, 0.05 + i * 0.055, (i % 2 ? 1 : -1) * 0.06);
        s.rotation.z = (i - 1) * 0.2;
        s.castShadow = true;
        g.add(s);
        if (!isBurned) {
          const core = new THREE.Mesh(
            new THREE.CylinderGeometry(0.11, 0.11, 0.065, 10),
            stdMat('tomatoCore', { color: '#ff8a80', roughness: 0.3 })
          );
          s.add(core);
        }
      }
    }
  } else if (type === 'onion') {
    const onionMat = stdMat(isBurned ? 'burned' : 'onion', {
      color: isBurned ? '#27272a' : '#f3c16c',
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
      // Chopped onion rings
      const ringMat = stdMat('onionRing', { color: '#fef3c7', roughness: 0.35 });
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 16), ringMat);
        ring.position.set((i - 1) * 0.07, 0.05 + i * 0.045, (i % 2 ? -1 : 1) * 0.05);
        ring.rotation.x = Math.PI / 2 + (i - 1) * 0.15;
        ring.castShadow = true;
        g.add(ring);
      }
    }
  } else if (type === 'lettuce') {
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
    const cMat = stdMat('cheese', { color: '#facc15', roughness: 0.38 });
    if (state === 'raw') {
      const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.18, 3), cMat);
      wedge.position.y = 0.1;
      wedge.rotation.y = 0.4;
      wedge.castShadow = true;
      g.add(wedge);
    } else {
      const slice = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.04, 0.38), cMat);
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
    // Frying pan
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

  if (isDirty) {
    const stainMat = stdMat('stain', { color: '#6b4c35', roughness: 0.75 });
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
          stdMat('cheese', { color: '#facc15', roughness: 0.35 })
        );
        ch.position.y = y + 0.012;
        ch.rotation.y = Math.PI / 4;
        g.add(ch);
        y += 0.035;
      } else if (type === 'tomato') {
        const tm = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.22, 0.045, 16),
          stdMat('tomato', { color: '#ef2f2f', roughness: 0.25 })
        );
        tm.position.y = y + 0.02;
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
