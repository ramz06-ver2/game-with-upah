// Entry point for Bistro Chaos 3D
import './ui/styles.css';
import * as THREE from 'three';
import { LEVEL_DEFS, LEVEL_MAP, TILE_TYPE, parseLevelGrid } from '../shared/levels.js';
import {
  DASH_COOLDOWN,
  DASH_DURATION,
  findTargetTileIndex,
  separateChefFromOthers,
  stepChefMotion,
} from '../shared/kitchenSim.js';
import { INGREDIENTS } from '../shared/recipes.js';
import { KitchenPipeline } from './render/pipeline.js';
import { makeStudioEnv } from './render/textures.js';
import { buildKitchenDiorama } from './render/kitchenMesh.js';
import { loadKitchenAssets, onKitchenAssetsReady } from './render/assets.js';
import { createChefMesh } from './render/chefMesh.js';
import { CHEF_IDS } from './render/characters.js';
import { createCustomerQueue } from './render/customerMesh.js';
import { getCustomerForOrder, getMoodFromRatio } from './ui/customers.js';
import { createItemMesh, getItemVisualKey } from './render/foodMesh.js';
import { createFxSystem } from './render/fx.js';
import { createAudioSystem } from './audio/sound.js';
import { createControls } from './input/controls.js';
import { createClientNet } from './net/clientNet.js';
import { createHud } from './ui/hud.js';

const canvas = document.getElementById('game-canvas');
const uiRoot = document.getElementById('ui-root');

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
});
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

let qualityMode = localStorage.getItem('bistro_quality') === 'lite' ? 'lite' : 'hd';
let hasDualServing = false;
const getDpr = () => Math.min(window.devicePixelRatio || 1, qualityMode === 'lite' ? 1.0 : 2.0);
const getSize = () => [
  Math.max(640, Math.round(window.innerWidth * getDpr())),
  Math.max(360, Math.round(window.innerHeight * getDpr())),
];

const [initW, initH] = getSize();
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.setPixelRatio(getDpr());

const pipeline = new KitchenPipeline(renderer, initW, initH);
const scene = new THREE.Scene();
scene.environment = makeStudioEnv(renderer);
scene.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.5, 95);
const baseCamPos = new THREE.Vector3(0, 18.8, 17.0);
const baseCamLook = new THREE.Vector3(0, 0.3, 0.25);
camera.position.copy(baseCamPos);
camera.lookAt(baseCamLook);

function updateCameraFraming() {
  if (!parsedGrid) return;
  const aspect = Math.max(0.75, window.innerWidth / Math.max(1, window.innerHeight));
  // Expand width margin cleanly when stage has dual (left + right) serving windows with 3D customers
  const sideMargin = hasDualServing ? 7.6 : 5.2;
  const widthZoom = (parsedGrid.cols * 1.6 + sideMargin) / (aspect * 16.5);
  const heightZoom = (parsedGrid.rows * 1.6 + 4.0) / 14.2;
  const zoom = Math.max(1.0, widthZoom, heightZoom);
  const centerX = hasDualServing ? 0 : 0.55;
  baseCamPos.set(centerX, 17.8 * zoom, 15.8 * zoom);
  baseCamLook.set(centerX, 0.3, 0.25);
}

// Balanced, rich lighting rig (updated per stage theme)
const hemiLight = new THREE.HemisphereLight('#ffe8c4', '#4a2e1b', 0.42);
const sunLight = new THREE.DirectionalLight('#ffdfaa', 1.55);
sunLight.position.set(10, 19, 10);
sunLight.castShadow = true;
const initShadowRes = qualityMode === 'lite' ? 1024 : 2048;
sunLight.shadow.mapSize.set(initShadowRes, initShadowRes);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 48;
const sBound = 15;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
sunLight.shadow.bias = -0.0005;
sunLight.shadow.normalBias = 0.03;

const fillLight = new THREE.DirectionalLight('#6d94d6', 0.32);
fillLight.position.set(-12, 10, -8);

const rimLight = new THREE.DirectionalLight('#ffc98a', 0.28);
rimLight.position.set(0, 8, -14);

scene.add(hemiLight, sunLight, fillLight, rimLight);

// Audio, FX & 3D Customer Queue
const audio = createAudioSystem();
let fx = createFxSystem(scene);
const customerQueue = createCustomerQueue(scene);

// Active stage & dynamic entities
let currentLevelId = LEVEL_DEFS[0].id;
let currentDifficulty = localStorage.getItem('bistro_diff') === 'hard' ? 'hard' : 'normal';
let chosenChefStyle = localStorage.getItem('bistro_chef') || CHEF_IDS[0];
if (!CHEF_IDS.includes(chosenChefStyle)) chosenChefStyle = CHEF_IDS[0];
let parsedGrid = null;
let diorama = null;
const chefMeshes = new Map();
const chefDisplay = new Map(); // smooth 60fps display state for remote chefs
const chefPoseAt = new Map(); // per-chef timestamp of latest pose update
const chefPoseBuffers = new Map(); // chefId -> [{ t, x, z, vx, vz, rot, chopping, washing }] for 2-point interpolation
const chefRenderViews = new Map(); // reusable render view objects (zero per-frame spread)
const displayChefs = [];
const remoteForSep = [];
const localChopProgress = new Map(); // tileIdx -> { authVal, visVal } for 60fps Guest chop bar
const localWashProgress = new Map(); // tileIdx -> { authVal, visVal } for 60fps Guest wash bar
const powerUpMeshes = new Map(); // puId -> THREE.Group
const quickChatMap = new Map(); // chefId -> { text, expiresAt }
const angryPlayedOrders = new Set(); // orderId already played angry customer voice
let lastDangerTickAt = 0;
let predictedLocalChef = null; // 60fps Client-Side Prediction state for online Guest
let lastPoseSimTime = -1;
let lastDynamicSnapRef = null;
const floorItemMeshes = new Map();
const projectileMeshes = new Map();
let latestSnapshot = null;
let screenState = 'menu'; // 'menu' | 'lobby' | 'play' | 'gameover'
let camShake = 0;
let steamAccum = 0;
let smokeAccum = 0;

