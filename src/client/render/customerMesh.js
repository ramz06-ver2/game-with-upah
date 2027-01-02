// HD 3D Queuing Customers with natural off-screen walk-in / walk-out animations (up to 5 slots)
import * as THREE from 'three';
import { CUSTOMER_IDS, applyExpression, buildCharacterModel } from './characters.js';
import { getMoodFromRatio } from '../ui/customers.js';

const QUEUE_SLOTS_5 = [
  { offsetX: 1.75, offsetZ: 0.0 },   // depan tengah
  { offsetX: 2.75, offsetZ: -0.95 }, // depan atas
  { offsetX: 2.75, offsetZ: 0.95 },  // depan bawah
  { offsetX: 4.05, offsetZ: -0.58 }, // belakang atas
  { offsetX: 4.05, offsetZ: 0.68 },  // belakang bawah
];

const ENTRANCE_CONFIG = {
  bistro_sunlit: { entryOffsetX: 11.2, entryOffsetZ: 3.4, waypointOffsetX: 5.8, waypointOffsetZ: 1.8 },
  street_neon: { entryOffsetX: 11.6, entryOffsetZ: 3.0, waypointOffsetX: 6.0, waypointOffsetZ: 1.4 },
  royal_banquet: { entryOffsetX: 11.4, entryOffsetZ: 2.8, waypointOffsetX: 5.8, waypointOffsetZ: 1.1 },
};

const WALK_SPEED = 3.9;
const WALK_PHASE_RATE = 11.5;

function lerpAngle(cur, target, alpha) {
  let diff = target - cur;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return cur + diff * Math.min(1, Math.max(0, alpha));
}

function applyWalkPose(actor, walkPhase, intensity = 1.0) {
  const { rig, bodyPivot } = actor;
  const s = Math.sin(walkPhase);
  rig.leftLeg.rotation.x = s * 0.58 * intensity;
  rig.rightLeg.rotation.x = -s * 0.58 * intensity;
  rig.leftArm.rotation.x = -s * 0.46 * intensity;
  rig.rightArm.rotation.x = s * 0.46 * intensity;
  bodyPivot.position.y = Math.abs(s) * 0.075 * intensity;
  bodyPivot.rotation.z = s * 0.05 * intensity;
}

function stepToward(rec, tx, tz, speed, dt) {
  const dx = tx - rec.x;
  const dz = tz - rec.z;
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-4) {
    return { moved: 0, dist: 0, angle: rec.actor.root.rotation.y };
  }
  const step = Math.min(dist, speed * dt);
  rec.x += (dx / dist) * step;
  rec.z += (dz / dist) * step;
  return { moved: step, dist: dist - step, angle: Math.atan2(dx, dz) };
}

