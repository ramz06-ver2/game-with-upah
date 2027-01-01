// End-to-end verification of live Supabase Realtime WSS 2-player multiplayer sync
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { createKitchenSim } from '../src/shared/kitchenSim.js';

// Load .env.local
const env = {};
if (fs.existsSync('.env.local')) {
  for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) env[m[1].trim()] = m[2].trim();
  }
}

const url = process.env.VITE_SUPABASE_URL || env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY;
assert.ok(url && key, 'Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in .env.local');

const hostSupa = createClient(url, key, { realtime: { params: { eventsPerSecond: 35 } } });
const guestSupa = createClient(url, key, { realtime: { params: { eventsPerSecond: 35 } } });

const code = 'T' + Math.floor(100 + Math.random() * 899);
const topic = `bistro-room-${code}`;
console.log(`Testing live Supabase Realtime WSS on channel ${topic}...`);

const hostCh = hostSupa.channel(topic, { config: { broadcast: { self: false } } });
const guestCh = guestSupa.channel(topic, { config: { broadcast: { self: false } } });

let simCtrl = null;
let guestJoinedRoom = null;
let guestStartSnap = null;
let guestMovedSnap = null;

hostCh.on('broadcast', { event: 'join_req' }, ({ payload }) => {
  const room = {
    code,
    hostId: 'host1',
    levelId: 'bistro_sunlit',
    status: 'lobby',
    players: [
      { id: 'host1', name: 'Host', color: '#ff5c5c', chefStyle: 'chef_classic', isHost: true },
      { id: payload.id, name: payload.name, color: '#3b82f6', chefStyle: payload.chefStyle, isHost: false },
    ],
  };
  hostCh.send({ type: 'broadcast', event: 'room_state', payload: { room } });
  simCtrl = createKitchenSim(room.levelId, room.players);
  hostCh.send({ type: 'broadcast', event: 'game_started', payload: { room, snapshot: simCtrl.getSnapshot() } });
});

hostCh.on('broadcast', { event: 'guest_input' }, ({ payload }) => {
  if (!simCtrl) return;
  simCtrl.setInput(payload.fromId, payload.input);
  for (let i = 0; i < 15; i++) simCtrl.step(0.03);
  hostCh.send({ type: 'broadcast', event: 'snapshot', payload: { snapshot: simCtrl.getSnapshot() } });
});

guestCh.on('broadcast', { event: 'room_state' }, ({ payload }) => {
  guestJoinedRoom = payload.room;
});
guestCh.on('broadcast', { event: 'game_started' }, ({ payload }) => {
  guestStartSnap = payload.snapshot;
});
guestCh.on('broadcast', { event: 'snapshot' }, ({ payload }) => {
  guestMovedSnap = payload.snapshot;
});

function sub(ch) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('Subscribe timeout')), 7000);
    ch.subscribe((st) => {
      if (st === 'SUBSCRIBED') {
        clearTimeout(t);
        resolve();
      } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') {
        clearTimeout(t);
        reject(new Error(`Subscribe failed: ${st}`));
      }
    });
  });
}

try {
  await sub(hostCh);
  await sub(guestCh);
  console.log('1) Both Host & Guest subscribed to Supabase Realtime WSS');

  await guestCh.send({
    type: 'broadcast',
    event: 'join_req',
    payload: { id: 'guest2', name: 'Guest', chefStyle: 'chef_pastry' },
  });

  for (let i = 0; i < 40 && !guestStartSnap; i++) await new Promise((r) => setTimeout(r, 100));
  assert.ok(guestJoinedRoom && guestJoinedRoom.players.length === 2, 'Guest did not receive room_state');
  assert.ok(guestStartSnap && guestStartSnap.chefs.length === 2, 'Guest did not receive game_started');
  assert.equal(guestStartSnap.chefs[1].chefStyle, 'chef_pastry', 'chefStyle mismatch');
  console.log('2) Room join, chefStyle sync & game_started verified over WSS');

  const startX = guestStartSnap.chefs[1].x;
  await guestCh.send({
    type: 'broadcast',
    event: 'guest_input',
    payload: { fromId: 'guest2', input: { moveX: 1, moveZ: 0, workHold: false } },
  });

  for (let i = 0; i < 40 && !guestMovedSnap; i++) await new Promise((r) => setTimeout(r, 100));
  assert.ok(guestMovedSnap, 'Guest did not receive updated snapshot');
  assert.ok(guestMovedSnap.chefs[1].x > startX + 0.5, `Expected guest chef moved right (${startX} -> ${guestMovedSnap.chefs[1].x})`);
  console.log(`3) Live guest input -> host sim -> WSS snapshot verified (x: ${startX} -> ${guestMovedSnap.chefs[1].x})`);
  console.log('\nSUPABASE REALTIME WSS TEST PASSED!');
} finally {
  await hostSupa.removeChannel(hostCh);
  await guestSupa.removeChannel(guestCh);
  process.exit(0);
}
