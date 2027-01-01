// 9 High-Detail Procedural 3D Characters (4 Chefs + 5 Customers)
// Expressive 3D faces (nose, glossy eyes + dual highlights, dynamic eyebrows, 4 3D mouths) + detailed outfits
import * as THREE from 'three';

export const CHEF_IDS = [
  'chef_classic',
  'chef_pastry',
  'chef_wok',
  'chef_barista',
  'chef_hebat',
  'chef_partner',
  'chef_nusantara',
  'chef_kenji',
  'chef_luna',
  'chef_bima',
];
export const CUSTOMER_IDS = [
  'cust_office',
  'cust_student',
  'cust_grandma',
  'cust_critic',
  'cust_kid',
  'cust_budi',
  'cust_sinta',
  'cust_raka',
  'cust_ratna',
];

export const CHEF_META = {
  chef_classic: { id: 'chef_classic', name: 'Koki Klasik', role: 'Head Chef', color: '#e06d44', emoji: '👨‍🍳' },
  chef_pastry: { id: 'chef_pastry', name: 'Koki Pastry', role: 'Baker Manis', color: '#ec4899', emoji: '🧁' },
  chef_wok: { id: 'chef_wok', name: 'Koki Wok', role: 'Enerjik', color: '#3b82f6', emoji: '🔥' },
  chef_barista: { id: 'chef_barista', name: 'Koki Barista', role: 'Modern', color: '#10b981', emoji: '☕' },
  chef_hebat: { id: 'chef_hebat', name: 'KokiHebat', role: 'Executive Rose', color: '#F07B7B', emoji: '🌹' },
  chef_partner: { id: 'chef_partner', name: 'Partner', role: 'Sous Chef Sky', color: '#5B9BD5', emoji: '🥣' },
  chef_nusantara: { id: 'chef_nusantara', name: 'Nusantara', role: 'Rempah Batik', color: '#2E7D5B', emoji: '🌿' },
  chef_kenji: { id: 'chef_kenji', name: 'Kenji', role: 'Master Sushi', color: '#3B4D85', emoji: '🍣' },
  chef_luna: { id: 'chef_luna', name: 'Luna', role: 'Pastry Barista', color: '#9B7EDE', emoji: '🥐' },
  chef_bima: { id: 'chef_bima', name: 'Bima', role: 'Grill Master', color: '#E86A33', emoji: '🥩' },
};

function mat(color, roughness = 0.65, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function enableShadow(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

// Expressive 3D head rig with 3D nose, ears, glossy eyes + specular highlights, dynamic brows, 4 3D mouths
export function createExpressiveHead(opts = {}) {
  const {
    skinColor = '#ffdbbe',
    eyeScale = 1.0,
    eyebrowColor = '#4a3228',
    eyebrowThickness = 1.0,
    eyelashes = false,
    blushColor = '#ff7b89',
    blushOpacity = 0.5,
    noseScale = 1.0,
    freckles = false,
    skepticalBrow = false,
  } = opts;

  const headGroup = new THREE.Group();

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.37, 28, 24), mat(skinColor, 0.56));
  headMesh.scale.set(1.03, 0.98, 0.98);
  headGroup.add(headMesh);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.075, 14, 12);
  const leftEar = new THREE.Mesh(earGeo, mat(skinColor, 0.6));
  leftEar.position.set(-0.37, -0.02, 0);
  leftEar.scale.set(0.65, 1.0, 0.75);
  const rightEar = leftEar.clone();
  rightEar.position.x = 0.37;
  headGroup.add(leftEar, rightEar);

  // Protruding 3D nose for strong facial depth
  const noseColor = new THREE.Color(skinColor).offsetHSL(0, 0.06, -0.06);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.048 * noseScale, 14, 12), mat(noseColor, 0.48));
  nose.position.set(0, -0.025, 0.375);
  nose.scale.set(1.05, 0.88, 1.15);
  headGroup.add(nose);

  // Glossy 3D eyes + dual white catchlights
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#1b1412', roughness: 0.08, metalness: 0.15 });
  const highlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  function buildEye(isLeft) {
    const g = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.054 * eyeScale, 16, 14), eyeMat);
    ball.scale.set(0.95, 1.1, 0.65);
    g.add(ball);

    const hl1 = new THREE.Mesh(new THREE.SphereGeometry(0.017 * eyeScale, 8, 8), highlightMat);
    hl1.position.set(-0.016 * eyeScale, 0.02 * eyeScale, 0.032 * eyeScale);
    g.add(hl1);

    const hl2 = new THREE.Mesh(new THREE.SphereGeometry(0.008 * eyeScale, 6, 6), highlightMat);
    hl2.position.set(0.015 * eyeScale, -0.018 * eyeScale, 0.03 * eyeScale);
    g.add(hl2);

    if (eyelashes) {
      const lash = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.032, 4, 8), mat('#2b1d17', 0.4));
      lash.position.set(isLeft ? -0.045 * eyeScale : 0.045 * eyeScale, 0.032 * eyeScale, 0.015);
      lash.rotation.z = isLeft ? 0.6 : -0.6;
      g.add(lash);
    }
    return g;
  }

  const leftEyeWrap = new THREE.Group();
  leftEyeWrap.add(buildEye(true));
  leftEyeWrap.position.set(-0.13, 0.045, 0.335);
  leftEyeWrap.rotation.y = -0.22;

  const rightEyeWrap = new THREE.Group();
  rightEyeWrap.add(buildEye(false));
  rightEyeWrap.position.set(0.13, 0.045, 0.335);
  rightEyeWrap.rotation.y = 0.22;
  headGroup.add(leftEyeWrap, rightEyeWrap);

  // Dynamic 3D eyebrows
  const browGeo = new THREE.CapsuleGeometry(0.018 * eyebrowThickness, 0.075, 6, 10);
  const browMat = mat(eyebrowColor, 0.7);
  const leftBrow = new THREE.Mesh(browGeo, browMat);
  leftBrow.rotation.z = Math.PI / 2;
  leftBrow.position.set(-0.13, 0.145, 0.335);
  const rightBrow = new THREE.Mesh(browGeo, browMat);
  rightBrow.rotation.z = Math.PI / 2;
  rightBrow.position.set(0.13, 0.145, 0.335);
  headGroup.add(leftBrow, rightBrow);

  // Rosy 3D cheeks
  const blushMat = new THREE.MeshStandardMaterial({
    color: blushColor,
    roughness: 0.85,
    transparent: true,
    opacity: blushOpacity,
  });
  const blushGeo = new THREE.SphereGeometry(0.062, 12, 10);
  const leftBlush = new THREE.Mesh(blushGeo, blushMat);
  leftBlush.scale.set(1.2, 0.72, 0.35);
  leftBlush.position.set(-0.205, -0.045, 0.305);
  leftBlush.rotation.y = -0.45;
  const rightBlush = leftBlush.clone();
  rightBlush.position.x = 0.205;
  rightBlush.rotation.y = 0.45;
  headGroup.add(leftBlush, rightBlush);

  // Optional freckles
  if (freckles) {
    const fMat = mat('#b56b49', 0.8);
    const fGeo = new THREE.SphereGeometry(0.008, 6, 6);
    const coords = [
      [-0.17, -0.03, 0.33],
      [-0.21, -0.05, 0.31],
      [-0.19, -0.065, 0.32],
      [0.17, -0.03, 0.33],
      [0.21, -0.05, 0.31],
      [0.19, -0.065, 0.32],
    ];
    coords.forEach(([x, y, z]) => {
      const dot = new THREE.Mesh(fGeo, fMat);
      dot.position.set(x, y, z);
      headGroup.add(dot);
    });
  }

  // 4 Multi-Expression 3D Mouths
  const mouthGroup = new THREE.Group();
  mouthGroup.position.set(0, -0.125, 0.345);
  const mouthMat = mat('#7a2e2e', 0.4);

  const mouthHappy = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.016, 8, 18, Math.PI * 0.85), mouthMat);
  mouthHappy.rotation.z = Math.PI + Math.PI * 0.075;
  mouthHappy.position.y = 0.035;

  const mouthNeutral = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.065, 6, 10), mouthMat);
  mouthNeutral.rotation.z = Math.PI / 2;

  const mouthHungry = new THREE.Group();
  const oOuter = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.014, 8, 16), mouthMat);
  const oInner = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 10), mat('#4a1414', 0.5));
  oInner.scale.set(1, 1, 0.4);
  mouthHungry.add(oOuter, oInner);

  const mouthAngry = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.016, 8, 18, Math.PI * 0.85), mouthMat);
  mouthAngry.rotation.z = Math.PI * 0.075;
  mouthAngry.position.y = -0.04;

  mouthGroup.add(mouthHappy, mouthNeutral, mouthHungry, mouthAngry);
  headGroup.add(mouthGroup);

  // Anger vein mark on upper temple (visible when expr === 'angry')
  const angerMark = new THREE.Group();
  angerMark.position.set(0.24, 0.23, 0.24);
  const angMat = new THREE.MeshBasicMaterial({ color: '#ff4242' });
  angerMark.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.018, 0.018), angMat),
    new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.07, 0.018), angMat)
  );
  angerMark.rotation.z = Math.PI / 4;
  angerMark.visible = false;
  headGroup.add(angerMark);

  headGroup.userData.faceRig = {
    leftEyeWrap,
    rightEyeWrap,
    leftBrow,
    rightBrow,
    blushMat,
    baseBlushOpacity: blushOpacity,
    skepticalBrow,
    angerMark,
    mouths: { happy: mouthHappy, neutral: mouthNeutral, hungry: mouthHungry, angry: mouthAngry },
  };

  return headGroup;
}