function loadStageScene(levelId, difficulty = currentDifficulty) {
  currentLevelId = LEVEL_MAP[levelId] ? levelId : LEVEL_DEFS[0].id;
  currentDifficulty = difficulty === 'hard' ? 'hard' : 'normal';
  const levelDef = LEVEL_MAP[currentLevelId];
  parsedGrid = parseLevelGrid(levelDef, currentDifficulty);

  if (diorama) scene.remove(diorama.group);
  for (const m of chefMeshes.values()) scene.remove(m.root);
  chefMeshes.clear();
  chefDisplay.clear();
  chefPoseAt.clear();
  chefPoseBuffers.clear();
  chefRenderViews.clear();
  localChopProgress.clear();
  localWashProgress.clear();
  angryPlayedOrders.clear();
  quickChatMap.clear();
  for (const g of powerUpMeshes.values()) scene.remove(g);
  powerUpMeshes.clear();
  predictedLocalChef = null;
  lastPoseSimTime = -1;
  lastDynamicSnapRef = null;
  for (const m of floorItemMeshes.values()) scene.remove(m.mesh);
  floorItemMeshes.clear();
  for (const m of projectileMeshes.values()) scene.remove(m.mesh);
  projectileMeshes.clear();

  // Rich background tone & distant subtle fog so the kitchen stays razor-sharp
  const th = levelDef.theme;
  scene.background = new THREE.Color(th.trimColor).multiplyScalar(0.5);
  scene.fog = new THREE.Fog(new THREE.Color(th.trimColor).multiplyScalar(0.5), 58, 115);
  hemiLight.color.set(th.hemiSky);
  hemiLight.groundColor.set(th.hemiGround);
  hemiLight.intensity = 0.42;
  sunLight.color.set(th.sunColor);
  sunLight.intensity = th.sunIntensity;
  fillLight.color.set(th.fillColor);
  fillLight.intensity = th.fillIntensity;

  // Anchor 3D customer queue outside ALL serving windows (supports single or dual left+right windows!)
  customerQueue.clear();
  const serveTiles = parsedGrid.tiles.filter((t) => t.type === TILE_TYPE.SERVING);
  hasDualServing = serveTiles.length > 1;
  if (serveTiles.length > 0) {
    customerQueue.setServingAnchors(
      serveTiles.map((st) => ({
        x: st.x,
        z: st.z,
        side: st.col === 0 ? -1 : 1,
      }))
    );
  }

  diorama = buildKitchenDiorama(levelDef, parsedGrid, qualityMode);
  scene.add(diorama.group);
  updateCameraFraming();

  // Place 4 HD preview chefs in menu backdrop (starting with player's chosen style!)
  const orderedStyles = [chosenChefStyle, ...CHEF_IDS.filter((id) => id !== chosenChefStyle)];
  const previewColors = ['#e06d44', '#ec4899', '#3b82f6', '#10b981'];
  levelDef.spawns.slice(0, 4).forEach((sp, idx) => {
    const cm = createChefMesh(previewColors[idx % 4], idx === 0, orderedStyles[idx % orderedStyles.length]);
    const wx = (sp.col - (parsedGrid.cols - 1) / 2) * 1.6;
    const wz = (sp.row - (parsedGrid.rows - 1) / 2) * 1.6;
    cm.root.position.set(wx, 0, wz);
    scene.add(cm.root);
    chefMeshes.set(`preview_${idx}`, cm);
  });
}

function clearPreviewChefs() {
  for (const [k, v] of chefMeshes.entries()) {
    if (k.startsWith('preview_')) {
      scene.remove(v.root);
      chefMeshes.delete(k);
    }
  }
}

loadStageScene(currentLevelId);

// Preload Blender-authored PBR assets in background and seamlessly upgrade diorama when ready
onKitchenAssetsReady(() => {
  if (!parsedGrid) return;
  if (screenState === 'menu') {
    loadStageScene(currentLevelId, currentDifficulty);
  } else {
    // Hot-swap diorama without disturbing active chefs, interpolation buffers, or timers
    const levelDef = LEVEL_MAP[currentLevelId];
    if (diorama) scene.remove(diorama.group);
    diorama = buildKitchenDiorama(levelDef, parsedGrid, qualityMode);
    scene.add(diorama.group);
    for (const m of floorItemMeshes.values()) scene.remove(m.mesh);
    floorItemMeshes.clear();
    for (const m of projectileMeshes.values()) scene.remove(m.mesh);
    projectileMeshes.clear();
    for (const cm of chefMeshes.values()) {
      if (cm.state) cm.state.heldKey = '__refresh__';
    }
  }
});
loadKitchenAssets();

function handleEvents(events) {
  for (const ev of events) {
    // Enrich customer-related events with deterministic gender/age voice profile
    if ((ev.type === 'serve_ok' || ev.type === 'order_expire') && ev.orderId != null) {
      ev.voice = getCustomerForOrder(ev.orderId).voice;
    }
    audio.playEvent(ev);
    if (ev.type === 'chop_hit') {
      const def = INGREDIENTS[ev.ingredient];
      fx.burstChop(ev.x, ev.z, def?.color || '#ef4444');
    } else if (ev.type === 'dash') {
      fx.burstDash(ev.x, ev.z);
    } else if (ev.type === 'serve_ok') {
      fx.burstServeConfetti(ev.x, ev.z);
      camShake = Math.max(camShake, 0.25);
      if (ev.orderId != null) {
        customerQueue.triggerServe(ev.orderId);
        angryPlayedOrders.delete(ev.orderId);
      }
      hud.showCustomerBurst(`❤️ ⭐ +${ev.total}`, '#fde047');
      hud.addPopup(ev.x, ev.z, `+${ev.total}${ev.tip > 0 ? ` (Tip +${ev.tip})` : ''}`, '#fde047');
    } else if (ev.type === 'serve_wrong') {
      camShake = Math.max(camShake, 0.35);
      hud.addPopup(ev.x, ev.z, `SALAH -${ev.penalty}`, '#fb7185');
    } else if (ev.type === 'order_expire') {
      if (ev.orderId != null) angryPlayedOrders.delete(ev.orderId);
      camShake = Math.max(camShake, 0.38);
      hud.showCustomerBurst(`💢 Kecewa -${ev.penalty}`, '#fb7185');
      hud.addPopup(0, -1.5, `TELAT -${ev.penalty}`, '#fb7185');
    } else if (ev.type === 'powerup_pickup') {
      const lbl =
        ev.kind === 'speed_boots'
          ? '⚡ SEPATU KILAT!'
          : ev.kind === 'time_freeze'
            ? '❄️ WAKTU BEKU 0,6s!'
            : '🔪 PISAU TAJAM!';
      const col = ev.kind === 'speed_boots' ? '#fde047' : ev.kind === 'time_freeze' ? '#bae6fd' : '#38bdf8';
      hud.addPopup(ev.x, ev.z, lbl, col);
    } else if (ev.type === 'social_grab') {
      fx.burstChop(ev.x, ev.z, '#fb923c');
    } else if (ev.type === 'social_shove') {
      fx.burstDash(ev.x, ev.z);
    } else if (ev.type === 'social_bonk') {
      camShake = Math.max(camShake, 0.22);
      fx.burstChop(ev.x, ev.z, '#fde047');
    } else if (ev.type === 'fire_start') {
      camShake = Math.max(camShake, 0.45);
      hud.addPopup(ev.x, ev.z, 'API! 🔥', '#fb923c');
    } else if (ev.type === 'fire_out') {
      hud.addPopup(ev.x, ev.z, 'PADAM! ✓', '#38bdf8');
    } else if (ev.type === 'game_over') {
      screenState = 'gameover';
      if (latestSnapshot) {
        latestSnapshot.gameOver = true;
        latestSnapshot.victory = Boolean(ev.victory);
        latestSnapshot.score = ev.score;
        latestSnapshot.stars = ev.stars;
        if (ev.servedCount != null) latestSnapshot.servedCount = ev.servedCount;
        if (ev.orderTarget != null) latestSnapshot.orderTarget = ev.orderTarget;
        hud.renderGameOver(latestSnapshot);
      }
    }
  }
}

function createPowerUpMesh(type) {
  const g = new THREE.Group();
  const isBoots = type === 'speed_boots';
  const isFreeze = type === 'time_freeze';
  const mainCol = isBoots ? '#facc15' : isFreeze ? '#67e8f9' : '#38bdf8';
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.56, 28),
    new THREE.MeshBasicMaterial({ color: mainCol, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  g.add(ring);

  const orb = new THREE.Group();
  orb.name = 'icon';
  orb.position.y = 0.72;
  if (isBoots) {
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.14, 0.22), new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.25, emissive: '#ca8a04', emissiveIntensity: 0.4 }));
    const ankle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.22), new THREE.MeshStandardMaterial({ color: '#fde047', roughness: 0.2, emissive: '#eab308', emissiveIntensity: 0.45 }));
    ankle.position.set(-0.1, 0.18, 0);
    orb.add(sole, ankle);
  } else if (isFreeze) {
    const crystalMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      roughness: 0.1,
      metalness: 0.35,
      emissive: '#06b6d4',
      emissiveIntensity: 0.65,
    });
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), crystalMat);
    const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.06), crystalMat);
    const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.62), crystalMat);
    orb.add(crystal, bar1, bar2);
  } else {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.24, 0.04), new THREE.MeshStandardMaterial({ color: '#e0f2fe', metalness: 0.9, roughness: 0.12, emissive: '#0284c7', emissiveIntensity: 0.45 }));
    blade.position.x = 0.1;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.26, 8), new THREE.MeshStandardMaterial({ color: '#0369a1', roughness: 0.4 }));
    handle.rotation.z = Math.PI / 2;
    handle.position.x = -0.22;
    orb.add(blade, handle);
  }
  g.add(orb);
  return g;
}

