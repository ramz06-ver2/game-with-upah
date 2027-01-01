// 5 HD 3D Queuing Customers waiting outside the serving window with live facial expressions
import * as THREE from 'three';
import { CUSTOMER_IDS, applyExpression, buildCharacterModel } from './characters.js';
import { getMoodFromRatio } from '../ui/customers.js';

function makeCustomerActor(orderId) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const custId = CUSTOMER_IDS[Math.abs(Number(orderId) || 0) % CUSTOMER_IDS.length];
  const model = buildCharacterModel(custId);
  const scaleFactor = 1.24 * (model.userData.baseScale || 1.0);
  model.scale.setScalar(scaleFactor);
  bodyPivot.add(model);

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 20),
    new THREE.MeshBasicMaterial({ color: '#120804', transparent: true, opacity: 0.48, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  // Face left toward serving window (-X)
  root.rotation.y = -Math.PI / 2;

  return {
    root,
    bodyPivot,
    model,
    rig: model.userData.animRig,
    face: model.userData.faceRig,
  };
}

export function createCustomerQueue(scene) {
  const container = new THREE.Group();
  scene.add(container);

  let anchorPos = new THREE.Vector3(10.5, 0, 1.6);
  const actors = new Map();
  let celebrateQueue = [];

  function setServingAnchor(x, z) {
    anchorPos.set(x, 0, z);
  }

  function triggerServe(orderId) {
    const rec = actors.get(orderId);
    if (rec) {
      rec.celebrateTimer = 0.78;
      applyExpression(rec.actor.model, 'happy');
      celebrateQueue.push(rec);
      actors.delete(orderId);
    }
  }

  function clear() {
    for (const r of actors.values()) container.remove(r.actor.root);
    actors.clear();
    for (const r of celebrateQueue) container.remove(r.actor.root);
    celebrateQueue = [];
  }

  function sync(orders, dt, time) {
    const visibleOrders = (orders || []).slice(0, 3);
    const liveIds = new Set(visibleOrders.map((o) => o.id));

    for (const [id, rec] of actors.entries()) {
      if (!liveIds.has(id)) {
        container.remove(rec.actor.root);
        actors.delete(id);
      }
    }

    const activeBubbleAnchors = [];

    visibleOrders.forEach((o, slotIdx) => {
      let rec = actors.get(o.id);
      const tx = anchorPos.x + 1.9 + slotIdx * 1.55;
      const tz = anchorPos.z + (slotIdx === 0 ? 0 : slotIdx === 1 ? -0.65 : 0.68);
      if (!rec) {
        const actor = makeCustomerActor(o.id);
        actor.root.position.set(tx + 2.2, 0, tz);
        container.add(actor.root);
        rec = { orderId: o.id, actor, x: tx + 2.2, z: tz, mood: 'happy', kind: o.kind };
        actors.set(o.id, rec);
      }

      const ratio = Math.max(0, Math.min(1, o.timeLeft / o.timeLimit));
      rec.mood = getMoodFromRatio(ratio);
      rec.x += (tx - rec.x) * Math.min(1, dt * 6);
      rec.z += (tz - rec.z) * Math.min(1, dt * 6);
      rec.actor.root.position.set(rec.x, 0, rec.z);

      // Map mood directly to 3D face expressions (happy / hungry / angry)
      const expr = rec.mood === 'angry' ? 'angry' : rec.mood === 'impatient' ? 'hungry' : 'happy';
      applyExpression(rec.actor.model, expr);

      const { rig, face, bodyPivot } = rec.actor;
      const bobSpeed = rec.mood === 'angry' ? 14 : rec.mood === 'impatient' ? 7.5 : 3.2;
      const bobAmp = rec.mood === 'angry' ? 0.14 : rec.mood === 'impatient' ? 0.08 : 0.035;
      bodyPivot.position.y = Math.abs(Math.sin(time * bobSpeed + slotIdx)) * bobAmp;
      bodyPivot.rotation.z = rec.mood === 'angry' ? Math.sin(time * 18) * 0.11 : 0;

      // Breathing & blinking
      rig.body.scale.y = 1 + Math.sin(time * 2.8 + slotIdx) * 0.02;
      rig.blinkTimer -= dt;
      if (rig.blinkTimer <= 0) {
        rig.isBlinking = !rig.isBlinking;
        rig.blinkTimer = rig.isBlinking ? 0.11 : 2.2 + Math.random() * 2.6;
      }
      const targetEyeY = rig.isBlinking ? 0.1 : 1.0;
      face.leftEyeWrap.scale.y += (targetEyeY - face.leftEyeWrap.scale.y) * 0.35;
      face.rightEyeWrap.scale.y += (targetEyeY - face.rightEyeWrap.scale.y) * 0.35;

      // Arm language per mood
      if (rec.mood === 'angry') {
        rig.leftArm.rotation.x = -2.2 + Math.sin(time * 18) * 0.35;
        rig.rightArm.rotation.x = -2.2 - Math.sin(time * 18) * 0.35;
      } else if (rec.mood === 'impatient') {
        rig.leftArm.rotation.x = -0.45 + Math.sin(time * 7) * 0.15;
        rig.rightArm.rotation.x = -0.45 - Math.sin(time * 7) * 0.15;
      } else {
        rig.leftArm.rotation.x = Math.sin(time * 2.2 + slotIdx) * 0.12;
        rig.rightArm.rotation.x = -Math.sin(time * 2.2 + slotIdx) * 0.12;
      }

      activeBubbleAnchors.push({
        orderId: o.id,
        kind: o.kind,
        mood: rec.mood,
        x: rec.x,
        y: 2.55,
        z: rec.z,
      });
    });

    // Joyful departing jump when served!
    for (let i = celebrateQueue.length - 1; i >= 0; i--) {
      const rec = celebrateQueue[i];
      rec.celebrateTimer -= dt;
      if (rec.celebrateTimer <= 0) {
        container.remove(rec.actor.root);
        celebrateQueue.splice(i, 1);
        continue;
      }
      const p = 1 - rec.celebrateTimer / 0.78;
      rec.actor.root.position.x += dt * 2.2;
      rec.actor.bodyPivot.position.y = Math.sin(p * Math.PI) * 1.25;
      rec.actor.rig.leftArm.rotation.x = -2.6;
      rec.actor.rig.rightArm.rotation.x = -2.6;
      rec.actor.root.rotation.y += dt * 10;
    }

    return activeBubbleAnchors;
  }

  return { setServingAnchor, triggerServe, clear, sync };
}
