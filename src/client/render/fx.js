// High-performance GPU-friendly particle pool for kitchen steam, chops, fire, foam, dash dust & golden confetti
import * as THREE from 'three';

const MAX_PARTICLES = 520;

export function createFxSystem(scene) {
  const geo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.92,
  });

  const mesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  // Pre-allocate pool
  const pool = [];
  for (let i = 0; i < MAX_PARTICLES; i++) {
    pool.push({
      active: false,
      x: 0,
      y: -50,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 1,
      scale: 1,
      grow: 0,
      gravity: 0,
      rotSpeed: 0,
      r: 1,
      g: 1,
      b: 1,
    });
    dummy.position.set(0, -50, 0);
    dummy.scale.setScalar(0.001);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, color.setRGB(1, 1, 1));
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  scene.add(mesh);

  let cursor = 0;
  function spawn(opts) {
    const p = pool[cursor];
    cursor = (cursor + 1) % MAX_PARTICLES;
    p.active = true;
    p.x = opts.x;
    p.y = opts.y;
    p.z = opts.z;
    p.vx = opts.vx || 0;
    p.vy = opts.vy || 0;
    p.vz = opts.vz || 0;
    p.life = 0;
    p.maxLife = opts.life || 0.6;
    p.scale = opts.scale || 1;
    p.grow = opts.grow || 0;
    p.gravity = opts.gravity || 0;
    p.rotSpeed = opts.rotSpeed || 3;
    color.set(opts.color || '#ffffff');
    p.r = color.r;
    p.g = color.g;
    p.b = color.b;
  }

  function burstSteam(x, z, y = 1.65) {
    spawn({
      x: x + (Math.random() - 0.5) * 0.35,
      y,
      z: z + (Math.random() - 0.5) * 0.35,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 1.45 + Math.random() * 0.6,
      vz: (Math.random() - 0.5) * 0.35,
      life: 0.75 + Math.random() * 0.35,
      scale: 0.9,
      grow: 1.4,
      color: '#f8fafc',
      rotSpeed: 1.8,
    });
  }

  function burstSmoke(x, z, y = 1.65) {
    spawn({
      x: x + (Math.random() - 0.5) * 0.4,
      y,
      z: z + (Math.random() - 0.5) * 0.4,
      vx: (Math.random() - 0.5) * 0.55,
      vy: 2.1 + Math.random() * 0.9,
      vz: (Math.random() - 0.5) * 0.55,
      life: 0.95 + Math.random() * 0.4,
      scale: 1.35,
      grow: 1.8,
      color: Math.random() < 0.35 ? '#fb923c' : '#27272a',
      rotSpeed: 2.2,
    });
  }

  function burstChop(x, z, ingColor = '#ef4444') {
    for (let i = 0; i < 6; i++) {
      spawn({
        x: x + (Math.random() - 0.5) * 0.25,
        y: 1.25,
        z: z + (Math.random() - 0.5) * 0.25,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.4 + Math.random() * 1.8,
        vz: (Math.random() - 0.5) * 3.2,
        life: 0.38 + Math.random() * 0.2,
        scale: 0.65,
        gravity: 11,
        color: ingColor,
        rotSpeed: 9,
      });
    }
  }

  function burstDash(x, z) {
    for (let i = 0; i < 5; i++) {
      spawn({
        x: x + (Math.random() - 0.5) * 0.45,
        y: 0.2,
        z: z + (Math.random() - 0.5) * 0.45,
        vx: (Math.random() - 0.5) * 1.4,
        vy: 0.8 + Math.random() * 0.6,
        vz: (Math.random() - 0.5) * 1.4,
        life: 0.4 + Math.random() * 0.2,
        scale: 1.0,
        grow: 1.2,
        color: '#fef3c7',
        rotSpeed: 2,
      });
    }
  }

  function burstFoam(x, z, rot) {
    const fx = Math.sin(rot);
    const fz = Math.cos(rot);
    for (let i = 0; i < 3; i++) {
      spawn({
        x: x + fx * 0.75 + (Math.random() - 0.5) * 0.25,
        y: 1.15,
        z: z + fz * 0.75 + (Math.random() - 0.5) * 0.25,
        vx: fx * (4.5 + Math.random() * 2.2) + (Math.random() - 0.5) * 1.4,
        vy: 0.8 + (Math.random() - 0.5) * 0.8,
        vz: fz * (4.5 + Math.random() * 2.2) + (Math.random() - 0.5) * 1.4,
        life: 0.42 + Math.random() * 0.2,
        scale: 1.1,
        grow: 1.5,
        color: '#f0f9ff',
        rotSpeed: 4,
      });
    }
  }

  function burstServeConfetti(x, z) {
    const palette = ['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#fde047'];
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 2.0 + Math.random() * 3.8;
      spawn({
        x,
        y: 1.45,
        z,
        vx: Math.cos(a) * spd,
        vy: 4.5 + Math.random() * 3.5,
        vz: Math.sin(a) * spd,
        life: 0.9 + Math.random() * 0.45,
        scale: 0.8 + Math.random() * 0.45,
        gravity: 9.5,
        color: palette[i % palette.length],
        rotSpeed: 11,
      });
    }
  }

  // Expanding floor shockwave rings for step-on Time Freeze bursts
  const shockRings = [];
  const ringGeo = new THREE.RingGeometry(0.45, 0.72, 32);

  function burstIceFreeze(x, z) {
    // 1. Expanding icy blue shockwave ring right beneath the player's feet
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#7dd3fc',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.08, z);
    ring.scale.setScalar(0.5);
    scene.add(ring);
    shockRings.push({ mesh: ring, mat: ringMat, life: 0, maxLife: 0.72 });

    // 2. Burst of crisp ice crystal shards & frost puffs fanning outward
    const iceCols = ['#e0f2fe', '#7dd3fc', '#38bdf8', '#bae6fd'];
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const spd = 2.6 + Math.random() * 3.8;
      spawn({
        x: x + Math.cos(a) * 0.22,
        y: 0.28 + Math.random() * 0.25,
        z: z + Math.sin(a) * 0.22,
        vx: Math.cos(a) * spd,
        vy: 2.2 + Math.random() * 2.8,
        vz: Math.sin(a) * spd,
        life: 0.65 + Math.random() * 0.45,
        scale: 0.85 + Math.random() * 0.55,
        grow: 0.65,
        gravity: 6.2,
        color: iceCols[i % iceCols.length],
        rotSpeed: 8 + Math.random() * 5,
      });
    }
  }

  function update(dt) {
    // Animate expanding ice shockwave rings
    for (let i = shockRings.length - 1; i >= 0; i--) {
      const r = shockRings[i];
      r.life += dt;
      if (r.life >= r.maxLife) {
        scene.remove(r.mesh);
        r.mat.dispose();
        shockRings.splice(i, 1);
        continue;
      }
      const u = r.life / r.maxLife;
      const ease = 1 - Math.pow(1 - u, 3);
      r.mesh.scale.setScalar(0.5 + ease * 7.2);
      r.mat.opacity = (1 - u) * 0.92;
    }

    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = pool[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        dummy.position.set(0, -50, 0);
        dummy.scale.setScalar(0.001);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        continue;
      }
      const u = p.life / p.maxLife;
      p.vy -= p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const s = Math.max(0.001, (p.scale + p.grow * u) * (1 - u * u));
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.life * p.rotSpeed, p.life * p.rotSpeed * 0.7, 0);
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.setRGB(p.r, p.g, p.b));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  return {
    burstSteam,
    burstSmoke,
    burstChop,
    burstDash,
    burstFoam,
    burstServeConfetti,
    burstIceFreeze,
    update,
  };
}
