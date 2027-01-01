// HD Stylized 3D Chef Controller using the 4 bespoke procedural chef characters
import * as THREE from 'three';
import { CHEF_IDS, applyExpression, buildCharacterModel } from './characters.js';
import { createItemMesh, getItemVisualKey } from './foodMesh.js';

export function createChefMesh(colorHex, isLocal = false, chefStyleId = 'chef_classic') {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const styleId = CHEF_IDS.includes(chefStyleId) ? chefStyleId : CHEF_IDS[0];
  const model = buildCharacterModel(styleId);
  const scaleFactor = 1.24 * (model.userData.baseScale || 1.0);
  model.scale.setScalar(scaleFactor);
  bodyPivot.add(model);

  // Deep contact shadow disk right on the floor so chefs pop crisply
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.66, 24),
    new THREE.MeshBasicMaterial({
      color: '#120804',
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  root.add(shadow);

  // Player selection ring matching player color
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.58, 0.72, 32),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: isLocal ? 0.9 : 0.45,
      depthWrite: false,
    })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  ring.name = 'selectRing';
  root.add(ring);

  // Held item mount point right in front of chef hands
  const holdAnchor = new THREE.Group();
  holdAnchor.position.set(0, 0.78, 0.68);
  bodyPivot.add(holdAnchor);

  // Spinning stun stars above head (visible during bonk stun 0.8s)
  const stunGroup = new THREE.Group();
  stunGroup.position.y = 2.45;
  stunGroup.visible = false;
  const starMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), starMat);
    star.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
    stunGroup.add(star);
  }
  root.add(stunGroup);

  // Jambak tug burst ring around head (visible during rootTimer > 0)
  const grabFxGroup = new THREE.Group();
  grabFxGroup.position.y = 1.95;
  grabFxGroup.visible = false;
  const grabSpikeMat = new THREE.MeshBasicMaterial({ color: '#fb923c' });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 5), grabSpikeMat);
    spike.position.set(Math.cos(a) * 0.62, Math.sin(a * 2) * 0.1, Math.sin(a) * 0.62);
    spike.rotation.z = -Math.PI / 2;
    spike.rotation.y = -a;
    grabFxGroup.add(spike);
  }
  root.add(grabFxGroup);

  // Lempar wind/motion trail rings (visible while flying knockbackTimer > 0)
  const throwFxGroup = new THREE.Group();
  throwFxGroup.position.y = 0.9;
  throwFxGroup.visible = false;
  const windMat = new THREE.MeshBasicMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  for (let i = 0; i < 2; i++) {
    const wRing = new THREE.Mesh(new THREE.RingGeometry(0.42 + i * 0.18, 0.52 + i * 0.18, 22), windMat);
    wRing.rotation.x = Math.PI / 2;
    wRing.position.y = i * 0.35;
    throwFxGroup.add(wRing);
  }
  root.add(throwFxGroup);

  const rig = model.userData.animRig;
  const face = model.userData.faceRig;

  const state = {
    walkPhase: Math.random() * 6.28,
    heldKey: 'none',
    heldMesh: null,
  };

  function update(chefData, dt, isActiveLocal, time, steelTex) {
    const isRooted = (chefData.rootTimer || 0) > 0;
    const isStunned = (chefData.stunTimer || 0) > 0;
    const isThrown = (chefData.knockbackTimer || 0) > 0;
    const socialKind = (chefData.socialAnimTimer || 0) > 0 ? chefData.socialAnimKind : null;
    const hasBoots = (chefData.speedBoostTimer || 0) > 0;
    const hasKnife = (chefData.sharpKnifeTimer || 0) > 0;
    const shakeX = isRooted ? Math.sin(time * 52) * 0.09 : 0;

    root.position.set(chefData.x + shakeX, 0, chefData.z);
    root.rotation.y = chefData.rot;

    // Selection ring pulse + buff glow color
    const pulse = isActiveLocal ? 1.0 + Math.sin(time * 6) * 0.08 : 1.0;
    ring.scale.setScalar(hasBoots ? pulse * 1.1 : pulse);
    ring.material.color.set(hasBoots ? '#facc15' : hasKnife ? '#38bdf8' : colorHex);
    ring.material.opacity = isActiveLocal || hasBoots || hasKnife ? 0.92 : 0.36;

    // Spinning stun stars
    stunGroup.visible = isStunned;
    if (isStunned) {
      stunGroup.rotation.y = time * 8;
      stunGroup.position.y = 2.42 + Math.sin(time * 10) * 0.08;
    }

    // Jambak comic burst ring around head
    grabFxGroup.visible = isRooted;
    if (isRooted) {
      grabFxGroup.rotation.y = time * 14;
      grabFxGroup.scale.setScalar(0.92 + Math.sin(time * 32) * 0.16);
    }

    // Lempar wind trail rings
    throwFxGroup.visible = isThrown;
    if (isThrown) {
      throwFxGroup.rotation.y = time * 16;
      throwFxGroup.position.y = 0.65 + Math.sin(time * 28) * 0.18;
    }

    // Walk bounce, squash & stretch, lean, OR parabolic fly / vigorous jambak yank!
    const moving = chefData.speed > 0.25 && !isThrown;
    if (moving) {
      state.walkPhase += dt * (chefData.dashTimer > 0 ? 22 : hasBoots ? 17.5 : 13.5);
    }
    let bob = moving ? Math.abs(Math.sin(state.walkPhase)) * 0.14 : Math.sin(time * 2.6) * 0.02;
    let tiltX = isStunned ? Math.sin(time * 16) * 0.18 : chefData.dashTimer > 0 ? 0.32 : moving ? 0.09 : 0;
    let tiltZ = 0;

    if (isThrown) {
      const dur = Math.max(0.05, chefData.knockbackDuration || 0.3);
      const p = Math.max(0, Math.min(1, 1 - chefData.knockbackTimer / dur));
      bob = Math.sin(p * Math.PI) * 1.18;
      tiltX = -0.62 - Math.sin(p * Math.PI) * 0.45;
      tiltZ = Math.sin(time * 26) * 0.26;
    } else if (isRooted) {
      bob = Math.abs(Math.sin(time * 24)) * 0.12;
      tiltX = -0.14 + Math.sin(time * 34) * 0.12;
      tiltZ = Math.sin(time * 40) * 0.14;
    } else if (socialKind === 'grab') {
      tiltX = 0.26;
    } else if (socialKind === 'shove') {
      const sp = Math.max(0, Math.min(1, 1 - (chefData.socialAnimTimer || 0) / 0.34));
      tiltX = 0.38 * Math.sin(sp * Math.PI);
      bob = Math.sin(sp * Math.PI) * 0.12;
    } else if (socialKind === 'bonk') {
      tiltX = 0.22;
    }

    const pop = (chefData.actionAnim || 0) * 0.14;
    bodyPivot.position.y = bob;
    bodyPivot.rotation.set(tiltX, 0, tiltZ);
    const sy = 1 + (moving ? Math.sin(state.walkPhase * 2) * 0.05 : Math.sin(time * 2.6) * 0.015) + pop;
    const sxz = 1 / Math.sqrt(Math.max(0.75, sy));
    bodyPivot.scale.set(sxz, sy, sxz);

    // Leg swing (mid-air flail when thrown!)
    if (rig.leftLeg && rig.rightLeg) {
      if (isThrown) {
        rig.leftLeg.rotation.x = Math.sin(time * 30) * 0.85;
        rig.rightLeg.rotation.x = -Math.sin(time * 30) * 0.85;
      } else {
        const legSwing = moving ? Math.sin(state.walkPhase) * 0.7 : 0;
        rig.leftLeg.rotation.x = legSwing;
        rig.rightLeg.rotation.x = -legSwing;
      }
    }

    // Head bob, jambak jerk, & dizzy sway
    rig.head.position.y = rig.baseHeadY + (moving ? Math.sin(state.walkPhase * 2) * 0.015 : Math.sin(time * 2.6) * 0.012);
    if (isRooted) {
      rig.head.rotation.x = -0.25 + Math.sin(time * 36) * 0.24;
      rig.head.rotation.z = Math.sin(time * 42) * 0.34;
    } else if (isStunned) {
      rig.head.rotation.x = 0.1;
      rig.head.rotation.z = Math.sin(time * 22) * 0.24;
    } else {
      rig.head.rotation.x = 0;
      rig.head.rotation.z = moving ? Math.sin(state.walkPhase) * 0.06 : 0;
    }

    // Auto eye blinking
    rig.blinkTimer -= dt;
    if (rig.blinkTimer <= 0) {
      rig.isBlinking = !rig.isBlinking;
      rig.blinkTimer = rig.isBlinking ? 0.11 : 2.1 + Math.random() * 2.8;
    }
    const targetEyeY = rig.isBlinking ? 0.1 : 1.0;
    face.leftEyeWrap.scale.y += (targetEyeY - face.leftEyeWrap.scale.y) * 0.35;
    face.rightEyeWrap.scale.y += (targetEyeY - face.rightEyeWrap.scale.y) * 0.35;

    // Dynamic 3D facial expression based on emote, stun, thrown, rooted, or action!
    let expr = 'happy';
    if (isStunned || isThrown || isRooted || chefData.activeEmote === 'panic' || chefData.activeEmote === 'angry' || chefData.spraying || chefData.chopping) {
      expr = 'angry';
    } else if (chefData.activeEmote === 'cry') {
      expr = 'neutral';
    } else if (chefData.activeEmote === 'fire' || chefData.dashTimer > 0 || chefData.throwAnim > 0.15) {
      expr = 'hungry';
    } else if (chefData.washing) {
      expr = 'neutral';
    }
    applyExpression(model, expr);

    // Articulated arm poses (target & attacker social animations!)
    if (isThrown) {
      rig.leftArm.rotation.set(-2.5 + Math.sin(time * 28) * 0.4, 0, -0.45);
      rig.rightArm.rotation.set(-2.5 - Math.sin(time * 28) * 0.4, 0, 0.45);
    } else if (isRooted) {
      rig.leftArm.rotation.set(-2.35 + Math.sin(time * 32) * 0.25, 0.28, -0.18);
      rig.rightArm.rotation.set(-2.35 - Math.sin(time * 32) * 0.25, -0.28, 0.18);
    } else if (socialKind === 'grab') {
      const tug = Math.sin(time * 34) * 0.35;
      rig.leftArm.rotation.set(-1.45 + tug, 0.18, -0.12);
      rig.rightArm.rotation.set(-1.45 - tug, -0.18, 0.12);
    } else if (socialKind === 'shove') {
      const sp = Math.max(0, Math.min(1, 1 - (chefData.socialAnimTimer || 0) / 0.34));
      const swing = -0.35 - sp * 2.1;
      rig.leftArm.rotation.set(swing, 0.22, -0.22);
      rig.rightArm.rotation.set(swing, -0.22, 0.22);
    } else if (socialKind === 'bonk') {
      const bp = Math.max(0, Math.min(1, 1 - (chefData.socialAnimTimer || 0) / 0.34));
      const slam = bp < 0.4 ? -2.75 : -0.75;
      rig.rightArm.rotation.set(slam, 0, 0.18);
      rig.leftArm.rotation.set(-0.6, 0, -0.22);
    } else if (chefData.chopping) {
      const chop = Math.sin(time * 28);
      rig.rightArm.rotation.set(-1.35 + chop * 0.55, 0, 0.15);
      rig.leftArm.rotation.set(-0.95, 0, -0.2);
    } else if (chefData.washing) {
      const scrub = Math.sin(time * 16);
      rig.rightArm.rotation.set(-1.1 + scrub * 0.22, -0.25, 0.1);
      rig.leftArm.rotation.set(-1.1 - scrub * 0.22, 0.25, -0.1);
    } else if (chefData.heldItem) {
      rig.leftArm.rotation.set(-1.25, 0.22, -0.15);
      rig.rightArm.rotation.set(-1.25, -0.22, 0.15);
    } else {
      const swing = moving ? Math.sin(state.walkPhase) * 0.65 : Math.sin(time * 2.1) * 0.08;
      rig.leftArm.rotation.set(swing, 0, -0.16);
      rig.rightArm.rotation.set(-swing, 0, 0.16);
    }

    // Held item mesh sync
    const nextKey = getItemVisualKey(chefData.heldItem);
    if (nextKey !== state.heldKey) {
      if (state.heldMesh) {
        holdAnchor.remove(state.heldMesh);
        state.heldMesh = null;
      }
      state.heldKey = nextKey;
      if (chefData.heldItem) {
        state.heldMesh = createItemMesh(chefData.heldItem, steelTex);
        if (state.heldMesh) holdAnchor.add(state.heldMesh);
      }
    }

    // Update pot dynamic liquid while carried
    if (state.heldMesh && chefData.heldItem && chefData.heldItem.kind === 'pot') {
      const liq = state.heldMesh.getObjectByName('liquid');
      if (liq) {
        const ings = chefData.heldItem.ingredients || [];
        liq.visible = ings.length > 0;
        if (ings.length > 0) {
          const isOnion = ings[0].type === 'onion';
          liq.material.color.set(chefData.heldItem.burned ? '#1c1917' : isOnion ? '#f59e0b' : '#ef4444');
          liq.position.y = 0.18 + ings.length * 0.065;
        }
      }
    }
  }

  return { root, update };
}
