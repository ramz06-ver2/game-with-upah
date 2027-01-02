// Headless deterministic simulation for Bistro Chaos 3D (Zero DOM / Zero Three.js)
// Runs identically in Node.js (authoritative multiplayer server) and browser (Solo mode).

import {
  INGREDIENTS,
  RECIPES,
  canAddIngredientToPlate,
  canAddToCookware,
  canTransferCookwareToPlate,
  getBurnTimeForItem,
  getCookTimeForItem,
  matchPlateToOrder,
} from './recipes.js';
import { LEVEL_MAP, TILE, TILE_TYPE, gridToWorld, parseLevelGrid } from './levels.js';

export const CHEF_RADIUS = 0.42 * TILE;
export const MOVE_SPEED = 5.4;
export const DASH_SPEED = 14.5;
export const DASH_DURATION = 0.16;
export const DASH_COOLDOWN = 1.05;
export const ACTION_COOLDOWN = 0.18;
export const EMOTE_COOLDOWN = +(DASH_COOLDOWN * 0.8).toFixed(3); // 0.84s (80% of dash)
export const EMOTE_DURATION = 2.1;
export const EMOTE_TYPES = ['angry', 'cry', 'happy', 'cool', 'fire', 'panic'];
export const SOCIAL_COOLDOWN = 3.0; // Shared unified cooldown for grab/shove/bonk
export const JAMBAK_DURATION = 0.65;
export const STUN_DURATION = 0.8;
export const THROW_TEAMMATE_DIST = TILE * 1.3; // 1.3 tiles (2.08 world units)
export const THROW_TEAMMATE_DURATION = 0.30;
export const POWERUP_TTL = 10.0; // disappears after 10s if not picked up
export const TIME_FREEZE_DURATION = 3.5; // rare freeze stops all timers & freezes fires for 3.5s
export const BURN_DANGER_SECS = 5.5;
export const WASH_TIME = 1.75;
export const SPEED_BOOTS_DURATION = 8.0;
export const SHARP_KNIFE_DURATION = 10.0;
const MAX_ORDERS = 9;
export const PREP_DURATION = 30.0; // 30s preparation window before first customer wave arrives
export const WAVE_COOLDOWN = 7.0; // 7s customer cooldown after a full order wave clears (Normal mode)
export const WAVE_SIZES = [6, 7, 8, 9]; // Random base order count per wave
export const WAVE_ACTIVE_RANGE_NORMAL = [2, 3]; // Max concurrent orders in Normal mode
export const WAVE_ACTIVE_RANGE_HARD = [3, 5]; // Max concurrent orders in Hard mode
export const WAVE_SPAWN_DELAY_MIN = 5.9; // Minimum periodic wait before next 1-2 customers arrive
export const WAVE_SPAWN_DELAY_MAX = 15.0; // Maximum periodic wait before next 1-2 customers arrive
export const WAVE_REPLACE_DELAY_NORMAL = WAVE_SPAWN_DELAY_MIN; // Legacy export kept for compatibility
export const WAVE_REPLACE_DELAY_HARD = WAVE_SPAWN_DELAY_MIN; // Legacy export kept for compatibility
export const WAVE_FOLLOWUP_DELAY_NORMAL = WAVE_SPAWN_DELAY_MIN; // Legacy export kept for compatibility
export const WAVE_FOLLOWUP_DELAY_HARD = WAVE_SPAWN_DELAY_MIN; // Legacy export kept for compatibility
export const WAVE_STAGGER_DELAY_NORMAL = 0.85; // Legacy export kept for compatibility
export const WAVE_STAGGER_DELAY_HARD = 0.55; // Legacy export kept for compatibility
export const WAVE_DRIP_INTERVAL_NORMAL = 5.5; // Legacy export kept for compatibility
export const WAVE_DRIP_INTERVAL_HARD = 4.2; // Legacy export kept for compatibility
export const HARD_ORDER_TIME_PENALTY = 7; // Hard mode: -7s fixed order duration
export const HARD_ORDER_MULT = 1.3; // Hard mode: +30% more orders
const PLATE_RETURN_DELAY = 5.2;
const GRAVITY = 19.0;
const CLIENT_CTRL_TIMEOUT = 0.6;

export const CHEF_COLORS = ['#ff5c5c', '#3b82f6', '#10b981', '#f59e0b'];
export const DEFAULT_CHEF_STYLES = [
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

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function isSolidTile(tile) {
  return tile && tile.type !== TILE_TYPE.FLOOR;
}

// Exported circle-vs-grid sliding collision helper (reused by Client-Side Prediction!)
export function resolveChefCollisions(chef, tiles, cols, rows) {
  const minX = -((cols - 1) / 2) * TILE;
  const maxX = ((cols - 1) / 2) * TILE;
  const minZ = -((rows - 1) / 2) * TILE;
  const maxZ = ((rows - 1) / 2) * TILE;
  chef.x = clamp(chef.x, minX, maxX);
  chef.z = clamp(chef.z, minZ, maxZ);

  const half = TILE * 0.5;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      if (!isSolidTile(t)) continue;
      const nearX = clamp(chef.x, t.x - half, t.x + half);
      const nearZ = clamp(chef.z, t.z - half, t.z + half);
      const dx = chef.x - nearX;
      const dz = chef.z - nearZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < CHEF_RADIUS * CHEF_RADIUS) {
        if (distSq > 1e-6) {
          const dist = Math.sqrt(distSq);
          const push = CHEF_RADIUS - dist;
          chef.x += (dx / dist) * push;
          chef.z += (dz / dist) * push;
        } else {
          const ox = half + CHEF_RADIUS - Math.abs(chef.x - t.x);
          const oz = half + CHEF_RADIUS - Math.abs(chef.z - t.z);
          if (ox < oz) chef.x += chef.x < t.x ? -ox : ox;
          else chef.z += chef.z < t.z ? -oz : oz;
        }
      }
    }
  }
}

// Exported chef movement + dash step helper (reused identically by Client-Side Prediction!)
export function stepChefMotion(chef, dt, tiles, cols, rows) {
  const hasBoots = (chef.speedBoostTimer || 0) > 0;
  chef.dashCooldown = Math.max(0, (chef.dashCooldown || 0) - dt * (hasBoots ? 1.5 : 1.0));

  let mx = chef.input?.moveX || 0;
  let mz = chef.input?.moveZ || 0;
  const mag = Math.hypot(mx, mz);
  if (mag > 1) {
    mx /= mag;
    mz /= mag;
  }

  const speedMult = hasBoots ? 1.35 : 1.0;
  if (chef.dashTimer > 0) {
    chef.dashTimer = Math.max(0, chef.dashTimer - dt);
    chef.vx = chef.dashDirX * DASH_SPEED * (hasBoots ? 1.15 : 1.0);
    chef.vz = chef.dashDirZ * DASH_SPEED * (hasBoots ? 1.15 : 1.0);
  } else {
    const targetVx = mx * MOVE_SPEED * speedMult;
    const targetVz = mz * MOVE_SPEED * speedMult;
    const blend = 1 - Math.exp(-dt * 18);
    chef.vx += (targetVx - chef.vx) * blend;
    chef.vz += (targetVz - chef.vz) * blend;
    if (mag > 0.08) {
      const targetRot = Math.atan2(mx, mz);
      let diff = targetRot - chef.rot;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      chef.rot += diff * Math.min(1, dt * 16);
    }
  }

  chef.x += chef.vx * dt;
  chef.z += chef.vz * dt;
  chef.speed = Math.hypot(chef.vx, chef.vz);
  resolveChefCollisions(chef, tiles, cols, rows);
}

// Latency-weighted collision share: higher-latency chef yields proportionally more overlap; equal latency = 0.5/0.5
export function computeLatencyPushShare(myLatMs = 0, otherLatMs = 0) {
  const a = Math.max(0, Number(myLatMs) || 0);
  const b = Math.max(0, Number(otherLatMs) || 0);
  return clamp((a + 15) / (a + b + 30), 0.15, 0.85);
}

// Exported split chef-to-chef separation helper for Guest Client-Side Prediction
export function separateChefFromOthers(chef, others, tiles, cols, rows) {
  if (!chef || chef.chopping || chef.washing || !others || others.length === 0) return;
  const skipDistSq = (TILE * 3.5) * (TILE * 3.5);
  const minDist = CHEF_RADIUS * 1.85;
  let moved = false;
  for (let i = 0; i < others.length; i++) {
    const other = others[i];
    if (!other || other.id === chef.id) continue;
    const dx = chef.x - other.x;
    const dz = chef.z - other.z;
    const distSq = dx * dx + dz * dz;
    if (distSq > skipDistSq) continue;
    if (distSq < minDist * minDist && distSq > 1e-8) {
      const d = Math.sqrt(distSq);
      const overlap = minDist - d;
      // Full push away from immovable chopping/washing chef; latency-weighted share when both mobile
      const ratio = other.chopping || other.washing
        ? 1.0
        : computeLatencyPushShare(chef.latencyMs, other.latencyMs);
      chef.x += (dx / d) * overlap * ratio;
      chef.z += (dz / d) * overlap * ratio;
      moved = true;
    }
  }
  if (moved) resolveChefCollisions(chef, tiles, cols, rows);
}

