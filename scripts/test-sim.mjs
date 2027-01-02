import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { WebSocket } from 'ws';
import {
  DEFAULT_CHEF_STYLES,
  EMOTE_COOLDOWN,
  PREP_DURATION,
  SOCIAL_COOLDOWN,
  WAVE_COOLDOWN,
  WAVE_SIZES,
  computeLatencyPushShare,
  createKitchenSim,
} from '../src/shared/kitchenSim.js';
import { CUSTOMERS } from '../src/client/ui/customers.js';
import { INGREDIENTS, RECIPES } from '../src/shared/recipes.js';
import { TILE_TYPE } from '../src/shared/levels.js';

function faceTile(sim, chef, tile) {
  chef.x = tile.x;
  chef.z = tile.z + 1.1;
  chef.rot = Math.PI; // facing -Z toward tile
  if (tile.col === 0) {
    chef.x = tile.x + 1.1;
    chef.z = tile.z;
    chef.rot = -Math.PI / 2;
  } else if (tile.col === sim.cols - 1) {
    chef.x = tile.x - 1.1;
    chef.z = tile.z;
    chef.rot = Math.PI / 2;
  } else if (tile.row === sim.rows - 1) {
    chef.x = tile.x;
    chef.z = tile.z - 1.1;
    chef.rot = 0;
  }
}

function stepFor(ctrl, seconds) {
  const n = Math.ceil(seconds / 0.05);
  for (let i = 0; i < n; i++) ctrl.step(0.05);
}

console.log('1) Testing full soup recipe, serving, combo, dirty plate return & wash...');
{
  const ctrl = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'A', color: '#ff0000' }], {
    prepDuration: 0,
    rng: () => 0.01, // deterministically pick tomato_soup
  });
  const { sim } = ctrl;
  const chef = sim.chefs[0];
  assert.equal(sim.orders[0].recipeId, 'tomato_soup');

  const tomatoCrate = sim.tiles.find((t) => t.type === TILE_TYPE.CRATE && t.ingredient === 'tomato');
  const chopBoard = sim.tiles.find((t) => t.type === TILE_TYPE.CHOPPING);
  const stovePot = sim.tiles.find((t) => t.type === TILE_TYPE.STOVE && t.item?.kind === 'pot');
  const plateTile = sim.tiles.find((t) => t.item?.kind === 'plate');
  const serving = sim.tiles.find((t) => t.type === TILE_TYPE.SERVING);
  const sink = sim.tiles.find((t) => t.type === TILE_TYPE.SINK);

  for (let k = 0; k < 3; k++) {
    // Pickup raw tomato
    faceTile(sim, chef, tomatoCrate);
    ctrl.triggerAction('p1', 'interact');
    assert.equal(chef.heldItem?.type, 'tomato');
    assert.equal(chef.heldItem?.state, 'raw');
    stepFor(ctrl, 0.25);

    // Place on chopping board & start locked chop (completes automatically!)
    faceTile(sim, chef, chopBoard);
    ctrl.triggerAction('p1', 'interact');
    assert.equal(chef.heldItem, null);
    ctrl.triggerAction('p1', 'work');
    stepFor(ctrl, 1.55);
    assert.equal(chopBoard.item?.state, 'chopped');

    // Pick chopped tomato & add to pot
    ctrl.triggerAction('p1', 'interact');
    stepFor(ctrl, 0.25);
    faceTile(sim, chef, stovePot);
    ctrl.triggerAction('p1', 'interact');
    assert.equal(stovePot.item.ingredients.length, k + 1);
    stepFor(ctrl, 0.25);
  }

  // Wait for soup to finish cooking
  stepFor(ctrl, 10.5);
  assert.equal(stovePot.item.cookProgress, 1);

  // Grab plate, scoop soup, serve!
  faceTile(sim, chef, plateTile);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(chef.heldItem?.kind, 'plate');
  stepFor(ctrl, 0.25);

  faceTile(sim, chef, stovePot);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(chef.heldItem.contents.length, 3);
  assert.equal(stovePot.item.ingredients.length, 0);
  stepFor(ctrl, 0.25);

  faceTile(sim, chef, serving);
  ctrl.triggerAction('p1', 'interact');
  assert.ok(sim.score >= 60, `Expected score >= 60, got ${sim.score}`);
  assert.equal(sim.combo, 1);
  assert.equal(sim.servedCount, 1);

  // Dirty plate returns after ~5.2s
  stepFor(ctrl, 6.0);
  const retTile = sim.tiles.find((t) => t.type === TILE_TYPE.PLATE_RETURN);
  assert.equal(retTile.item?.kind, 'plate');
  assert.equal(retTile.item?.dirty, true);

  // Wash dirty plate in sink
  faceTile(sim, chef, retTile);
  ctrl.triggerAction('p1', 'interact');
  stepFor(ctrl, 0.25);
  faceTile(sim, chef, sink);
  ctrl.triggerAction('p1', 'interact');
  ctrl.setInput('p1', { moveX: 0, moveZ: 0, workHold: true });
  stepFor(ctrl, 2.0);
  ctrl.setInput('p1', { moveX: 0, moveZ: 0, workHold: false });
  assert.equal(sink.item?.dirty, false);
  console.log('   OK (score=' + sim.score + ', served=' + sim.servedCount + ')');
}

