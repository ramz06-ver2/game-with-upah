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
const chefPoseAt = new Map(); // per-chef timestamp of latest pose update
const chefRenderViews = new Map(); // reusable render view objects (zero per-frame spread)
const displayChefs = [];
const remoteForSep = [];
const localChopProgress = new Map(); // tileIdx -> { authVal, visVal } for 60fps Guest chop bar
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

function loadStageScene(levelId) {
  currentLevelId = LEVEL_MAP[levelId] ? levelId : LEVEL_DEFS[0].id;
  const levelDef = LEVEL_MAP[currentLevelId];
  parsedGrid = parseLevelGrid(levelDef);

  if (diorama) scene.remove(diorama.group);
  for (const m of chefMeshes.values()) scene.remove(m.root);
  chefMeshes.clear();
  chefDisplay.clear();
  chefPoseAt.clear();
  chefRenderViews.clear();
  localChopProgress.clear();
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
      localChopLock: false,
      localChopTileIdx: -1,
      localChopLockAt: 0,
      visualOffsetX: 0,
      visualOffsetZ: 0,
      idleDivergeSince: 0,
      input: { moveX: 0, moveZ: 0, workHold: false },
    };
    return;
  }

  if (authChef.chopping) {
    const wasChopping = predictedLocalChef.chopping && !predictedLocalChef.localChopLock;
    predictedLocalChef.localChopLock = false;
    predictedLocalChef.localChopTileIdx = -1;
    predictedLocalChef.chopping = true;
    predictedLocalChef.vx = 0;
    predictedLocalChef.vz = 0;
    predictedLocalChef.speed = 0;
    predictedLocalChef.dashTimer = 0;
    predictedLocalChef.rot = authChef.rot;
    predictedLocalChef.idleDivergeSince = 0;

    // Lock position ONCE on chop entry (or if clearly off) using decaying visualOffset instead of repeated sliding
    const gap = Math.hypot(authChef.x - predictedLocalChef.x, authChef.z - predictedLocalChef.z);
    if (!wasChopping || gap > 0.35) {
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

  // Host says not chopping: honor local chop-lock briefly until confirmed or 400ms safety timeout
  if (predictedLocalChef.localChopLock) {
    if (now - predictedLocalChef.localChopLockAt < 400) {
      return;
    }
    predictedLocalChef.localChopLock = false;
    predictedLocalChef.localChopTileIdx = -1;
  }
  predictedLocalChef.chopping = false;

  // Client-authoritative movement: do NOT tug local prediction during normal motion!
  // Only snap on huge divergence (>3.5 units, e.g. reset/rejected jump) or glide gently if idle drift persists >500ms.
  const err = Math.hypot(authChef.x - predictedLocalChef.x, authChef.z - predictedLocalChef.z);
  if (err > 3.5) {
    predictedLocalChef.x = authChef.x;
    predictedLocalChef.z = authChef.z;
    predictedLocalChef.vx = authChef.vx || 0;
    predictedLocalChef.vz = authChef.vz || 0;
    predictedLocalChef.visualOffsetX = 0;
    predictedLocalChef.visualOffsetZ = 0;
    predictedLocalChef.idleDivergeSince = 0;
  } else if (err > 0.35 && (predictedLocalChef.speed || 0) < 0.08) {
    if (!predictedLocalChef.idleDivergeSince) {
      predictedLocalChef.idleDivergeSince = now;
    } else if (now - predictedLocalChef.idleDivergeSince > 500) {
      const dx = (authChef.x - predictedLocalChef.x) * 0.35;
      const dz = (authChef.z - predictedLocalChef.z) * 0.35;
      predictedLocalChef.x += dx;
      predictedLocalChef.z += dz;
      predictedLocalChef.visualOffsetX -= dx;
      predictedLocalChef.visualOffsetZ -= dz;
      predictedLocalChef.idleDivergeSince = now - 350;
    }
  } else {
    predictedLocalChef.idleDivergeSince = 0;
  }
}

function rebaseGuestChopProgress(snap) {
  if (!snap?.tiles) {
    localChopProgress.clear();
    return;
  }
  const activeTiles = new Set();
  for (let i = 0; i < snap.tiles.length; i++) {
    const dt = snap.tiles[i];
    const item = dt.item;
    if (item && item.kind === 'ingredient' && item.state === 'raw' && item.chopProgress > 0 && item.chopProgress < 1) {
      activeTiles.add(dt.i);
      const prev = localChopProgress.get(dt.i);
      const authVal = item.chopProgress;
      if (!prev || prev.visVal - authVal > 0.35) {
        localChopProgress.set(dt.i, { authVal, visVal: authVal });
      } else {
        prev.authVal = authVal;
        if (authVal > prev.visVal) prev.visVal = authVal;
      }
    }
  }
  for (const key of localChopProgress.keys()) {
    if (!activeTiles.has(key)) localChopProgress.delete(key);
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
      for (const sc of snap.chefs) chefPoseAt.set(sc.id, now);
    }

    latestSnapshot = snap;
    if (isGuest) {
      rebaseGuestChopProgress(snap);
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
      const isGuest = net.isGuestOnline();
      if (isGuest && predictedLocalChef) {
        // Instant local dash prediction for Guest (blocked while strictly locked chopping!)
        if (
          action === 'dash' &&
          !predictedLocalChef.chopping &&
          !predictedLocalChef.localChopLock &&
          predictedLocalChef.dashCooldown <= 0
        ) {
          predictedLocalChef.dashTimer = DASH_DURATION;
          predictedLocalChef.dashCooldown = DASH_COOLDOWN;
          predictedLocalChef.dashDirX = Math.sin(predictedLocalChef.rot);
          predictedLocalChef.dashDirZ = Math.cos(predictedLocalChef.rot);
          fx.burstDash(predictedLocalChef.x, predictedLocalChef.z);
        } else if (action === 'work' && !predictedLocalChef.chopping && !predictedLocalChef.localChopLock && parsedGrid && latestSnapshot) {
          // Instant local chop-lock prediction so Guest stops immediately & faces cutting board without sliding!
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
            }
          }
        }
      }
      net.sendAction(action, isGuest ? predictedLocalChef : null);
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
    const isGuest = net.isGuestOnline();
    if (net.getMode() === 'solo') {
      net.sendInput(input, now);
      net.stepSolo(dt, now);
    } else if (!isGuest) {
      net.sendInput(input, now);
      net.tickHost(now);
    } else {
      if (predictedLocalChef && parsedGrid) {
        // Expire unconfirmed local chop-lock after 400ms safety timeout
        if (predictedLocalChef.localChopLock && now - predictedLocalChef.localChopLockAt >= 400) {
          predictedLocalChef.localChopLock = false;
          predictedLocalChef.localChopTileIdx = -1;
          predictedLocalChef.chopping = false;
        }
        // Smoothly decay visualOffset toward 0
        const vDecay = Math.exp(-dt * 12);
        predictedLocalChef.visualOffsetX *= vDecay;
        predictedLocalChef.visualOffsetZ *= vDecay;
        if (Math.abs(predictedLocalChef.visualOffsetX) < 0.001) predictedLocalChef.visualOffsetX = 0;
        if (Math.abs(predictedLocalChef.visualOffsetZ) < 0.001) predictedLocalChef.visualOffsetZ = 0;

        // 60 FPS Client-Side Prediction (paused during Strict Chopping Lock!)
        if (!predictedLocalChef.chopping && !predictedLocalChef.localChopLock) {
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
              remoteForSep.push(disp ? { id: oc.id, x: disp.x, z: disp.z, chopping: oc.chopping } : oc);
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
        // Guest viewing remote chefs: per-chef pose timer + velocity extrapolation (clamped max 180ms)
        const poseAt = chefPoseAt.get(c.id) || now;
        const extDt = isOnline ? Math.min(0.18, Math.max(0, (now - poseAt) / 1000)) : 0;
        const targetX = c.chopping ? c.x : c.x + (c.vx || 0) * extDt;
        const targetZ = c.chopping ? c.z : c.z + (c.vz || 0) * extDt;
        let disp = chefDisplay.get(c.id);
        if (!disp || Math.hypot(targetX - disp.x, targetZ - disp.z) > 4.0) {
          disp = { x: targetX, z: targetZ, rot: c.rot };
          chefDisplay.set(c.id, disp);
        } else {
          disp.x += (targetX - disp.x) * remoteBlend;
          disp.z += (targetZ - disp.z) * remoteBlend;
          let diff = c.rot - disp.rot;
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
      view.washing = c.washing;
      view.spraying = c.spraying;
      view.actionAnim = c.actionAnim;
      view.throwAnim = c.throwAnim;

      displayChefs.push(view);
      cm.update(view, dt, c.id === myId, elapsed, diorama.steelTex);
      if (c.spraying) fx.burstFoam(renderX, renderZ, renderRot);
    }

    // Guest-side 60 FPS local chop progress prediction (capped slightly above authoritative 4 Hz value)
    if (isGuest && screenState === 'play' && latestSnapshot.tiles) {
      for (let i = 0; i < displayChefs.length; i++) {
        const dc = displayChefs[i];
        if (!dc.chopping || dc.targetTileIndex < 0) continue;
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
        rec.visVal = Math.min(ceiling, rec.visVal + dt / def.chopTime);
      }
    }

    for (const [id, cm] of chefMeshes.entries()) {
      if (!liveIds.has(id)) {
        scene.remove(cm.root);
        chefMeshes.delete(id);
        chefDisplay.delete(id);
        chefPoseAt.delete(id);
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
        isGuest ? localChopProgress : null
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