function pushPoseSample(chefId, c, nowMs) {
  let buf = chefPoseBuffers.get(chefId);
  if (!buf) {
    buf = [];
    chefPoseBuffers.set(chefId, buf);
  }
  const last = buf[buf.length - 1];
  if (last && nowMs - last.t < 4) {
    last.x = c.x;
    last.z = c.z;
    last.vx = c.vx || 0;
    last.vz = c.vz || 0;
    last.rot = c.rot || 0;
    last.chopping = Boolean(c.chopping);
    last.washing = Boolean(c.washing);
    return;
  }
  buf.push({
    t: nowMs,
    x: c.x,
    z: c.z,
    vx: c.vx || 0,
    vz: c.vz || 0,
    rot: c.rot || 0,
    chopping: Boolean(c.chopping),
    washing: Boolean(c.washing),
  });
  if (buf.length > 8) buf.shift();
}

function getAdaptiveInterpDelayMs() {
  const transport = net.getTransportLabel();
  const base = transport === 'Supabase WSS' ? 105 : 62;
  const ping = net.getPingMs() || 0;
  const jitter = net.getJitterMs?.() || 0;
  const extra = Math.min(75, jitter * 1.4 + Math.max(0, (ping - 40) * 0.25));
  return Math.max(55, Math.min(160, base + extra));
}

function samplePoseBuffer(chefId, renderTimeMs, fallback) {
  const buf = chefPoseBuffers.get(chefId);
  if (!buf || buf.length === 0) {
    return { x: fallback.x, z: fallback.z, rot: fallback.rot || 0 };
  }
  if (buf.length === 1 || renderTimeMs <= buf[0].t) {
    const s = buf[0];
    return { x: s.x, z: s.z, rot: s.rot };
  }
  // 2-Point Linear Interpolation between real received poses
  for (let i = buf.length - 2; i >= 0; i--) {
    const a = buf[i];
    const b = buf[i + 1];
    if (renderTimeMs >= a.t && renderTimeMs <= b.t) {
      const span = Math.max(1, b.t - a.t);
      const u = (renderTimeMs - a.t) / span;
      let diff = b.rot - a.rot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      return {
        x: a.x + (b.x - a.x) * u,
        z: a.z + (b.z - a.z) * u,
        rot: a.rot + diff * u,
      };
    }
  }
  // Mild bounded extrapolation (<= 120ms) if newest packet hasn't arrived yet
  const last = buf[buf.length - 1];
  const extSec = Math.min(0.12, Math.max(0, (renderTimeMs - last.t) / 1000));
  if (last.chopping || last.washing) {
    return { x: last.x, z: last.z, rot: last.rot };
  }
  return {
    x: last.x + last.vx * extSec,
    z: last.z + last.vz * extSec,
    rot: last.rot,
  };
}

function reconcileLocalChef(authChef, now = performance.now()) {
  if (!authChef) return;
  if (!predictedLocalChef || predictedLocalChef.id !== authChef.id) {
    predictedLocalChef = {
      id: authChef.id,
      x: authChef.x,
      z: authChef.z,
      vx: authChef.vx || 0,
      vz: authChef.vz || 0,
      rot: authChef.rot || 0,
      speed: authChef.speed || 0,
      dashTimer: authChef.dashTimer || 0,
      dashCooldown: authChef.dashCooldown || 0,
      dashDirX: Math.sin(authChef.rot || 0),
      dashDirZ: Math.cos(authChef.rot || 0),
      chopping: Boolean(authChef.chopping),
      washing: Boolean(authChef.washing),
      localChopLock: false,
      localChopTileIdx: -1,
      localChopLockAt: 0,
      localWashLock: false,
      localWashTileIdx: -1,
      localWashLockAt: 0,
      speedBoostTimer: authChef.speedBoostTimer || 0,
      sharpKnifeTimer: authChef.sharpKnifeTimer || 0,
      rootTimer: authChef.rootTimer || 0,
      stunTimer: authChef.stunTimer || 0,
      visualOffsetX: 0,
      visualOffsetZ: 0,
      idleDivergeSince: 0,
      input: { moveX: 0, moveZ: 0, workHold: false },
    };
    return;
  }

  // Sync buff & crowd-control timers from Host onto Guest prediction
  predictedLocalChef.speedBoostTimer = authChef.speedBoostTimer || 0;
  predictedLocalChef.sharpKnifeTimer = authChef.sharpKnifeTimer || 0;
  predictedLocalChef.rootTimer = authChef.rootTimer || 0;
  predictedLocalChef.stunTimer = authChef.stunTimer || 0;

  if (authChef.chopping || authChef.washing) {
    const isChop = Boolean(authChef.chopping);
    const wasLocked = isChop
      ? predictedLocalChef.chopping && !predictedLocalChef.localChopLock
      : predictedLocalChef.washing && !predictedLocalChef.localWashLock;
    predictedLocalChef.localChopLock = false;
    predictedLocalChef.localChopTileIdx = -1;
    predictedLocalChef.localWashLock = false;
    predictedLocalChef.localWashTileIdx = -1;
    predictedLocalChef.chopping = isChop;
    predictedLocalChef.washing = !isChop;
    predictedLocalChef.vx = 0;
    predictedLocalChef.vz = 0;
    predictedLocalChef.speed = 0;
    predictedLocalChef.dashTimer = 0;
    predictedLocalChef.rot = authChef.rot;
    predictedLocalChef.idleDivergeSince = 0;

    // Lock position ONCE on chop/wash entry (or if clearly off) using decaying visualOffset instead of repeated sliding
    const gap = Math.hypot(authChef.x - predictedLocalChef.x, authChef.z - predictedLocalChef.z);
    if (!wasLocked || gap > 0.35) {
      const oldVisX = predictedLocalChef.x + predictedLocalChef.visualOffsetX;
      const oldVisZ = predictedLocalChef.z + predictedLocalChef.visualOffsetZ;
      predictedLocalChef.x = authChef.x;
      predictedLocalChef.z = authChef.z;
      const ox = oldVisX - authChef.x;
      const oz = oldVisZ - authChef.z;
      const oLen = Math.hypot(ox, oz);
      if (oLen > 0.5) {
        const s = 0.5 / oLen;
        predictedLocalChef.visualOffsetX = ox * s;
        predictedLocalChef.visualOffsetZ = oz * s;
      } else {
        predictedLocalChef.visualOffsetX = ox;
        predictedLocalChef.visualOffsetZ = oz;
      }
    }
    return;
  }

  // Host says not chopping/washing: honor local locks briefly until confirmed or 400ms safety timeout
  if (predictedLocalChef.localChopLock) {
    if (now - predictedLocalChef.localChopLockAt < 400) return;
    predictedLocalChef.localChopLock = false;
    predictedLocalChef.localChopTileIdx = -1;
  }
  if (predictedLocalChef.localWashLock) {
    if (now - predictedLocalChef.localWashLockAt < 400) return;
    predictedLocalChef.localWashLock = false;
    predictedLocalChef.localWashTileIdx = -1;
  }
  predictedLocalChef.chopping = false;
  predictedLocalChef.washing = false;

  // Latency-Weighted Reconciliation:
  // Normal open-floor motion stays client-authoritative (zero rubber-band).
  // When local player has HIGHER latency than a nearby partner or idle drift persists,
  // smoothly absorb correction via decaying visualOffset so lower-latency players stay undisturbed!
  const myLat = net.getPingMs() || authChef.latencyMs || 0;
  predictedLocalChef.latencyMs = myLat;

  let nearLowerLatencyPartner = false;
  if (latestSnapshot?.chefs) {
    for (let i = 0; i < latestSnapshot.chefs.length; i++) {
      const other = latestSnapshot.chefs[i];
      if (!other || other.id === authChef.id) continue;
      const otherLat = other.latencyMs || 0;
      const dist = Math.hypot(other.x - predictedLocalChef.x, other.z - predictedLocalChef.z);
      if (dist < 2.2 && myLat > otherLat + 25) {
        nearLowerLatencyPartner = true;
        break;
      }
    }
  }

  const err = Math.hypot(authChef.x - predictedLocalChef.x, authChef.z - predictedLocalChef.z);
  const idleWaitMs = myLat > 60 ? 350 : 500;
  if (err > 3.5) {
    predictedLocalChef.x = authChef.x;
    predictedLocalChef.z = authChef.z;
    predictedLocalChef.vx = authChef.vx || 0;
    predictedLocalChef.vz = authChef.vz || 0;
    predictedLocalChef.visualOffsetX = 0;
    predictedLocalChef.visualOffsetZ = 0;
    predictedLocalChef.idleDivergeSince = 0;
  } else if (nearLowerLatencyPartner && err > 0.32) {
    const dx = (authChef.x - predictedLocalChef.x) * 0.25;
    const dz = (authChef.z - predictedLocalChef.z) * 0.25;
    predictedLocalChef.x += dx;
    predictedLocalChef.z += dz;
    predictedLocalChef.visualOffsetX -= dx;
    predictedLocalChef.visualOffsetZ -= dz;
  } else if (err > 0.35 && (predictedLocalChef.speed || 0) < 0.08) {
    if (!predictedLocalChef.idleDivergeSince) {
      predictedLocalChef.idleDivergeSince = now;
    } else if (now - predictedLocalChef.idleDivergeSince > idleWaitMs) {
      const dx = (authChef.x - predictedLocalChef.x) * 0.35;
      const dz = (authChef.z - predictedLocalChef.z) * 0.35;
      predictedLocalChef.x += dx;
      predictedLocalChef.z += dz;
      predictedLocalChef.visualOffsetX -= dx;
      predictedLocalChef.visualOffsetZ -= dz;
      predictedLocalChef.idleDivergeSince = now - (idleWaitMs - 150);
    }
  } else {
    predictedLocalChef.idleDivergeSince = 0;
  }
}

