// Blender 5.3.1 + KayKit CC0 HD Stage Environments + Real Chibi Background Patrons
// Mounts the pre-built lightweight GLB worlds (334-874 KB each, with 2K baked-AO ground maps)
// and populates them with animated real chibi characters from characters.js!
import * as THREE from 'three';
import { getStageEnvironmentGLB } from './assets.js';
import { CUSTOMER_IDS, CHEF_IDS, applyExpression, buildCharacterModel } from './characters.js';

function spawnRealChibiPatron(charId, { x, y, z, rotY = 0, scale = 1.0, expr = 'happy' } = {}) {
  const wrap = new THREE.Group();
  const model = buildCharacterModel(charId);
  const s = scale * (model.userData.baseScale || 1.0);
  model.scale.setScalar(s);
  applyExpression(model, expr);
  // Keep outer background patrons lightweight (no shadow pass overhead)
  model.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = false;
      c.receiveShadow = false;
    }
  });
  // Hide floor indicator ring on decorative background patrons so they blend naturally into the world
  model.traverse((c) => {
    if (c.isMesh && c.geometry?.type === 'RingGeometry') c.visible = false;
  });
  wrap.add(model);
  wrap.position.set(x, y, z);
  wrap.rotation.y = rotY;
  return {
    root: wrap,
    model,
    rig: model.userData.animRig,
    face: model.userData.faceRig,
    baseY: y,
  };
}

function populatePatrons(levelId, worldW, worldD, isLite) {
  const group = new THREE.Group();
  const anims = [];

  if (levelId === 'burger_express') {
    // LEVEL 2: Shopping Mall Atrium — chibi shoppers strolling along the 4.4m upper walkway behind kitchen!
    const groundY = -0.44;
    const count = isLite ? 2 : 5;
    for (let i = 0; i < count; i++) {
      const cid = CUSTOMER_IDS[(i * 2) % CUSTOMER_IDS.length];
      const laneZ = -(worldD * 0.5 + 1.85 + (i % 3) * 0.85);
      const startX = -worldW * 0.42 + i * 4.0;
      const actor = spawnRealChibiPatron(cid, {
        x: startX,
        y: groundY,
        z: laneZ,
        rotY: i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2,
        scale: 1.08,
      });
      group.add(actor.root);
      anims.push({
        kind: 'walk',
        actor,
        minX: -worldW * 0.5 - 2.6,
        maxX: worldW * 0.5 + 2.6,
        speed: 0.95 + (i % 3) * 0.25,
        dir: i % 2 === 0 ? 1 : -1,
        phase: i * 1.6,
      });
    }
    // One seated shopper relaxing on the right mall bench
    if (!isLite) {
      const seated = spawnRealChibiPatron('cust_sinta', {
        x: 13.4,
        y: groundY + 0.16,
        z: -5.2,
        rotY: 0.1,
        scale: 1.02,
      });
      group.add(seated.root);
      anims.push({ kind: 'idle', actor: seated, phase: 0.8 });
    }
  } else if (levelId === 'inferno_split') {
    // LEVEL 3: Grand Luxury Ballroom — formal diners at left white-tablecloth tables + maître d' + upper walkway waiter!
    const groundY = -0.44;
    const seatedSpots = [
      { id: 'cust_budi', x: -15.1, z: -5.2, rotY: Math.PI / 2 },
      { id: 'cust_ratna', x: -12.5, z: -5.2, rotY: -Math.PI / 2 },
      { id: 'cust_sinta', x: -15.5, z: -0.2, rotY: Math.PI / 2 },
      { id: 'cust_dian', x: -12.9, z: -0.2, rotY: -Math.PI / 2 },
    ];
    seatedSpots.forEach((sp, i) => {
      if (isLite && i >= 2) return;
      const actor = spawnRealChibiPatron(sp.id, {
        x: sp.x,
        y: groundY + 0.18,
        z: sp.z,
        rotY: sp.rotY,
        scale: 1.04,
      });
      group.add(actor.root);
      anims.push({ kind: 'idle', actor, phase: i * 1.3 });
    });

    // Maître d' standing behind the upper-right reception podium
    const maitre = spawnRealChibiPatron('cust_budi', {
      x: 12.2,
      y: groundY,
      z: -9.5,
      rotY: 0.15,
      scale: 1.1,
    });
    group.add(maitre.root);
    anims.push({ kind: 'idle', actor: maitre, phase: 2.1 });

    // Animated ballroom chef/waiter strolling smoothly along the 4.4m upper corridor behind the kitchen!
    const waiter = spawnRealChibiPatron(CHEF_IDS[3] || 'chef_kenji', {
      x: -2.0,
      y: groundY,
      z: -(worldD * 0.5 + 2.3),
      rotY: Math.PI / 2,
      scale: 1.08,
    });
    group.add(waiter.root);
    anims.push({
      kind: 'walk',
      actor: waiter,
      minX: -8.5,
      maxX: 8.5,
      speed: 1.05,
      dir: 1,
      phase: 0.4,
    });
  } else {
    // LEVEL 1: Cozy Outdoor Garden Cafe — real chibi diners relaxing at the pergola & umbrella tables!
    const groundY = -0.52;
    const spots = [
      { id: 'cust_budi', x: -6.65, z: 9.5, rotY: Math.PI / 2 },
      { id: 'cust_sinta', x: -4.55, z: 9.5, rotY: -Math.PI / 2 },
      { id: 'cust_raka', x: 4.55, z: 9.6, rotY: Math.PI / 2 },
      { id: 'cust_ratna', x: 6.65, z: 9.6, rotY: -Math.PI / 2 },
      { id: 'cust_dian', x: 1.35, z: -9.6, rotY: Math.PI / 2 },
      { id: 'cust_argo', x: 3.45, z: -9.6, rotY: -Math.PI / 2 },
      { id: 'cust_maya', x: -7.4, z: -9.5, rotY: Math.PI / 2 },
      { id: 'cust_togar', x: -5.3, z: -9.5, rotY: -Math.PI / 2 },
    ];
    spots.forEach((sp, i) => {
      if (isLite && i >= 4) return;
      const actor = spawnRealChibiPatron(sp.id, {
        x: sp.x,
        y: groundY + 0.22,
        z: sp.z,
        rotY: sp.rotY,
        scale: 1.02,
      });
      group.add(actor.root);
      anims.push({ kind: 'idle', actor, phase: i * 1.1 });
    });
  }

  return { group, anims };
}