console.log('2) Testing fire ignition & extinguisher...');
{
  const ctrl = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'A', color: '#ff0000' }]);
  const { sim } = ctrl;
  const chef = sim.chefs[0];
  const stovePot = sim.tiles.find((t) => t.type === TILE_TYPE.STOVE && t.item?.kind === 'pot');
  const extTile = sim.tiles.find((t) => t.item?.kind === 'extinguisher');

  stovePot.item.ingredients = [
    { type: 'tomato', state: 'chopped' },
    { type: 'tomato', state: 'chopped' },
    { type: 'tomato', state: 'chopped' },
  ];
  stovePot.item.cookProgress = 1;
  stovePot.item.burnProgress = 0.99;
  stepFor(ctrl, 0.5);
  assert.ok(stovePot.fire > 0, 'Expected stove to catch fire');

  // Grab extinguisher and spray
  faceTile(sim, chef, extTile);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(chef.heldItem?.kind, 'extinguisher');
  faceTile(sim, chef, stovePot);
  ctrl.setInput('p1', { moveX: 0, moveZ: 0, workHold: true });
  stepFor(ctrl, 2.0);
  ctrl.setInput('p1', { moveX: 0, moveZ: 0, workHold: false });
  assert.equal(stovePot.fire, 0, 'Expected fire to be extinguished');
  assert.equal(sim.firesOut, 1);
  console.log('   OK (fire extinguished)');
}

console.log('3) Testing Burger Express conveyor belt...');
{
  const ctrl = createKitchenSim('burger_express', [{ id: 'p1', name: 'A', color: '#ff0000' }]);
  const { sim } = ctrl;
  const firstBelt = sim.tiles.find((t) => t.type === TILE_TYPE.CONVEYOR && t.conveyorDir.x === 1);
  firstBelt.item = { id: 999, kind: 'ingredient', type: 'bun', state: 'raw', chopProgress: 0 };
  stepFor(ctrl, 1.8);
  assert.equal(firstBelt.item, null, 'Expected item to move along conveyor');
  const nextBelt = sim.tiles.find((t) => t.type === TILE_TYPE.CONVEYOR && t.item?.id === 999);
  assert.ok(nextBelt && nextBelt.col > firstBelt.col, 'Expected item moved right on conveyor');
  console.log('   OK (moved col ' + firstBelt.col + ' -> ' + nextBelt.col + ')');
}

