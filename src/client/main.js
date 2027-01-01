// Entry point for Bistro Chaos 3D
import './ui/styles.css';
import * as THREE from 'three';
import { LEVEL_DEFS, LEVEL_MAP, TILE_TYPE, parseLevelGrid } from '../shared/levels.js';
import {
  DASH_COOLDOWN,
  DASH_DURATION,
  findTargetTileIndex,
  stepChefMotion,
} from '../shared/kitchenSim.js';
import { INGREDIENTS } from '../shared/recipes.js';
import { KitchenPipeline } from './render/pipeline.js';
import { makeStudioEnv } from './render/textures.js';
import { buildKitchenDiorama } from './render/kitchenMesh.js';
import { createChefMesh } from './render/chefMesh.js';
import { CHEF_IDS } from './render/characters.js';
import { createCustomerQueue } from './render/customerMesh.js';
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
let chosenChefStyle = localStorage.getItem('bistro_chef') || CHEF_IDS[0];
if (!CHEF_IDS.includes(chosenChefStyle)) chosenChefStyle = CHEF_IDS[0];
let parsedGrid = null;
let diorama = null;
const chefMeshes = new Map();
const chefDisplay = new Map(); // smooth 60fps interpolation & dead-reckoning for remote chefs
let predictedLocalChef = null; // 60fps Client-Side Prediction state for online Guest
let lastPoseAt = 0;
const floorItemMeshes = new Map();
const projectileMeshes = new Map();
let latestSnapshot = null;
let screenState = 'menu'; // 'menu' | 'lobby' | 'play' | 'gameover'
let camShake = 0;
let steamAccum = 0;
let smokeAccum = 0;

function loadStageScene(levelId) {
  currentLevelId = LEVEL_MAP[levelId] ? levelId : LEVEL_DEFS[0].id;
  const levelDef = LEVEL_MAP[currentLevelId];
  parsedGrid = parseLevelGrid(levelDef);

  if (diorama) scene.remove(diorama.group);
  for (const m of chefMeshes.values()) scene.remove(m.root);
  chefMeshes.clear();
  chefDisplay.clear();
  predictedLocalChef = null;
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

  diorama = buildKitchenDiorama(levelDef, parsedGrid);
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

function handleEvents(events) {
  for (const ev of events) {
    audio.playEvent(ev);
    if (ev.type === 'chop_hit') {
      const def = INGREDIENTS[ev.ingredient];
      fx.burstChop(ev.x, ev.z, def?.color || '#ef4444');
    } else if (ev.type === 'dash') {
      fx.burstDash(ev.x, ev.z);
    } else if (ev.type === 'serve_ok') {
      fx.burstServeConfetti(ev.x, ev.z);
      camShake = Math.max(camShake, 0.25);
      if (ev.orderId != null) customerQueue.triggerServe(ev.orderId);
      hud.showCustomerBurst(`❤️ ⭐ +${ev.total}`, '#fde047');
      hud.addPopup(ev.x, ev.z, `+${ev.total}${ev.tip > 0 ? ` (Tip +${ev.tip})` : ''}`, '#fde047');
    } else if (ev.type === 'serve_wrong') {
      camShake = Math.max(camShake, 0.35);
      hud.addPopup(ev.x, ev.z, `SALAH -${ev.penalty}`, '#fb7185');
    } else if (ev.type === 'order_expire') {
      camShake = Math.max(camShake, 0.38);
      hud.showCustomerBurst(`💢 Kecewa -${ev.penalty}`, '#fb7185');
      hud.addPopup(0, -1.5, `TELAT -${ev.penalty}`, '#fb7185');
    } else if (ev.type === 'fire_start') {
      camShake = Math.max(camShake, 0.45);
      hud.addPopup(ev.x, ev.z, 'API! 🔥', '#fb923c');
    } else if (ev.type === 'fire_out') {
      hud.addPopup(ev.x, ev.z, 'PADAM! ✓', '#38bdf8');
    } else if (ev.type === 'game_over') {
      screenState = 'gameover';
      if (latestSnapshot) {
        latestSnapshot.gameOver = true;
        latestSnapshot.score = ev.score;
        latestSnapshot.stars = ev.stars;
        hud.renderGameOver(latestSnapshot);
      }
    }
  }
}

function reconcileLocalChef(authChef, allChefs = []) {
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
      input: { moveX: 0, moveZ: 0, workHold: false },
    };
    return;
  }

  predictedLocalChef.chopping = Boolean(authChef.chopping);
  if (authChef.chopping) {
    // Locked chopping: gently align facing & zero velocity without jarring snap
    predictedLocalChef.vx = 0;
    predictedLocalChef.vz = 0;
    predictedLocalChef.speed = 0;
    predictedLocalChef.dashTimer = 0;
    predictedLocalChef.rot = authChef.rot;
    predictedLocalChef.x += (authChef.x - predictedLocalChef.x) * 0.25;
    predictedLocalChef.z += (authChef.z - predictedLocalChef.z) * 0.25;
    return;
  }

  // Distance-based & collision hysteresis reconciliation (prevents rubber-band loops when bumping!)
  let minPartnerDist = Infinity;
  for (const other of allChefs) {
    if (!other || other.id === authChef.id) continue;
    const d = Math.hypot(other.x - predictedLocalChef.x, other.z - predictedLocalChef.z);
    if (d < minPartnerDist) minPartnerDist = d;
  }

  const nearCollision = minPartnerDist < 1.6 * 1.6;
  const farApart = minPartnerDist > 3.5 * 1.6;
  const deadband = nearCollision ? 0.14 : farApart ? 0.16 : 0.08;

  const err = Math.hypot(authChef.x - predictedLocalChef.x, authChef.z - predictedLocalChef.z);
  if (err > 1.8) {
    predictedLocalChef.x = authChef.x;
    predictedLocalChef.z = authChef.z;
    predictedLocalChef.vx = authChef.vx || 0;
    predictedLocalChef.vz = authChef.vz || 0;
  } else if (err >= deadband) {
    const factor = nearCollision ? 0.15 : farApart ? 0.14 : err > 0.65 ? 0.3 : 0.18;
    predictedLocalChef.x += (authChef.x - predictedLocalChef.x) * factor;
    predictedLocalChef.z += (authChef.z - predictedLocalChef.z) * factor;
  }
}

