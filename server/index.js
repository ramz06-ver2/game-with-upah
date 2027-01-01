// Authoritative Node.js WebSocket Multiplayer Server for Bistro Chaos 3D
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import { createKitchenSim, CHEF_COLORS, DEFAULT_CHEF_STYLES } from '../src/shared/kitchenSim.js';
import { LEVEL_DEFS, LEVEL_MAP } from '../src/shared/levels.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const PORT = Number(process.env.PORT) || 3001;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, rooms: rooms.size }));
    return;
  }

  if (!fs.existsSync(DIST_DIR)) {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bistro Chaos 3D WebSocket server is running. Open Vite dev server at http://localhost:5173');
    return;
  }

  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

const wss = new WebSocketServer({ server, path: '/ws' });
const rooms = new Map();
let nextClientId = 1;

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeRoomCode() {
  for (let tries = 0; tries < 50; tries++) {
    let code = '';
    for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!rooms.has(code)) return code;
  }
  return 'K' + Math.floor(100 + Math.random() * 899);
}

function send(ws, msg) {
  if (ws.readyState === 1) {
    ws.send(JSON.stringify(msg));
  }
}

function broadcast(room, msg) {
  const payload = JSON.stringify(msg);
  for (const p of room.players) {
    if (p.ws.readyState === 1) p.ws.send(payload);
  }
}

function roomPayload(room) {
  return {
    code: room.code,
    hostId: room.hostId,
    levelId: room.levelId,
    difficulty: room.difficulty === 'hard' ? 'hard' : 'normal',
    isTutorial: Boolean(room.isTutorial),
    status: room.status,
    players: room.players.map((p) => ({
      id: p.id,
      name: p.name,
      color: p.color,
      chefStyle: p.chefStyle,
      isHost: p.id === room.hostId,
      ready: p.id === room.hostId ? true : Boolean(p.ready),
    })),
  };
}

function stopRoomLoop(room) {
  if (room.simTimer) {
    clearInterval(room.simTimer);
    room.simTimer = null;
  }
  if (room.poseTimer) {
    clearInterval(room.poseTimer);
    room.poseTimer = null;
  }
  if (room.snapTimer) {
    clearInterval(room.snapTimer);
    room.snapTimer = null;
  }
}

function startMatch(room) {
  stopRoomLoop(room);
  room.status = 'playing';
  room.simInstance = createKitchenSim(
    room.levelId,
    room.players.map((p) => ({ id: p.id, name: p.name, color: p.color, chefStyle: p.chefStyle })),
    { tutorial: Boolean(room.isTutorial), difficulty: room.difficulty === 'hard' ? 'hard' : 'normal' }
  );

  broadcast(room, {
    type: 'game_started',
    room: roomPayload(room),
    snapshot: room.simInstance.getSnapshot(),
  });

  let lastTick = Date.now();
  room.simTimer = setInterval(() => {
    const now = Date.now();
    const dt = Math.min(0.05, (now - lastTick) / 1000);
    lastTick = now;
    if (!room.simInstance) return;
    room.simInstance.step(dt);
    const events = room.simInstance.drainEvents();
    if (events.length > 0) {
      broadcast(room, { type: 'events', events });
      broadcast(room, { type: 'snapshot', snapshot: room.simInstance.getSnapshot() });
    }
    if (room.simInstance.sim.gameOver) {
      room.status = 'gameover';
      broadcast(room, { type: 'snapshot', snapshot: room.simInstance.getSnapshot() });
      stopRoomLoop(room);
    }
  }, 1000 / 60);

  // Idle Pose Throttling: 45 ms (~22 Hz) while moving/changing action, 260 ms (~3.8 Hz) when idle/locked chopping
  let lastPoseSentAt = 0;
  let lastPoseActionSig = '';
  room.poseTimer = setInterval(() => {
    if (!room.simInstance) return;
    const now = Date.now();
    const active = room.simInstance.hasActivePoseMotion();
    const sig = room.simInstance.getPoseActionSig();
    const minInterval = active || sig !== lastPoseActionSig ? 45 : 260;
    if (now - lastPoseSentAt < minInterval) return;
    lastPoseSentAt = now;
    lastPoseActionSig = sig;
    broadcast(room, { type: 'pose', pose: room.simInstance.getPosePacket() });
  }, 45);

  // Full kitchen state sync at 4 Hz (plus immediate broadcast on events above)
  room.snapTimer = setInterval(() => {
    if (!room.simInstance) return;
    broadcast(room, { type: 'snapshot', snapshot: room.simInstance.getSnapshot() });
  }, 250);
}

function leaveCurrentRoom(client) {
  const room = rooms.get(client.roomCode);
  if (!room) {
    client.roomCode = null;
    return;
  }
  room.players = room.players.filter((p) => p.id !== client.id);
  client.roomCode = null;

  if (room.players.length === 0) {
    stopRoomLoop(room);
    rooms.delete(room.code);
    return;
  }

  if (room.hostId === client.id) {
    room.hostId = room.players[0].id;
  }
  broadcast(room, { type: 'room_state', room: roomPayload(room) });
}