console.log('4) Testing live WebSocket multiplayer server...');
{
  const testPort = 3099;
  const serverProc = spawn(process.execPath, ['server/index.js'], {
    env: { ...process.env, PORT: String(testPort) },
    stdio: 'pipe',
  });

  await new Promise((res) => setTimeout(res, 600));

  function openClient() {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(`ws://localhost:${testPort}/ws`);
      const queue = [];
      const waiters = [];
      ws.on('message', (raw) => {
        const msg = JSON.parse(raw.toString());
        const idx = waiters.findIndex((w) => w.type === msg.type);
        if (idx >= 0) waiters.splice(idx, 1)[0].resolve(msg);
        else queue.push(msg);
      });
      ws.on('open', () =>
        resolve({
          ws,
          send: (m) => ws.send(JSON.stringify(m)),
          waitFor: (type) => {
            const qIdx = queue.findIndex((m) => m.type === type);
            if (qIdx >= 0) return Promise.resolve(queue.splice(qIdx, 1)[0]);
            return new Promise((r, rej) => {
              const timer = setTimeout(() => rej(new Error(`Timeout waiting for ${type}`)), 3000);
              waiters.push({ type, resolve: (m) => { clearTimeout(timer); r(m); } });
            });
          },
        })
      );
      ws.on('error', reject);
    });
  }

  try {
    const c1 = await openClient();
    const c2 = await openClient();
    await c1.waitFor('welcome');
    await c2.waitFor('welcome');

    c1.send({ type: 'create_room', name: 'HostChef', levelId: 'bistro_sunlit' });
    const joined1 = await c1.waitFor('room_joined');
    const code = joined1.room.code;
    assert.ok(code && code.length >= 3);

    c2.send({ type: 'join_room', code, name: 'GuestChef' });
    await c2.waitFor('room_joined');
    const state1 = await c1.waitFor('room_state');
    assert.equal(state1.room.players.length, 2);

    c1.send({ type: 'start_game' });
    const gs1 = await c1.waitFor('game_started');
    const gs2 = await c2.waitFor('game_started');
    assert.equal(gs1.snapshot.chefs.length, 2);
    assert.equal(gs2.snapshot.chefs.length, 2);

    const startX = gs1.snapshot.chefs[0].x;
    c1.send({ type: 'input', input: { moveX: 1, moveZ: 0, workHold: false } });
    await new Promise((r) => setTimeout(r, 350));
    let moved = false;
    for (let i = 0; i < 15; i++) {
      const snap = await c2.waitFor('snapshot');
      if (snap.snapshot.chefs[0].x > startX + 0.1) {
        moved = true;
        break;
      }
    }
    assert.ok(moved, 'Expected host chef movement synced to guest');

    c1.ws.close();
    c2.ws.close();
    console.log('   OK (room=' + code + ', 2 players synced)');
  } finally {
    serverProc.kill('SIGTERM');
  }
}

console.log('5) Testing Tutorial Mode (1 of each recipe completes level) & lean pose packet...');
{
  const ctrl = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'Tut', color: '#ff0000' }], { tutorial: true });
  const { sim } = ctrl;
  assert.equal(sim.isTutorial, true);
  assert.equal(sim.orders.length, 1);
  assert.equal(sim.orders[0].recipeId, 'tomato_soup');
  const pose = ctrl.getPosePacket();
  assert.ok(pose.chefs[0].vx !== undefined && pose.chefs[0].vz !== undefined, 'Expected vx/vz in pose packet');
  const snap0 = ctrl.getSnapshot();
  assert.ok(snap0.tutorialGuide && snap0.tutorialGuide.totalCount === 3, 'Expected tutorialGuide with 3 dishes');

  const serving = sim.tiles.find((t) => t.type === TILE_TYPE.SERVING);
  const chef = sim.chefs[0];
  // Serve 1 tomato_soup, 1 onion_soup, 1 garden_salad
  const dishPlates = [
    [{ type: 'tomato', state: 'cooked' }, { type: 'tomato', state: 'cooked' }, { type: 'tomato', state: 'cooked' }],
    [{ type: 'onion', state: 'cooked' }, { type: 'onion', state: 'cooked' }, { type: 'onion', state: 'cooked' }],
    [{ type: 'lettuce', state: 'chopped' }, { type: 'tomato', state: 'chopped' }],
  ];
  for (let i = 0; i < dishPlates.length; i++) {
    chef.heldItem = { id: 500 + i, kind: 'plate', dirty: false, washProgress: 1, contents: dishPlates[i] };
    faceTile(sim, chef, serving);
    ctrl.triggerAction('p1', 'interact');
    stepFor(ctrl, 0.25);
  }
  assert.equal(sim.gameOver, true, 'Expected tutorial level to complete after 1 of each recipe');
  assert.equal(ctrl.getStarRating(), 3);
  console.log('   OK (3/3 tutorial recipes completed -> 3 stars!)');
}