export function findTargetTileIndex(chef, tiles, cols, rows) {
  const fx = Math.sin(chef.rot);
  const fz = Math.cos(chef.rot);
  let bestIdx = -1;
  let bestScore = Infinity;

  const baseCol = Math.round(chef.x / TILE + (cols - 1) / 2);
  const baseRow = Math.round(chef.z / TILE + (rows - 1) / 2);

  for (let r = baseRow - 1; r <= baseRow + 1; r++) {
    for (let c = baseCol - 1; c <= baseCol + 1; c++) {
      if (c < 0 || c >= cols || r < 0 || r >= rows) continue;
      const idx = r * cols + c;
      const t = tiles[idx];
      if (!isSolidTile(t)) continue;
      const dx = t.x - chef.x;
      const dz = t.z - chef.z;
      const dist = Math.hypot(dx, dz);
      if (dist > TILE * 1.48 || dist < 0.01) continue;
      const dot = (dx * fx + dz * fz) / dist;
      if (dot < 0.25) continue;
      const score = dist - dot * 0.72;
      if (score < bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    }
  }
  return bestIdx;
}

export function createKitchenSim(levelId, playerList = [], options = {}) {
  const levelDef = LEVEL_MAP[levelId] || LEVEL_MAP.bistro_sunlit;
  const difficultyMode = options.difficulty === 'hard' ? 'hard' : 'normal';
  const isTutorial = Boolean(options.tutorial);
  const { rows, cols, tiles } = parseLevelGrid(levelDef, isTutorial ? 'normal' : difficultyMode);
  const rng = options.rng || Math.random;

  let nextItemId = 1;
  let nextOrderId = 1;
  let nextPowerUpId = 1;

  function makeItem(spec) {
    return { id: nextItemId++, ...spec };
  }

  function makeIngredient(type, state = 'raw') {
    return makeItem({
      kind: 'ingredient',
      type,
      state,
      chopProgress: state === 'raw' ? 0 : 1,
    });
  }

  function makeCookware(kind) {
    return makeItem({
      kind, // 'pot' | 'pan'
      ingredients: [],
      cookProgress: 0,
      burnProgress: 0,
      burnTimeTotal: 0,
      burnTimeLeft: 0,
      burned: false,
      warned: false,
    });
  }

  function makePlate(dirty = false) {
    return makeItem({
      kind: 'plate',
      dirty,
      washProgress: dirty ? 0 : 1,
      contents: [],
    });
  }

  function makeExtinguisher() {
    return makeItem({ kind: 'extinguisher' });
  }

  // Place initial items from level definition
  for (const tile of tiles) {
    if (tile.initial === 'pot') tile.item = makeCookware('pot');
    else if (tile.initial === 'pan') tile.item = makeCookware('pan');
    else if (tile.initial === 'plate') tile.item = makePlate(false);
    else if (tile.initial === 'extinguisher') tile.item = makeExtinguisher();
  }

  const players =
    playerList.length > 0
      ? playerList
      : [
          { id: 'p1', name: 'Chef 1', color: CHEF_COLORS[0] },
          { id: 'p2', name: 'Chef 2', color: CHEF_COLORS[1] },
        ];

  const chefs = players.slice(0, 4).map((p, idx) => {
    const sp = levelDef.spawns[idx] || levelDef.spawns[0];
    const w = gridToWorld(sp.col, sp.row, cols, rows);
    return {
      id: p.id,
      name: p.name || `Chef ${idx + 1}`,
      color: p.color || CHEF_COLORS[idx % CHEF_COLORS.length],
      chefStyle: p.chefStyle || DEFAULT_CHEF_STYLES[idx % DEFAULT_CHEF_STYLES.length],
      x: w.x,
      z: w.z,
      vx: 0,
      vz: 0,
      rot: 0, // 0 = facing +Z (south), PI = facing -Z (north)
      speed: 0,
      dashTimer: 0,
      dashCooldown: 0,
      actionCooldown: 0,
      dashDirX: 0,
      dashDirZ: 1,
      heldItem: null,
      targetTileIndex: -1,
      chopping: false,
      choppingTileIndex: -1,
      washing: false,
      washingTileIndex: -1,
      spraying: false,
      chopTickTimer: 0,
      emoteCooldown: 0,
      activeEmote: null,
      emoteTimer: 0,
      socialCooldown: 0,
      rootTimer: 0,
      stunTimer: 0,
      knockbackTimer: 0,
      knockbackDuration: 0,
      knockbackVx: 0,
      knockbackVz: 0,
      socialAnimKind: null,
      socialAnimTimer: 0,
      speedBoostTimer: 0,
      sharpKnifeTimer: 0,
      input: { moveX: 0, moveZ: 0, workHold: false },
      actionAnim: 0, // brief pop on interact/throw
      throwAnim: 0,
      clientCtrlAt: -Infinity,
      clientSeq: -1,
      latencyMs: 0,
    };
  });

  const tutorialQueue = isTutorial ? [...levelDef.recipes] : [];
  const defaultTargets = levelDef.targetOrders || { normal: 6, hard: 8 };
  const normalTarget = defaultTargets.normal || 6;
  const orderTarget = isTutorial
    ? tutorialQueue.length
    : typeof options.orderTarget === 'number' && options.orderTarget > 0
      ? Math.round(options.orderTarget)
      : difficultyMode === 'hard'
        ? Math.ceil(normalTarget * HARD_ORDER_MULT)
        : normalTarget;
  const durationScale = !isTutorial && difficultyMode === 'hard' ? 0.85 : 1.0;
  const hardOrderPenalty = !isTutorial && difficultyMode === 'hard' ? HARD_ORDER_TIME_PENALTY : 0;
  function rollWaveDelay() {
    if (typeof options.waveFollowupDelay === 'number' && options.waveFollowupDelay >= 0) {
      return options.waveFollowupDelay;
    }
    return WAVE_SPAWN_DELAY_MIN + rng() * (WAVE_SPAWN_DELAY_MAX - WAVE_SPAWN_DELAY_MIN);
  }
  const initialWaveSpawn =
    typeof options.initialWaveSpawn === 'number' && options.initialWaveSpawn > 0
      ? Math.round(options.initialWaveSpawn)
      : null;
  const durationTotal = Math.round(levelDef.duration * durationScale);
  const prepDuration = isTutorial
    ? 0
    : typeof options.prepDuration === 'number'
      ? Math.max(0, options.prepDuration)
      : PREP_DURATION;
  const waveCooldownDuration =
    typeof options.waveCooldown === 'number'
      ? Math.max(0, options.waveCooldown)
      : difficultyMode === 'hard'
        ? 0
        : WAVE_COOLDOWN;

  const sim = {
    levelId: levelDef.id,
    levelDef,
    difficulty: difficultyMode,
    orderTarget,
    victory: false,
    isTutorial,
    tutorialQueue,
    tutorialIndex: 0,
    tutorialDone: [],
    cols,
    rows,
    tiles,
    chefs,
    orders: [],
    floorItems: [], // { x, z, item }
    projectiles: [], // { id, x, y, z, vx, vy, vz, item, ownerId, age }
    powerUps: [], // { id, type: 'speed_boots'|'sharp_knife'|'time_freeze', x, z, ttl }
    powerUpSpawnTimer: 14.0,
    timeFreezeTimer: 0,
    pendingPlates: [], // countdown timers
    events: [],
    time: 0,
    timeLeft: durationTotal,
    durationTotal,
    prepTimer: prepDuration,
    prepDuration,
    waveCooldown: 0,
    waveCooldownDuration,
    waveNumber: 0,
    waveSize: 0,
    waveMaxActive: 0,
    waveRemaining: 0,
    waveSpawnTimer: 0,
    score: 0,
    combo: 0,
    servedCount: 0,
    failedCount: 0,
    tipsTotal: 0,
    firesOut: 0,
    maxCombo: 0,
    orderTimer: 1.5,
    gameOver: false,
    paused: false,
  };

  function emit(type, payload = {}) {
    sim.events.push({ type, ...payload });
  }

  function tileAt(col, row) {
    if (col < 0 || col >= cols || row < 0 || row >= rows) return null;
    return tiles[row * cols + col];
  }

  // A solid tile is only reachable by chefs if at least one orthogonal neighbor is FLOOR
  function isTileReachable(tile) {
    if (!tile) return false;
    const n1 = tileAt(tile.col + 1, tile.row);
    const n2 = tileAt(tile.col - 1, tile.row);
    const n3 = tileAt(tile.col, tile.row + 1);
    const n4 = tileAt(tile.col, tile.row - 1);
    return (
      (n1 && n1.type === TILE_TYPE.FLOOR) ||
      (n2 && n2.type === TILE_TYPE.FLOOR) ||
      (n3 && n3.type === TILE_TYPE.FLOOR) ||
      (n4 && n4.type === TILE_TYPE.FLOOR)
    );
  }

  function findPlateReturnTile() {
    const primary = tiles.find((t) => t.type === TILE_TYPE.PLATE_RETURN && !t.item && isTileReachable(t));
    if (primary) return primary;
    const anchor = tiles.find((t) => t.type === TILE_TYPE.PLATE_RETURN) || { x: 0, z: 0 };
    let best = null;
    let bestDist = Infinity;
    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      if (t.type !== TILE_TYPE.COUNTER || t.item || t.fire > 0) continue;
      if (!isTileReachable(t)) continue;
      const d = Math.hypot(t.x - anchor.x, t.z - anchor.z);
      if (d < bestDist) {
        bestDist = d;
        best = t;
      }
    }
    return best;
  }

  function spawnFloorPowerUp(forcedType = null, forcedTileIdx = null) {
    if (sim.isTutorial || sim.powerUps.length >= 2) return null;
    let tile = null;
    if (typeof forcedTileIdx === 'number' && tiles[forcedTileIdx]?.type === TILE_TYPE.FLOOR) {
      tile = tiles[forcedTileIdx];
    } else {
      const candidates = [];
      for (let i = 0; i < tiles.length; i++) {
        const t = tiles[i];
        if (t.type !== TILE_TYPE.FLOOR || t.fire > 0) continue;
        const tooCloseToChef = sim.chefs.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < TILE * 1.1);
        const tooCloseToPU = sim.powerUps.some((p) => Math.hypot(p.x - t.x, p.z - t.z) < TILE * 1.8);
        if (!tooCloseToChef && !tooCloseToPU) candidates.push(t);
      }
      if (candidates.length === 0) return null;
      tile = candidates[Math.floor(rng() * candidates.length)];
    }
    const type =
      forcedType === 'speed_boots' || forcedType === 'sharp_knife' || forcedType === 'time_freeze'
        ? forcedType
        : (() => {
            const r = rng();
            if (r < 0.15) return 'time_freeze'; // rare freeze power-up
            return r < 0.575 ? 'speed_boots' : 'sharp_knife';
          })();
    const pu = { id: nextPowerUpId++, type, x: tile.x, z: tile.z, ttl: POWERUP_TTL };
    sim.powerUps.push(pu);
    emit('powerup_spawn', { id: pu.id, kind: type, x: tile.x, z: tile.z });
    return pu;
  }

  function tileIndexOf(tile) {
    if (!tile) return -1;
    return tile.row * cols + tile.col;
  }

  function worldToGrid(x, z) {
    const col = Math.round(x / TILE + (cols - 1) / 2);
    const row = Math.round(z / TILE + (rows - 1) / 2);
    return { col, row };
  }

  function findChef(chefId) {
    return sim.chefs.find((c) => c.id === chefId) || null;
  }

  function spawnOrder(forcedRecipeId = null, bonusTime = 0, silent = false) {
    if (sim.orders.length >= MAX_ORDERS) return false;
    const pool = levelDef.recipes;
    const recipeId = forcedRecipeId || pool[Math.floor(rng() * pool.length)];
    const recipe = RECIPES[recipeId];
    if (!recipe) return false;
    const effectiveLimit = Math.max(25, Math.round(recipe.timeLimit - hardOrderPenalty + bonusTime));
    const order = {
      id: nextOrderId++,
      recipeId,
      name: recipe.name,
      shortName: recipe.shortName,
      points: recipe.points,
      timeLeft: effectiveLimit,
      timeLimit: effectiveLimit,
      icons: recipe.icons,
      kind: recipe.kind,
      badgeGradient: recipe.badgeGradient,
    };
    sim.orders.push(order);
    if (!silent) emit('order_new', { orderId: order.id, recipeId, kind: recipe.kind });
    return true;
  }

  function spawnWave() {
    const baseSize =
      typeof options.fixedWaveSize === 'number' && options.fixedWaveSize > 0
        ? Math.round(options.fixedWaveSize)
        : WAVE_SIZES[Math.floor(rng() * WAVE_SIZES.length)];
    const batchSize =
      !isTutorial && difficultyMode === 'hard' ? Math.ceil(baseSize * HARD_ORDER_MULT) : baseSize;
    const [minActive, maxActive] =
      !isTutorial && difficultyMode === 'hard' ? WAVE_ACTIVE_RANGE_HARD : WAVE_ACTIVE_RANGE_NORMAL;
    const rolledMaxActive =
      typeof options.maxActiveOrders === 'number' && options.maxActiveOrders > 0
        ? Math.round(options.maxActiveOrders)
        : minActive + Math.floor(rng() * (maxActive - minActive + 1));
    sim.waveNumber += 1;
    sim.waveSize = batchSize;
    sim.waveMaxActive = clamp(rolledMaxActive, 1, MAX_ORDERS);
    // Open every wave (Normal & Hard) with 1-2 customers only; follow-up batches of 1-2 build up to waveMaxActive
    const openingBatch = 1 + Math.floor(rng() * 2);
    const requestedOpen = initialWaveSpawn !== null ? initialWaveSpawn : openingBatch;
    const openCount = Math.min(batchSize, sim.waveMaxActive, requestedOpen, MAX_ORDERS - sim.orders.length);
    for (let i = 0; i < openCount; i++) {
      spawnOrder(null, i * 2, true);
    }
    sim.waveRemaining = Math.max(0, batchSize - openCount);
    sim.waveSpawnTimer = sim.waveRemaining > 0 ? rollWaveDelay() : 0;
    emit('wave_start', {
      waveNumber: sim.waveNumber,
      waveSize: batchSize,
      waveMaxActive: sim.waveMaxActive,
      opening: openCount,
    });
  }

  // Tutorial spawns 1 dish at a time; regular matches wait out 30s prep before Wave 1 (unless prepDuration===0)
  if (isTutorial) {
    if (tutorialQueue.length > 0) spawnOrder(tutorialQueue[0]);
  } else if (sim.prepTimer <= 0) {
    spawnWave();
  }

  // Compute the best solid station tile right in front of the chef
  function updateTargetTile(chef) {
    chef.targetTileIndex = findTargetTileIndex(chef, tiles, cols, rows);
  }

  function resolveCollisions(chef) {
    resolveChefCollisions(chef, tiles, cols, rows);
  }

  function findNearestFloorItem(chef) {
    let bestIdx = -1;
    let bestDist = TILE * 0.95;
    for (let i = 0; i < sim.floorItems.length; i++) {
      const fi = sim.floorItems[i];
      const d = Math.hypot(fi.x - chef.x, fi.z - chef.z);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  function servePlate(chef, plate, tile) {
    // Match against oldest matching order first
    let matchIdx = -1;
    let bestTime = Infinity;
    for (let i = 0; i < sim.orders.length; i++) {
      const o = sim.orders[i];
      if (matchPlateToOrder(plate, o.recipeId) && o.timeLeft < bestTime) {
        bestTime = o.timeLeft;
        matchIdx = i;
      }
    }

    chef.heldItem = null;
    chef.actionAnim = 1;
    sim.pendingPlates.push(PLATE_RETURN_DELAY);

    if (matchIdx >= 0) {
      const order = sim.orders.splice(matchIdx, 1)[0];
      sim.combo = Math.min(4, sim.combo + 1);
      sim.maxCombo = Math.max(sim.maxCombo, sim.combo);
      const timeRatio = clamp(order.timeLeft / order.timeLimit, 0, 1);
      const tip = Math.round(order.points * 0.25 * timeRatio * (0.7 + sim.combo * 0.3));
      const gained = order.points + tip;
      sim.score += gained;
      sim.tipsTotal += tip;
      sim.servedCount += 1;
      emit('serve_ok', {
        orderId: order.id,
        x: tile.x,
        z: tile.z,
        recipeId: order.recipeId,
        points: order.points,
        tip,
        total: gained,
        combo: sim.combo,
      });
      // Tutorial progression: 1 of each recipe completes the tutorial!
      if (sim.isTutorial) {
        if (!sim.tutorialDone.includes(order.recipeId)) {
          sim.tutorialDone.push(order.recipeId);
        }
        sim.tutorialIndex += 1;
        if (sim.tutorialIndex >= sim.tutorialQueue.length) {
          sim.gameOver = true;
          sim.victory = true;
          emit('game_over', {
            victory: true,
            score: sim.score,
            stars: 3,
            servedCount: sim.servedCount,
            orderTarget: sim.orderTarget,
            tutorialComplete: true,
          });
        } else {
          spawnOrder(sim.tutorialQueue[sim.tutorialIndex]);
        }
      } else if (sim.servedCount >= sim.orderTarget) {
        sim.gameOver = true;
        sim.victory = true;
        emit('game_over', {
          victory: true,
          score: sim.score,
          stars: getStarRating(),
          servedCount: sim.servedCount,
          orderTarget: sim.orderTarget,
        });
      } else if (sim.orders.length === 0 && sim.waveRemaining === 0 && sim.prepTimer <= 0 && sim.waveCooldown <= 0) {
        // Entire wave (active + remaining queued) cleared!
        if (sim.waveCooldownDuration > 0) {
          sim.waveCooldown = sim.waveCooldownDuration;
          emit('wave_clear', { waveNumber: sim.waveNumber, cooldown: sim.waveCooldown });
        } else {
          // Hard mode: zero rest break between waves
          spawnWave();
        }
      }
    } else {
      sim.combo = 0;
      sim.failedCount += 1;
      const penalty = Math.min(sim.score, 15);
      sim.score -= penalty;
      emit('serve_wrong', { x: tile.x, z: tile.z, penalty });
    }
  }

  function handleInteract(chef) {
    if (sim.gameOver || sim.paused) return;
    // Strict Chopping/Washing Lock + Stun + 180ms Action Cooldown to prevent spam/double-swap loops
    if (
      chef.chopping ||
      chef.choppingTileIndex >= 0 ||
      chef.washing ||
      chef.washingTileIndex >= 0 ||
      chef.stunTimer > 0 ||
      chef.actionCooldown > 0
    ) {
      return;
    }
    updateTargetTile(chef);

    const tile = chef.targetTileIndex >= 0 ? tiles[chef.targetTileIndex] : null;
    const held = chef.heldItem;
    chef.actionCooldown = ACTION_COOLDOWN;

    // 1. Check floor pickup if empty-handed and no item on targeted station
    if (!held && (!tile || (!tile.item && tile.type !== TILE_TYPE.CRATE))) {
      const fiIdx = findNearestFloorItem(chef);
      if (fiIdx >= 0) {
        const fi = sim.floorItems.splice(fiIdx, 1)[0];
        chef.heldItem = fi.item;
        chef.actionAnim = 1;
        emit('pickup', { x: fi.x, z: fi.z, chefId: chef.id });
        return;
      }
    }

    if (!tile) {
      // Drop item on floor if holding something and facing open space
      if (held) {
        const fx = chef.x + Math.sin(chef.rot) * (TILE * 0.55);
        const fz = chef.z + Math.cos(chef.rot) * (TILE * 0.55);
        const g = worldToGrid(fx, fz);
        const dest = tileAt(g.col, g.row);
        if (dest && !isSolidTile(dest)) {
          sim.floorItems.push({ x: fx, z: fz, item: held });
          chef.heldItem = null;
          chef.actionAnim = 1;
          emit('drop', { x: fx, z: fz, chefId: chef.id });
        }
      }
      return;
    }

    const onTile = tile.item;

    // 2. Serving Window
    if (tile.type === TILE_TYPE.SERVING) {
      if (held && held.kind === 'plate' && !held.dirty && held.contents.length > 0) {
        servePlate(chef, held, tile);
      } else {
        emit('bump', { x: tile.x, z: tile.z });
      }
      return;
    }

    // 3. Trash Bin
    if (tile.type === TILE_TYPE.TRASH) {
      if (!held) return;
      if (held.kind === 'ingredient') {
        chef.heldItem = null;
        chef.actionAnim = 1;
        emit('trash', { x: tile.x, z: tile.z });
      } else if (held.kind === 'plate' && !held.dirty && held.contents.length > 0) {
        held.contents = [];
        chef.actionAnim = 1;
        emit('trash', { x: tile.x, z: tile.z });
      } else if (held.kind === 'pot' || held.kind === 'pan') {
        if (held.ingredients.length > 0 || held.burned) {
          held.ingredients = [];
          held.cookProgress = 0;
          held.burnProgress = 0;
          held.burnTimeTotal = 0;
          held.burnTimeLeft = 0;
          held.burned = false;
          held.warned = false;
          chef.actionAnim = 1;
          emit('trash', { x: tile.x, z: tile.z });
        }
      }
      return;
    }

    // 4. Ingredient Crate
    if (tile.type === TILE_TYPE.CRATE) {
      if (!held && !onTile) {
        chef.heldItem = makeIngredient(tile.ingredient, 'raw');
        chef.actionAnim = 1;
        emit('pickup', { x: tile.x, z: tile.z, chefId: chef.id, ingredient: tile.ingredient });
        return;
      }
      // Fall through to allow placing items on top of crate if needed
    }

    // 5. Smart combine when holding something and tile has something
    if (held && onTile) {
      // Held ingredient -> tile cookware
      if ((onTile.kind === 'pot' || onTile.kind === 'pan') && canAddToCookware(onTile, held)) {
        onTile.ingredients.push({ type: held.type, state: 'chopped' });
        if (onTile.cookProgress >= 1) {
          onTile.cookProgress = Math.max(0.15, onTile.cookProgress * 0.55);
          onTile.burnProgress = 0;
          onTile.burnTimeTotal = 0;
          onTile.burnTimeLeft = 0;
          onTile.warned = false;
        }
        chef.heldItem = null;
        chef.actionAnim = 1;
        emit('cook_add', { x: tile.x, z: tile.z, kind: onTile.kind, ingredient: held.type });
        return;
      }

      // Held ingredient -> tile plate
      if (onTile.kind === 'plate' && held.kind === 'ingredient' && canAddIngredientToPlate(onTile, held.type, held.state)) {
        onTile.contents.push({ type: held.type, state: held.state });
        chef.heldItem = null;
        chef.actionAnim = 1;
        emit('plate_add', { x: tile.x, z: tile.z, ingredient: held.type });
        return;
      }

      // Held plate <- tile cookware
      if (held.kind === 'plate' && (onTile.kind === 'pot' || onTile.kind === 'pan') && canTransferCookwareToPlate(onTile, held)) {
        for (const ing of onTile.ingredients) {
          held.contents.push({ type: ing.type, state: 'cooked' });
        }
        onTile.ingredients = [];
        onTile.cookProgress = 0;
        onTile.burnProgress = 0;
        onTile.burnTimeTotal = 0;
        onTile.burnTimeLeft = 0;
        onTile.burned = false;
        onTile.warned = false;
        chef.actionAnim = 1;
        emit('plate_add', { x: tile.x, z: tile.z, kind: onTile.kind });
        return;
      }

      // Held cookware -> tile plate
      if ((held.kind === 'pot' || held.kind === 'pan') && onTile.kind === 'plate' && canTransferCookwareToPlate(held, onTile)) {
        for (const ing of held.ingredients) {
          onTile.contents.push({ type: ing.type, state: 'cooked' });
        }
        held.ingredients = [];
        held.cookProgress = 0;
        held.burnProgress = 0;
        held.burnTimeTotal = 0;
        held.burnTimeLeft = 0;
        held.burned = false;
        held.warned = false;
        chef.actionAnim = 1;
        emit('plate_add', { x: tile.x, z: tile.z, kind: held.kind });
        return;
      }

      // Held plate <- tile ingredient
      if (held.kind === 'plate' && onTile.kind === 'ingredient' && canAddIngredientToPlate(held, onTile.type, onTile.state)) {
        held.contents.push({ type: onTile.type, state: onTile.state });
        tile.item = null;
        chef.actionAnim = 1;
        emit('plate_add', { x: tile.x, z: tile.z, ingredient: onTile.type });
        return;
      }

      // If tile is stove, don't swap cookware with unrelated item accidentally
      if (tile.type === TILE_TYPE.STOVE) return;

      // Default: Swap on counters/chopping/conveyor
      if (tile.type === TILE_TYPE.COUNTER || tile.type === TILE_TYPE.CHOPPING || tile.type === TILE_TYPE.CONVEYOR) {
        tile.item = held;
        chef.heldItem = onTile;
        chef.actionAnim = 1;
        emit('drop', { x: tile.x, z: tile.z, chefId: chef.id });
      }
      return;
    }

    // 6. Holding nothing + tile has item -> pick up!
    if (!held && onTile) {
      if (tile.type === TILE_TYPE.SINK && onTile.kind === 'plate' && onTile.dirty && onTile.washProgress < 1) {
        // Allow picking up dirty plate or keep for washing (pick up is fine)
      }
      chef.heldItem = onTile;
      tile.item = null;
      chef.actionAnim = 1;
      emit('pickup', { x: tile.x, z: tile.z, chefId: chef.id });
      return;
    }

    // 7. Holding item + empty tile -> place down!
    if (held && !onTile) {
      // Only allow cookware or dirty plates on proper stations
      if (tile.type === TILE_TYPE.STOVE) {
        if (held.kind === 'pot' || held.kind === 'pan') {
          tile.item = held;
          chef.heldItem = null;
          chef.actionAnim = 1;
          emit('drop', { x: tile.x, z: tile.z, chefId: chef.id });
        }
        return;
      }
      if (tile.type === TILE_TYPE.SINK) {
        if (held.kind === 'plate' && held.dirty) {
          tile.item = held;
          chef.heldItem = null;
          chef.actionAnim = 1;
          emit('drop', { x: tile.x, z: tile.z, chefId: chef.id });
        }
        return;
      }
      if (tile.type === TILE_TYPE.PLATE_RETURN) return;

      tile.item = held;
      chef.heldItem = null;
      chef.actionAnim = 1;
      emit('drop', { x: tile.x, z: tile.z, chefId: chef.id });
    }
  }

  function handleThrow(chef) {
    if (sim.gameOver || sim.paused) return;
    if (
      chef.chopping ||
      chef.choppingTileIndex >= 0 ||
      chef.washing ||
      chef.washingTileIndex >= 0 ||
      chef.stunTimer > 0 ||
      chef.actionCooldown > 0
    ) {
      return;
    }
    if (!chef.heldItem) return;
    if (chef.heldItem.kind !== 'ingredient') return; // Only throw ingredients like Overcooked 2!
    chef.actionCooldown = ACTION_COOLDOWN;

    const fx = Math.sin(chef.rot);
    const fz = Math.cos(chef.rot);
    const speed = 9.2;
    sim.projectiles.push({
      id: nextItemId++,
      x: chef.x + fx * 0.45,
      y: 1.35,
      z: chef.z + fz * 0.45,
      vx: fx * speed,
      vy: 4.8,
      vz: fz * speed,
      item: chef.heldItem,
      ownerId: chef.id,
      age: 0,
    });
    chef.heldItem = null;
    chef.throwAnim = 1;
    emit('throw', { x: chef.x, z: chef.z, chefId: chef.id });
  }

  function startChoppingLock(chef, tileIdx) {
    const tile = tiles[tileIdx];
    if (!tile) return;
    chef.chopping = true;
    chef.choppingTileIndex = tileIdx;
    chef.washing = false;
    chef.washingTileIndex = -1;
    chef.targetTileIndex = tileIdx;
    chef.vx = 0;
    chef.vz = 0;
    chef.speed = 0;
    chef.dashTimer = 0;
    chef.rot = Math.atan2(tile.x - chef.x, tile.z - chef.z);
    chef.chopTickTimer = 0;
  }

  function startWashingLock(chef, tileIdx) {
    const tile = tiles[tileIdx];
    if (!tile) return;
    chef.washing = true;
    chef.washingTileIndex = tileIdx;
    chef.chopping = false;
    chef.choppingTileIndex = -1;
    chef.targetTileIndex = tileIdx;
    chef.vx = 0;
    chef.vz = 0;
    chef.speed = 0;
    chef.dashTimer = 0;
    chef.rot = Math.atan2(tile.x - chef.x, tile.z - chef.z);
    chef.chopTickTimer = 0;
  }

  function handleWorkPress(chef) {
    if (sim.gameOver || sim.paused) return;
    if (chef.chopping || chef.choppingTileIndex >= 0 || chef.washing || chef.washingTileIndex >= 0 || chef.stunTimer > 0) return;
    updateTargetTile(chef);
    const tile = chef.targetTileIndex >= 0 ? tiles[chef.targetTileIndex] : null;

    // If holding extinguisher -> spraying happens while held
    if (chef.heldItem && chef.heldItem.kind === 'extinguisher') return;

    // Strict Chopping Lock: pressing E on a raw choppable item starts locked auto-chop until complete!
    if (
      !chef.heldItem &&
      tile &&
      tile.type === TILE_TYPE.CHOPPING &&
      tile.item &&
      tile.item.kind === 'ingredient' &&
      tile.item.state === 'raw' &&
      INGREDIENTS[tile.item.type]?.choppable
    ) {
      startChoppingLock(chef, chef.targetTileIndex);
      return;
    }

    // Strict Washing Lock: pressing E on a dirty plate in sink locks & washes automatically until clean!
    if (
      !chef.heldItem &&
      tile &&
      tile.type === TILE_TYPE.SINK &&
      tile.item &&
      tile.item.kind === 'plate' &&
      tile.item.dirty
    ) {
      startWashingLock(chef, chef.targetTileIndex);
      return;
    }

    // Otherwise if holding an ingredient -> throw it!
    if (chef.heldItem && chef.heldItem.kind === 'ingredient') {
      handleThrow(chef);
    }
  }

  function handleDash(chef) {
    if (sim.gameOver || sim.paused) return;
    if (
      chef.chopping ||
      chef.choppingTileIndex >= 0 ||
      chef.washing ||
      chef.washingTileIndex >= 0 ||
      chef.stunTimer > 0 ||
      chef.rootTimer > 0
    ) {
      return;
    }
    if (chef.dashCooldown > 0) return;
    chef.dashTimer = DASH_DURATION;
    chef.dashCooldown = DASH_COOLDOWN;
    chef.dashDirX = Math.sin(chef.rot);
    chef.dashDirZ = Math.cos(chef.rot);
    emit('dash', { x: chef.x, z: chef.z, chefId: chef.id });
  }

  function triggerEmote(chefId, emoteId) {
    if (sim.gameOver || sim.paused) return false;
    if (!EMOTE_TYPES.includes(emoteId)) return false;
    const chef = findChef(chefId);
    if (!chef || chef.emoteCooldown > 0) return false;
    chef.emoteCooldown = EMOTE_COOLDOWN;
    chef.activeEmote = emoteId;
    chef.emoteTimer = EMOTE_DURATION;
    emit('emote', { chefId: chef.id, emoteId, x: chef.x, z: chef.z });
    return true;
  }

  function findSocialTarget(attacker) {
    const fx = Math.sin(attacker.rot);
    const fz = Math.cos(attacker.rot);
    const maxDist = TILE * 1.45;
    let best = null;
    let bestScore = Infinity;
    for (let i = 0; i < sim.chefs.length; i++) {
      const other = sim.chefs[i];
      if (!other || other.id === attacker.id) continue;
      const dx = other.x - attacker.x;
      const dz = other.z - attacker.z;
      const dist = Math.hypot(dx, dz);
      if (dist > maxDist) continue;
      const dot = dist > 0.01 ? (dx * fx + dz * fz) / dist : 1;
      const score = dist - dot * 0.45;
      if (score < bestScore) {
        bestScore = score;
        best = other;
      }
    }
    return best;
  }

  function triggerSocialAction(chefId, kind) {
    if (sim.gameOver || sim.paused) return false;
    if (kind !== 'grab' && kind !== 'shove' && kind !== 'bonk') return false;
    const chef = findChef(chefId);
    if (!chef) return false;
    if (
      chef.socialCooldown > 0 ||
      chef.stunTimer > 0 ||
      chef.chopping ||
      chef.choppingTileIndex >= 0 ||
      chef.washing ||
      chef.washingTileIndex >= 0
    ) {
      return false;
    }
    const target = findSocialTarget(chef);
    if (!target) return false;

    // Unified 3.0s cooldown shared across grab, shove, and bonk!
    chef.socialCooldown = SOCIAL_COOLDOWN;
    chef.actionAnim = 1;
    chef.rot = Math.atan2(target.x - chef.x, target.z - chef.z);
    chef.socialAnimKind = kind;
    chef.socialAnimTimer = kind === 'grab' ? JAMBAK_DURATION : 0.34;
    // IMPORTANT: Never drop or modify target.heldItem!
    if (kind === 'grab') {
      target.rootTimer = Math.max(target.rootTimer || 0, JAMBAK_DURATION);
      target.vx = 0;
      target.vz = 0;
      target.speed = 0;
      target.dashTimer = 0;
      emit('social_grab', { chefId: chef.id, targetId: target.id, x: target.x, z: target.z });
    } else if (kind === 'shove') {
      const pushDur = THROW_TEAMMATE_DURATION;
      const fx = Math.sin(chef.rot);
      const fz = Math.cos(chef.rot);
      target.knockbackDuration = pushDur;
      target.knockbackTimer = pushDur;
      target.knockbackVx = fx * (THROW_TEAMMATE_DIST / pushDur);
      target.knockbackVz = fz * (THROW_TEAMMATE_DIST / pushDur);
      target.chopping = false;
      target.choppingTileIndex = -1;
      target.washing = false;
      target.washingTileIndex = -1;
      target.dashTimer = 0;
      target.throwAnim = 1;
      emit('social_shove', { chefId: chef.id, targetId: target.id, x: target.x, z: target.z });
    } else if (kind === 'bonk') {
      target.stunTimer = Math.max(target.stunTimer || 0, STUN_DURATION);
      target.chopping = false;
      target.choppingTileIndex = -1;
      target.washing = false;
      target.washingTileIndex = -1;
      target.vx = 0;
      target.vz = 0;
      target.speed = 0;
      target.dashTimer = 0;
      emit('social_bonk', { chefId: chef.id, targetId: target.id, x: target.x, z: target.z });
    }
    return true;
  }

  function isClientControlled(chef) {
    return chef.clientCtrlAt >= 0 && sim.time - chef.clientCtrlAt <= CLIENT_CTRL_TIMEOUT;
  }

  function applyClientState(chefId, state) {
    if (!state || sim.gameOver || sim.paused) return false;
    const chef = findChef(chefId);
    if (!chef) return false;

    const seq = typeof state.seq === 'number' && Number.isFinite(state.seq) ? state.seq : null;
    if (seq !== null && seq <= chef.clientSeq) return false;

    const sx = Number(state.x);
    const sz = Number(state.z);
    if (!Number.isFinite(sx) || !Number.isFinite(sz)) return false;

    if (seq !== null) chef.clientSeq = seq;

    // While strictly locked chopping/washing or controlled by social effect, keep Host authoritative
    if (
      chef.chopping ||
      chef.choppingTileIndex >= 0 ||
      chef.washing ||
      chef.washingTileIndex >= 0 ||
      chef.stunTimer > 0 ||
      chef.rootTimer > 0 ||
      chef.knockbackTimer > 0
    ) {
      chef.clientCtrlAt = sim.time;
      return true;
    }

    // Sanity check: prevent physically impossible teleport jumps
    const elapsed = chef.clientCtrlAt >= 0 ? clamp(sim.time - chef.clientCtrlAt, 0.016, 0.5) : 0.25;
    const maxDist = DASH_SPEED * elapsed + 1.6;
    const dist = Math.hypot(sx - chef.x, sz - chef.z);
    if (dist > maxDist) {
      return false;
    }

    chef.x = sx;
    chef.z = sz;

    const svx = Number(state.vx);
    const svz = Number(state.vz);
    if (Number.isFinite(svx) && Number.isFinite(svz)) {
      const sp = Math.hypot(svx, svz);
      const cap = DASH_SPEED * 1.08;
      if (sp > cap && sp > 0) {
        const k = cap / sp;
        chef.vx = svx * k;
        chef.vz = svz * k;
        chef.speed = cap;
      } else {
        chef.vx = svx;
        chef.vz = svz;
        chef.speed = sp;
      }
    }

    const srot = Number(state.rot);
    if (Number.isFinite(srot)) {
      chef.rot = srot;
    }

    resolveChefCollisions(chef, tiles, cols, rows);
    updateTargetTile(chef);
    chef.clientCtrlAt = sim.time;
    return true;
  }

  function setChefLatency(chefId, rttMs) {
    const chef = findChef(chefId);
    const val = Number(rttMs);
    if (!chef || !Number.isFinite(val)) return;
    const clamped = clamp(val, 0, 1500);
    chef.latencyMs = chef.latencyMs > 0 ? chef.latencyMs * 0.6 + clamped * 0.4 : clamped;
  }

  function setInput(chefId, input) {
    const chef = findChef(chefId);
    if (!chef) return;
    chef.input.moveX = clamp(Number(input.moveX) || 0, -1, 1);
    chef.input.moveZ = clamp(Number(input.moveZ) || 0, -1, 1);
    chef.input.workHold = Boolean(input.workHold);
  }

  function triggerAction(chefId, action, clientState = null) {
    const chef = findChef(chefId);
    if (!chef) return;
    if (clientState) {
      applyClientState(chefId, clientState);
    }
    if (action === 'interact') handleInteract(chef);
    else if (action === 'dash') handleDash(chef);
    else if (action === 'throw') handleThrow(chef);
    else if (action === 'work') handleWorkPress(chef);
  }

  function stepProjectiles(dt) {
    for (let i = sim.projectiles.length - 1; i >= 0; i--) {
      const p = sim.projectiles[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.vy -= GRAVITY * dt;
      p.y += p.vy * dt;

      const g = worldToGrid(p.x, p.z);
      const tile = tileAt(g.col, g.row);

      // Check landing on pot/pan mid-flight
      if (tile && tile.item && (tile.item.kind === 'pot' || tile.item.kind === 'pan') && p.y <= 1.65 && p.vy < 0) {
        if (canAddToCookware(tile.item, p.item)) {
          tile.item.ingredients.push({ type: p.item.type, state: 'chopped' });
          emit('cook_add', { x: tile.x, z: tile.z, kind: tile.item.kind, ingredient: p.item.type });
          sim.projectiles.splice(i, 1);
          continue;
        }
      }

      // Check landing on counter / chopping board
      if (tile && isSolidTile(tile) && p.y <= 1.15 && p.vy < 0 && p.age > 0.08) {
        if (!tile.item && (tile.type === TILE_TYPE.COUNTER || tile.type === TILE_TYPE.CHOPPING || tile.type === TILE_TYPE.CONVEYOR)) {
          tile.item = p.item;
          emit('drop', { x: tile.x, z: tile.z });
          sim.projectiles.splice(i, 1);
          continue;
        }
        // Bounce onto floor or trash
        if (tile.type === TILE_TYPE.TRASH) {
          emit('trash', { x: tile.x, z: tile.z });
          sim.projectiles.splice(i, 1);
          continue;
        }
        p.vx *= -0.25;
        p.vz *= -0.25;
        p.vy = 0;
      }

      // Hit floor
      if (p.y <= 0.25 || p.age > 2.5) {
        const minX = -((cols - 1) / 2) * TILE;
        const maxX = ((cols - 1) / 2) * TILE;
        const minZ = -((rows - 1) / 2) * TILE;
        const maxZ = ((rows - 1) / 2) * TILE;
        const lx = clamp(p.x, minX, maxX);
        const lz = clamp(p.z, minZ, maxZ);
        sim.floorItems.push({ x: lx, z: lz, item: p.item });
        emit('drop', { x: lx, z: lz });
        sim.projectiles.splice(i, 1);
      }
    }
  }

  function stepConveyors(dt) {
    const beltSpeed = 0.72; // tiles per second
    const moved = new Set();

    for (const tile of tiles) {
      if (tile.type !== TILE_TYPE.CONVEYOR || !tile.item) continue;
      if (moved.has(tile.item.id)) continue;

      tile.conveyorProgress += beltSpeed * dt;
      if (tile.conveyorProgress >= 1) {
        const nx = tile.col + tile.conveyorDir.x;
        const nz = tile.row + tile.conveyorDir.z;
        const nextTile = tileAt(nx, nz);
        if (nextTile && nextTile.type === TILE_TYPE.CONVEYOR && !nextTile.item) {
          nextTile.item = tile.item;
          nextTile.conveyorProgress = 0;
          tile.item = null;
          tile.conveyorProgress = 0;
          moved.add(nextTile.item.id);
        } else {
          // Wrap around loop on same row if no adjacent belt
          const oppDir = -tile.conveyorDir.x;
          let scanCol = tile.col;
          while (true) {
            const prev = tileAt(scanCol + oppDir, tile.row);
            if (prev && prev.type === TILE_TYPE.CONVEYOR) scanCol += oppDir;
            else break;
          }
          const wrapTile = tileAt(scanCol, tile.row);
          if (wrapTile && wrapTile !== tile && !wrapTile.item) {
            wrapTile.item = tile.item;
            wrapTile.conveyorProgress = 0;
            tile.item = null;
            tile.conveyorProgress = 0;
            moved.add(wrapTile.item.id);
          } else {
            tile.conveyorProgress = 0.99;
          }
        }
      }
    }
  }

  function step(dt) {
    if (sim.gameOver || sim.paused) return;
    dt = clamp(dt, 0, 0.05);
    sim.time += dt;
    sim.timeFreezeTimer = Math.max(0, (sim.timeFreezeTimer || 0) - dt);
    const frozen = sim.timeFreezeTimer > 0;

    // 1. Shift timer & Wave-based order lifecycle (unlimited time in Tutorial Mode)
    if (!sim.isTutorial) {
      if (sim.prepTimer > 0) {
        // 30-second kitchen prep phase: chefs can chop/cook freely, shift timer paused, no customers yet
        if (!frozen) {
          sim.prepTimer = Math.max(0, sim.prepTimer - dt);
          if (sim.prepTimer <= 0) {
            spawnWave();
          }
        }
      } else if (!frozen) {
        sim.timeLeft = Math.max(0, sim.timeLeft - dt);
        if (sim.timeLeft <= 0) {
          sim.gameOver = true;
          sim.victory = false;
          emit('game_over', {
            victory: false,
            score: sim.score,
            stars: 0,
            servedCount: sim.servedCount,
            orderTarget: sim.orderTarget,
          });
          return;
        }

        // 2. Wave cooldown (Normal 7s, Hard 0s) OR periodic drip-feed arrivals within active wave
        if (sim.waveCooldown > 0) {
          sim.waveCooldown = Math.max(0, sim.waveCooldown - dt);
          if (sim.waveCooldown <= 0) {
            spawnWave();
          }
        } else {
          // Bring in follow-up batches of 1-2 customers strictly every 5.9-15.0s until waveMaxActive is reached
          if (sim.waveRemaining > 0) {
            const cap = sim.waveMaxActive || MAX_ORDERS;
            if (sim.orders.length >= cap) {
              if (sim.waveSpawnTimer < WAVE_SPAWN_DELAY_MIN) {
                sim.waveSpawnTimer = rollWaveDelay();
              }
            } else {
              sim.waveSpawnTimer = Math.max(0, sim.waveSpawnTimer - dt);
              if (sim.waveSpawnTimer <= 0) {
                const openSlots = Math.min(cap - sim.orders.length, sim.waveRemaining);
                const batchCount = Math.min(openSlots, 1 + Math.floor(rng() * 2));
                let spawned = 0;
                for (let bi = 0; bi < batchCount; bi++) {
                  if (spawnOrder(null, bi * 2)) spawned += 1;
                }
                if (spawned > 0) {
                  sim.waveRemaining -= spawned;
                  sim.waveSpawnTimer = sim.waveRemaining > 0 ? rollWaveDelay() : 0;
                }
              }
            }
          }

          for (let i = sim.orders.length - 1; i >= 0; i--) {
            const o = sim.orders[i];
            o.timeLeft -= dt;
            if (o.timeLeft <= 0) {
              sim.orders.splice(i, 1);
              sim.combo = 0;
              sim.failedCount += 1;
              const penalty = Math.min(sim.score, 20);
              sim.score -= penalty;
              emit('order_expire', { orderId: o.id, penalty });
            }
          }
          if (sim.orders.length === 0 && sim.waveRemaining === 0 && !sim.gameOver) {
            if (sim.waveCooldownDuration > 0) {
              sim.waveCooldown = sim.waveCooldownDuration;
              emit('wave_clear', { waveNumber: sim.waveNumber, cooldown: sim.waveCooldown });
            } else {
              spawnWave();
            }
          }
        }
      }

      // 2b. Floor power-up spawning (strictly after 30s prep finishes!) & 10s expiry
      if (sim.prepTimer <= 0 && !frozen) {
        sim.powerUpSpawnTimer -= dt;
        if (sim.powerUpSpawnTimer <= 0) {
          spawnFloorPowerUp();
          sim.powerUpSpawnTimer = 18.0 + rng() * 6.0;
        }
      }
      for (let i = sim.powerUps.length - 1; i >= 0; i--) {
        sim.powerUps[i].ttl -= dt;
        if (sim.powerUps[i].ttl <= 0) sim.powerUps.splice(i, 1);
      }
    }

    // 3. Pending dirty plate returns (ONLY onto reachable tiles — never corner traps!)
    for (let i = sim.pendingPlates.length - 1; i >= 0; i--) {
      sim.pendingPlates[i] -= dt;
      if (sim.pendingPlates[i] <= 0) {
        const retTile = findPlateReturnTile();
        if (retTile) {
          retTile.item = makePlate(true);
          sim.pendingPlates.splice(i, 1);
          emit('plate_return', { x: retTile.x, z: retTile.z });
        } else {
          sim.pendingPlates[i] = 1.0; // wait for reachable empty spot
        }
      }
    }

    // 4. Chefs movement, strict chopping/washing locks, dash, social effects, buffs, fire extinguishing
    for (const chef of sim.chefs) {
      chef.actionAnim = Math.max(0, chef.actionAnim - dt * 5);
      chef.throwAnim = Math.max(0, chef.throwAnim - dt * 4);
      chef.actionCooldown = Math.max(0, chef.actionCooldown - dt);
      chef.emoteCooldown = Math.max(0, (chef.emoteCooldown || 0) - dt);
      chef.socialCooldown = Math.max(0, (chef.socialCooldown || 0) - dt);
      chef.rootTimer = Math.max(0, (chef.rootTimer || 0) - dt);
      chef.stunTimer = Math.max(0, (chef.stunTimer || 0) - dt);
      chef.speedBoostTimer = Math.max(0, (chef.speedBoostTimer || 0) - dt);
      chef.sharpKnifeTimer = Math.max(0, (chef.sharpKnifeTimer || 0) - dt);
      if (chef.socialAnimTimer > 0) {
        chef.socialAnimTimer = Math.max(0, chef.socialAnimTimer - dt);
        if (chef.socialAnimTimer <= 0) chef.socialAnimKind = null;
      }
      if (chef.emoteTimer > 0) {
        chef.emoteTimer = Math.max(0, chef.emoteTimer - dt);
        if (chef.emoteTimer <= 0) chef.activeEmote = null;
      }
      chef.spraying = false;

      // Power-up auto pickup when walking across floor power-up
      for (let pi = sim.powerUps.length - 1; pi >= 0; pi--) {
        const pu = sim.powerUps[pi];
        if (Math.hypot(chef.x - pu.x, chef.z - pu.z) <= 0.78) {
          if (pu.type === 'speed_boots') chef.speedBoostTimer = SPEED_BOOTS_DURATION;
          else if (pu.type === 'time_freeze') sim.timeFreezeTimer = Math.max(sim.timeFreezeTimer || 0, TIME_FREEZE_DURATION);
          else chef.sharpKnifeTimer = SHARP_KNIFE_DURATION;
          emit('powerup_pickup', { chefId: chef.id, kind: pu.type, x: pu.x, z: pu.z });
          sim.powerUps.splice(pi, 1);
        }
      }

      // Social knockback (lempar teman 1.3 tiles) takes priority
      if (chef.knockbackTimer > 0) {
        chef.knockbackTimer = Math.max(0, chef.knockbackTimer - dt);
        chef.x += chef.knockbackVx * dt;
        chef.z += chef.knockbackVz * dt;
        chef.speed = Math.hypot(chef.knockbackVx, chef.knockbackVz);
        resolveChefCollisions(chef, tiles, cols, rows);
        updateTargetTile(chef);
        if (chef.knockbackTimer <= 0) chef.knockbackDuration = 0;
        continue;
      }

      // Stun (pukul 0.8s) or Root (jambak 0.65s) blocks motion cleanly without dropping held item
      if (chef.stunTimer > 0 || chef.rootTimer > 0) {
        chef.vx = 0;
        chef.vz = 0;
        chef.speed = 0;
        chef.dashTimer = 0;
        chef.dashCooldown = Math.max(0, (chef.dashCooldown || 0) - dt);
        continue;
      }

      const workMult = chef.sharpKnifeTimer > 0 ? 2.0 : 1.0;

      // Strict Chopping Lock: chef stays completely locked at board until ingredient finishes chopping!
      if (chef.choppingTileIndex >= 0) {
        const cTile = tiles[chef.choppingTileIndex];
        if (
          cTile &&
          cTile.type === TILE_TYPE.CHOPPING &&
          cTile.item &&
          cTile.item.kind === 'ingredient' &&
          cTile.item.state === 'raw' &&
          INGREDIENTS[cTile.item.type]?.choppable
        ) {
          chef.chopping = true;
          chef.washing = false;
          chef.targetTileIndex = chef.choppingTileIndex;
          chef.vx = 0;
          chef.vz = 0;
          chef.speed = 0;
          chef.dashTimer = 0;
          chef.dashCooldown = Math.max(0, chef.dashCooldown - dt);
          chef.rot = Math.atan2(cTile.x - chef.x, cTile.z - chef.z);

          const def = INGREDIENTS[cTile.item.type];
          cTile.item.chopProgress = Math.min(1, cTile.item.chopProgress + (dt * workMult) / def.chopTime);
          chef.chopTickTimer -= dt * workMult;
          if (chef.chopTickTimer <= 0) {
            chef.chopTickTimer = 0.22;
            emit('chop_hit', { x: cTile.x, z: cTile.z, ingredient: cTile.item.type });
          }
          if (cTile.item.chopProgress >= 1) {
            cTile.item.state = 'chopped';
            chef.chopping = false;
            chef.choppingTileIndex = -1;
            emit('chop_done', { x: cTile.x, z: cTile.z, ingredient: cTile.item.type });
          }
          continue;
        } else {
          chef.chopping = false;
          chef.choppingTileIndex = -1;
        }
      }

      // Strict Washing Lock: same UX as chopping!
      if (chef.washingTileIndex >= 0) {
        const wTile = tiles[chef.washingTileIndex];
        if (
          wTile &&
          wTile.type === TILE_TYPE.SINK &&
          wTile.item &&
          wTile.item.kind === 'plate' &&
          wTile.item.dirty
        ) {
          chef.washing = true;
          chef.chopping = false;
          chef.targetTileIndex = chef.washingTileIndex;
          chef.vx = 0;
          chef.vz = 0;
          chef.speed = 0;
          chef.dashTimer = 0;
          chef.dashCooldown = Math.max(0, chef.dashCooldown - dt);
          chef.rot = Math.atan2(wTile.x - chef.x, wTile.z - chef.z);

          wTile.item.washProgress = Math.min(1, wTile.item.washProgress + (dt * workMult) / WASH_TIME);
          chef.chopTickTimer -= dt * workMult;
          if (chef.chopTickTimer <= 0) {
            chef.chopTickTimer = 0.35;
            emit('wash_tick', { x: wTile.x, z: wTile.z });
          }
          if (wTile.item.washProgress >= 1) {
            wTile.item.dirty = false;
            wTile.item.contents = [];
            chef.washing = false;
            chef.washingTileIndex = -1;
            emit('wash_done', { x: wTile.x, z: wTile.z });
          }
          continue;
        } else {
          chef.washing = false;
          chef.washingTileIndex = -1;
        }
      }

      chef.chopping = false;
      chef.washing = false;
      if (isClientControlled(chef)) {
        // Client-authoritative movement: keep dash timers synced & gently coast between 22 Hz reports
        const hasBoots = chef.speedBoostTimer > 0;
        chef.dashCooldown = Math.max(0, (chef.dashCooldown || 0) - dt * (hasBoots ? 1.5 : 1.0));
        chef.dashTimer = Math.max(0, (chef.dashTimer || 0) - dt);
        const age = sim.time - chef.clientCtrlAt;
        const fade = age < 0.12 ? 1 : Math.max(0, 1 - (age - 0.12) / 0.15);
        if (fade > 0 && (chef.vx !== 0 || chef.vz !== 0)) {
          chef.x += chef.vx * dt * fade;
          chef.z += chef.vz * dt * fade;
          resolveChefCollisions(chef, tiles, cols, rows);
        }
        chef.speed = Math.hypot(chef.vx, chef.vz) * fade;
      } else {
        stepChefMotion(chef, dt, tiles, cols, rows);
      }
      updateTargetTile(chef);

      // Hold-work actions
      if (chef.input.workHold) {
        const tile = chef.targetTileIndex >= 0 ? tiles[chef.targetTileIndex] : null;

        // Spraying fire extinguisher
        if (chef.heldItem && chef.heldItem.kind === 'extinguisher') {
          chef.spraying = true;
          const fx = Math.sin(chef.rot);
          const fz = Math.cos(chef.rot);
          for (const t of tiles) {
            if (t.fire <= 0) continue;
            const dx = t.x - chef.x;
            const dz = t.z - chef.z;
            const dist = Math.hypot(dx, dz);
            if (dist < TILE * 2.5 && (dx * fx + dz * fz) / Math.max(0.01, dist) > 0.55) {
              t.fire = Math.max(0, t.fire - dt * 0.95);
              if (t.fire <= 0) {
                t.fireSpreadTimer = 0;
                sim.firesOut += 1;
                emit('fire_out', { x: t.x, z: t.z });
              }
            }
          }
        } else if (
          !chef.heldItem &&
          tile &&
          tile.type === TILE_TYPE.CHOPPING &&
          tile.item &&
          tile.item.kind === 'ingredient' &&
          tile.item.state === 'raw' &&
          INGREDIENTS[tile.item.type]?.choppable
        ) {
          startChoppingLock(chef, chef.targetTileIndex);
        } else if (
          !chef.heldItem &&
          tile &&
          tile.type === TILE_TYPE.SINK &&
          tile.item &&
          tile.item.kind === 'plate' &&
          tile.item.dirty
        ) {
          startWashingLock(chef, chef.targetTileIndex);
        }
      }
    }

    // Distance-based chef-to-chef separation (skip far chefs > 3.5 tiles & keep locked chopping/washing chefs immovable!)
    const skipDistSq = (TILE * 3.5) * (TILE * 3.5);
    const minDist = CHEF_RADIUS * 1.85;
    for (let i = 0; i < sim.chefs.length; i++) {
      for (let j = i + 1; j < sim.chefs.length; j++) {
        const a = sim.chefs[i];
        const b = sim.chefs[j];
        const aLocked = a.chopping || a.washing;
        const bLocked = b.chopping || b.washing;
        if (aLocked && bLocked) continue;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const distSq = dx * dx + dz * dz;
        if (distSq > skipDistSq) continue;
        if (distSq < minDist * minDist && distSq > 1e-8) {
          const d = Math.sqrt(distSq);
          const overlap = minDist - d;
          const nx = dx / d;
          const nz = dz / d;
          const aRemote = isClientControlled(a);
          const bRemote = isClientControlled(b);
          if (aLocked) {
            if (!bRemote) {
              b.x += nx * overlap;
              b.z += nz * overlap;
              resolveCollisions(b);
            }
          } else if (bLocked) {
            if (!aRemote) {
              a.x -= nx * overlap;
              a.z -= nz * overlap;
              resolveCollisions(a);
            }
          } else {
            const shareA = computeLatencyPushShare(a.latencyMs, b.latencyMs);
            const shareB = 1 - shareA;
            if (!aRemote) {
              a.x -= nx * overlap * shareA;
              a.z -= nz * overlap * shareA;
              resolveCollisions(a);
            }
            if (!bRemote) {
              b.x += nx * overlap * shareB;
              b.z += nz * overlap * shareB;
              resolveCollisions(b);
            }
          }
        }
      }
    }

    // 5. Stoves cooking & 2-phase burning (ancang-ancang + 5.5s danger) + fire spreading
    const cookMult = levelDef.cookSpeedMult || 1.0;
    for (const tile of tiles) {
      if (tile.type === TILE_TYPE.STOVE && tile.item && (tile.item.kind === 'pot' || tile.item.kind === 'pan')) {
        const cw = tile.item;
        const needed = cw.kind === 'pot' ? 3 : 1;
        if (cw.ingredients.length > 0 && !cw.burned) {
          if (cw.cookProgress < 1) {
            const cTime = getCookTimeForItem(cw) / cookMult;
            const fillFactor = cw.ingredients.length >= needed ? 1.0 : 0.45;
            cw.cookProgress = Math.min(1, cw.cookProgress + (dt / cTime) * fillFactor);
            cw.burnTimeTotal = 0;
            cw.burnTimeLeft = 0;
            if (cw.cookProgress >= 1) {
              if (!sim.isTutorial && cw.ingredients.length >= needed) {
                const bTime = getBurnTimeForItem(cw) / cookMult;
                cw.burnTimeTotal = +bTime.toFixed(2);
                cw.burnTimeLeft = +bTime.toFixed(2);
              }
              emit('cook_done', { x: tile.x, z: tile.z, kind: cw.kind });
            }
          } else if (!sim.isTutorial && !frozen) {
            // Only start burning once fully filled and cooked (paused during Tutorial or Time Freeze)
            if (cw.ingredients.length >= needed) {
              const bTime = getBurnTimeForItem(cw) / cookMult;
              cw.burnTimeTotal = +bTime.toFixed(2);
              cw.burnProgress = Math.min(1, cw.burnProgress + dt / bTime);
              cw.burnTimeLeft = +Math.max(0, bTime * (1 - cw.burnProgress)).toFixed(2);
              if (cw.burnTimeLeft <= BURN_DANGER_SECS && !cw.warned) {
                cw.warned = true;
                emit('burn_warn', { x: tile.x, z: tile.z, kind: cw.kind, timeLeft: cw.burnTimeLeft });
              }
              if (cw.burnProgress >= 1) {
                cw.burned = true;
                cw.burnTimeLeft = 0;
                tile.fire = 1.0;
                tile.fireSpreadTimer = 11.0;
                emit('fire_start', { x: tile.x, z: tile.z });
              }
            }
          }
        }
      }

      if (tile.fire > 0 && !frozen) {
        tile.fire = Math.min(1, tile.fire + dt * 0.08);
        tile.fireSpreadTimer -= dt;
        if (tile.fireSpreadTimer <= 0) {
          tile.fireSpreadTimer = 12.0;
          const dirs = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
          ];
          const candidates = dirs
            .map(([dc, dr]) => tileAt(tile.col + dc, tile.row + dr))
            .filter((n) => n && isSolidTile(n) && n.fire <= 0 && n.type !== TILE_TYPE.SINK && n.type !== TILE_TYPE.SERVING);
          if (candidates.length > 0) {
            const target = candidates[Math.floor(rng() * candidates.length)];
            target.fire = 0.75;
            target.fireSpreadTimer = 12.0;
            emit('fire_start', { x: target.x, z: target.z });
          }
        }
      }
    }

    // 6. Conveyor belts & thrown projectiles
    stepConveyors(dt);
    stepProjectiles(dt);
  }

  function getStarRating() {
    if (sim.isTutorial) return sim.gameOver ? 3 : sim.tutorialDone.length;
    const [s1, s2, s3] = levelDef.starThresholds;
    if (sim.score >= s3) return 3;
    if (sim.score >= s2) return 2;
    if (sim.score >= s1) return 1;
    return 0;
  }

  function getTutorialGuide() {
    if (!sim.isTutorial) return null;
    const order = sim.orders[0];
    if (!order) {
      return {
        doneCount: sim.tutorialDone.length,
        totalCount: sim.tutorialQueue.length,
        recipeName: 'Selesai!',
        stepText: 'Semua hidangan tutorial berhasil disajikan!',
      };
    }
    const recipe = RECIPES[order.recipeId];
    const allItems = [
      ...sim.chefs.map((c) => c.heldItem).filter(Boolean),
      ...tiles.map((t) => t.item).filter(Boolean),
    ];

    // Check if any plate already matches the tutorial order!
    const readyPlate = allItems.find((it) => it.kind === 'plate' && matchPlateToOrder(it, order.recipeId));
    if (readyPlate) {
      return {
        doneCount: sim.tutorialDone.length,
        totalCount: sim.tutorialQueue.length,
        recipeName: recipe.name,
        stepText: 'Hidangan sudah siap di piring! Antar & tekan [Space] di jendela saji merah-putih!',
      };
    }

    if (recipe.kind === 'soup') {
      const ingType = recipe.requires[0].type;
      const ingName = INGREDIENTS[ingType].name;
      const pot = allItems.find((it) => it.kind === 'pot' && it.ingredients.some((x) => x.type === ingType));
      if (pot && pot.ingredients.length >= 3 && pot.cookProgress >= 1) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: `Sup ${ingName} matang! Ambil Piring bersih [Space] lalu tuang dari panci [Space].`,
        };
      }
      if (pot && pot.ingredients.length >= 3) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: `Tunggu Sup ${ingName} matang di kompor, lalu siapkan Piring bersih!`,
        };
      }
      const inPot = pot ? pot.ingredients.length : 0;
      const hasChopped = allItems.some((it) => it.kind === 'ingredient' && it.type === ingType && it.state === 'chopped');
      const hasRaw = allItems.some((it) => it.kind === 'ingredient' && it.type === ingType && it.state === 'raw');
      if (hasChopped) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: `Masukkan ${ingName} potong ke dalam Panci di kompor (${inPot}/3) dengan [Space].`,
        };
      }
      if (hasRaw) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: `Taruh ${ingName} di Talenan [Space], lalu tahan [E] sampai selesai dipotong!`,
        };
      }
      return {
        doneCount: sim.tutorialDone.length,
        totalCount: sim.tutorialQueue.length,
        recipeName: recipe.name,
        stepText: `Ambil ${ingName} dari peti bahan [Space] (butuh 3 ${ingName} potong masuk panci: ${inPot}/3).`,
      };
    }

    if (recipe.kind === 'salad') {
      const hasLet = allItems.some(
        (it) =>
          (it.kind === 'ingredient' && it.type === 'lettuce' && it.state === 'chopped') ||
          (it.kind === 'plate' && it.contents.some((c) => c.type === 'lettuce'))
      );
      const hasTom = allItems.some(
        (it) =>
          (it.kind === 'ingredient' && it.type === 'tomato' && it.state === 'chopped') ||
          (it.kind === 'plate' && it.contents.some((c) => c.type === 'tomato'))
      );
      if (!hasLet) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: 'Ambil Selada dari peti [Space], taruh di Talenan, lalu tahan [E] untuk memotong.',
        };
      }
      if (!hasTom) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: 'Ambil Tomat dari peti [Space], taruh di Talenan, lalu tahan [E] untuk memotong.',
        };
      }
      return {
        doneCount: sim.tutorialDone.length,
        totalCount: sim.tutorialQueue.length,
        recipeName: recipe.name,
        stepText: 'Gabungkan Selada potong & Tomat potong di atas Piring bersih [Space], lalu sajikan!',
      };
    }

    // Burger recipes
    const pan = allItems.find((it) => it.kind === 'pan' && it.ingredients.length > 0);
    const hasCookedMeat =
      (pan && pan.cookProgress >= 1) ||
      allItems.some((it) => it.kind === 'plate' && it.contents.some((c) => c.type === 'meat' && c.state === 'cooked'));
    if (!hasCookedMeat) {
      if (pan && pan.ingredients.length > 0) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: 'Daging sedang digoreng di wajan! Sambil menunggu, siapkan Roti & bahan pelengkap di Piring.',
        };
      }
      const hasChoppedMeat = allItems.some((it) => it.kind === 'ingredient' && it.type === 'meat' && it.state === 'chopped');
      if (hasChoppedMeat) {
        return {
          doneCount: sim.tutorialDone.length,
          totalCount: sim.tutorialQueue.length,
          recipeName: recipe.name,
          stepText: 'Masukkan Daging potong ke Wajan di kompor [Space] untuk digoreng.',
        };
      }
      return {
        doneCount: sim.tutorialDone.length,
        totalCount: sim.tutorialQueue.length,
        recipeName: recipe.name,
        stepText: 'Ambil Daging dari peti [Space], potong di Talenan (tahan [E]), lalu goreng di Wajan!',
      };
    }

    const extras = recipe.requires
      .filter((r) => r.type !== 'meat' && r.type !== 'bun')
      .map((r) => INGREDIENTS[r.type].name);
    const extraTxt = extras.length > 0 ? ` + ${extras.join(' & ')} potong` : '';
    return {
      doneCount: sim.tutorialDone.length,
      totalCount: sim.tutorialQueue.length,
      recipeName: recipe.name,
      stepText: `Susun Roti + Daging matang${extraTxt} di atas Piring bersih [Space], lalu antar ke jendela saji!`,
    };
  }

  function drainEvents() {
    if (sim.events.length === 0) return [];
    const out = sim.events;
    sim.events = [];
    return out;
  }

  // Lean ~22 Hz pose packet (chef positions, velocities & action anims)
  function getPosePacket() {
    return {
      t: +sim.time.toFixed(3),
      chefs: sim.chefs.map((c) => ({
        id: c.id,
        x: +c.x.toFixed(3),
        z: +c.z.toFixed(3),
        vx: +c.vx.toFixed(2),
        vz: +c.vz.toFixed(2),
        rot: +c.rot.toFixed(3),
        speed: +c.speed.toFixed(2),
        dashTimer: +c.dashTimer.toFixed(3),
        targetTileIndex: c.targetTileIndex,
        chopping: c.chopping,
        washing: c.washing,
        spraying: c.spraying,
        actionAnim: +c.actionAnim.toFixed(2),
        throwAnim: +c.throwAnim.toFixed(2),
        activeEmote: c.activeEmote,
        emoteTimer: +c.emoteTimer.toFixed(2),
        emoteCooldown: +c.emoteCooldown.toFixed(2),
        socialCooldown: +c.socialCooldown.toFixed(2),
        rootTimer: +c.rootTimer.toFixed(2),
        stunTimer: +c.stunTimer.toFixed(2),
        knockbackTimer: +c.knockbackTimer.toFixed(2),
        knockbackDuration: +c.knockbackDuration.toFixed(2),
        socialAnimKind: c.socialAnimKind,
        socialAnimTimer: +c.socialAnimTimer.toFixed(2),
        speedBoostTimer: +c.speedBoostTimer.toFixed(2),
        sharpKnifeTimer: +c.sharpKnifeTimer.toFixed(2),
        latencyMs: Math.round(c.latencyMs || 0),
      })),
    };
  }

  function getSnapshot() {
    return {
      levelId: sim.levelId,
      difficulty: sim.difficulty,
      orderTarget: sim.orderTarget,
      victory: sim.victory,
      durationTotal: sim.durationTotal,
      timeFreezeTimer: +(sim.timeFreezeTimer || 0).toFixed(2),
      isTutorial: sim.isTutorial,
      tutorialGuide: getTutorialGuide(),
      time: +sim.time.toFixed(2),
      timeLeft: +sim.timeLeft.toFixed(2),
      prepTimer: +(sim.prepTimer || 0).toFixed(2),
      waveCooldown: +(sim.waveCooldown || 0).toFixed(2),
      waveNumber: sim.waveNumber || 0,
      waveSize: sim.waveSize || 0,
      waveMaxActive: sim.waveMaxActive || 0,
      waveRemaining: sim.waveRemaining || 0,
      score: sim.score,
      combo: sim.combo,
      maxCombo: sim.maxCombo,
      servedCount: sim.servedCount,
      failedCount: sim.failedCount,
      tipsTotal: sim.tipsTotal,
      firesOut: sim.firesOut,
      gameOver: sim.gameOver,
      stars: getStarRating(),
      orders: sim.orders.map((o) => ({
        id: o.id,
        recipeId: o.recipeId,
        name: o.name,
        shortName: o.shortName,
        points: o.points,
        timeLeft: +o.timeLeft.toFixed(2),
        timeLimit: o.timeLimit,
        icons: o.icons,
        kind: o.kind,
        badgeGradient: o.badgeGradient,
      })),
      chefs: sim.chefs.map((c) => ({
        id: c.id,
        name: c.name,
        color: c.color,
        chefStyle: c.chefStyle,
        x: +c.x.toFixed(3),
        z: +c.z.toFixed(3),
        vx: +c.vx.toFixed(2),
        vz: +c.vz.toFixed(2),
        rot: +c.rot.toFixed(3),
        speed: +c.speed.toFixed(2),
        dashTimer: +c.dashTimer.toFixed(3),
        dashCooldown: +c.dashCooldown.toFixed(2),
        heldItem: c.heldItem,
        targetTileIndex: c.targetTileIndex,
        chopping: c.chopping,
        washing: c.washing,
        spraying: c.spraying,
        actionAnim: +c.actionAnim.toFixed(2),
        throwAnim: +c.throwAnim.toFixed(2),
        activeEmote: c.activeEmote,
        emoteTimer: +c.emoteTimer.toFixed(2),
        emoteCooldown: +c.emoteCooldown.toFixed(2),
        socialCooldown: +c.socialCooldown.toFixed(2),
        rootTimer: +c.rootTimer.toFixed(2),
        stunTimer: +c.stunTimer.toFixed(2),
        knockbackTimer: +c.knockbackTimer.toFixed(2),
        knockbackDuration: +c.knockbackDuration.toFixed(2),
        socialAnimKind: c.socialAnimKind,
        socialAnimTimer: +c.socialAnimTimer.toFixed(2),
        speedBoostTimer: +c.speedBoostTimer.toFixed(2),
        sharpKnifeTimer: +c.sharpKnifeTimer.toFixed(2),
        latencyMs: Math.round(c.latencyMs || 0),
      })),
      // Only send dynamic tiles (items, fires, conveyor offset) to keep packets super lean
      tiles: tiles
        .map((t, idx) =>
          t.item || t.fire > 0
            ? {
                i: idx,
                item: t.item,
                fire: +t.fire.toFixed(2),
                cp: +t.conveyorProgress.toFixed(2),
              }
            : null
        )
        .filter(Boolean),
      floorItems: sim.floorItems.map((fi) => ({
        x: +fi.x.toFixed(2),
        z: +fi.z.toFixed(2),
        item: fi.item,
      })),
      projectiles: sim.projectiles.map((p) => ({
        id: p.id,
        x: +p.x.toFixed(2),
        y: +p.y.toFixed(2),
        z: +p.z.toFixed(2),
        item: p.item,
      })),
      powerUps: sim.powerUps.map((pu) => ({
        id: pu.id,
        type: pu.type,
        x: +pu.x.toFixed(2),
        z: +pu.z.toFixed(2),
        ttl: +pu.ttl.toFixed(1),
      })),
    };
  }

  function hasActivePoseMotion() {
    return sim.chefs.some(
      (c) => !c.chopping && !c.washing && (c.speed >= 0.05 || c.dashTimer > 0 || c.knockbackTimer > 0)
    );
  }

  function getPoseActionSig() {
    return sim.chefs
      .map(
        (c) =>
          `${c.chopping ? 1 : 0}${c.washing ? 1 : 0}${c.spraying ? 1 : 0}${c.stunTimer > 0 ? 1 : 0}${c.rootTimer > 0 ? 1 : 0}${c.knockbackTimer > 0 ? 1 : 0}${c.socialAnimKind || ''}${c.activeEmote || ''}`
      )
      .join('|');
  }

  return {
    sim,
    step,
    setInput,
    setChefLatency,
    applyClientState,
    triggerAction,
    triggerEmote,
    triggerSocialAction,
    spawnPowerUp: spawnFloorPowerUp,
    getSnapshot,
    getPosePacket,
    getLiveChefs: () => sim.chefs,
    hasActivePoseMotion,
    getPoseActionSig,
    drainEvents,
    getStarRating,
  };
}
