// Unified client session manager: supports both Online WebSocket Multiplayer and Solo Local (2 switchable chefs)
import { createKitchenSim, CHEF_COLORS } from '../../shared/kitchenSim.js';

export function createClientNet(callbacks) {
  let ws = null;
  let mode = 'idle'; // 'idle' | 'online' | 'solo'
  let playerId = null;
  let room = null;
  let soloSim = null;
  let activeChefIdx = 0;
  let lastSendAt = 0;

  function connectWS() {
    if (ws && (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING)) {
      return Promise.resolve(ws);
    }
    return new Promise((resolve, reject) => {
      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const customWsUrl = import.meta.env?.VITE_WS_URL;
      const url = customWsUrl ? customWsUrl : `${proto}//${location.host}/ws`;
      const sock = new WebSocket(url);
      ws = sock;

      const failTimer = setTimeout(() => {
        if (sock.readyState !== WebSocket.OPEN) {
          sock.close();
          reject(
            new Error(
              customWsUrl
                ? 'Tidak dapat terhubung ke server multiplayer.'
                : 'Server WebSocket multiplayer belum terhubung (di Vercel gunakan mode Solo atau set VITE_WS_URL).'
            )
          );
        }
      }, 4500);

      sock.onopen = () => {
        clearTimeout(failTimer);
        resolve(sock);
      };

      sock.onerror = () => {
        clearTimeout(failTimer);
        reject(new Error('Koneksi WebSocket gagal. Coba jalankan npm run dev.'));
      };

      sock.onclose = () => {
        if (mode === 'online') {
          callbacks.onError?.('Terputus dari server multiplayer.');
        }
        ws = null;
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
          mode = 'online';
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

  async function createRoom(name, levelId) {
    await connectWS();
    sendWS({ type: 'create_room', name, levelId });
  }

  async function joinRoom(code, name) {
    await connectWS();
    sendWS({ type: 'join_room', code: code.toUpperCase().trim(), name });
  }

  function selectLevel(levelId) {
    if (mode === 'online') {
      sendWS({ type: 'select_level', levelId });
    }
  }

  function startOnlineGame() {
    sendWS({ type: 'start_game' });
  }

  function restartGame(levelId) {
    if (mode === 'solo') {
      startSolo(levelId || soloSim?.sim.levelId || 'bistro_sunlit', room?.players?.[0]?.name || 'Chef');
    } else if (mode === 'online') {
      sendWS({ type: 'restart_game' });
    }
  }

  function returnLobby() {
    if (mode === 'online') {
      sendWS({ type: 'return_lobby' });
    } else {
      soloSim = null;
      mode = 'idle';
      callbacks.onReturnMenu?.();
    }
  }

  function leave() {
    if (mode === 'online') {
      sendWS({ type: 'leave_room' });
    }
    soloSim = null;
    room = null;
    mode = 'idle';
  }

  function startSolo(levelId, playerName = 'Chef') {
    mode = 'solo';
    activeChefIdx = 0;
    playerId = 'p1';
    const players = [
      { id: 'p1', name: playerName, color: CHEF_COLORS[0] },
      { id: 'p2', name: 'Partner', color: CHEF_COLORS[1] },
    ];
    room = { code: 'SOLO', hostId: 'p1', levelId, status: 'playing', players };
    soloSim = createKitchenSim(levelId, players);
    callbacks.onGameStart?.(room, soloSim.getSnapshot(), 'p1', 'solo');
  }

  function switchSoloChef() {
    if (mode !== 'solo' || !soloSim) return;
    // Stop previous chef movement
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
    } else if (mode === 'online') {
      if (nowMs - lastSendAt < 33) return;
      lastSendAt = nowMs;
      sendWS({ type: 'input', input });
    }
  }

  function sendAction(action) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.triggerAction(chef.id, action);
    } else if (mode === 'online') {
      sendWS({ type: 'input', action });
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
    getMode: () => mode,
    getPlayerId: () => playerId,
    getRoom: () => room,
    isHost: () => !room || room.hostId === playerId,
  };
}