console.log('6) Testing Normal (1 serving window) vs Hard (2 serving windows + tighter timer) on Burger Express...');
{
  const ctrlNorm = createKitchenSim('burger_express', [{ id: 'p1', name: 'ChefA', color: '#ff0000' }], {
    difficulty: 'normal',
    prepDuration: 0,
    rng: () => 0.01,
  });
  assert.equal(ctrlNorm.sim.tiles.filter((t) => t.type === TILE_TYPE.SERVING).length, 1, 'Expected 1 serving window in Normal mode');

  const ctrl = createKitchenSim('burger_express', [{ id: 'p1', name: 'ChefA', color: '#ff0000' }], {
    difficulty: 'hard',
    prepDuration: 0,
    rng: () => 0.01, // deterministically pick classic_burger
  });
  const { sim } = ctrl;
  assert.ok(sim.timeLeft < ctrlNorm.sim.timeLeft, 'Expected tighter duration in Hard mode');
  assert.ok(sim.orderTarget > ctrlNorm.sim.orderTarget, 'Expected higher order target in Hard mode');
  const servingTiles = sim.tiles.filter((t) => t.type === TILE_TYPE.SERVING);
  assert.equal(servingTiles.length, 2, 'Expected 2 serving windows on Burger Express Hard mode');
  const leftWin = servingTiles.find((t) => t.col === 0);
  const rightWin = servingTiles.find((t) => t.col === sim.cols - 1);
  assert.ok(leftWin && rightWin, 'Expected left (col=0) and right (col=cols-1) serving windows');

  const chef = sim.chefs[0];
  // Serve 1st burger on LEFT serving window
  chef.heldItem = {
    id: 701,
    kind: 'plate',
    dirty: false,
    washProgress: 1,
    contents: [
      { type: 'bun', state: 'raw' },
      { type: 'meat', state: 'cooked' },
    ],
  };
  faceTile(sim, chef, leftWin);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(sim.servedCount, 1);
  assert.equal(sim.combo, 1);
  stepFor(ctrl, 0.25);

  // Serve 2nd burger on RIGHT serving window
  chef.heldItem = {
    id: 702,
    kind: 'plate',
    dirty: false,
    washProgress: 1,
    contents: [
      { type: 'bun', state: 'raw' },
      { type: 'meat', state: 'cooked' },
    ],
  };
  faceTile(sim, chef, rightWin);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(sim.servedCount, 2);
  assert.equal(sim.combo, 2);
  assert.ok(sim.score >= 140, `Expected score >= 140 after 2 burgers, got ${sim.score}`);
  console.log(`   OK (left & right serving windows synced: served=${sim.servedCount}, combo=x${sim.combo}, score=${sim.score})`);
}

console.log('7) Testing Strict Chopping Lock, 25% faster chop, +20s orders, 180ms cooldown & idle pose...');
{
  // Verify +20s recipe timeLimits & -25% chopTimes
  assert.equal(INGREDIENTS.tomato.chopTime, 1.4);
  assert.equal(INGREDIENTS.lettuce.chopTime, 1.25);
  assert.equal(RECIPES.tomato_soup.timeLimit, 85);
  assert.equal(RECIPES.garden_salad.timeLimit, 75);
  assert.equal(RECIPES.deluxe_burger.timeLimit, 105);

  const ctrl = createKitchenSim('bistro_sunlit', [
    { id: 'p1', name: 'Chopper', color: '#ff0000' },
    { id: 'p2', name: 'Bumper', color: '#0000ff' },
  ]);
  const { sim } = ctrl;
  const c1 = sim.chefs[0];
  const c2 = sim.chefs[1];
  const crate = sim.tiles.find((t) => t.type === TILE_TYPE.CRATE && t.ingredient === 'tomato');
  const board = sim.tiles.find((t) => t.type === TILE_TYPE.CHOPPING);

  // Action cooldown 180ms prevents immediate double-spam
  faceTile(sim, c1, crate);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(c1.heldItem?.type, 'tomato');
  faceTile(sim, c1, board);
  ctrl.triggerAction('p1', 'interact'); // within 0ms -> blocked by 180ms cooldown!
  assert.equal(c1.heldItem?.type, 'tomato', 'Expected 180ms cooldown to block instant double-interact');

  stepFor(ctrl, 0.22);
  ctrl.triggerAction('p1', 'interact'); // now succeeds!
  assert.equal(c1.heldItem, null);
  assert.equal(board.item?.type, 'tomato');

  // Start strict locked chop via single press of E
  ctrl.triggerAction('p1', 'work');
  assert.equal(c1.chopping, true);
  assert.equal(ctrl.hasActivePoseMotion(), false, 'Idle pose throttling should treat locked-chopping as idle');

  const lockedX = c1.x;
  const lockedZ = c1.z;
  // Try moving, dashing, interacting, AND colliding with partner c2 while chopping!
  ctrl.setInput('p1', { moveX: 1, moveZ: 1, workHold: false });
  ctrl.triggerAction('p1', 'dash');
  ctrl.triggerAction('p1', 'interact');
  c2.x = c1.x + 0.3;
  c2.z = c1.z;
  stepFor(ctrl, 0.5);
  assert.equal(c1.chopping, true, 'Chef must remain locked chopping until done');
  assert.equal(c1.x, lockedX, 'Locked chopping chef must not move or be pushed by partner');
  assert.equal(c1.z, lockedZ, 'Locked chopping chef must not move or be pushed by partner');

  // Wait remaining ~1.0s -> auto-completes and unlocks!
  stepFor(ctrl, 1.1);
  assert.equal(board.item?.state, 'chopped');
  assert.equal(c1.chopping, false, 'Chef must unlock once chopping completes');
  console.log('   OK (Strict Chopping Lock, 180ms cooldown, +20s timeLimit & idle throttle verified)');
}