function rebaseGuestWorkProgress(snap) {
  if (!snap?.tiles) {
    localChopProgress.clear();
    localWashProgress.clear();
    return;
  }
  const activeChop = new Set();
  const activeWash = new Set();
  for (let i = 0; i < snap.tiles.length; i++) {
    const dt = snap.tiles[i];
    const item = dt.item;
    if (item && item.kind === 'ingredient' && item.state === 'raw' && item.chopProgress > 0 && item.chopProgress < 1) {
      activeChop.add(dt.i);
      const prev = localChopProgress.get(dt.i);
      const authVal = item.chopProgress;
      if (!prev || prev.visVal - authVal > 0.35) {
        localChopProgress.set(dt.i, { authVal, visVal: authVal });
      } else {
        prev.authVal = authVal;
        if (authVal > prev.visVal) prev.visVal = authVal;
      }
    }
    if (item && item.kind === 'plate' && item.dirty && item.washProgress > 0 && item.washProgress < 1) {
      activeWash.add(dt.i);
      const prev = localWashProgress.get(dt.i);
      const authVal = item.washProgress;
      if (!prev || prev.visVal - authVal > 0.35) {
        localWashProgress.set(dt.i, { authVal, visVal: authVal });
      } else {
        prev.authVal = authVal;
        if (authVal > prev.visVal) prev.visVal = authVal;
      }
    }
  }
  for (const key of localChopProgress.keys()) {
    if (!activeChop.has(key)) localChopProgress.delete(key);
  }
  for (const key of localWashProgress.keys()) {
    if (!activeWash.has(key)) localWashProgress.delete(key);
  }
}

const net = createClientNet({
  onRoomUpdate(room, pid) {
    const nextDiff = room.difficulty === 'hard' ? 'hard' : 'normal';
    if (room.levelId !== currentLevelId || nextDiff !== currentDifficulty) {
      loadStageScene(room.levelId, nextDiff);
    }
    audio.unlock();
    audio.playUiSound?.('lobby_ready');
    screenState = 'lobby';
    hud.setScreen('lobby', {
      room,
      playerId: pid,
      mode: 'online',
      transport: net.getTransportLabel(),
      pingMs: net.getPingMs(),
    });
  },
  onGameStart(room, snapshot, pid, mode) {
    audio.unlock();
    audio.startMusic();
    audio.setPanic(false);
    const nextDiff = room.difficulty === 'hard' ? 'hard' : 'normal';
    loadStageScene(room.levelId, nextDiff);
    clearPreviewChefs();
    latestSnapshot = snapshot;
    const now = performance.now();
    lastPoseSimTime = typeof snapshot?.time === 'number' ? snapshot.time : -1;
    chefPoseAt.clear();
    for (const c of snapshot.chefs || []) chefPoseAt.set(c.id, now);
    predictedLocalChef = null;
    if (mode === 'online' && net.isGuestOnline()) {
      const me = snapshot.chefs.find((c) => c.id === pid);
      if (me) reconcileLocalChef(me, now);
    }
    screenState = 'play';
    hud.setScreen('play', {
      room,
      playerId: pid,
      mode,
      transport: net.getTransportLabel(),
      pingMs: net.getPingMs(),
    });
  },
  onReturnLobby(room, pid) {
    audio.stopMusic();
    screenState = 'lobby';
    loadStageScene(room.levelId, room.difficulty === 'hard' ? 'hard' : 'normal');
    hud.setScreen('lobby', {
      room,
      playerId: pid,
      mode: 'online',
      transport: net.getTransportLabel(),
      pingMs: net.getPingMs(),
    });
  },
  onQuickChat({ chefId, text }) {
    if (!chefId || !text) return;
    quickChatMap.set(chefId, { text, expiresAt: performance.now() + 3400 });
    audio.playUiSound?.('quick_chat');
  },
  onReturnMenu() {
    audio.stopMusic();
    screenState = 'menu';
    loadStageScene(currentLevelId);
    hud.setScreen('menu');
  },
  onPose(pose) {
    if (!latestSnapshot || !pose?.chefs) return;
    if (typeof pose.t === 'number') {
      // Drop out-of-order UDP pose packets while allowing new-match resets
      if (lastPoseSimTime >= 0 && pose.t < lastPoseSimTime && lastPoseSimTime - pose.t < 1.0) {
        return;
      }
      lastPoseSimTime = pose.t;
    }
    const now = performance.now();
    const myId = net.getPlayerId();
    const isGuest = net.isGuestOnline();
    for (const pc of pose.chefs) {
      const target = latestSnapshot.chefs.find((c) => c.id === pc.id);
      if (!target) continue;
      Object.assign(target, pc);
      chefPoseAt.set(pc.id, now);
      if (pc.id !== myId) pushPoseSample(pc.id, target, now);
      if (pc.id === myId && isGuest) {
        reconcileLocalChef(pc, now);
      }
    }
  },
  onSnapshot(snap) {
    const now = performance.now();
    const isGuest = net.isGuestOnline();
    const snapStaleVsPose =
      isGuest &&
      latestSnapshot &&
      snap.levelId === latestSnapshot.levelId &&
      typeof snap.time === 'number' &&
      lastPoseSimTime >= 0 &&
      snap.time < lastPoseSimTime &&
      lastPoseSimTime - snap.time < 1.5;

    if (snapStaleVsPose && snap.chefs) {
      // Preserve fresher pose motion fields so late 4 Hz reliable snapshots never pull remote chefs backward!
      for (const sc of snap.chefs) {
        const prev = latestSnapshot.chefs.find((c) => c.id === sc.id);
        if (!prev) continue;
        sc.x = prev.x;
        sc.z = prev.z;
        sc.vx = prev.vx;
        sc.vz = prev.vz;
        sc.rot = prev.rot;
        sc.speed = prev.speed;
        sc.dashTimer = prev.dashTimer;
        sc.chopping = prev.chopping;
        sc.washing = prev.washing;
        sc.spraying = prev.spraying;
        sc.targetTileIndex = prev.targetTileIndex;
        if (prev.actionAnim > sc.actionAnim) sc.actionAnim = prev.actionAnim;
        if (prev.throwAnim > sc.throwAnim) sc.throwAnim = prev.throwAnim;
      }
    } else if (snap.chefs) {
      if (typeof snap.time === 'number') lastPoseSimTime = snap.time;
      const myId = net.getPlayerId();
      for (const sc of snap.chefs) {
        chefPoseAt.set(sc.id, now);
        if (isGuest && sc.id !== myId) pushPoseSample(sc.id, sc, now);
      }
    }

    latestSnapshot = snap;
    if (isGuest) {
      rebaseGuestWorkProgress(snap);
      const myId = net.getPlayerId();
      const me = snap.chefs.find((c) => c.id === myId);
      if (me && (!snapStaleVsPose || !predictedLocalChef)) {
        reconcileLocalChef(me, now);
      }
    }
    if (snap.gameOver && screenState !== 'gameover') {
      screenState = 'gameover';
      hud.renderGameOver(snap);
    }
  },
  onTransportChange(label, ping) {
    hud.updateTransport?.(label, ping);
  },
  onEvents: handleEvents,
  onError(msg) {
    hud.setError(msg);
  },
});