export function buildStageEnvironment(levelId, worldW, worldD, qualityMode = 'hd') {
  const isLite = qualityMode === 'lite';
  const group = new THREE.Group();

  // Warm temporary fallback ground plane while the ~330-870 KB Blender GLB downloads (<0.4s)
  const fallbackColor =
    levelId === 'burger_express' ? '#ebe4da' : levelId === 'inferno_split' ? '#5c361e' : '#659446';
  const fallbackGround = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 90),
    new THREE.MeshStandardMaterial({ color: fallbackColor, roughness: 0.9 })
  );
  fallbackGround.rotation.x = -Math.PI / 2;
  fallbackGround.position.y = levelId === 'bistro_sunlit' ? -0.54 : -0.46;
  fallbackGround.receiveShadow = true;
  group.add(fallbackGround);

  const glbSlot = new THREE.Group();
  group.add(glbSlot);

  const mountGlb = (root) => {
    if (!root) return;
    while (glbSlot.children.length > 0) glbSlot.remove(glbSlot.children[0]);
    glbSlot.add(root);
    fallbackGround.visible = false;
  };

  const cached = getStageEnvironmentGLB(levelId, mountGlb);
  if (cached) mountGlb(cached);

  // Add real animated chibi patrons (zero primitive snowman blobs!)
  const patrons = populatePatrons(levelId, worldW, worldD, isLite);
  group.add(patrons.group);

  function update(dt, time) {
    for (const item of patrons.anims) {
      const { actor } = item;
      const { rig, face } = actor;
      if (item.kind === 'walk') {
        actor.root.position.x += item.dir * item.speed * dt;
        if (actor.root.position.x > item.maxX) {
          actor.root.position.x = item.maxX;
          item.dir = -1;
        } else if (actor.root.position.x < item.minX) {
          actor.root.position.x = item.minX;
          item.dir = 1;
        }
        actor.root.rotation.y = item.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
        const wp = time * 8.0 + item.phase;
        actor.root.position.y = actor.baseY + Math.abs(Math.sin(wp)) * 0.055;
        if (rig) {
          rig.leftLeg.rotation.x = Math.sin(wp) * 0.55;
          rig.rightLeg.rotation.x = -Math.sin(wp) * 0.55;
          rig.leftArm.rotation.x = -Math.sin(wp) * 0.45;
          rig.rightArm.rotation.x = Math.sin(wp) * 0.45;
        }
      } else if (rig) {
        const p = time * 2.4 + item.phase;
        rig.body.scale.y = 1 + Math.sin(p) * 0.018;
        rig.head.position.y = rig.baseHeadY + Math.sin(p) * 0.01;
        rig.head.rotation.y = Math.sin(p * 0.45) * 0.14;
      }
      if (rig && face) {
        rig.blinkTimer -= dt;
        if (rig.blinkTimer <= 0) {
          rig.isBlinking = !rig.isBlinking;
          rig.blinkTimer = rig.isBlinking ? 0.11 : 2.4 + Math.random() * 2.8;
        }
        const ty = rig.isBlinking ? 0.1 : 1.0;
        face.leftEyeWrap.scale.y += (ty - face.leftEyeWrap.scale.y) * 0.35;
        face.rightEyeWrap.scale.y += (ty - face.rightEyeWrap.scale.y) * 0.35;
      }
    }
  }

  return { group, update };
}