console.log('8) Testing Client-Authoritative State Sync, Seq Guard, Teleport Rejection & Action State Sync...');
{
  const ctrl = createKitchenSim('bistro_sunlit', [
    { id: 'p1', name: 'Host', color: '#ff0000' },
    { id: 'p2', name: 'Guest', color: '#0000ff' },
  ]);
  const { sim } = ctrl;
  const g = sim.chefs[1];
  const initX = g.x;
  const initZ = g.z;

  // Plausible move accepted
  const ok1 = ctrl.applyClientState('p2', { seq: 100, x: initX + 0.4, z: initZ, vx: 4.5, vz: 0, rot: Math.PI / 2 });
  assert.equal(ok1, true, 'Expected plausible client state to be accepted');
  assert.ok(Math.abs(g.x - (initX + 0.4)) < 0.01);

  // Stale/out-of-order seq rejected
  const stale = ctrl.applyClientState('p2', { seq: 99, x: initX, z: initZ, vx: 0, vz: 0, rot: 0 });
  assert.equal(stale, false, 'Expected out-of-order seq packet to be rejected');
  assert.ok(Math.abs(g.x - (initX + 0.4)) < 0.01);

  // Impossible teleport jump rejected
  const tp = ctrl.applyClientState('p2', { seq: 101, x: initX + 9.0, z: initZ + 9.0, vx: 0, vz: 0, rot: 0 });
  assert.equal(tp, false, 'Expected impossible teleport jump to be rejected');
  assert.ok(Math.abs(g.x - (initX + 0.4)) < 0.01);

  // Pose packet carries actionAnim, throwAnim & latencyMs; latency-weighted separation favors lower-ping chef
  ctrl.setChefLatency('p2', 140);
  const pose = ctrl.getPosePacket();
  assert.equal(typeof pose.chefs[0].actionAnim, 'number');
  assert.equal(typeof pose.chefs[0].throwAnim, 'number');
  assert.equal(pose.chefs[1].latencyMs, 140);
  assert.equal(computeLatencyPushShare(40, 40), 0.5, 'Equal latency should split 50/50');
  assert.ok(computeLatencyPushShare(140, 0) > 0.75, 'Higher-latency chef should yield larger overlap share');
  assert.ok(computeLatencyPushShare(0, 140) < 0.25, 'Lower-latency chef should barely be pushed');
  console.log('   OK (applyClientState seq guard, sanity cap, latency-weighted separation & pose packet verified)');
}

console.log('9) Testing Corner Dirty Plate Fix, Strict Washing Lock, Pot 0/3-3/3 & 5.5s Burn Warning...');
{
  const ctrl = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'Washer', color: '#ff0000' }]);
  const { sim } = ctrl;
  const chef = sim.chefs[0];
  const retTile = sim.tiles.find((t) => t.type === TILE_TYPE.PLATE_RETURN);
  const sink = sim.tiles.find((t) => t.type === TILE_TYPE.SINK);
  // Block primary PLATE_RETURN so fallback must pick a REACHABLE counter (never corner 0,0!)
  retTile.item = { id: 901, kind: 'plate', dirty: true, washProgress: 0, contents: [] };
  sim.pendingPlates.push(0.1);
  stepFor(ctrl, 0.2);
  const spawned = sim.tiles.find((t) => t !== retTile && t.item?.kind === 'plate' && t.item?.dirty);
  assert.ok(spawned, 'Expected dirty plate fallback spawn');
  assert.ok(!(spawned.col === 0 && spawned.row === 0), 'Dirty plate must NEVER spawn in corner (0,0)');
  const adjFloor = sim.tiles.some(
    (t) => t.type === TILE_TYPE.FLOOR && Math.abs(t.col - spawned.col) + Math.abs(t.row - spawned.row) === 1
  );
  assert.ok(adjFloor, 'Fallback dirty plate counter must be orthogonally adjacent to floor');

  // Strict Washing Lock: single work press auto-washes to completion
  sink.item = spawned.item;
  spawned.item = null;
  faceTile(sim, chef, sink);
  ctrl.triggerAction('p1', 'work');
  assert.equal(chef.washing, true, 'Expected strict washing lock after single E press');
  stepFor(ctrl, 2.0);
  assert.equal(sink.item.dirty, false, 'Expected plate clean after washing lock completes');
  assert.equal(chef.washing, false, 'Expected washing lock released');

  // Pot 2-phase burn warning at <= 5.5s remaining
  const potTile = sim.tiles.find((t) => t.type === TILE_TYPE.STOVE && t.item?.kind === 'pot');
  potTile.item.ingredients = [
    { type: 'tomato', state: 'chopped' },
    { type: 'tomato', state: 'chopped' },
    { type: 'tomato', state: 'chopped' },
  ];
  potTile.item.cookProgress = 1;
  potTile.item.burnProgress = 0;
  potTile.item.warned = false;
  ctrl.drainEvents();
  stepFor(ctrl, 7.0); // 11.5 - 7.0 = 4.5s <= 5.5s -> triggers burn_warn!
  const evs = ctrl.drainEvents();
  assert.ok(evs.some((e) => e.type === 'burn_warn'), 'Expected burn_warn when <= 5.5s left');
  assert.ok(potTile.item.burnTimeLeft <= 5.5 && potTile.item.burnTimeLeft > 0, 'Expected accurate burnTimeLeft');
  console.log('   OK (corner fix, strict washing lock & 5.5s danger burn timer verified)');
}