const net = createClientNet({
  onRoomUpdate(room, pid) {
    if (room.levelId !== currentLevelId) loadStageScene(room.levelId);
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
    loadStageScene(room.levelId);
    clearPreviewChefs();
    latestSnapshot = snapshot;
    lastPoseAt = performance.now();
    predictedLocalChef = null;
    if (mode === 'online' && net.isGuestOnline()) {
      const me = snapshot.chefs.find((c) => c.id === pid);
      if (me) reconcileLocalChef(me);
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
    loadStageScene(room.levelId);
    hud.setScreen('lobby', {
      room,
      playerId: pid,
      mode: 'online',
      transport: net.getTransportLabel(),
      pingMs: net.getPingMs(),
    });
  },
  onReturnMenu() {
    audio.stopMusic();
    screenState = 'menu';
    loadStageScene(currentLevelId);
    hud.setScreen('menu');
  },
  onPose(pose) {
    if (!latestSnapshot || !pose?.chefs) return;
    lastPoseAt = performance.now();
    const myId = net.getPlayerId();
    for (const pc of pose.chefs) {
      const target = latestSnapshot.chefs.find((c) => c.id === pc.id);
      if (!target) continue;
      Object.assign(target, pc);
      if (pc.id === myId && net.isGuestOnline()) {
        reconcileLocalChef(pc, latestSnapshot.chefs);
      }
    }
  },
  onSnapshot(snap) {
    latestSnapshot = snap;
    lastPoseAt = performance.now();
    const myId = net.getPlayerId();
    if (net.isGuestOnline()) {
      const me = snap.chefs.find((c) => c.id === myId);
      if (me) reconcileLocalChef(me, snap.chefs);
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
  onPreviewLevel(levelId) {
    loadStageScene(levelId);
  },
  onSelectChef(chefStyleId) {
    chosenChefStyle = chefStyleId;
    if (screenState === 'menu') loadStageScene(currentLevelId);
  },
  async onCreateRoom(name, levelId, isTutorial = false) {
    audio.unlock();
    try {
      await net.createRoom(name, levelId, chosenChefStyle, isTutorial);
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
  onToggleTutorial(flag) {
    net.setTutorial(flag);
  },
  onStartOnline() {
    net.startOnlineGame();
  },
  onStartSolo(levelId, name, isTutorial = false) {
    net.startSolo(levelId, name, chosenChefStyle, isTutorial);
  },
  onRestart(levelId, isTutorial) {
    net.restartGame(levelId, isTutorial);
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
      // Instant local dash prediction for Guest (blocked while strictly locked chopping!)
      if (
        action === 'dash' &&
        net.isGuestOnline() &&
        predictedLocalChef &&
        !predictedLocalChef.chopping &&
        predictedLocalChef.dashCooldown <= 0
      ) {
        predictedLocalChef.dashTimer = DASH_DURATION;
        predictedLocalChef.dashCooldown = DASH_COOLDOWN;
        predictedLocalChef.dashDirX = Math.sin(predictedLocalChef.rot);
        predictedLocalChef.dashDirZ = Math.cos(predictedLocalChef.rot);
        fx.burstDash(predictedLocalChef.x, predictedLocalChef.z);
      }
      net.sendAction(action);
    }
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
    net.sendInput(input, now);
    if (net.getMode() === 'solo') {
      net.stepSolo(dt);
    } else if (net.isGuestOnline() && predictedLocalChef && parsedGrid) {
      // 60 FPS Client-Side Prediction (paused automatically during Strict Chopping Lock!)
      if (!predictedLocalChef.chopping) {
        predictedLocalChef.input = input;
        stepChefMotion(predictedLocalChef, dt, parsedGrid.tiles, parsedGrid.cols, parsedGrid.rows);
      }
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
    const isGuest = net.isGuestOnline();
    const myChef = latestSnapshot.chefs.find((c) => c.id === myId);
    const targetIdx =
      isGuest && predictedLocalChef && parsedGrid
        ? findTargetTileIndex(predictedLocalChef, parsedGrid.tiles, parsedGrid.cols, parsedGrid.rows)
        : myChef
          ? myChef.targetTileIndex
          : -1;

    diorama.syncSnapshot(latestSnapshot, screenState === 'play' ? targetIdx : -1, elapsed);
    syncDynamicItems(latestSnapshot);

    // Sync chef meshes: Client-Side Prediction for local Guest + Velocity Extrapolation (Dead Reckoning) for remotes
    const liveIds = new Set();
    const isOnline = net.getMode() === 'online';
    const extDt = isOnline ? Math.min(0.12, Math.max(0, (now - lastPoseAt) / 1000)) : 0;
    const interpBlend = isOnline ? 1 - Math.exp(-dt * 20) : 1;

    const displayChefs = [];
    latestSnapshot.chefs.forEach((c, idx) => {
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

      if (isGuest && c.id === myId && predictedLocalChef) {
        renderX = predictedLocalChef.x;
        renderZ = predictedLocalChef.z;
        renderRot = predictedLocalChef.rot;
        renderSpeed = predictedLocalChef.speed;
        renderDash = Math.max(c.dashTimer, predictedLocalChef.dashTimer);
      } else {
        // Dead reckoning / velocity extrapolation for remote players (clamped max 120ms)
        const targetX = c.x + (c.vx || 0) * extDt;
        const targetZ = c.z + (c.vz || 0) * extDt;
        let disp = chefDisplay.get(c.id);
        if (!disp || Math.hypot(targetX - disp.x, targetZ - disp.z) > 4.0) {
          disp = { x: targetX, z: targetZ, rot: c.rot };
          chefDisplay.set(c.id, disp);
        } else {
          disp.x += (targetX - disp.x) * interpBlend;
          disp.z += (targetZ - disp.z) * interpBlend;
          let diff = c.rot - disp.rot;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          disp.rot += diff * interpBlend;
        }
        renderX = disp.x;
        renderZ = disp.z;
        renderRot = disp.rot;
      }

      const renderChef = { ...c, x: renderX, z: renderZ, rot: renderRot, speed: renderSpeed, dashTimer: renderDash };
      displayChefs.push(renderChef);
      cm.update(renderChef, dt, c.id === myId, elapsed, diorama.steelTex);
      if (c.spraying) fx.burstFoam(renderX, renderZ, renderRot);
    });
    for (const [id, cm] of chefMeshes.entries()) {
      if (!liveIds.has(id)) {
        scene.remove(cm.root);
        chefMeshes.delete(id);
        chefDisplay.delete(id);
      }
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
      hud.updatePlayHud({ ...latestSnapshot, chefs: displayChefs }, parsedGrid.tiles, projectToScreen, customerBubbles);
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