export function applyExpression(characterRoot, expr) {
  const rig = characterRoot.userData.faceRig;
  if (!rig) return;
  if (characterRoot.userData.currentExpr === expr) return;
  characterRoot.userData.currentExpr = expr;

  for (const k of Object.keys(rig.mouths)) {
    rig.mouths[k].visible = k === expr;
  }
  if (rig.angerMark) rig.angerMark.visible = expr === 'angry';

  const baseY = 0.145;
  if (expr === 'happy') {
    rig.leftBrow.position.y = baseY + 0.012;
    rig.rightBrow.position.y = baseY + (rig.skepticalBrow ? 0.032 : 0.012);
    rig.leftBrow.rotation.z = Math.PI / 2 + 0.12;
    rig.rightBrow.rotation.z = Math.PI / 2 - 0.12;
    rig.blushMat.opacity = Math.min(rig.baseBlushOpacity + 0.15, 0.85);
  } else if (expr === 'neutral') {
    rig.leftBrow.position.y = baseY;
    rig.rightBrow.position.y = baseY + (rig.skepticalBrow ? 0.025 : 0);
    rig.leftBrow.rotation.z = Math.PI / 2;
    rig.rightBrow.rotation.z = Math.PI / 2;
    rig.blushMat.opacity = rig.baseBlushOpacity;
  } else if (expr === 'hungry') {
    rig.leftBrow.position.y = baseY + 0.035;
    rig.rightBrow.position.y = baseY + 0.035;
    rig.leftBrow.rotation.z = Math.PI / 2 + 0.18;
    rig.rightBrow.rotation.z = Math.PI / 2 - 0.18;
    rig.blushMat.opacity = rig.baseBlushOpacity;
  } else if (expr === 'angry') {
    rig.leftBrow.position.y = baseY - 0.022;
    rig.rightBrow.position.y = baseY - 0.022;
    rig.leftBrow.rotation.z = Math.PI / 2 - 0.38;
    rig.rightBrow.rotation.z = Math.PI / 2 + 0.38;
    rig.blushMat.opacity = 0.82;
  }
}