console.log('10) Testing Order Target Victory/Defeat, 6 Emotes, Unified 3s Social CD, Power-Ups & 10/9 Roster...');
{
  assert.equal(DEFAULT_CHEF_STYLES.length, 10, 'Expected 10 chef styles');
  assert.equal(CUSTOMERS.length, 9, 'Expected 9 customer variants');
  for (const cu of CUSTOMERS) {
    assert.ok(['male', 'female', 'child'].includes(cu.voice), `Invalid voice for ${cu.name}: ${cu.voice}`);
  }

  // Target victory
  const ctrlWin = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'A', color: '#ff0000' }], {
    orderTarget: 2,
    prepDuration: 0,
    rng: () => 0.01,
  });
  const winServe = ctrlWin.sim.tiles.find((t) => t.type === TILE_TYPE.SERVING);
  for (let i = 0; i < 2; i++) {
    ctrlWin.sim.chefs[0].heldItem = {
      id: 800 + i,
      kind: 'plate',
      dirty: false,
      washProgress: 1,
      contents: [{ type: 'tomato', state: 'cooked' }, { type: 'tomato', state: 'cooked' }, { type: 'tomato', state: 'cooked' }],
    };
    faceTile(ctrlWin.sim, ctrlWin.sim.chefs[0], winServe);
    ctrlWin.triggerAction('p1', 'interact');
    stepFor(ctrlWin, 0.25);
  }
  assert.equal(ctrlWin.sim.gameOver, true);
  assert.equal(ctrlWin.sim.victory, true, 'Expected victory=true when orderTarget reached');

  // Time-out defeat
  const ctrlLose = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'A', color: '#ff0000' }], {
    orderTarget: 5,
    prepDuration: 0,
  });
  ctrlLose.sim.timeLeft = 0.04;
  ctrlLose.step(0.05);
  assert.equal(ctrlLose.sim.gameOver, true);
  assert.equal(ctrlLose.sim.victory, false, 'Expected victory=false when timer expires');

  // Emotes (0.84s CD) & unified social cooldown (3.0s, never drops heldItem!)
  const ctrlSoc = createKitchenSim(
    'bistro_sunlit',
    [
      { id: 'p1', name: 'Attacker', color: '#ff0000' },
      { id: 'p2', name: 'Target', color: '#0000ff' },
    ],
    { prepDuration: 0 }
  );
  const a = ctrlSoc.sim.chefs[0];
  const b = ctrlSoc.sim.chefs[1];
  a.x = 0; a.z = 0; a.rot = Math.PI / 2;
  b.x = 1.1; b.z = 0;
  b.heldItem = { id: 777, kind: 'ingredient', type: 'tomato', state: 'raw', chopProgress: 0 };

  assert.equal(ctrlSoc.triggerEmote('p1', 'angry'), true);
  assert.equal(ctrlSoc.triggerEmote('p1', 'happy'), false, 'Expected emote cooldown active');
  assert.ok(Math.abs(a.emoteCooldown - EMOTE_COOLDOWN) < 0.01);

  assert.equal(ctrlSoc.triggerSocialAction('p1', 'grab'), true);
  assert.ok(Math.abs(a.socialCooldown - SOCIAL_COOLDOWN) < 0.01);
  assert.equal(a.socialAnimKind, 'grab', 'Expected attacker grab animation state');
  assert.equal(ctrlSoc.triggerSocialAction('p1', 'bonk'), false, 'Expected unified 3s social cooldown to block other social action');
  assert.ok(b.rootTimer >= 0.6, 'Expected jambak rootTimer 0.65s');
  assert.equal(b.heldItem?.id, 777, 'Target must NOT drop heldItem on grab');

  stepFor(ctrlSoc, 3.1);
  assert.equal(ctrlSoc.triggerSocialAction('p1', 'bonk'), true);
  assert.equal(a.socialAnimKind, 'bonk', 'Expected attacker bonk animation state');
  assert.ok(b.stunTimer >= 0.75, 'Expected bonk stunTimer 0.8s');
  assert.equal(b.heldItem?.id, 777, 'Target must NOT drop heldItem on bonk');

  stepFor(ctrlSoc, 3.1);
  a.x = -2.0; a.z = 0;
  b.x = -0.9; b.z = 0;
  const bxBefore = b.x;
  assert.equal(ctrlSoc.triggerSocialAction('p1', 'shove'), true);
  assert.equal(a.socialAnimKind, 'shove', 'Expected attacker shove animation state');
  assert.ok(b.knockbackTimer >= 0.25 && b.knockbackDuration >= 0.25, 'Expected knockback fly duration');
  stepFor(ctrlSoc, 0.35);
  assert.ok(b.x > bxBefore + 1.5, `Expected shove ~1.3 tiles (~2.08 units), moved ${(b.x - bxBefore).toFixed(2)}`);
  assert.equal(b.heldItem?.id, 777, 'Target must NOT drop heldItem on shove');

  // Power-up 10s TTL expiry
  const floorIdx = ctrlSoc.sim.tiles.findIndex((t) => t.type === TILE_TYPE.FLOOR);
  const puExp = ctrlSoc.spawnPowerUp('sharp_knife', floorIdx);
  assert.equal(puExp.ttl, 10.0, 'Expected power-up TTL to be 10.0s');
  stepFor(ctrlSoc, 10.2);
  assert.equal(ctrlSoc.sim.powerUps.some((p) => p.id === puExp.id), false, 'Expected power-up to expire after 10s');

  // Power-up spawn & pickup (speed_boots)
  const pu = ctrlSoc.spawnPowerUp('speed_boots', floorIdx);
  assert.ok(pu, 'Expected power-up spawned');
  a.x = pu.x; a.z = pu.z;
  ctrlSoc.step(0.05);
  assert.ok(a.speedBoostTimer > 7.5, 'Expected speed_boots buff granted on pickup');

  // Rare 0.6s Time Freeze power-up stops shift & order timers while chefs keep moving
  const puIce = ctrlSoc.spawnPowerUp('time_freeze', floorIdx);
  assert.ok(puIce, 'Expected time_freeze power-up spawned');
  a.x = puIce.x; a.z = puIce.z;
  ctrlSoc.step(0.05);
  assert.ok(ctrlSoc.sim.timeFreezeTimer >= 0.55, 'Expected 0.6s timeFreezeTimer');
  const tlBefore = ctrlSoc.sim.timeLeft;
  const oBefore = ctrlSoc.sim.orders[0]?.timeLeft;
  stepFor(ctrlSoc, 0.5);
  assert.equal(ctrlSoc.sim.timeLeft, tlBefore, 'Shift timer must stay frozen during 0.6s freeze');
  if (oBefore !== undefined) {
    assert.equal(ctrlSoc.sim.orders[0].timeLeft, oBefore, 'Order timer must stay frozen during 0.6s freeze');
  }
  console.log('   OK (1.3-tile throw, grab/shove/bonk anim states, 10s TTL, 0.6s freeze & 10/9 roster verified)');
}