function makeCustomerActor(orderId, side = 1) {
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

  // Default face inward toward the serving window (right side faces -X, left side faces +X)
  root.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;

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

  let levelId = 'bistro_sunlit';
  let anchors = [{ x: 10.5, z: 1.6, side: 1 }];
  let groundY = 0;
  const actors = new Map();
  let departingQueue = [];

  function setLevelId(nextLevelId) {
    if (nextLevelId && ENTRANCE_CONFIG[nextLevelId]) {
      levelId = nextLevelId;
    } else {
      levelId = 'bistro_sunlit';
    }
  }

  function setGroundY(y = 0) {
    groundY = Number(y) || 0;
  }

  function setServingAnchors(list) {
    if (Array.isArray(list) && list.length > 0) {
      anchors = list.map((a) => ({ x: a.x, z: a.z, side: a.side < 0 ? -1 : 1 }));
    }
  }

  function setServingAnchor(x, z, side = 1) {
    setServingAnchors([{ x, z, side }]);
  }

  function getEntrancePoints(anchor, lateralJitter = 0) {
    const cfg = ENTRANCE_CONFIG[levelId] || ENTRANCE_CONFIG.bistro_sunlit;
    const s = anchor.side;
    return {
      entryX: anchor.x + s * cfg.entryOffsetX,
      entryZ: anchor.z + cfg.entryOffsetZ + lateralJitter,
      wpX: anchor.x + s * cfg.waypointOffsetX,
      wpZ: anchor.z + cfg.waypointOffsetZ + lateralJitter,
    };
  }

  function startDeparture(orderId, mode) {
    const rec = actors.get(orderId);
    if (!rec) return;
    actors.delete(orderId);
    rec.state = mode;
    rec.departPhase = 'react'; // 'react' -> 'walkout'
    rec.phaseTimer = mode === 'celebrating' ? 0.55 : 0.35;
    rec.waypointDone = false;
    rec.exitScale = 1.0;
    if (mode === 'celebrating') {
      rec.mood = 'happy';
      applyExpression(rec.actor.model, 'happy');
    } else {
      rec.mood = 'angry';
      applyExpression(rec.actor.model, 'angry');
    }
    departingQueue.push(rec);
  }

  function triggerServe(orderId) {
    startDeparture(orderId, 'celebrating');
  }

  function triggerExpire(orderId) {
    startDeparture(orderId, 'leaving');
  }

  function clear() {
    for (const r of actors.values()) container.remove(r.actor.root);
    actors.clear();
    for (const r of departingQueue) container.remove(r.actor.root);
    departingQueue = [];
  }

  function updateBlinkAndBreath(actor, dt, time, phaseSeed) {
    const { rig, face } = actor;
    rig.body.scale.y = 1 + Math.sin(time * 2.8 + phaseSeed) * 0.02;
    rig.blinkTimer -= dt;
    if (rig.blinkTimer <= 0) {
      rig.isBlinking = !rig.isBlinking;
      rig.blinkTimer = rig.isBlinking ? 0.11 : 2.2 + Math.random() * 2.6;
    }
    const targetEyeY = rig.isBlinking ? 0.1 : 1.0;
    face.leftEyeWrap.scale.y += (targetEyeY - face.leftEyeWrap.scale.y) * 0.35;
    face.rightEyeWrap.scale.y += (targetEyeY - face.rightEyeWrap.scale.y) * 0.35;
  }

  function sync(orders, dt, time) {
    const maxVisible = 5;
    const visibleOrders = (orders || []).slice(0, maxVisible);
    const liveIds = new Set(visibleOrders.map((o) => o.id));

    // Any order gone without triggerServe (expired or packet-missed) walks out angrily instead of popping out
    for (const id of [...actors.keys()]) {
      if (!liveIds.has(id)) {
        startDeparture(id, 'leaving');
      }
    }

    const activeBubbleAnchors = [];
    let spawnOrderInFrame = 0;

    visibleOrders.forEach((o, slotIdx) => {
      const anchor = anchors[slotIdx % anchors.length];
      const side = anchor.side;
      const slotDef = QUEUE_SLOTS_5[slotIdx] || QUEUE_SLOTS_5[QUEUE_SLOTS_5.length - 1];

      const tx = anchor.x + side * slotDef.offsetX;
      const tz = anchor.z + slotDef.offsetZ;
      const lateralJitter = slotIdx % 2 === 0 ? -0.25 : 0.25;
      const pts = getEntrancePoints(anchor, lateralJitter);

      let rec = actors.get(o.id);
      if (!rec) {
        const actor = makeCustomerActor(o.id, side);
        // Push simultaneous wave spawns backward along the entrance vector so they walk in single-file
        const dx = pts.entryX - pts.wpX;
        const dz = pts.entryZ - pts.wpZ;
        const dLen = Math.hypot(dx, dz) || 1;
        const staggerDist = spawnOrderInFrame * 1.65;
        spawnOrderInFrame += 1;

        const startX = pts.entryX + (dx / dLen) * staggerDist;
        const startZ = pts.entryZ + (dz / dLen) * staggerDist;

        actor.root.position.set(startX, groundY, startZ);
        actor.root.scale.setScalar(0.01);
        actor.root.rotation.y = Math.atan2(pts.wpX - startX, pts.wpZ - startZ);
        container.add(actor.root);

        rec = {
          orderId: o.id,
          actor,
          x: startX,
          z: startZ,
          side,
          anchor,
          lateralJitter,
          entryX: pts.entryX,
          entryZ: pts.entryZ,
          wpX: pts.wpX,
          wpZ: pts.wpZ,
          state: 'entering',
          waypointDone: false,
          enterAge: 0,
          walkPhase: Math.random() * Math.PI * 2,
          mood: 'happy',
          kind: o.kind,
        };
        actors.set(o.id, rec);
      }

      rec.side = side;
      rec.anchor = anchor;
      rec.entryX = pts.entryX;
      rec.entryZ = pts.entryZ;
      rec.wpX = pts.wpX;
      rec.wpZ = pts.wpZ;
      rec.enterAge += dt;

      // Smooth fade/scale-in during the first 0.25s (safe on ultrawide monitors)
      if (rec.enterAge < 0.25) {
        const sc = Math.max(0.01, Math.min(1, rec.enterAge / 0.25));
        rec.actor.root.scale.setScalar(sc);
      } else if (rec.actor.root.scale.x !== 1) {
        rec.actor.root.scale.setScalar(1);
      }

      const ratio = Math.max(0, Math.min(1, o.timeLeft / o.timeLimit));
      rec.mood = getMoodFromRatio(ratio);
      const expr = rec.mood === 'angry' ? 'angry' : rec.mood === 'impatient' ? 'hungry' : 'happy';
      applyExpression(rec.actor.model, expr);

      const { rig, bodyPivot, root } = rec.actor;
      const windowFaceRot = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      const distToSlot = Math.hypot(tx - rec.x, tz - rec.z);

      if (rec.state === 'entering') {
        const targetX = rec.waypointDone ? tx : rec.wpX;
        const targetZ = rec.waypointDone ? tz : rec.wpZ;
        const res = stepToward(rec, targetX, targetZ, WALK_SPEED, dt);
        rec.walkPhase += dt * WALK_PHASE_RATE;
        applyWalkPose(rec.actor, rec.walkPhase, 1.0);
        if (res.moved > 0.001) {
          root.rotation.y = lerpAngle(root.rotation.y, res.angle, dt * 11);
        }

        if (!rec.waypointDone && res.dist < 0.45) {
          rec.waypointDone = true;
        } else if (rec.waypointDone && res.dist < 0.14) {
          rec.x = tx;
          rec.z = tz;
          rec.state = 'waiting';
        }
      } else {
        // 'waiting': if queue slot shifted forward, smoothly step forward with a short walk cycle
        if (distToSlot > 0.14) {
          const res = stepToward(rec, tx, tz, WALK_SPEED * 0.85, dt);
          rec.walkPhase += dt * WALK_PHASE_RATE * 0.9;
          applyWalkPose(rec.actor, rec.walkPhase, 0.85);
          if (res.moved > 0.001) {
            root.rotation.y = lerpAngle(root.rotation.y, res.angle, dt * 10);
          }
        } else {
          rec.x = tx;
          rec.z = tz;
          // Smoothly face serving window and settle legs back to neutral stance
          root.rotation.y = lerpAngle(root.rotation.y, windowFaceRot, dt * 9);
          const settle = Math.min(1, dt * 12);
          rig.leftLeg.rotation.x += (0 - rig.leftLeg.rotation.x) * settle;
          rig.rightLeg.rotation.x += (0 - rig.rightLeg.rotation.x) * settle;

          const bobSpeed = rec.mood === 'angry' ? 14 : rec.mood === 'impatient' ? 7.5 : 3.2;
          const bobAmp = rec.mood === 'angry' ? 0.14 : rec.mood === 'impatient' ? 0.08 : 0.035;
          bodyPivot.position.y = Math.abs(Math.sin(time * bobSpeed + slotIdx)) * bobAmp;
          bodyPivot.rotation.z = rec.mood === 'angry' ? Math.sin(time * 18) * 0.11 : bodyPivot.rotation.z * (1 - settle);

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
        }
      }

      root.position.set(rec.x, groundY, rec.z);
      updateBlinkAndBreath(rec.actor, dt, time, slotIdx);

      // Delay order speech bubble until customer arrives close to the serving window
      if (rec.state === 'waiting' || Math.hypot(tx - rec.x, tz - rec.z) < 0.75) {
        activeBubbleAnchors.push({
          orderId: o.id,
          kind: o.kind,
          mood: rec.mood,
          x: rec.x,
          y: groundY + 2.55,
          z: rec.z,
        });
      }
    });

    // Departing customers: 'celebrating' (jump -> happy walk-out) or 'leaving' (angry stomp -> fast walk-out)
    for (let i = departingQueue.length - 1; i >= 0; i--) {
      const rec = departingQueue[i];
      const { rig, bodyPivot, root } = rec.actor;
      updateBlinkAndBreath(rec.actor, dt, time, i + 10);

      if (rec.departPhase === 'react') {
        rec.phaseTimer -= dt;
        if (rec.state === 'celebrating') {
          const p = Math.max(0, Math.min(1, 1 - rec.phaseTimer / 0.55));
          bodyPivot.position.y = Math.sin(p * Math.PI) * 1.15;
          rig.leftArm.rotation.x = -2.6;
          rig.rightArm.rotation.x = -2.6;
          rig.leftLeg.rotation.x *= 0.85;
          rig.rightLeg.rotation.x *= 0.85;
          root.rotation.y += dt * 11;
        } else {
          // Angry stomp in place before marching out
          bodyPivot.position.y = Math.abs(Math.sin(time * 20)) * 0.18;
          bodyPivot.rotation.z = Math.sin(time * 24) * 0.14;
          rig.leftArm.rotation.x = -2.35 + Math.sin(time * 22) * 0.4;
          rig.rightArm.rotation.x = -2.35 - Math.sin(time * 22) * 0.4;
        }
        if (rec.phaseTimer <= 0) {
          rec.departPhase = 'walkout';
          rec.waypointDone = false;
        }
        continue;
      }

      // Phase 2: walk out via waypoint back to off-screen entrance point
      const isAngryExit = rec.state === 'leaving';
      const targetX = rec.waypointDone ? rec.entryX : rec.wpX;
      const targetZ = rec.waypointDone ? rec.entryZ : rec.wpZ;
      const exitSpeed = isAngryExit ? WALK_SPEED * 1.15 : WALK_SPEED * 1.12;
      const res = stepToward(rec, targetX, targetZ, exitSpeed, dt);

      rec.walkPhase += dt * WALK_PHASE_RATE * (isAngryExit ? 1.2 : 1.08);
      applyWalkPose(rec.actor, rec.walkPhase, isAngryExit ? 1.25 : 1.05);
      if (isAngryExit) {
        rig.leftArm.rotation.x = -0.8 + Math.sin(rec.walkPhase) * 0.6;
        rig.rightArm.rotation.x = -0.8 - Math.sin(rec.walkPhase) * 0.6;
      }
      if (res.moved > 0.001) {
        root.rotation.y = lerpAngle(root.rotation.y, res.angle, dt * 11);
      }
      root.position.set(rec.x, groundY, rec.z);

      if (!rec.waypointDone && res.dist < 0.45) {
        rec.waypointDone = true;
      } else if (rec.waypointDone) {
        if (res.dist < 1.2) {
          rec.exitScale = Math.max(0.01, res.dist / 1.2);
          root.scale.setScalar(rec.exitScale);
        }
        if (res.dist < 0.25) {
          container.remove(root);
          departingQueue.splice(i, 1);
        }
      }
    }

    return activeBubbleAnchors;
  }

  return { setLevelId, setGroundY, setServingAnchor, setServingAnchors, triggerServe, triggerExpire, clear, sync };
}