const hud = createHud(uiRoot, {
  onPreviewLevel(levelId, difficulty) {
    loadStageScene(levelId, difficulty || currentDifficulty);
  },
  onSelectChef(chefStyleId) {
    chosenChefStyle = chefStyleId;
    if (screenState === 'menu') loadStageScene(currentLevelId, currentDifficulty);
  },
  async onCreateRoom(name, levelId, isTutorial = false, difficulty = 'normal') {
    audio.unlock();
    try {
      await net.createRoom(name, levelId, chosenChefStyle, isTutorial, difficulty);
    } catch (e) {
      hud.setError(e.message);
    }
  },
  async onJoinRoom(code, name) {
    audio.unlock();
    try {
      await net.joinRoom(code, name, chosenChefStyle);
    } catch (e) {
      hud.setError(e.message);
    }
  },
  onSelectLevel(levelId) {
    net.selectLevel(levelId);
  },
  onSetDifficulty(diff) {
    net.setDifficulty(diff);
  },
  onToggleReady() {
    net.toggleReady();
  },
  onToggleTutorial(flag) {
    net.setTutorial(flag);
  },
  onStartOnline() {
    net.startOnlineGame();
  },
  onStartSolo(levelId, name, isTutorial = false, difficulty = 'normal') {
    net.startSolo(levelId, name, chosenChefStyle, isTutorial, difficulty);
  },
  onRestart(levelId, isTutorial, difficulty) {
    net.restartGame(levelId, isTutorial, difficulty || currentDifficulty);
  },
  onEmote(emoteId) {
    if (screenState === 'play') {
      audio.unlock();
      net.sendEmote(emoteId);
    }
  },
  onSocialAction(kind) {
    if (screenState === 'play') {
      audio.unlock();
      net.sendSocialAction(kind);
    }
  },
  onQuickChat(text) {
    if (screenState === 'play') {
      audio.unlock();
      net.sendQuickChat(text);
    }
  },
  onReturnLobby() {
    net.returnLobby();
  },
  onLeave() {
    audio.stopMusic();
    net.leave();
    screenState = 'menu';
    loadStageScene(currentLevelId);
    hud.setScreen('menu');
  },
  onSwitchChef() {
    net.switchSoloChef();
  },
  onToggleQuality() {
    qualityMode = qualityMode === 'hd' ? 'lite' : 'hd';
    try {
      localStorage.setItem('bistro_quality', qualityMode);
    } catch {
      // ignore
    }
    const sRes = qualityMode === 'lite' ? 1024 : 2048;
    sunLight.shadow.mapSize.set(sRes, sRes);
    if (sunLight.shadow.map) {
      sunLight.shadow.map.dispose();
      sunLight.shadow.map = null;
    }
    // Rebuild outer environment to match HD vs Lite density cleanly
    if (parsedGrid) {
      const levelDef = LEVEL_MAP[currentLevelId];
      if (diorama) scene.remove(diorama.group);
      diorama = buildKitchenDiorama(levelDef, parsedGrid, qualityMode);
      scene.add(diorama.group);
    }
    handleResize();
    return qualityMode;
  },
  getQuality: () => qualityMode,
  onToggleMute: () => audio.toggleMute(),
  isMuted: () => audio.isMuted(),
});

hud.setScreen('menu');

