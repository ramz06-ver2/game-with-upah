// Unified Hybrid Multiplayer Client:
// 1. Local / Custom Authoritative WebSocket Server (dev / VITE_WS_URL)
// 2. Managed Supabase Realtime WSS (works out-of-the-box on Vercel Production with zero extra server!)
// 3. Solo Local Mode (2 switchable chefs)
import { createClient } from '@supabase/supabase-js';
import { createKitchenSim, CHEF_COLORS, DEFAULT_CHEF_STYLES } from '../../shared/kitchenSim.js';
import { LEVEL_DEFS, LEVEL_MAP } from '../../shared/levels.js';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function randomRoomCode() {
  let out = '';
  for (let i = 0; i < 4; i++) out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return out;
}

function makeUid() {
  return 'p_' + Math.random().toString(36).slice(2, 9);
}

export function createClientNet(callbacks) {
  let mode = 'idle'; // 'idle' | 'online_ws' | 'online_rt' | 'solo'
  let playerId = null;
  let room = null;
  let soloSim = null;
  let activeChefIdx = 0;

  // --- Direct WebSocket state
  let ws = null;

  // --- Supabase Realtime state
  let supa = null;
  let rtChannel = null;
  let hostSim = null;
  let hostSimTimer = null;
  let hostSnapTimer = null;

  // --- Smart input deduplication & throttle
  let lastSendAt = 0;
  let lastSentInput = { moveX: 0, moveZ: 0, workHold: false };

  function getSupaConfig() {
    const url = import.meta.env?.VITE_SUPABASE_URL;
    const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (url && key) return { url, key };
    return null;
  }

  function ensureSupa() {
    if (supa) return supa;
    const cfg = getSupaConfig();
    if (!cfg) return null;
    supa = createClient(cfg.url, cfg.key, {
      realtime: {
        params: { eventsPerSecond: 35 },
      },
    });
    return supa;
  }

  function shouldTryDirectWS() {
    if (import.meta.env?.VITE_WS_URL) return true;
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.') || h.startsWith('10.');
  }

  // =========================================================================
  // TRANSPORT A: Direct Node.js WebSocket Server
  // =========================================================================
  function connectDirectWS(timeoutMs = 1800) {
    if (ws && ws.readyState === WebSocket.OPEN) return Promise.resolve(ws);
    return new Promise((resolve, reject) => {
      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = import.meta.env?.VITE_WS_URL || `${proto}//${location.host}/ws`;
      const sock = new WebSocket(url);

      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          try {
            sock.close();
          } catch {
            // ignore
          }
          reject(new Error('WS timeout'));
        }
      }, timeoutMs);

      sock.onopen = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        ws = sock;
        resolve(sock);
      };

      sock.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        reject(new Error('WS error'));
      };

      sock.onclose = () => {
        if (ws === sock) {
          if (mode === 'online_ws') {
            callbacks.onError?.('Terputus dari server WebSocket.');
          }
          ws = null;
        }
      };

      sock.onmessage = (ev) => {
        let msg;
        try {
          msg = JSON.parse(ev.data);
        } catch {
          return;
        }
        if (msg.type === 'welcome') {
          playerId = msg.playerId;
        } else if (msg.type === 'room_joined') {
          playerId = msg.playerId;
          room = msg.room;
          mode = 'online_ws';
          callbacks.onRoomUpdate?.(room, playerId);
        } else if (msg.type === 'room_state') {
          room = msg.room;
          callbacks.onRoomUpdate?.(room, playerId);
        } else if (msg.type === 'game_started') {
          room = msg.room;
          callbacks.onGameStart?.(room, msg.snapshot, playerId, 'online');
        } else if (msg.type === 'returned_lobby') {
          room = msg.room;
          callbacks.onReturnLobby?.(room, playerId);
        } else if (msg.type === 'snapshot') {
          callbacks.onSnapshot?.(msg.snapshot);
        } else if (msg.type === 'events') {
          callbacks.onEvents?.(msg.events);
        } else if (msg.type === 'error') {
          callbacks.onError?.(msg.message);
        }
      };
    });
  }

  function sendWS(payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  // =========================================================================
  // TRANSPORT B: Supabase Realtime Managed WSS (Host-Authoritative)
  // =========================================================================
  function stopHostLoop() {
    if (hostSimTimer) {
      clearInterval(hostSimTimer);
      hostSimTimer = null;
    }
    if (hostSnapTimer) {
      clearInterval(hostSnapTimer);
      hostSnapTimer = null;
    }
  }

  async function cleanupRealtime() {
    stopHostLoop();
    hostSim = null;
    if (rtChannel && supa) {
      try {
        await rtChannel.untrack();
        await supa.removeChannel(rtChannel);
      } catch {
        // ignore
      }
      rtChannel = null;
    }
  }

  function rtBroadcast(event, payload) {
    if (!rtChannel) return;
    rtChannel.send({ type: 'broadcast', event, payload }).catch(() => {});
  }

  function hostStartMatch() {
    if (!room || room.hostId !== playerId) return;
    stopHostLoop();
    room = { ...room, status: 'playing' };
    hostSim = createKitchenSim(
      room.levelId,
      room.players.map((p) => ({
        id: p.id,
        name: p.name,
        color: p.color,
        chefStyle: p.chefStyle,
      }))
    );

    const initialSnap = hostSim.getSnapshot();
    rtBroadcast('game_started', { room, snapshot: initialSnap });
    callbacks.onGameStart?.(room, initialSnap, playerId, 'online');

    let lastTick = performance.now();
    hostSimTimer = setInterval(() => {
      if (!hostSim) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;

      hostSim.step(dt);
      const events = hostSim.drainEvents();
      if (events.length > 0) {
        callbacks.onEvents?.(events);
        rtBroadcast('events', { events });
      }
      const snap = hostSim.getSnapshot();
      callbacks.onSnapshot?.(snap);
      if (hostSim.sim.gameOver) {
        room = { ...room, status: 'gameover' };
        rtBroadcast('snapshot', { snapshot: snap });
        stopHostLoop();
      }
    }, 1000 / 60);

    // 15 Hz snapshot broadcast keeps 4-player rooms well within Realtime rate limits while interpolation gives 60fps smoothness
    hostSnapTimer = setInterval(() => {
      if (!hostSim) return;
      rtBroadcast('snapshot', { snapshot: hostSim.getSnapshot() });
    }, 66);
  }

  async function subscribeRealtimeChannel(code, isHost, me) {
    const client = ensureSupa();
    if (!client) {
      throw new Error('Konfigurasi Supabase Realtime belum tersedia.');
    }
    await cleanupRealtime();

    return new Promise((resolve, reject) => {
      let resolved = false;
      const ch = client.channel(`bistro-room-${code}`, {
        config: {
          broadcast: { self: false },
          presence: { key: me.id },
        },
      });
      rtChannel = ch;

      let joinAckTimer = null;

      ch.on('broadcast', { event: 'join_req' }, ({ payload }) => {
        if (!room || room.hostId !== playerId) return;
        const req = payload || {};
        if (!req.id) return;

        if (room.players.length >= 4 && !room.players.some((p) => p.id === req.id)) {
          rtBroadcast('join_err', { targetId: req.id, message: 'Room sudah penuh (maksimal 4 koki).' });
          return;
        }
        if (room.status === 'playing' && !room.players.some((p) => p.id === req.id)) {
          rtBroadcast('join_err', { targetId: req.id, message: 'Permainan sedang berlangsung di room ini.' });
          return;
        }

        if (!room.players.some((p) => p.id === req.id)) {
          const usedColors = new Set(room.players.map((p) => p.color));
          const usedStyles = new Set(room.players.map((p) => p.chefStyle));
          const color = CHEF_COLORS.find((c) => !usedColors.has(c)) || CHEF_COLORS[room.players.length % 4];
          const chefStyle = DEFAULT_CHEF_STYLES.includes(req.chefStyle)
            ? req.chefStyle
            : DEFAULT_CHEF_STYLES.find((s) => !usedStyles.has(s)) || DEFAULT_CHEF_STYLES[room.players.length % 4];
          room = {
            ...room,
            players: [
              ...room.players,
              {
                id: req.id,
                name: String(req.name || 'Koki').trim().slice(0, 14) || 'Koki',
                color,
                chefStyle,
                isHost: false,
              },
            ],
          };
        }
        rtBroadcast('room_state', { room, joinedId: req.id });
        callbacks.onRoomUpdate?.(room, playerId);
      });

      ch.on('broadcast', { event: 'join_err' }, ({ payload }) => {
        if (payload?.targetId === playerId) {
          clearTimeout(joinAckTimer);
          cleanupRealtime();
          if (!resolved) {
            resolved = true;
            reject(new Error(payload.message || 'Gagal bergabung ke room.'));
          }
        }
      });

      ch.on('broadcast', { event: 'room_state' }, ({ payload }) => {
        if (!payload?.room) return;
        room = payload.room;
        mode = 'online_rt';
        if (!resolved && !isHost && payload.room.players.some((p) => p.id === playerId)) {
          clearTimeout(joinAckTimer);
          resolved = true;
          resolve(room);
        }
        callbacks.onRoomUpdate?.(room, playerId);
      });

      ch.on('broadcast', { event: 'game_started' }, ({ payload }) => {
        if (!payload?.room || !payload?.snapshot) return;
        room = payload.room;
        callbacks.onGameStart?.(room, payload.snapshot, playerId, 'online');
      });

      ch.on('broadcast', { event: 'returned_lobby' }, ({ payload }) => {
        if (!payload?.room) return;
        room = payload.room;
        callbacks.onReturnLobby?.(room, playerId);
      });

      ch.on('broadcast', { event: 'snapshot' }, ({ payload }) => {
        if (payload?.snapshot && room?.hostId !== playerId) {
          callbacks.onSnapshot?.(payload.snapshot);
        }
      });

      ch.on('broadcast', { event: 'events' }, ({ payload }) => {
        if (payload?.events && room?.hostId !== playerId) {
          callbacks.onEvents?.(payload.events);
        }
      });

      ch.on('broadcast', { event: 'guest_input' }, ({ payload }) => {
        if (!hostSim || !payload || room?.hostId !== playerId) return;
        if (payload.input) hostSim.setInput(payload.fromId, payload.input);
        if (payload.action) hostSim.triggerAction(payload.fromId, payload.action);
      });

      ch.on('broadcast', { event: 'player_leave' }, ({ payload }) => {
        if (!room || !payload?.id) return;
        if (payload.id === room.hostId && room.hostId !== playerId) {
          cleanupRealtime();
          mode = 'idle';
          room = null;
          callbacks.onError?.('Host keluar dari room.');
          callbacks.onReturnMenu?.();
          return;
        }
        if (room.hostId === playerId) {
          room = { ...room, players: room.players.filter((p) => p.id !== payload.id) };
          rtBroadcast('room_state', { room });
          callbacks.onRoomUpdate?.(room, playerId);
        }
      });

      ch.on('presence', { event: 'leave' }, ({ key }) => {
        if (!room || !key) return;
        if (key === room.hostId && room.hostId !== playerId) {
          cleanupRealtime();
          mode = 'idle';
          room = null;
          callbacks.onError?.('Koneksi Host terputus.');
          callbacks.onReturnMenu?.();
          return;
        }
        if (room.hostId === playerId && room.players.some((p) => p.id === key)) {
          room = { ...room, players: room.players.filter((p) => p.id !== key) };
          rtBroadcast('room_state', { room });
          callbacks.onRoomUpdate?.(room, playerId);
        }
      });

      const subTimer = setTimeout(() => {
        if (!resolved) {
          resolved = true;
          cleanupRealtime();
          reject(new Error('Gagal terhubung ke Supabase Realtime WSS. Periksa koneksi internet.'));
        }
      }, 6500);

      ch.subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          clearTimeout(subTimer);
          await ch.track({ id: me.id, name: me.name, isHost }).catch(() => {});

          if (isHost) {
            mode = 'online_rt';
            resolved = true;
            callbacks.onRoomUpdate?.(room, playerId);
            resolve(room);
          } else {
            // Send join request to Host (retry once after 1.2s in case of brief race)
            const sendJoin = () =>
              rtBroadcast('join_req', { id: me.id, name: me.name, chefStyle: me.chefStyle });
            sendJoin();
            const retryTimer = setTimeout(() => {
              if (!resolved) sendJoin();
            }, 1200);
            joinAckTimer = setTimeout(() => {
              clearTimeout(retryTimer);
              if (!resolved) {
                resolved = true;
                cleanupRealtime();
                reject(new Error(`Room "${code}" tidak ditemukan atau Host belum aktif.`));
              }
            }, 4500);
          }
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          clearTimeout(subTimer);
          if (!resolved) {
            resolved = true;
            cleanupRealtime();
            reject(new Error('Koneksi Realtime WSS terputus. Coba lagi sebentar.'));
          }
        }
      });
    });
  }

  // =========================================================================
  // PUBLIC API (Seamless across WS, Supabase Realtime WSS, and Solo)
  // =========================================================================
  async function createRoom(name, levelId, chefStyle = DEFAULT_CHEF_STYLES[0]) {
    const cleanName = String(name || 'Koki').trim().slice(0, 14) || 'Koki';
    const validLevel = LEVEL_MAP[levelId] ? levelId : LEVEL_DEFS[0].id;
    const validStyle = DEFAULT_CHEF_STYLES.includes(chefStyle) ? chefStyle : DEFAULT_CHEF_STYLES[0];

    if (shouldTryDirectWS()) {
      try {
        await connectDirectWS();
        sendWS({ type: 'create_room', name: cleanName, levelId: validLevel, chefStyle: validStyle });
        return;
      } catch {
        // Fall back seamlessly to Supabase Realtime WSS!
      }
    }

    const code = randomRoomCode();
    playerId = makeUid();
    const me = {
      id: playerId,
      name: cleanName,
      color: CHEF_COLORS[0],
      chefStyle: validStyle,
      isHost: true,
    };
    room = {
      code,
      hostId: playerId,
      levelId: validLevel,
      status: 'lobby',
      players: [me],
    };
    await subscribeRealtimeChannel(code, true, me);
  }

  async function joinRoom(code, name, chefStyle = DEFAULT_CHEF_STYLES[1]) {
    const cleanCode = String(code || '').trim().toUpperCase();
    const cleanName = String(name || 'Koki').trim().slice(0, 14) || 'Koki';
    const validStyle = DEFAULT_CHEF_STYLES.includes(chefStyle) ? chefStyle : DEFAULT_CHEF_STYLES[1];

    if (shouldTryDirectWS()) {
      try {
        await connectDirectWS();
        sendWS({ type: 'join_room', code: cleanCode, name: cleanName, chefStyle: validStyle });
        return;
      } catch {
        // Fall back seamlessly to Supabase Realtime WSS!
      }
    }

    playerId = makeUid();
    const me = { id: playerId, name: cleanName, chefStyle: validStyle };
    await subscribeRealtimeChannel(cleanCode, false, me);
  }

  function selectLevel(levelId) {
    if (!LEVEL_MAP[levelId]) return;
    if (mode === 'online_ws') {
      sendWS({ type: 'select_level', levelId });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      room = { ...room, levelId };
      rtBroadcast('room_state', { room });
      callbacks.onRoomUpdate?.(room, playerId);
    }
  }

  function startOnlineGame() {
    if (mode === 'online_ws') {
      sendWS({ type: 'start_game' });
    } else if (mode === 'online_rt') {
      hostStartMatch();
    }
  }

  function restartGame(levelId) {
    if (mode === 'solo') {
      const p0 = room?.players?.[0];
      startSolo(levelId || soloSim?.sim.levelId || 'bistro_sunlit', p0?.name || 'Koki', p0?.chefStyle);
    } else if (mode === 'online_ws') {
      sendWS({ type: 'restart_game' });
    } else if (mode === 'online_rt') {
      hostStartMatch();
    }
  }

  function returnLobby() {
    if (mode === 'online_ws') {
      sendWS({ type: 'return_lobby' });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      stopHostLoop();
      hostSim = null;
      room = { ...room, status: 'lobby' };
      rtBroadcast('returned_lobby', { room });
      callbacks.onReturnLobby?.(room, playerId);
    } else {
      leave();
      callbacks.onReturnMenu?.();
    }
  }

  function leave() {
    if (mode === 'online_ws') {
      sendWS({ type: 'leave_room' });
    } else if (mode === 'online_rt') {
      rtBroadcast('player_leave', { id: playerId });
      cleanupRealtime();
    }
    soloSim = null;
    room = null;
    mode = 'idle';
  }

  function startSolo(levelId, playerName = 'Chef', chefStyle = DEFAULT_CHEF_STYLES[0]) {
    leave();
    mode = 'solo';
    activeChefIdx = 0;
    playerId = 'p1';
    const partnerStyle = DEFAULT_CHEF_STYLES.find((s) => s !== chefStyle) || DEFAULT_CHEF_STYLES[1];
    const players = [
      { id: 'p1', name: playerName, color: CHEF_COLORS[0], chefStyle },
      { id: 'p2', name: 'Partner', color: CHEF_COLORS[1], chefStyle: partnerStyle },
    ];
    room = { code: 'SOLO', hostId: 'p1', levelId, status: 'playing', players };
    soloSim = createKitchenSim(levelId, players);
    callbacks.onGameStart?.(room, soloSim.getSnapshot(), 'p1', 'solo');
  }

  function switchSoloChef() {
    if (mode !== 'solo' || !soloSim) return;
    const prevChef = soloSim.sim.chefs[activeChefIdx];
    if (prevChef) {
      soloSim.setInput(prevChef.id, { moveX: 0, moveZ: 0, workHold: false });
    }
    activeChefIdx = (activeChefIdx + 1) % soloSim.sim.chefs.length;
    playerId = soloSim.sim.chefs[activeChefIdx].id;
    return playerId;
  }

  function sendInput(input, nowMs) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.setInput(chef.id, input);
      return;
    }

    if (mode === 'online_rt' && room?.hostId === playerId && hostSim) {
      hostSim.setInput(playerId, input);
      return;
    }

    if (mode !== 'online_ws' && mode !== 'online_rt') return;

    const mx = Math.round((input.moveX || 0) * 100) / 100;
    const mz = Math.round((input.moveZ || 0) * 100) / 100;
    const wh = Boolean(input.workHold);
    const changed =
      mx !== lastSentInput.moveX || mz !== lastSentInput.moveZ || wh !== lastSentInput.workHold;
    const stoppedNow = mx === 0 && mz === 0 && (lastSentInput.moveX !== 0 || lastSentInput.moveZ !== 0);
    const minGap = mode === 'online_rt' ? 45 : 33;

    if (!changed) return;
    if (!stoppedNow && wh === lastSentInput.workHold && nowMs - lastSendAt < minGap) return;

    lastSendAt = nowMs;
    lastSentInput = { moveX: mx, moveZ: mz, workHold: wh };
    const clean = { moveX: mx, moveZ: mz, workHold: wh };

    if (mode === 'online_ws') {
      sendWS({ type: 'input', input: clean });
    } else {
      rtBroadcast('guest_input', { fromId: playerId, input: clean });
    }
  }

  function sendAction(action) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.triggerAction(chef.id, action);
    } else if (mode === 'online_ws') {
      sendWS({ type: 'input', action });
    } else if (mode === 'online_rt') {
      if (room?.hostId === playerId && hostSim) {
        hostSim.triggerAction(playerId, action);
      } else {
        rtBroadcast('guest_input', { fromId: playerId, action });
      }
    }
  }

  function stepSolo(dt) {
    if (mode !== 'solo' || !soloSim) return;
    soloSim.step(dt);
    const evs = soloSim.drainEvents();
    if (evs.length > 0) callbacks.onEvents?.(evs);
    callbacks.onSnapshot?.(soloSim.getSnapshot());
  }

  return {
    createRoom,
    joinRoom,
    selectLevel,
    startOnlineGame,
    startSolo,
    restartGame,
    returnLobby,
    leave,
    switchSoloChef,
    sendInput,
    sendAction,
    stepSolo,
    getMode: () => (mode === 'online_ws' || mode === 'online_rt' ? 'online' : mode),
    getTransportLabel: () =>
      mode === 'online_rt' ? 'Supabase WSS' : mode === 'online_ws' ? 'Server WS' : 'Solo',
    getPlayerId: () => playerId,
    getRoom: () => room,
    isHost: () => !room || room.hostId === playerId,
  };
}