console.log('11) Testing 30s Prep Phase, Random 6-9 Wave Rows & 7s Customer Cooldown...');
{
  assert.equal(PREP_DURATION, 30.0, 'Prep duration must be 30s');
  assert.equal(WAVE_COOLDOWN, 7.0, 'Wave cooldown must be 7s');
  assert.deepEqual(WAVE_SIZES, [6, 7, 8, 9], 'Wave sizes must be [6, 7, 8, 9]');

  // Verify random wave picks across [6, 7, 8, 9]
  const seenSizes = new Set();
  for (const rVal of [0.05, 0.3, 0.55, 0.85]) {
    const c = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'A', color: '#ff0000' }], {
      prepDuration: 0,
      rng: () => rVal,
    });
    seenSizes.add(c.sim.orders.length);
  }
  assert.deepEqual([...seenSizes].sort((a, b) => a - b), [6, 7, 8, 9], 'All wave sizes 6,7,8,9 must be reachable');

  // Verify full 30s prep -> Wave 1 -> wait until all cleared -> 7s cooldown -> Wave 2
  const ctrl = createKitchenSim('bistro_sunlit', [{ id: 'p1', name: 'PrepChef', color: '#ff0000' }], {
    orderTarget: 20, // high target so Wave 1 clearing triggers Wave 2 instead of victory
    rng: () => 0.01, // picks waveSize=6 and tomato_soup
  });
  const { sim } = ctrl;
  const fullShift = sim.timeLeft;
  assert.equal(sim.prepTimer, 30.0, 'Match must start with 30s prepTimer');
  assert.equal(sim.orders.length, 0, 'No orders may exist during 30s prep phase');

  // Advance 20s into prep: still 0 orders and shift clock still paused at full duration!
  stepFor(ctrl, 20.0);
  assert.ok(sim.prepTimer > 9.5 && sim.prepTimer < 10.5, `Expected ~10s prep left, got ${sim.prepTimer}`);
  assert.equal(sim.orders.length, 0, 'Still 0 orders while prepTimer > 0');
  assert.equal(sim.timeLeft, fullShift, 'Main shift timer must remain paused during prep');

  // Finish remaining 10s of prep -> Wave 1 spawns (6 orders)!
  stepFor(ctrl, 10.2);
  assert.equal(sim.prepTimer, 0, 'prepTimer should reach 0');
  assert.equal(sim.waveNumber, 1, 'Wave 1 should start right after 30s prep');
  assert.equal(sim.orders.length, 6, 'Wave 1 should have 6 orders');

  // Serve 5 of the 6 orders -> NO new orders should spawn while 1 remains!
  const serveTile = sim.tiles.find((t) => t.type === TILE_TYPE.SERVING);
  for (let i = 0; i < 5; i++) {
    sim.chefs[0].heldItem = {
      id: 900 + i,
      kind: 'plate',
      dirty: false,
      washProgress: 1,
      contents: [
        { type: 'tomato', state: 'cooked' },
        { type: 'tomato', state: 'cooked' },
        { type: 'tomato', state: 'cooked' },
      ],
    };
    faceTile(sim, sim.chefs[0], serveTile);
    ctrl.triggerAction('p1', 'interact');
    stepFor(ctrl, 0.25);
  }
  assert.equal(sim.orders.length, 1, 'Must wait until wave finishes; no mid-wave spawns allowed');
  assert.equal(sim.waveCooldown, 0, 'Cooldown must not start while orders remain');

  // Serve the 6th (last) order of Wave 1 -> 7s customer cooldown starts!
  sim.chefs[0].heldItem = {
    id: 999,
    kind: 'plate',
    dirty: false,
    washProgress: 1,
    contents: [
      { type: 'tomato', state: 'cooked' },
      { type: 'tomato', state: 'cooked' },
      { type: 'tomato', state: 'cooked' },
    ],
  };
  faceTile(sim, sim.chefs[0], serveTile);
  ctrl.triggerAction('p1', 'interact');
  assert.equal(sim.orders.length, 0, 'Wave 1 completely cleared');
  assert.equal(sim.waveCooldown, 7.0, '7s customer cooldown must start immediately after wave clears');

  // Advance 5s into cooldown -> still 0 orders
  stepFor(ctrl, 5.0);
  assert.equal(sim.orders.length, 0, 'No orders during 7s customer cooldown');
  assert.ok(sim.waveCooldown > 1.8 && sim.waveCooldown < 2.2, `Expected ~2s cooldown left, got ${sim.waveCooldown}`);

  // Finish remaining 2s -> Wave 2 spawns!
  stepFor(ctrl, 2.2);
  assert.equal(sim.waveCooldown, 0);
  assert.equal(sim.waveNumber, 2, 'Wave 2 must spawn right after 7s cooldown');
  assert.ok(sim.orders.length >= 6 && sim.orders.length <= 9, `Expected 6-9 orders in Wave 2, got ${sim.orders.length}`);
  console.log(`   OK (30s prep, random 6-9 waves, wait-until-clear & 7s cooldown -> Wave 2=${sim.orders.length} verified)`);
}

console.log('\nALL TESTS PASSED!');