function createBaseBody({
  torsoColor = '#ffffff',
  pantsColor = '#3a404d',
  shoeColor = '#262220',
  skinColor = '#ffdbbe',
  torsoRadiusTop = 0.23,
  torsoRadiusBot = 0.29,
  torsoHeight = 0.56,
  legHeight = 0.24,
  sleeveColor = null,
}) {
  const bodyGroup = new THREE.Group();
  const legMat = mat(pantsColor, 0.75);
  const shoeMat = mat(shoeColor, 0.45);

  function makeLeg(x) {
    const legPivot = new THREE.Group();
    legPivot.position.set(x, legHeight + 0.06, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.068, legHeight, 14), legMat);
    leg.position.y = -legHeight / 2;
    legPivot.add(leg);

    const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), shoeMat);
    shoe.scale.set(0.95, 0.62, 1.35);
    shoe.position.set(0, -legHeight, 0.035);
    legPivot.add(shoe);
    return legPivot;
  }

  const leftLeg = makeLeg(-0.12);
  const rightLeg = makeLeg(0.12);
  bodyGroup.add(leftLeg, rightLeg);

  const torsoY = legHeight + 0.06 + torsoHeight / 2;
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(torsoRadiusTop, torsoRadiusBot, torsoHeight, 22),
    mat(torsoColor, 0.66)
  );
  torso.position.y = torsoY;
  bodyGroup.add(torso);

  const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(torsoRadiusTop, 18, 12), mat(torsoColor, 0.66));
  shoulderCap.scale.set(1, 0.45, 1);
  shoulderCap.position.y = torsoY + torsoHeight / 2;
  bodyGroup.add(shoulderCap);

  const armColor = sleeveColor || torsoColor;
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * (torsoRadiusTop + 0.055), torsoY + torsoHeight * 0.32, 0);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.22, 8, 12), mat(armColor, 0.66));
    upperArm.position.y = -0.14;
    pivot.add(upperArm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 12), mat(skinColor, 0.55));
    hand.position.y = -0.29;
    pivot.add(hand);

    pivot.rotation.z = side * 0.16;
    return pivot;
  }

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyGroup.add(leftArm, rightArm);

  const neckY = torsoY + torsoHeight / 2 + 0.03;
  return { bodyGroup, leftArm, rightArm, leftLeg, rightLeg, torsoY, neckY };
}

function createGlasses({ type = 'round', color = '#332924', yOffset = 0.045, zOffset = 0.37 }) {
  const g = new THREE.Group();
  const frameMat = mat(color, 0.25, 0.7);
  const lensMat = new THREE.MeshStandardMaterial({
    color: '#dff4ff',
    roughness: 0.05,
    metalness: 0.1,
    transparent: true,
    opacity: 0.28,
  });

  if (type === 'round') {
    [-0.13, 0.13].forEach((x) => {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.011, 8, 22), frameMat);
      rim.position.set(x, yOffset, zOffset);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.074, 18), lensMat);
      lens.position.set(x, yOffset, zOffset);
      g.add(rim, lens);
    });
  } else {
    [-0.135, 0.135].forEach((x) => {
      const box = new THREE.Group();
      const w = 0.15;
      const h = 0.105;
      const t = 0.014;
      const top = new THREE.Mesh(new THREE.BoxGeometry(w, t, t), frameMat);
      top.position.y = h / 2;
      const bot = top.clone();
      bot.position.y = -h / 2;
      const l = new THREE.Mesh(new THREE.BoxGeometry(t, h, t), frameMat);
      l.position.x = -w / 2;
      const r = l.clone();
      r.position.x = w / 2;
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.01, h - 0.01), lensMat);
      box.add(top, bot, l, r, lens);
      box.position.set(x, yOffset, zOffset);
      g.add(box);
    });
  }

  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.012), frameMat);
  bridge.position.set(0, yOffset + 0.01, zOffset);
  g.add(bridge);
  return g;
}