const controls = createControls({
  onAction(action) {
    if (screenState === 'play') {
      audio.unlock();
      const isGuest = net.isGuestOnline();
      if (isGuest && predictedLocalChef) {
        // Instant local dash prediction for Guest (blocked while strictly locked chopping!)
        if (
          action === 'dash' &&
          !predictedLocalChef.chopping &&
          !predictedLocalChef.washing &&
          !predictedLocalChef.localChopLock &&
          !predictedLocalChef.localWashLock &&
          (predictedLocalChef.stunTimer || 0) <= 0 &&
          (predictedLocalChef.rootTimer || 0) <= 0 &&
          predictedLocalChef.dashCooldown <= 0
        ) {
          predictedLocalChef.dashTimer = DASH_DURATION;
          predictedLocalChef.dashCooldown = DASH_COOLDOWN;
          predictedLocalChef.dashDirX = Math.sin(predictedLocalChef.rot);
          predictedLocalChef.dashDirZ = Math.cos(predictedLocalChef.rot);
          fx.burstDash(predictedLocalChef.x, predictedLocalChef.z);
        } else if (
          action === 'work' &&
          !predictedLocalChef.chopping &&
          !predictedLocalChef.washing &&
          !predictedLocalChef.localChopLock &&
          !predictedLocalChef.localWashLock &&
          (predictedLocalChef.stunTimer || 0) <= 0 &&
          parsedGrid &&
          latestSnapshot
        ) {
          // Instant local chop-lock / wash-lock prediction so Guest stops immediately & faces tile without sliding!
          const myId = net.getPlayerId();
          const myChef = latestSnapshot.chefs.find((c) => c.id === myId);
          if (!myChef?.heldItem) {
            const targetIdx = findTargetTileIndex(
              predictedLocalChef,
              parsedGrid.tiles,
              parsedGrid.cols,
              parsedGrid.rows
            );
            const tile = targetIdx >= 0 ? parsedGrid.tiles[targetIdx] : null;
            if (tile && tile.type === TILE_TYPE.CHOPPING) {
              const dyn = latestSnapshot.tiles?.find((t) => t.i === targetIdx);
              const item = dyn?.item;
              if (item && item.kind === 'ingredient' && item.state === 'raw' && INGREDIENTS[item.type]?.choppable) {
                predictedLocalChef.localChopLock = true;
                predictedLocalChef.localChopTileIdx = targetIdx;
                predictedLocalChef.localChopLockAt = performance.now();
                predictedLocalChef.chopping = true;
                predictedLocalChef.vx = 0;
                predictedLocalChef.vz = 0;
                predictedLocalChef.speed = 0;
                predictedLocalChef.dashTimer = 0;
                predictedLocalChef.rot = Math.atan2(tile.x - predictedLocalChef.x, tile.z - predictedLocalChef.z);
              }
            } else if (tile && tile.type === TILE_TYPE.SINK) {
              const dyn = latestSnapshot.tiles?.find((t) => t.i === targetIdx);
              const item = dyn?.item;
              if (item && item.kind === 'plate' && item.dirty) {
                predictedLocalChef.localWashLock = true;
                predictedLocalChef.localWashTileIdx = targetIdx;
                predictedLocalChef.localWashLockAt = performance.now();
                predictedLocalChef.washing = true;
                predictedLocalChef.vx = 0;
                predictedLocalChef.vz = 0;
                predictedLocalChef.speed = 0;
                predictedLocalChef.dashTimer = 0;
                predictedLocalChef.rot = Math.atan2(tile.x - predictedLocalChef.x, tile.z - predictedLocalChef.z);
              }
            }
          }
        }
      }
      net.sendAction(action, isGuest ? predictedLocalChef : null);
    }
  },
  onEmote(emoteId) {
    if (screenState === 'play') {
      audio.unlock();
      net.sendEmote(emoteId);
    }
  },
  onSocialAction(kind) {
    if (screenState === 'play') {
      audio.unlock();
      net.sendSocialAction(kind);
    }
  },
  onToggleQuickChat() {
    if (screenState === 'play') hud.toggleQuickChat();
  },
  onSwitchChef() {
    if (screenState === 'play' && net.getMode() === 'solo') {
      net.switchSoloChef();
    }
  },
  onToggleMute() {
    audio.toggleMute();
  },
});

// Helper: project world point to screen pixels
const tmpV = new THREE.Vector3();
function projectToScreen(x, y, z) {
  tmpV.set(x, y, z).project(camera);
  if (tmpV.z > 1) return null;
  return {
    x: (tmpV.x * 0.5 + 0.5) * window.innerWidth,
    y: (0.5 - tmpV.y * 0.5) * window.innerHeight,
  };
}

function syncDynamicItems(snap) {
  // Floor items
  const liveFloorIds = new Set();
  for (const fi of snap.floorItems || []) {
    const id = fi.item.id;
    liveFloorIds.add(id);
    const key = getItemVisualKey(fi.item);
    let rec = floorItemMeshes.get(id);
    if (!rec || rec.key !== key) {
      if (rec) scene.remove(rec.mesh);
      const mesh = createItemMesh(fi.item, diorama.steelTex);
      if (mesh) {
        scene.add(mesh);
        rec = { key, mesh };
        floorItemMeshes.set(id, rec);
      }
    }
    if (rec) rec.mesh.position.set(fi.x, 0.04, fi.z);
  }
  for (const [id, rec] of floorItemMeshes.entries()) {
    if (!liveFloorIds.has(id)) {
      scene.remove(rec.mesh);
      floorItemMeshes.delete(id);
    }
  }

  // Thrown projectiles
  const liveProjIds = new Set();
  for (const p of snap.projectiles || []) {
    liveProjIds.add(p.id);
    let rec = projectileMeshes.get(p.id);
    if (!rec) {
      const mesh = createItemMesh(p.item, diorama.steelTex);
      if (mesh) {
        scene.add(mesh);
        rec = { mesh };
        projectileMeshes.set(p.id, rec);
      }
    }
    if (rec) {
      rec.mesh.position.set(p.x, p.y, p.z);
      rec.mesh.rotation.y += 0.25;
      rec.mesh.rotation.x += 0.14;
    }
  }
  for (const [id, rec] of projectileMeshes.entries()) {
    if (!liveProjIds.has(id)) {
      scene.remove(rec.mesh);
      projectileMeshes.delete(id);
    }
  }
}

// Resize handling
function handleResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  updateCameraFraming();
  const [w, h] = getSize();
  renderer.setPixelRatio(getDpr());
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  pipeline.resize(w, h);
}
window.addEventListener('resize', handleResize);

// Auto WebGL context recovery
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
});

// Check if pipeline HalfFloat depth AO is supported cleanly; gracefully fall back if needed
function checkPostSupport() {
  try {
    const gl = renderer.getContext();
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) {
      pipeline.usePost = false;
    }
  } catch {
    pipeline.usePost = false;
  }
}
checkPostSupport();