wss.on('connection', (ws) => {
  const client = {
    id: `p${nextClientId++}`,
    name: 'Koki',
    color: CHEF_COLORS[0],
    chefStyle: DEFAULT_CHEF_STYLES[0],
    roomCode: null,
    ready: false,
    ws,
  };

  send(ws, {
    type: 'welcome',
    playerId: client.id,
    levels: LEVEL_DEFS.map((l) => ({
      id: l.id,
      name: l.name,
      subtitle: l.subtitle,
      difficulty: l.difficulty,
    })),
  });

  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }

    switch (msg.type) {
      case 'create_room': {
        leaveCurrentRoom(client);
        const code = makeRoomCode();
        client.name = String(msg.name || 'Chef').trim().slice(0, 14) || 'Chef';
        client.color = CHEF_COLORS[0];
        client.chefStyle = DEFAULT_CHEF_STYLES.includes(msg.chefStyle) ? msg.chefStyle : DEFAULT_CHEF_STYLES[0];
        client.ready = true;
        client.roomCode = code;
        const room = {
          code,
          hostId: client.id,
          levelId: LEVEL_MAP[msg.levelId] ? msg.levelId : LEVEL_DEFS[0].id,
          difficulty: msg.difficulty === 'hard' ? 'hard' : 'normal',
          isTutorial: Boolean(msg.isTutorial),
          status: 'lobby',
          players: [client],
          simInstance: null,
          simTimer: null,
          poseTimer: null,
          snapTimer: null,
        };
        rooms.set(code, room);
        send(ws, { type: 'room_joined', playerId: client.id, room: roomPayload(room) });
        break;
      }

      case 'join_room': {
        const code = String(msg.code || '').trim().toUpperCase();
        const room = rooms.get(code);
        if (!room) {
          send(ws, { type: 'error', message: `Room "${code}" tidak ditemukan.` });
          return;
        }
        if (room.players.length >= 4) {
          send(ws, { type: 'error', message: 'Room sudah penuh (maksimal 4 koki).' });
          return;
        }
        if (room.status === 'playing') {
          send(ws, { type: 'error', message: 'Permainan sedang berlangsung di room ini.' });
          return;
        }
        leaveCurrentRoom(client);
        client.name = String(msg.name || 'Chef').trim().slice(0, 14) || 'Chef';
        const usedColors = new Set(room.players.map((p) => p.color));
        client.color = CHEF_COLORS.find((c) => !usedColors.has(c)) || CHEF_COLORS[room.players.length % 4];
        const usedStyles = new Set(room.players.map((p) => p.chefStyle));
        client.chefStyle =
          DEFAULT_CHEF_STYLES.includes(msg.chefStyle)
            ? msg.chefStyle
            : DEFAULT_CHEF_STYLES.find((s) => !usedStyles.has(s)) || DEFAULT_CHEF_STYLES[room.players.length % 4];
        client.ready = false;
        client.roomCode = code;
        room.players.push(client);
        send(ws, { type: 'room_joined', playerId: client.id, room: roomPayload(room) });
        broadcast(room, { type: 'room_state', room: roomPayload(room) });
        break;
      }

      case 'select_level': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        if (!LEVEL_MAP[msg.levelId]) return;
        room.levelId = msg.levelId;
        if (typeof msg.isTutorial === 'boolean') room.isTutorial = msg.isTutorial;
        broadcast(room, { type: 'room_state', room: roomPayload(room) });
        break;
      }

      case 'set_tutorial': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        room.isTutorial = Boolean(msg.isTutorial);
        broadcast(room, { type: 'room_state', room: roomPayload(room) });
        break;
      }

      case 'set_difficulty': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        room.difficulty = msg.difficulty === 'hard' ? 'hard' : 'normal';
        broadcast(room, { type: 'room_state', room: roomPayload(room) });
        break;
      }

      case 'toggle_ready': {
        const room = rooms.get(client.roomCode);
        if (!room || room.status !== 'lobby') return;
        client.ready = !client.ready;
        broadcast(room, { type: 'room_state', room: roomPayload(room) });
        break;
      }

      case 'ping': {
        send(ws, { type: 'pong', ts: msg.ts });
        break;
      }

      case 'ping_report': {
        const room = rooms.get(client.roomCode);
        if (room?.simInstance && typeof msg.pingMs === 'number') {
          room.simInstance.setChefLatency(client.id, msg.pingMs);
        }
        break;
      }

      case 'start_game':
      case 'restart_game': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        startMatch(room);
        break;
      }

      case 'return_lobby': {
        const room = rooms.get(client.roomCode);
        if (!room || room.hostId !== client.id) return;
        stopRoomLoop(room);
        room.status = 'lobby';
        room.simInstance = null;
        for (const p of room.players) p.ready = p.id === room.hostId;
        broadcast(room, { type: 'returned_lobby', room: roomPayload(room) });
        break;
      }

      case 'emote': {
        const room = rooms.get(client.roomCode);
        if (!room || !room.simInstance || room.status !== 'playing') return;
        room.simInstance.triggerEmote(client.id, msg.emoteId);
        break;
      }

      case 'social_action': {
        const room = rooms.get(client.roomCode);
        if (!room || !room.simInstance || room.status !== 'playing') return;
        room.simInstance.triggerSocialAction(client.id, msg.kind);
        break;
      }

      case 'quick_chat': {
        const room = rooms.get(client.roomCode);
        if (!room || room.status !== 'playing') return;
        const text = String(msg.text || '').trim().slice(0, 32);
        if (!text) return;
        broadcast(room, { type: 'quick_chat', chefId: client.id, name: client.name, text });
        break;
      }

      case 'leave_room': {
        leaveCurrentRoom(client);
        break;
      }

      case 'input': {
        const room = rooms.get(client.roomCode);
        if (!room || !room.simInstance || room.status !== 'playing') return;
        if (msg.state) {
          room.simInstance.applyClientState(client.id, msg.state);
        }
        if (msg.input) {
          room.simInstance.setInput(client.id, msg.input);
        }
        if (msg.action) {
          room.simInstance.triggerAction(client.id, msg.action, msg.state || null);
        }
        break;
      }

      default:
        break;
    }
  });

  ws.on('close', () => {
    leaveCurrentRoom(client);
  });
});

server.listen(PORT, () => {
  console.log(`Bistro Chaos 3D server listening on http://localhost:${PORT} (ws: /ws)`);
});