export function buildCharacterModel(id) {
  const root = new THREE.Group();
  let head;
  let base;
  let baseScale = 1.0;

  // ====== 4 HD CHEF MODELS ======
  if (id === 'chef_classic') {
    base = createBaseBody({ torsoColor: '#f7f3ee', pantsColor: '#3a3f4a', shoeColor: '#1f1d1c' });
    head = createExpressiveHead({ skinColor: '#f8cfa9', eyebrowColor: '#4a3228', eyebrowThickness: 1.25 });
    head.position.y = base.neckY + 0.34;

    // 3D Handlebar mustache
    const stacheMat = mat('#4a3228', 0.7);
    [-1, 1].forEach((s) => {
      const curve = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.09, 6, 10), stacheMat);
      curve.position.set(s * 0.075, -0.072, 0.365);
      curve.rotation.z = s * -1.25;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), stacheMat);
      tip.position.set(s * 0.145, -0.055, 0.345);
      head.add(curve, tip);
    });

    const hairSide = new THREE.Mesh(
      new THREE.SphereGeometry(0.36, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mat('#4a3228', 0.8)
    );
    hairSide.position.set(0, 0.03, -0.02);
    head.add(hairSide);

    // Tall pleated toque hat
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 0.28, -0.01);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.26, 22), mat('#f8f5f0', 0.55));
    band.position.y = 0.12;
    hatGroup.add(band);

    const puffMat = mat('#f8f5f0', 0.5);
    const centerPuff = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), puffMat);
    centerPuff.position.y = 0.36;
    hatGroup.add(centerPuff);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), puffMat);
      puff.position.set(Math.cos(ang) * 0.22, 0.32, Math.sin(ang) * 0.22);
      hatGroup.add(puff);
    }
    head.add(hatGroup);

    // Red neckerchief + tail
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.048, 10, 22), mat('#d93838', 0.62));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = base.neckY - 0.02;
    const scarfTail = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 10), mat('#d93838', 0.62));
    scarfTail.position.set(0.06, base.neckY - 0.11, 0.23);
    scarfTail.rotation.x = Math.PI;
    base.bodyGroup.add(scarf, scarfTail);

    // Double-breasted buttons
    const btnMat = mat('#2b2625', 0.35);
    for (let r = 0; r < 3; r++) {
      [-0.075, 0.075].forEach((x) => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), btnMat);
        btn.position.set(x, base.torsoY + 0.13 - r * 0.1, 0.255 + r * 0.012);
        base.bodyGroup.add(btn);
      });
    }

    // Cream waist apron
    const apron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.285, 0.31, 0.32, 18, 1, false, -Math.PI * 0.45, Math.PI * 0.9),
      mat('#ecdcc7', 0.75)
    );
    apron.position.y = base.torsoY - 0.17;
    base.bodyGroup.add(apron);
  } else if (id === 'chef_pastry') {
    base = createBaseBody({ torsoColor: '#fcebf0', pantsColor: '#e492a8', shoeColor: '#7a384e' });
    head = createExpressiveHead({
      skinColor: '#fbd4b6',
      eyeScale: 1.15,
      eyelashes: true,
      eyebrowColor: '#7a4b3a',
      blushColor: '#ff6d97',
      blushOpacity: 0.62,
      noseScale: 0.85,
    });
    head.position.y = base.neckY + 0.34;

    const hairMat = mat('#7a4b3a', 0.7);
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.39, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.68), hairMat);
    bob.position.set(0, 0.01, -0.025);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), hairMat);
    bun.position.set(-0.34, 0.12, -0.14);
    head.add(bob, bun);

    // Tilted pastel pink pastry beret
    const beret = new THREE.Group();
    beret.position.set(0.05, 0.33, 0);
    beret.rotation.z = -0.22;
    const beretTop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 14), mat('#f48fb1', 0.62));
    beretTop.scale.set(1.1, 0.48, 1.1);
    const beretBand = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.29, 0.09, 18), mat('#fff0f4', 0.6));
    beretBand.position.y = -0.08;
    beret.add(beretTop, beretBand);
    head.add(beret);

    // Bow tie
    const bowMat = mat('#e11d64', 0.52);
    const bowL = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.09, 8), bowMat);
    bowL.rotation.z = -Math.PI / 2;
    bowL.position.set(-0.045, base.neckY - 0.05, 0.24);
    const bowR = bowL.clone();
    bowR.rotation.z = Math.PI / 2;
    bowR.position.x = 0.045;
    const bowC = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 10), bowMat);
    bowC.position.set(0, base.neckY - 0.05, 0.25);
    base.bodyGroup.add(bowL, bowR, bowC);

    // Pink apron with pocket + mini spatula
    const apron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.305, 0.44, 18, 1, false, -Math.PI * 0.4, Math.PI * 0.8),
      mat('#f5a6bc', 0.7)
    );
    apron.position.y = base.torsoY - 0.08;
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.04), mat('#e8789a', 0.7));
    pocket.position.set(0, base.torsoY - 0.14, 0.295);
    const spatHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.16, 8), mat('#d9a066', 0.6));
    spatHandle.position.set(0.04, base.torsoY - 0.06, 0.305);
    spatHandle.rotation.z = -0.25;
    const spatHead = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.075, 0.015), mat('#e11d64', 0.4));
    spatHead.position.set(0.065, base.torsoY + 0.02, 0.305);
    spatHead.rotation.z = -0.25;
    base.bodyGroup.add(apron, pocket, spatHandle, spatHead);
  } else if (id === 'chef_wok') {
    base = createBaseBody({ torsoColor: '#253b59', pantsColor: '#1c2430', shoeColor: '#222222', skinColor: '#f1c69c' });
    head = createExpressiveHead({
      skinColor: '#f1c69c',
      eyebrowColor: '#1e1c1c',
      eyebrowThickness: 1.35,
      blushOpacity: 0.38,
    });
    head.position.y = base.neckY + 0.34;

    // Spiky black hair
    const hairMat = mat('#1e1c1c', 0.7);
    const hairBase = new THREE.Mesh(new THREE.SphereGeometry(0.37, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    hairBase.position.y = 0.04;
    head.add(hairBase);
    const spikes = [
      [0, 0.44, 0.05, 0, 0],
      [-0.14, 0.41, 0.08, 0.2, 0.35],
      [0.14, 0.41, 0.08, 0.2, -0.35],
      [-0.22, 0.34, -0.05, -0.2, 0.6],
      [0.22, 0.34, -0.05, -0.2, -0.6],
      [0, 0.41, -0.15, -0.45, 0],
    ];
    spikes.forEach(([x, y, z, rx, rz]) => {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 8), hairMat);
      sp.position.set(x, y, z);
      sp.rotation.set(rx, 0, rz);
      head.add(sp);
    });

    // Hachimaki headband + flowing back ribbons
    const hachi = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.042, 8, 24), mat('#f8f5f0', 0.6));
    hachi.rotation.x = Math.PI / 2;
    hachi.position.y = 0.21;
    const hachiDot = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 10), mat('#d93838', 0.5));
    hachiDot.scale.set(1, 1, 0.4);
    hachiDot.position.set(0, 0.21, 0.39);
    head.add(hachi, hachiDot);
    [-0.06, 0.06].forEach((x, idx) => {
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.015), mat('#d93838', 0.6));
      tail.position.set(x, 0.11, -0.39);
      tail.rotation.set(0.35, 0, idx === 0 ? 0.2 : -0.2);
      head.add(tail);
    });

    // Asymmetric kimono trim, sash & wristbands
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.04), mat('#d93838', 0.6));
    trim.position.set(0.02, base.torsoY + 0.06, 0.25);
    trim.rotation.z = -0.38;
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.285, 0.295, 0.1, 20), mat('#d93838', 0.7));
    sash.position.y = base.torsoY - 0.14;
    base.bodyGroup.add(trim, sash);
    [base.leftArm, base.rightArm].forEach((arm) => {
      const wb = new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.073, 0.06, 12), mat('#d93838', 0.65));
      wb.position.y = -0.22;
      arm.add(wb);
    });
  } else if (id === 'chef_barista') {
    base = createBaseBody({ torsoColor: '#5c8563', pantsColor: '#3d3530', shoeColor: '#4a3525', skinColor: '#f4cba8' });
    head = createExpressiveHead({ skinColor: '#f4cba8', eyebrowColor: '#5c3c28' });
    head.position.y = base.neckY + 0.34;

    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.385, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.6),
      mat('#5c3c28', 0.75)
    );
    hair.position.set(0, 0.02, -0.02);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.45),
      mat('#4a3222', 0.8)
    );
    cap.position.y = 0.09;
    const brim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.3, 0.03, 16, 1, false, -Math.PI * 0.4, Math.PI * 0.8),
      mat('#3a2518', 0.8)
    );
    brim.position.set(0, 0.21, 0.19);
    brim.rotation.x = 0.12;
    head.add(hair, cap, brim, createGlasses({ type: 'round', color: '#2b221e' }));

    const apron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.305, 0.46, 18, 1, false, -Math.PI * 0.42, Math.PI * 0.84),
      mat('#7c4d32', 0.75)
    );
    apron.position.y = base.torsoY - 0.05;
    base.bodyGroup.add(apron);
    [-0.38, 0.38].forEach((rz) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.42, 0.03), mat('#593520', 0.75));
      strap.position.set(0, base.torsoY + 0.06, -0.255);
      strap.rotation.z = rz;
      base.bodyGroup.add(strap);
    });
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.04), mat('#613922', 0.75));
    pocket.position.set(0, base.torsoY - 0.11, 0.295);
    const spoonHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.16, 8), mat('#deb27c', 0.6));
    spoonHandle.position.set(-0.04, base.torsoY - 0.03, 0.305);
    spoonHandle.rotation.z = 0.2;
    const spoonBowl = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), mat('#deb27c', 0.6));
    spoonBowl.scale.set(0.8, 1.2, 0.45);
    spoonBowl.position.set(-0.06, base.torsoY + 0.05, 0.305);
    base.bodyGroup.add(pocket, spoonHandle, spoonBowl);
  }

  // ====== 5 HD CUSTOMER MODELS ======
  else if (id === 'cust_office') {
    base = createBaseBody({ torsoColor: '#24354f', pantsColor: '#1d2738', shoeColor: '#1a1817' });
    head = createExpressiveHead({ skinColor: '#f8cfa9', eyebrowColor: '#2b221e' });
    head.position.y = base.neckY + 0.34;

    const hairMat = mat('#2b221e', 0.45);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.38, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hair.position.set(0, 0.03, -0.015);
    const swoop = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), hairMat);
    swoop.scale.set(1.3, 0.6, 0.9);
    swoop.position.set(0.12, 0.31, 0.14);
    swoop.rotation.z = -0.25;
    head.add(hair, swoop, createGlasses({ type: 'square', color: '#222222' }));

    const shirtV = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 4), mat('#f8f5f0', 0.6));
    shirtV.rotation.x = Math.PI;
    shirtV.position.set(0, base.torsoY + 0.16, 0.22);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.26, 0.03), mat('#c93232', 0.5));
    tie.position.set(0, base.torsoY + 0.09, 0.26);
    base.bodyGroup.add(shirtV, tie);

    const briefcase = new THREE.Group();
    const caseBody = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.32), mat('#5c3a21', 0.55));
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 12, Math.PI), mat('#3a2312', 0.5));
    handle.position.y = 0.12;
    handle.rotation.y = Math.PI / 2;
    briefcase.add(caseBody, handle);
    briefcase.position.set(0.05, -0.42, 0);
    base.rightArm.add(briefcase);
  } else if (id === 'cust_student') {
    base = createBaseBody({ torsoColor: '#e5a324', pantsColor: '#3b587c', shoeColor: '#f3eee8', skinColor: '#f9d4b4' });
    head = createExpressiveHead({ skinColor: '#f9d4b4', eyebrowColor: '#4f3524', freckles: true });
    head.position.y = base.neckY + 0.34;

    const hairMat = mat('#4f3524', 0.75);
    const hairMain = new THREE.Mesh(new THREE.SphereGeometry(0.39, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hairMain.position.set(0, 0.02, -0.02);
    head.add(hairMain);
    [-0.14, 0, 0.14].forEach((x, i) => {
      const bang = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), hairMat);
      bang.scale.set(0.9, 1.15, 0.65);
      bang.position.set(x, 0.23 - (i === 1 ? 0.02 : 0), 0.29);
      head.add(bang);
    });

    const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.024, 8, 22), mat('#2c2c2c', 0.35));
    hpBand.rotation.x = Math.PI / 2;
    hpBand.position.y = base.neckY - 0.02;
    [-0.19, 0.19].forEach((x) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 14), mat('#e04f3e', 0.35));
      cup.rotation.z = Math.PI / 2;
      cup.position.set(x, base.neckY - 0.03, 0.12);
      base.bodyGroup.add(cup);
    });
    [-0.06, 0.06].forEach((x) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.18, 8), mat('#fff6e5', 0.7));
      cord.position.set(x, base.torsoY + 0.14, 0.255);
      base.bodyGroup.add(cord);
    });
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), mat('#cc8e1c', 0.75));
    hood.scale.set(1.2, 0.7, 0.8);
    hood.position.set(0, base.neckY - 0.06, -0.22);
    const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.18), mat('#3a506b', 0.7));
    backpack.position.set(0, base.torsoY - 0.02, -0.32);
    base.bodyGroup.add(hpBand, hood, backpack);
  } else if (id === 'cust_grandma') {
    base = createBaseBody({
      torsoColor: '#9e82c4',
      pantsColor: '#5e4c78',
      shoeColor: '#403452',
      torsoRadiusTop: 0.25,
      torsoRadiusBot: 0.33,
      torsoHeight: 0.48,
      legHeight: 0.19,
    });
    head = createExpressiveHead({
      skinColor: '#f7d4be',
      eyebrowColor: '#dcdce6',
      blushColor: '#f59bb2',
      blushOpacity: 0.52,
    });
    head.position.y = base.neckY + 0.33;

    const hairMat = mat('#e8e8f0', 0.75);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.385, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    hair.position.set(0, 0.02, -0.02);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), hairMat);
    bun.position.set(0, 0.16, -0.37);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), mat('#d46a8c', 0.35));
    pin.rotation.z = Math.PI / 2.4;
    pin.position.set(0, 0.18, -0.37);
    const grannyGlasses = createGlasses({ type: 'round', color: '#c9a24b', yOffset: 0.01, zOffset: 0.385 });
    grannyGlasses.scale.setScalar(0.85);
    head.add(hair, bun, pin, grannyGlasses);

    for (let i = 0; i < 11; i++) {
      const ang = -Math.PI * 0.4 + (i / 10) * Math.PI * 0.8;
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), mat('#fffaf5', 0.2, 0.1));
      pearl.position.set(Math.sin(ang) * 0.24, base.neckY - 0.05, Math.cos(ang) * 0.24);
      base.bodyGroup.add(pearl);
    }
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.22), mat('#d48ca8', 0.6));
    bag.position.set(-0.04, -0.38, 0.02);
    base.leftArm.add(bag);
  } else if (id === 'cust_critic') {
    base = createBaseBody({ torsoColor: '#5e212e', pantsColor: '#241c1f', shoeColor: '#1a1416', torsoHeight: 0.62 });
    head = createExpressiveHead({
      skinColor: '#f2c8a8',
      eyebrowColor: '#362825',
      skepticalBrow: true,
      blushOpacity: 0.25,
    });
    head.position.y = base.neckY + 0.34;

    const beardMat = mat('#362825', 0.7);
    const goatee = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 10), beardMat);
    goatee.rotation.x = Math.PI;
    goatee.position.set(0, -0.22, 0.32);
    const thinStache = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.14, 6, 10), beardMat);
    thinStache.rotation.z = Math.PI / 2;
    thinStache.position.set(0, -0.075, 0.365);
    const monocleRim = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 22), mat('#e0b341', 0.2, 0.85));
    monocleRim.position.set(0.13, 0.045, 0.375);

    const beret = new THREE.Group();
    beret.position.set(-0.04, 0.34, 0);
    beret.rotation.z = 0.2;
    const bTop = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 14), mat('#7a1c32', 0.7));
    bTop.scale.set(1.12, 0.42, 1.12);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.08, 8), mat('#7a1c32', 0.7));
    stem.position.y = 0.16;
    beret.add(bTop, stem);
    head.add(goatee, thinStache, monocleRim, beret);

    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.052, 10, 22), mat('#d9c2a3', 0.75));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = base.neckY - 0.02;
    const scarfDrop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.04), mat('#d9c2a3', 0.75));
    scarfDrop.position.set(-0.09, base.neckY - 0.18, 0.24);
    const notebook = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.03), mat('#2b2625', 0.6));
    notebook.position.set(0.02, -0.32, 0.09);
    notebook.rotation.x = -0.5;
    base.leftArm.add(notebook);
    base.bodyGroup.add(scarf, scarfDrop);
  } else if (id === 'chef_hebat') {
    const matGold = mat('#e6b85c', 0.22, 0.85);
    base = createBaseBody({ torsoColor: '#F07B7B', pantsColor: '#3a3438' });
    head = createExpressiveHead({ skinColor: '#ffdbbe', eyebrowColor: '#5c3b28', eyelashes: true });
    head.position.y = base.neckY + 0.34;
    const hMat = mat('#6b422a', 0.7);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.375, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.58), hMat));
    [-0.12, 0.02, 0.14].forEach((x) => {
      const bang = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), hMat);
      bang.position.set(x, 0.22, 0.28);
      head.add(bang);
    });
    const hat = new THREE.Group();
    hat.position.y = 0.28;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.33, 0.24, 24), mat('#ffffff', 0.48));
    band.position.y = 0.11;
    hat.add(band);
    const topPuff = new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 16), mat('#ffffff', 0.45));
    topPuff.position.y = 0.35;
    hat.add(topPuff);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), mat('#ffffff', 0.45));
      p.position.set(Math.cos(a) * 0.21, 0.31, Math.sin(a) * 0.21);
      hat.add(p);
    }
    head.add(hat);
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.045, 12, 24), mat('#d63636', 0.6));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = base.neckY - 0.02;
    base.bodyGroup.add(scarf);
    for (let r = 0; r < 3; r++) {
      [-0.075, 0.075].forEach((x) => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), matGold);
        btn.position.set(x, base.torsoY + 0.12 - r * 0.1, 0.25 + r * 0.01);
        base.bodyGroup.add(btn);
      });
    }
    const ladle = new THREE.Group();
    const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 10), mat('#c98e54', 0.6));
    lh.position.y = 0.14;
    const lb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), mat('#c98e54', 0.6));
    lb.scale.set(1, 0.6, 1);
    lb.position.y = 0.35;
    ladle.add(lh, lb);
    ladle.position.set(0.03, -0.28, 0.08);
    ladle.rotation.x = 0.7;
    base.rightArm.add(ladle);
  } else if (id === 'chef_partner') {
    base = createBaseBody({ torsoColor: '#5B9BD5', pantsColor: '#2d3b4e' });
    head = createExpressiveHead({ skinColor: '#ffdfc2', eyebrowColor: '#2e2522' });
    head.position.y = base.neckY + 0.34;
    const hMat = mat('#2e2522', 0.65);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.37, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.54), hMat));
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), hMat);
    tuft.scale.set(1.2, 0.75, 1);
    tuft.position.set(0.04, 0.26, 0.3);
    head.add(tuft);
    const hat = new THREE.Group();
    hat.position.set(-0.05, 0.31, -0.02);
    hat.rotation.z = 0.22;
    hat.add(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.18, 22), mat('#ffffff', 0.5)));
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.29, 18, 16), mat('#ffffff', 0.45));
    puff.scale.set(1.05, 0.78, 1.05);
    puff.position.y = 0.2;
    hat.add(puff);
    head.add(hat);
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.42, 20, 1, false, -Math.PI * 0.42, Math.PI * 0.84), mat('#ffffff', 0.55));
    apron.position.y = base.torsoY - 0.08;
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.04), mat('#e8eef5', 0.6));
    pocket.position.set(0, base.torsoY - 0.14, 0.295);
    base.bodyGroup.add(apron, pocket);
    const whisk = new THREE.Group();
    const metalM = mat('#d4dce3', 0.2, 0.85);
    whisk.add(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 10), metalM));
    for (let i = 0; i < 3; i++) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.008, 6, 16), metalM);
      loop.scale.set(0.75, 1.4, 1);
      loop.position.y = 0.18;
      loop.rotation.y = (i / 3) * Math.PI;
      whisk.add(loop);
    }
    whisk.position.set(0.02, -0.28, 0.1);
    whisk.rotation.x = 0.8;
    base.rightArm.add(whisk);
  } else if (id === 'chef_nusantara') {
    const matGold = mat('#e6b85c', 0.22, 0.85);
    base = createBaseBody({ torsoColor: '#2E7D5B', pantsColor: '#2b241f', skinColor: '#d99e73' });
    head = createExpressiveHead({ skinColor: '#d99e73', eyebrowColor: '#241a15', eyebrowThickness: 1.25, blushColor: '#d96b59' });
    head.position.y = base.neckY + 0.34;
    const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.14, 6, 10), mat('#241a15', 0.7));
    stache.rotation.z = Math.PI / 2;
    stache.position.set(0, -0.072, 0.36);
    head.add(stache);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.372, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.52), mat('#241a15', 0.7)));
    const bandana = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 12, 28), mat('#c85a32', 0.6));
    bandana.rotation.x = Math.PI / 2;
    bandana.position.y = 0.2;
    const goldTrim = new THREE.Mesh(new THREE.TorusGeometry(0.368, 0.015, 8, 28), matGold);
    goldTrim.rotation.x = Math.PI / 2;
    goldTrim.position.y = 0.2;
    head.add(bandana, goldTrim);
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.3, 0.4, 20, 1, false, -Math.PI * 0.4, Math.PI * 0.8), mat('#f5e8d0', 0.68));
    apron.position.y = base.torsoY - 0.09;
    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.278, 0.285, 0.07, 24), matGold);
    sash.position.y = base.torsoY + 0.08;
    base.bodyGroup.add(apron, sash);
    const spat = new THREE.Group();
    spat.add(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8), matGold));
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.015), matGold);
    blade.position.y = 0.21;
    spat.add(blade);
    spat.position.set(0.02, -0.28, 0.1);
    spat.rotation.x = 0.75;
    base.rightArm.add(spat);
  } else if (id === 'chef_kenji') {
    base = createBaseBody({ torsoColor: '#2B3A67', pantsColor: '#1d2233', skinColor: '#fce0c5' });
    head = createExpressiveHead({ skinColor: '#fce0c5', eyebrowColor: '#1b1a1c', eyebrowThickness: 1.3 });
    head.position.y = base.neckY + 0.34;
    const hMat = mat('#1b1a1c', 0.6);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.375, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), hMat));
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), hMat);
    bun.position.set(0, 0.18, -0.37);
    head.add(bun);
    const hachi = new THREE.Mesh(new THREE.TorusGeometry(0.362, 0.038, 10, 28), mat('#ffffff', 0.55));
    hachi.rotation.x = Math.PI / 2;
    hachi.position.y = 0.2;
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), mat('#d93838', 0.5));
    knot.position.set(0.36, 0.2, 0.06);
    head.add(hachi, knot);
    const obi = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.29, 0.11, 24), mat('#f2e6cf', 0.65));
    obi.position.y = base.torsoY - 0.1;
    base.bodyGroup.add(obi);
    const knife = new THREE.Group();
    const kh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), mat('#c99a62', 0.6));
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.26, 0.012), mat('#e0e6eb', 0.15, 0.9));
    kb.position.y = 0.19;
    knife.add(kh, kb);
    knife.position.set(0.02, -0.28, 0.1);
    knife.rotation.x = 0.85;
    base.rightArm.add(knife);
  } else if (id === 'chef_luna') {
    base = createBaseBody({ torsoColor: '#f7ebd9', pantsColor: '#4c3f59' });
    head = createExpressiveHead({ skinColor: '#ffe2cc', eyeScale: 1.12, eyebrowColor: '#7a523c', eyelashes: true, blushColor: '#ff7da8' });
    head.position.y = base.neckY + 0.34;
    const hMat = mat('#8c5d42', 0.68);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.382, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.64), hMat));
    [-0.32, 0.32].forEach((x) => {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), hMat);
      bun.position.set(x, 0.16, -0.14);
      head.add(bun);
    });
    const beret = new THREE.Group();
    beret.position.set(0.05, 0.33, 0);
    beret.rotation.z = -0.24;
    const bt = new THREE.Mesh(new THREE.SphereGeometry(0.34, 22, 16), mat('#7a284b', 0.62));
    bt.scale.set(1.12, 0.44, 1.12);
    beret.add(bt);
    head.add(beret);
    head.add(createGlasses({ type: 'round', color: '#c9a050' }));
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.44, 20, 1, false, -Math.PI * 0.42, Math.PI * 0.84), mat('#9B7EDE', 0.62));
    apron.position.y = base.torsoY - 0.07;
    base.bodyGroup.add(apron);
    const pin = new THREE.Group();
    pin.add(
      new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.28, 14), mat('#d9a46c', 0.58)),
      new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.44, 10), mat('#b37c46', 0.6))
    );
    pin.rotation.z = Math.PI / 2;
    pin.position.set(0.02, -0.29, 0.1);
    base.rightArm.add(pin);
  } else if (id === 'chef_bima') {
    const matGold = mat('#e6b85c', 0.22, 0.85);
    base = createBaseBody({ torsoColor: '#363638', pantsColor: '#242426', skinColor: '#e6b28a' });
    head = createExpressiveHead({ skinColor: '#e6b28a', eyebrowColor: '#2b221e', eyebrowThickness: 1.4 });
    head.position.y = base.neckY + 0.34;
    const beard = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), mat('#2b221e', 0.75));
    beard.scale.set(1.1, 0.55, 0.7);
    beard.position.set(0, -0.25, 0.26);
    head.add(beard);
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.382, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48), mat('#333336', 0.65));
    crown.position.y = 0.05;
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.032, 18, 1, false, Math.PI * 0.6, Math.PI * 0.8), mat('#E86A33', 0.55));
    visor.position.set(0, 0.14, -0.22);
    visor.rotation.x = -0.15;
    head.add(crown, visor);
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.45, 20, 1, false, -Math.PI * 0.42, Math.PI * 0.84), mat('#593620', 0.65));
    apron.position.y = base.torsoY - 0.06;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.03), matGold);
    buckle.position.set(0, base.torsoY + 0.1, 0.27);
    base.bodyGroup.add(apron, buckle);
    const tongs = new THREE.Group();
    const tMat = mat('#cfd8de', 0.2, 0.88);
    [-0.025, 0.025].forEach((x, i) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.32, 0.022), tMat);
      arm.position.set(x, 0.14, 0);
      arm.rotation.z = i === 0 ? 0.1 : -0.1;
      tongs.add(arm);
    });
    tongs.position.set(0.02, -0.28, 0.1);
    tongs.rotation.x = 0.8;
    base.rightArm.add(tongs);
  } else if (id === 'cust_budi') {
    base = createBaseBody({ torsoColor: '#34495E', sleeveColor: '#ffffff', pantsColor: '#232f3d' });
    head = createExpressiveHead({ skinColor: '#ffdbbe', eyebrowColor: '#26201d' });
    head.position.y = base.neckY + 0.34;
    const hMat = mat('#26201d', 0.45);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.378, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.55), hMat));
    const swoop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), hMat);
    swoop.scale.set(1.3, 0.55, 0.9);
    swoop.position.set(0.1, 0.3, 0.15);
    swoop.rotation.z = -0.25;
    head.add(swoop, createGlasses({ type: 'square', color: '#222222' }));
    const shirt = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.24, 4), mat('#ffffff', 0.55));
    shirt.rotation.x = Math.PI;
    shirt.position.set(0, base.torsoY + 0.16, 0.22);
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.26, 0.03), mat('#d43737', 0.5));
    tie.position.set(0, base.torsoY + 0.08, 0.26);
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.32), mat('#5c3b22', 0.55));
    bag.position.set(0.04, -0.4, 0);
    base.bodyGroup.add(shirt, tie);
    base.rightArm.add(bag);
  } else if (id === 'cust_sinta') {
    base = createBaseBody({ torsoColor: '#48B2A0', pantsColor: '#f7ebd9', shoeColor: '#b57b5b' });
    head = createExpressiveHead({ skinColor: '#ffe0c8', eyeScale: 1.12, eyebrowColor: '#7a4d32', eyelashes: true, blushColor: '#ff8a9b' });
    head.position.y = base.neckY + 0.34;
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.388, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.66), mat('#8c5535', 0.65)));
    const hat = new THREE.Group();
    hat.position.set(-0.04, 0.33, 0);
    hat.rotation.z = 0.2;
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.35, 22, 16), mat('#f7bfa8', 0.62));
    top.scale.set(1.12, 0.42, 1.12);
    const ribbon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), mat('#e86868', 0.5));
    ribbon.position.set(0.28, 0.02, 0.12);
    hat.add(top, ribbon);
    head.add(hat);
    [-0.36, 0.36].forEach((x) => {
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), mat('#fffaf5', 0.15, 0.1));
      pearl.position.set(x, -0.09, 0.02);
      head.add(pearl);
    });
    const dress = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.48, 0.06), mat('#fff5e6', 0.65));
    dress.position.set(0, base.torsoY, 0.24);
    const sling = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.18), mat('#e89a78', 0.55));
    sling.position.set(-0.28, base.torsoY - 0.14, 0.06);
    base.bodyGroup.add(dress, sling);
  } else if (id === 'cust_raka') {
    base = createBaseBody({ torsoColor: '#F2B705', pantsColor: '#3b5978', shoeColor: '#e04f3e' });
    head = createExpressiveHead({ skinColor: '#ffdfc4', eyeScale: 1.14, eyebrowColor: '#4a3224' });
    head.position.y = base.neckY + 0.34;
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.382, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48), mat('#e64539', 0.58));
    crown.position.y = 0.05;
    const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.032, 18, 1, false, -Math.PI * 0.4, Math.PI * 0.8), mat('#F2B705', 0.55));
    visor.position.set(0, 0.14, 0.22);
    visor.rotation.x = 0.14;
    head.add(crown, visor);
    [-0.06, 0.06].forEach((x) => {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.18, 8), mat('#ffffff', 0.6));
      cord.position.set(x, base.torsoY + 0.16, 0.25);
      base.bodyGroup.add(cord);
    });
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.18), mat('#3a506b', 0.68));
    pack.position.set(0, base.torsoY, -0.32);
    base.bodyGroup.add(pack);
  } else if (id === 'cust_ratna') {
    const matGold = mat('#e6b85c', 0.22, 0.85);
    base = createBaseBody({ torsoColor: '#A3496B', pantsColor: '#593345', shoeColor: '#3b242f' });
    head = createExpressiveHead({ skinColor: '#fce0cc', eyebrowColor: '#d9d9e3', blushColor: '#f58ca8', blushOpacity: 0.58 });
    head.position.y = base.neckY + 0.33;
    const hMat = mat('#e8e8f0', 0.68);
    head.add(new THREE.Mesh(new THREE.SphereGeometry(0.382, 22, 18, 0, Math.PI * 2, 0, Math.PI * 0.6), hMat));
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), hMat);
    bun.position.set(0, 0.18, -0.36);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 8), matGold);
    pin.rotation.z = Math.PI / 2.4;
    pin.position.set(0, 0.2, -0.36);
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), mat('#fffaf5', 0.15, 0.1));
    pearl.position.set(0.18, 0.27, -0.36);
    head.add(bun, pin, pearl);
    const gr = createGlasses({ type: 'round', color: '#d4af55', yOffset: 0.01, zOffset: 0.375 });
    gr.scale.setScalar(0.86);
    head.add(gr);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.042, 10, 24), mat('#ffffff', 0.7));
    collar.rotation.x = Math.PI / 2;
    collar.position.y = base.neckY - 0.02;
    base.bodyGroup.add(collar);
    baseScale = 0.92;
  } else {
    // cust_kid
    base = createBaseBody({
      torsoColor: '#f26b3a',
      pantsColor: '#3b6ea5',
      shoeColor: '#e04f3e',
      torsoRadiusTop: 0.2,
      torsoRadiusBot: 0.24,
      torsoHeight: 0.4,
      legHeight: 0.17,
    });
    head = createExpressiveHead({
      skinColor: '#fbd4b6',
      eyeScale: 1.28,
      blushColor: '#ff6f6f',
      blushOpacity: 0.65,
      noseScale: 0.8,
    });
    head.position.y = base.neckY + 0.33;

    const capCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.385, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.48),
      mat('#2589cc', 0.6)
    );
    capCrown.position.y = 0.05;
    const capVisor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.3, 0.03, 16, 1, false, Math.PI * 0.6, Math.PI * 0.8),
      mat('#f2c94c', 0.6)
    );
    capVisor.position.set(0, 0.13, -0.22);
    capVisor.rotation.x = -0.15;
    head.add(capCrown, capVisor);

    const overall = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.255, 0.26, 18), mat('#3b6ea5', 0.75));
    overall.position.y = base.torsoY - 0.08;
    base.bodyGroup.add(overall);
    [-0.09, 0.09].forEach((x) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.22, 0.04), mat('#3b6ea5', 0.75));
      strap.position.set(x, base.torsoY + 0.09, 0.2);
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), mat('#f2c94c', 0.4));
      btn.position.set(x, base.torsoY + 0.04, 0.235);
      base.bodyGroup.add(strap, btn);
    });
    baseScale = 0.84;
  }

  root.add(base.bodyGroup, head);
  enableShadow(root);

  root.userData.faceRig = head.userData.faceRig;
  root.userData.baseScale = baseScale;
  root.userData.animRig = {
    head,
    body: base.bodyGroup,
    leftArm: base.leftArm,
    rightArm: base.rightArm,
    leftLeg: base.leftLeg,
    rightLeg: base.rightLeg,
    baseHeadY: head.position.y,
    holdY: base.torsoY + 0.08,
    blinkTimer: Math.random() * 2.5 + 1.5,
    isBlinking: false,
  };

  applyExpression(root, 'happy');
  return root;
}