// Main loop (locked crisp HD resolution — no blurry downscale)
let lastTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  const elapsed = now / 1000;

  if (screenState === 'play') {
    const input = controls.read();
    const isGuest = net.isGuestOnline();
    if (net.getMode() === 'solo') {
      net.sendInput(input, now);
      net.stepSolo(dt, now);
    } else if (!isGuest) {
      net.sendInput(input, now);
      net.tickHost(now);
    } else {
      if (predictedLocalChef && parsedGrid) {
        // Expire unconfirmed local chop/wash locks after 400ms safety timeout
        if (predictedLocalChef.localChopLock && now - predictedLocalChef.localChopLockAt >= 400) {
          predictedLocalChef.localChopLock = false;
          predictedLocalChef.localChopTileIdx = -1;
          predictedLocalChef.chopping = false;
        }
        if (predictedLocalChef.localWashLock && now - predictedLocalChef.localWashLockAt >= 400) {
          predictedLocalChef.localWashLock = false;
          predictedLocalChef.localWashTileIdx = -1;
          predictedLocalChef.washing = false;
        }
        predictedLocalChef.speedBoostTimer = Math.max(0, (predictedLocalChef.speedBoostTimer || 0) - dt);
        predictedLocalChef.sharpKnifeTimer = Math.max(0, (predictedLocalChef.sharpKnifeTimer || 0) - dt);
        predictedLocalChef.rootTimer = Math.max(0, (predictedLocalChef.rootTimer || 0) - dt);
        predictedLocalChef.stunTimer = Math.max(0, (predictedLocalChef.stunTimer || 0) - dt);

        // Smoothly decay visualOffset toward 0
        const vDecay = Math.exp(-dt * 12);
        predictedLocalChef.visualOffsetX *= vDecay;
        predictedLocalChef.visualOffsetZ *= vDecay;
        if (Math.abs(predictedLocalChef.visualOffsetX) < 0.001) predictedLocalChef.visualOffsetX = 0;
        if (Math.abs(predictedLocalChef.visualOffsetZ) < 0.001) predictedLocalChef.visualOffsetZ = 0;

        // 60 FPS Client-Side Prediction (paused during Strict Chopping/Washing Lock, stun, or root!)
        if (
          !predictedLocalChef.chopping &&
          !predictedLocalChef.washing &&
          !predictedLocalChef.localChopLock &&
          !predictedLocalChef.localWashLock &&
          (predictedLocalChef.stunTimer || 0) <= 0 &&
          (predictedLocalChef.rootTimer || 0) <= 0
        ) {
          predictedLocalChef.input = input;
          stepChefMotion(predictedLocalChef, dt, parsedGrid.tiles, parsedGrid.cols, parsedGrid.rows);

          // Split 50/50 chef separation against other chefs' displayed positions
          remoteForSep.length = 0;
          if (latestSnapshot?.chefs) {
            const myId = net.getPlayerId();
            for (let i = 0; i < latestSnapshot.chefs.length; i++) {
              const oc = latestSnapshot.chefs[i];
              if (oc.id === myId) continue;
              const disp = chefDisplay.get(oc.id);
              remoteForSep.push(
                disp
                  ? { id: oc.id, x: disp.x, z: disp.z, chopping: oc.chopping, washing: oc.washing, latencyMs: oc.latencyMs || 0 }
                  : oc
              );
            }
          }
          if (remoteForSep.length > 0) {
            separateChefFromOthers(predictedLocalChef, remoteForSep, parsedGrid.tiles, parsedGrid.cols, parsedGrid.rows);
          }
        }
      }
      net.sendInput(input, now, predictedLocalChef);
    }
  }

  // Camera framing (gentle cinematic orbit on menu/lobby, stable high-angle diorama during play)
  if (screenState === 'menu' || screenState === 'lobby') {
    camera.position.set(
      Math.sin(elapsed * 0.22) * 3.8,
      15.0 + Math.sin(elapsed * 0.35) * 0.6,
      15.6 + Math.cos(elapsed * 0.22) * 1.4
    );
    camera.lookAt(0, 0.8, -0.4);
  } else {
    camShake = Math.max(0, camShake - dt * 1.8);
    const sx = camShake > 0 ? (Math.random() - 0.5) * camShake * 0.8 : 0;
    const sz = camShake > 0 ? (Math.random() - 0.5) * camShake * 0.8 : 0;
    camera.position.set(baseCamPos.x + sx, baseCamPos.y, baseCamPos.z + sz);
    camera.lookAt(baseCamLook);
  }

  let panicAmt = 0;
  if (latestSnapshot && (screenState === 'play' || screenState === 'gameover')) {
    const myId = net.getPlayerId();
    const isOnline = net.getMode() === 'online';
    const isGuest = net.isGuestOnline();
    const liveChefs = net.getLiveChefs();
    const sourceChefs = liveChefs || latestSnapshot.chefs;

    const myChef = sourceChefs.find((c) => c.id === myId);
    const targetIdx =
      isGuest && predictedLocalChef && parsedGrid
        ? predictedLocalChef.localChopLock && predictedLocalChef.localChopTileIdx >= 0
          ? predictedLocalChef.localChopTileIdx
          : findTargetTileIndex(predictedLocalChef, parsedGrid.tiles, parsedGrid.cols, parsedGrid.rows)
        : myChef
          ? myChef.targetTileIndex
          : -1;

    // Sync chef meshes: Live refs for Solo/Host, Client-Authoritative Prediction + VisualOffset for Guest,
    // and per-chef Dead Reckoning (clamped 0.18s) for remotes — zero per-frame object spread!
    const liveIds = new Set();
    const remoteBlend = 1 - Math.exp(-dt * 20);
    const hostGuestBlend = 1 - Math.exp(-dt * 24);
    displayChefs.length = 0;

    for (let idx = 0; idx < sourceChefs.length; idx++) {
      const c = sourceChefs[idx];
      liveIds.add(c.id);
      let cm = chefMeshes.get(c.id);
      const styleId = c.chefStyle || CHEF_IDS[idx % CHEF_IDS.length];
      if (!cm || cm.styleId !== styleId) {
        if (cm) scene.remove(cm.root);
        cm = createChefMesh(c.color, c.id === myId, styleId);
        cm.styleId = styleId;
        scene.add(cm.root);
        chefMeshes.set(c.id, cm);
      }

      let renderX = c.x;
      let renderZ = c.z;
      let renderRot = c.rot;
      let renderSpeed = c.speed;
      let renderDash = c.dashTimer;
      let renderChopping = c.chopping;
      let renderTargetTile = c.targetTileIndex;

      if (isGuest && c.id === myId && predictedLocalChef) {
        renderX = predictedLocalChef.x + predictedLocalChef.visualOffsetX;
        renderZ = predictedLocalChef.z + predictedLocalChef.visualOffsetZ;
        renderRot = predictedLocalChef.rot;
        renderSpeed = predictedLocalChef.speed;
        renderDash = Math.max(c.dashTimer, predictedLocalChef.dashTimer);
        renderChopping = Boolean(predictedLocalChef.chopping || predictedLocalChef.localChopLock);
        renderTargetTile = targetIdx;
      } else if (liveChefs) {
        // Solo or Host mode: own chef is direct 60fps; remote guest chefs on Host glide smoothly between 22Hz reports
        if (isOnline && c.id !== myId) {
          let disp = chefDisplay.get(c.id);
          if (!disp || Math.hypot(c.x - disp.x, c.z - disp.z) > 4.0) {
            disp = { x: c.x, z: c.z, rot: c.rot };
            chefDisplay.set(c.id, disp);
          } else {
            disp.x += (c.x - disp.x) * hostGuestBlend;
            disp.z += (c.z - disp.z) * hostGuestBlend;
            let diff = c.rot - disp.rot;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            disp.rot += diff * hostGuestBlend;
          }
          renderX = disp.x;
          renderZ = disp.z;
          renderRot = disp.rot;
        }
      } else {
        // Guest viewing remote chefs: Adaptive 2-Point Pose Interpolation Buffer (follows RTT & jitter!)
        const renderTime = now - getAdaptiveInterpDelayMs();
        const sampled = samplePoseBuffer(c.id, renderTime, c);
        let disp = chefDisplay.get(c.id);
        if (!disp || Math.hypot(sampled.x - disp.x, sampled.z - disp.z) > 4.0) {
          disp = { x: sampled.x, z: sampled.z, rot: sampled.rot };
          chefDisplay.set(c.id, disp);
        } else {
          disp.x += (sampled.x - disp.x) * remoteBlend;
          disp.z += (sampled.z - disp.z) * remoteBlend;
          let diff = sampled.rot - disp.rot;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          disp.rot += diff * remoteBlend;
        }
        renderX = disp.x;
        renderZ = disp.z;
        renderRot = disp.rot;
      }

      let view = chefRenderViews.get(c.id);
      if (!view) {
        view = { id: c.id };
        chefRenderViews.set(c.id, view);
      }
      view.name = c.name;
      view.color = c.color;
      view.chefStyle = c.chefStyle;
      view.x = renderX;
      view.z = renderZ;
      view.rot = renderRot;
      view.speed = renderSpeed;
      view.dashTimer = renderDash;
      view.heldItem = c.heldItem;
      view.targetTileIndex = renderTargetTile;
      view.chopping = renderChopping;
      view.washing = isGuest && c.id === myId && predictedLocalChef
        ? Boolean(predictedLocalChef.washing || predictedLocalChef.localWashLock)
        : c.washing;
      view.spraying = c.spraying;
      view.actionAnim = c.actionAnim;
      view.throwAnim = c.throwAnim;
      view.activeEmote = c.activeEmote;
      view.emoteCooldown = c.emoteCooldown;
      view.socialCooldown = c.socialCooldown;
      view.rootTimer = c.rootTimer;
      view.stunTimer = c.stunTimer;
      view.knockbackTimer = c.knockbackTimer;
      view.knockbackDuration = c.knockbackDuration;
      view.socialAnimKind = c.socialAnimKind;
      view.socialAnimTimer = c.socialAnimTimer;
      view.speedBoostTimer = c.speedBoostTimer;
      view.sharpKnifeTimer = c.sharpKnifeTimer;

      displayChefs.push(view);
      cm.update(view, dt, c.id === myId, elapsed, diorama.steelTex);
      if (c.spraying) fx.burstFoam(renderX, renderZ, renderRot);
    }

    // Guest-side 60 FPS local chop & wash progress prediction (capped slightly above 4 Hz snapshot)
    if (isGuest && screenState === 'play' && latestSnapshot.tiles) {
      for (let i = 0; i < displayChefs.length; i++) {
        const dc = displayChefs[i];
        if (dc.targetTileIndex < 0) continue;
        const workMult = (dc.sharpKnifeTimer || 0) > 0 ? 2.0 : 1.0;
        if (dc.chopping) {
          const dyn = latestSnapshot.tiles.find((t) => t.i === dc.targetTileIndex);
          const item = dyn?.item;
          if (!item || item.kind !== 'ingredient' || item.state !== 'raw') continue;
          const def = INGREDIENTS[item.type];
          if (!def?.choppable || !def.chopTime) continue;
          let rec = localChopProgress.get(dc.targetTileIndex);
          if (!rec) {
            rec = { authVal: item.chopProgress || 0, visVal: item.chopProgress || 0 };
            localChopProgress.set(dc.targetTileIndex, rec);
          }
          const ceiling = Math.min(0.99, rec.authVal + 0.26);
          rec.visVal = Math.min(ceiling, rec.visVal + (dt * workMult) / def.chopTime);
        } else if (dc.washing) {
          const dyn = latestSnapshot.tiles.find((t) => t.i === dc.targetTileIndex);
          const item = dyn?.item;
          if (!item || item.kind !== 'plate' || !item.dirty) continue;
          let rec = localWashProgress.get(dc.targetTileIndex);
          if (!rec) {
            rec = { authVal: item.washProgress || 0, visVal: item.washProgress || 0 };
            localWashProgress.set(dc.targetTileIndex, rec);
          }
          const ceiling = Math.min(0.99, rec.authVal + 0.26);
          rec.visVal = Math.min(ceiling, rec.visVal + (dt * workMult) / 1.75);
        }
      }
    }

    // Sync rotating 3D floor power-ups
    const livePU = new Set();
    for (const pu of latestSnapshot.powerUps || []) {
      livePU.add(pu.id);
      let mesh = powerUpMeshes.get(pu.id);
      if (!mesh) {
        mesh = createPowerUpMesh(pu.type);
        scene.add(mesh);
        powerUpMeshes.set(pu.id, mesh);
      }
      mesh.position.set(pu.x, 0, pu.z);
      // Blink rapidly in final 2.5s before expiring (10s TTL)
      mesh.visible = pu.ttl > 2.5 || Math.floor(elapsed * 10) % 2 === 0;
      const icon = mesh.getObjectByName('icon');
      if (icon) {
        icon.rotation.y = elapsed * 2.8;
        icon.position.y = 0.72 + Math.sin(elapsed * 4.2 + pu.id) * 0.14;
      }
    }
    for (const [id, mesh] of powerUpMeshes.entries()) {
      if (!livePU.has(id)) {
        scene.remove(mesh);
        powerUpMeshes.delete(id);
      }
    }

    // Play customer angry voice ONCE when an order enters angry mood
    if (screenState === 'play' && latestSnapshot.orders) {
      const liveOrders = new Set();
      for (const o of latestSnapshot.orders) {
        liveOrders.add(o.id);
        const mood = getMoodFromRatio(o.timeLeft / o.timeLimit);
        if (mood === 'angry' && !angryPlayedOrders.has(o.id)) {
          angryPlayedOrders.add(o.id);
          audio.playEvent({ type: 'customer_angry', voice: getCustomerForOrder(o.id).voice });
        }
      }
      for (const oid of angryPlayedOrders) {
        if (!liveOrders.has(oid)) angryPlayedOrders.delete(oid);
      }
    }

    // Subtle danger countdown tick while any pot/pan is in final 5.5s before burning
    if (screenState === 'play' && !latestSnapshot.isTutorial && now - lastDangerTickAt >= 950) {
      const hasDanger = (latestSnapshot.tiles || []).some(
        (t) =>
          t.item &&
          (t.item.kind === 'pot' || t.item.kind === 'pan') &&
          t.item.cookProgress >= 1 &&
          !t.item.burned &&
          (t.item.burnTimeLeft ?? 99) <= 5.5 &&
          (t.item.burnTimeLeft ?? 0) > 0
      );
      if (hasDanger) {
        lastDangerTickAt = now;
        audio.playEvent({ type: 'burn_danger_tick' });
      }
    }

    for (const [id, cm] of chefMeshes.entries()) {
      if (!liveIds.has(id)) {
        scene.remove(cm.root);
        chefMeshes.delete(id);
        chefDisplay.delete(id);
        chefPoseAt.delete(id);
        chefPoseBuffers.delete(id);
        chefRenderViews.delete(id);
      }
    }

    diorama.syncSnapshot(latestSnapshot, screenState === 'play' ? targetIdx : -1, elapsed, displayChefs);
    if (latestSnapshot !== lastDynamicSnapRef || projectileMeshes.size > 0) {
      lastDynamicSnapRef = latestSnapshot;
      syncDynamicItems(latestSnapshot);
    }

    // Ambient cooking steam & fire smoke
    steamAccum += dt;
    smokeAccum += dt;
    if (steamAccum > 0.22) {
      steamAccum = 0;
      for (const t of latestSnapshot.tiles) {
        if (t.item && (t.item.kind === 'pot' || t.item.kind === 'pan') && t.item.ingredients.length > 0 && !t.item.burned) {
          const tile = parsedGrid.tiles[t.i];
          if (tile) fx.burstSteam(tile.x, tile.z, t.item.kind === 'pot' ? 1.65 : 1.28);
        }
      }
    }
    if (smokeAccum > 0.14) {
      smokeAccum = 0;
      for (const t of latestSnapshot.tiles) {
        if (t.fire > 0 || (t.item && t.item.burnProgress > 0.5)) {
          const tile = parsedGrid.tiles[t.i];
          if (tile) fx.burstSmoke(tile.x, tile.z, 1.7);
        }
      }
    }

    panicAmt = screenState === 'play' && !latestSnapshot.isTutorial && latestSnapshot.timeLeft <= 30 ? 1.0 : 0.0;
    audio.setPanic(panicAmt > 0.5);

    const customerBubbles = customerQueue.sync(latestSnapshot.orders, dt, elapsed);

    if (screenState === 'play') {
      hud.updatePlayHud(
        latestSnapshot,
        parsedGrid.tiles,
        projectToScreen,
        customerBubbles,
        displayChefs,
        isGuest ? localChopProgress : null,
        isGuest ? localWashProgress : null,
        quickChatMap
      );
    }
  } else if (diorama) {
    diorama.syncSnapshot(null, -1, elapsed);
    // Gentle idle animation for menu preview chefs
    for (const [k, cm] of chefMeshes.entries()) {
      if (k.startsWith('preview_')) {
        const idx = Number(k.split('_')[1]) || 0;
        cm.update(
          {
            x: cm.root.position.x,
            z: cm.root.position.z,
            rot: Math.sin(elapsed * 0.9 + idx * 2) * 0.65,
            speed: 0,
            dashTimer: 0,
            actionAnim: 0,
            chopping: false,
            washing: false,
            heldItem: null,
          },
          dt,
          false,
          elapsed,
          diorama.steelTex
        );
      }
    }
  }

  fx.update(dt);
  pipeline.render(scene, camera, elapsed, panicAmt);
}

requestAnimationFrame(animate);
