// Unified Hybrid Multiplayer Client:
// 1. Local / Custom Authoritative WebSocket Server (dev / VITE_WS_URL)
// 2. WebRTC P2P Star Topology (UDP-like 'fast' DataChannel for 26Hz poses + 'reliable' for actions/state)
//    signaled via Supabase Realtime, with automatic safe fallback to Supabase Realtime WSS!
// 3. Solo Local Mode (2 switchable chefs + Tutorial support)
import { createClient } from '@supabase/supabase-js';
import { createKitchenSim, CHEF_COLORS, DEFAULT_CHEF_STYLES } from '../../shared/kitchenSim.js';
import { LEVEL_DEFS, LEVEL_MAP } from '../../shared/levels.js';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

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

  // --- Supabase Realtime + WebRTC P2P state
  let supa = null;
  let rtChannel = null;
  let hostSim = null;
  let hostSimTimer = null;
  let hostPoseTimer = null;
  let hostSnapTimer = null;
  let hostLastTickAt = 0;
  let hostLastUiSnapAt = 0;
  let soloLastSnapAt = 0;

  // Peer map: peerId -> { pc, fast, reliable, ready, fallbackTimer }
  const peers = new Map();

  // --- Ping / RTT & Jitter measurement
  let pingTimer = null;
  let pingMs = null;
  let jitterMs = 0;

  function recordPingSample(sampleMs) {
    const clean = Math.max(1, Math.round(sampleMs));
    if (pingMs != null) {
      const diff = Math.abs(clean - pingMs);
      jitterMs = Math.round(jitterMs * 0.7 + diff * 0.3);
    }
    pingMs = clean;
    notifyTransportChange();
    // Report RTT to Host / Server so higher-latency players yield smoothly on conflicts
    if (mode === 'online_ws') {
      sendWS({ type: 'ping_report', pingMs: clean });
    } else if (mode === 'online_rt' && room && room.hostId !== playerId) {
      const hostPeer = peers.get(room.hostId);
      if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
        try {
          hostPeer.reliable.send(JSON.stringify({ type: 'ping_report', pingMs: clean }));
          return;
        } catch {
          // fallback below
        }
      }
      rtBroadcast('ping_report', { fromId: playerId, pingMs: clean });
    }
  }

  // --- Smart input deduplication, state reports & throttle
  let lastSendAt = 0;
  let lastStateSentAt = 0;
  let lastSentPos = { x: NaN, z: NaN, rot: NaN };
  let clientSeq = 0;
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
        params: { eventsPerSecond: 40 },
      },
    });
    return supa;
  }

  function shouldTryDirectWS() {
    if (import.meta.env?.VITE_WS_URL) return true;
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.') || h.startsWith('10.');
  }

  function hasActiveP2P() {
    for (const p of peers.values()) {
      if (p.ready && p.fast?.readyState === 'open' && p.reliable?.readyState === 'open') return true;
    }
    return false;
  }

  function getTransportLabel() {
    if (mode === 'online_ws') return 'Server WS';
    if (mode === 'online_rt') return hasActiveP2P() ? 'WebRTC P2P' : 'Supabase WSS';
    return 'Solo';
  }

  function notifyTransportChange() {
    callbacks.onTransportChange?.(getTransportLabel(), pingMs);
  }

  // =========================================================================
  // PING / RTT LOOP
  // =========================================================================
  function stopPingLoop() {
    if (pingTimer) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
    pingMs = null;
    jitterMs = 0;
  }

  function startPingLoop() {
    stopPingLoop();
    pingTimer = setInterval(() => {
      const ts = performance.now();
      if (mode === 'online_ws') {
        sendWS({ type: 'ping', ts });
      } else if (mode === 'online_rt' && room && room.hostId !== playerId) {
        const hostPeer = peers.get(room.hostId);
        if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
          try {
            hostPeer.reliable.send(JSON.stringify({ type: 'ping', ts }));
            return;
          } catch {
            // fallback below
          }
        }
        rtBroadcast('ping', { fromId: playerId, ts });
      }
    }, 2000);
  }

  // =========================================================================
  // WEBRTC P2P MANAGEMENT (Host <-> each Guest, dual DataChannels)
  // =========================================================================
  function closePeer(peerId) {
    const rec = peers.get(peerId);
    if (!rec) return;
    clearTimeout(rec.fallbackTimer);
    try {
      rec.fast?.close();
    } catch {
      // ignore
    }
    try {
      rec.reliable?.close();
    } catch {
      // ignore
    }
    try {
      rec.pc?.close();
    } catch {
      // ignore
    }
    peers.delete(peerId);
    notifyTransportChange();
  }

  function closeAllPeers() {
    for (const pid of [...peers.keys()]) closePeer(pid);
  }

  function handlePeerMessage(peerId, raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (msg.type === 'ping') {
      const rec = peers.get(peerId);
      if (rec?.reliable?.readyState === 'open') {
        try {
          rec.reliable.send(JSON.stringify({ type: 'pong', ts: msg.ts }));
        } catch {
          // ignore
        }
      }
    } else if (msg.type === 'pong') {
      recordPingSample(performance.now() - msg.ts);
    } else if (msg.type === 'ping_report') {
      if (hostSim && room?.hostId === playerId && typeof msg.pingMs === 'number') {
        hostSim.setChefLatency(peerId, msg.pingMs);
      }
    } else if (msg.type === 'pose') {
      if (room?.hostId !== playerId) callbacks.onPose?.(msg.pose);
    } else if (msg.type === 'snapshot') {
      if (room?.hostId !== playerId) callbacks.onSnapshot?.(msg.snapshot);
    } else if (msg.type === 'events') {
      if (room?.hostId !== playerId) callbacks.onEvents?.(msg.events);
    } else if (msg.type === 'quick_chat') {
      callbacks.onQuickChat?.({ chefId: msg.chefId, name: msg.name, text: msg.text });
    } else if (msg.type === 'guest_input') {
      if (!hostSim || room?.hostId !== playerId) return;
      if (msg.state) hostSim.applyClientState(peerId, msg.state);
      if (msg.input) hostSim.setInput(peerId, msg.input);
      if (msg.action) hostSim.triggerAction(peerId, msg.action, msg.state || null);
    } else if (msg.type === 'emote') {
      if (!hostSim || room?.hostId !== playerId) return;
      hostSim.triggerEmote(peerId, msg.emoteId);
    } else if (msg.type === 'social_action') {
      if (!hostSim || room?.hostId !== playerId) return;
      hostSim.triggerSocialAction(peerId, msg.kind);
    } else if (msg.type === 'player_ready') {
      if (!room || room.hostId !== playerId) return;
      room = {
        ...room,
        players: room.players.map((p) => (p.id === peerId ? { ...p, ready: Boolean(msg.ready) } : p)),
      };
      hostSendToGuests('room_state', { room }, 'reliable');
      rtBroadcast('room_state', { room });
      callbacks.onRoomUpdate?.(room, playerId);
    }
  }

  function wireChannel(rec, peerId, ch, kind) {
    ch.onopen = () => {
      if (kind === 'fast') rec.fast = ch;
      else rec.reliable = ch;
      if (rec.fast?.readyState === 'open' && rec.reliable?.readyState === 'open') {
        clearTimeout(rec.fallbackTimer);
        rec.ready = true;
        notifyTransportChange();
      }
    };
    ch.onclose = () => {
      rec.ready = false;
      notifyTransportChange();
    };
    ch.onerror = () => {
      rec.ready = false;
      notifyTransportChange();
    };
    ch.onmessage = (ev) => handlePeerMessage(peerId, ev.data);
  }

  function createPeerConnection(peerId, isOfferer) {
    if (typeof RTCPeerConnection === 'undefined') return null;
    closePeer(peerId);

    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    const rec = {
      pc,
      fast: null,
      reliable: null,
      ready: false,
      fallbackTimer: setTimeout(() => {
        if (!rec.ready) {
          // Safe fallback: close failed P2P attempt; Supabase WSS continues seamlessly
          closePeer(peerId);
        }
      }, 3800),
    };
    peers.set(peerId, rec);

    pc.onicecandidate = (ev) => {
      if (ev.candidate) {
        rtBroadcast('rtc_ice', { fromId: playerId, targetId: peerId, candidate: ev.candidate.toJSON() });
      }
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed' || pc.connectionState === 'disconnected') {
        rec.ready = false;
        notifyTransportChange();
      }
    };

    if (isOfferer) {
      const fast = pc.createDataChannel('fast', { ordered: false, maxRetransmits: 0 });
      const reliable = pc.createDataChannel('reliable', { ordered: true });
      rec.fast = fast;
      rec.reliable = reliable;
      wireChannel(rec, peerId, fast, 'fast');
      wireChannel(rec, peerId, reliable, 'reliable');
    } else {
      pc.ondatachannel = (ev) => {
        const ch = ev.channel;
        if (ch.label === 'fast') wireChannel(rec, peerId, ch, 'fast');
        else wireChannel(rec, peerId, ch, 'reliable');
      };
    }

    return rec;
  }

  async function initiateWebRTCOffer(guestId) {
    try {
      const rec = createPeerConnection(guestId, true);
      if (!rec) return;
      const offer = await rec.pc.createOffer();
      await rec.pc.setLocalDescription(offer);
      rtBroadcast('rtc_offer', { fromId: playerId, targetId: guestId, sdp: offer });
    } catch {
      closePeer(guestId);
    }
  }

  // Send packet from Host to all Guests: prefer P2P DataChannel per guest, fallback to WSS for non-P2P guests
  function hostSendToGuests(eventName, payload, channelKind = 'reliable') {
    if (!room) return;
    const guests = room.players.filter((p) => p.id !== playerId);
    if (guests.length === 0) return;

    const encoded = JSON.stringify({ type: eventName, ...payload });
    let needRelay = false;

    for (const g of guests) {
      const rec = peers.get(g.id);
      const ch = channelKind === 'fast' ? rec?.fast : rec?.reliable;
      if (rec?.ready && ch && ch.readyState === 'open') {
        try {
          ch.send(encoded);
          continue;
        } catch {
          rec.ready = false;
        }
      }
      needRelay = true;
    }

    if (needRelay) {
      rtBroadcast(eventName, payload);
    }
  }

  // =========================================================================
  // TRANSPORT A: Direct Node.js WebSocket Server
  // =========================================================================
  function connectDirectWS(timeoutMs = 1500) {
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
            stopPingLoop();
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
        } else if (msg.type === 'pong') {
          recordPingSample(performance.now() - msg.ts);
        } else if (msg.type === 'room_joined') {
          playerId = msg.playerId;
          room = msg.room;
          mode = 'online_ws';
          startPingLoop();
          callbacks.onRoomUpdate?.(room, playerId);
        } else if (msg.type === 'room_state') {
          room = msg.room;
          callbacks.onRoomUpdate?.(room, playerId);
        } else if (msg.type === 'game_started') {
          room = msg.room;
          resetInputThrottle();
          callbacks.onGameStart?.(room, msg.snapshot, playerId, 'online');
        } else if (msg.type === 'returned_lobby') {
          room = msg.room;
          callbacks.onReturnLobby?.(room, playerId);
        } else if (msg.type === 'pose') {
          callbacks.onPose?.(msg.pose);
        } else if (msg.type === 'snapshot') {
          callbacks.onSnapshot?.(msg.snapshot);
        } else if (msg.type === 'events') {
          callbacks.onEvents?.(msg.events);
        } else if (msg.type === 'quick_chat') {
          callbacks.onQuickChat?.({ chefId: msg.chefId, name: msg.name, text: msg.text });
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
  // TRANSPORT B: Supabase Realtime Managed WSS + WebRTC Signaling
  // =========================================================================
  function resetInputThrottle() {
    lastSendAt = 0;
    lastStateSentAt = 0;
    lastSentPos = { x: NaN, z: NaN, rot: NaN };
    lastSentInput = { moveX: 0, moveZ: 0, workHold: false };
    soloLastSnapAt = 0;
  }

  function stopHostLoop() {
    if (hostSimTimer) {
      clearInterval(hostSimTimer);
      hostSimTimer = null;
    }
    if (hostPoseTimer) {
      clearInterval(hostPoseTimer);
      hostPoseTimer = null;
    }
    if (hostSnapTimer) {
      clearInterval(hostSnapTimer);
      hostSnapTimer = null;
    }
  }

  async function cleanupRealtime() {
    stopHostLoop();
    stopPingLoop();
    closeAllPeers();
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

  function tickHost(nowMs = performance.now()) {
    if (!hostSim || mode !== 'online_rt' || room?.hostId !== playerId) return;
    const rawDt = (nowMs - hostLastTickAt) / 1000;
    if (rawDt < 0.002) return;
    hostLastTickAt = nowMs;
    const dt = Math.min(0.05, rawDt);

    hostSim.step(dt);
    const events = hostSim.drainEvents();
    if (events.length > 0) {
      callbacks.onEvents?.(events);
      hostSendToGuests('events', { events }, 'reliable');
      const snap = hostSim.getSnapshot();
      hostLastUiSnapAt = nowMs;
      callbacks.onSnapshot?.(snap);
      hostSendToGuests('snapshot', { snapshot: snap }, 'reliable');
    } else if (nowMs - hostLastUiSnapAt >= 33) {
      hostLastUiSnapAt = nowMs;
      callbacks.onSnapshot?.(hostSim.getSnapshot());
    }

    if (hostSim.sim.gameOver) {
      room = { ...room, status: 'gameover' };
      const finalSnap = hostSim.getSnapshot();
      callbacks.onSnapshot?.(finalSnap);
      hostSendToGuests('snapshot', { snapshot: finalSnap }, 'reliable');
      stopHostLoop();
    }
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
      })),
      { tutorial: Boolean(room.isTutorial), difficulty: room.difficulty === 'hard' ? 'hard' : 'normal' }
    );

    const initialSnap = hostSim.getSnapshot();
    hostLastTickAt = performance.now();
    hostLastUiSnapAt = hostLastTickAt;
    rtBroadcast('game_started', { room, snapshot: initialSnap });
    callbacks.onGameStart?.(room, initialSnap, playerId, 'online');

    // Background-tab watchdog only (~30 Hz): skipped whenever rAF tickHost() is driving the simulation!
    hostSimTimer = setInterval(() => {
      if (!hostSim) return;
      const now = performance.now();
      if (now - hostLastTickAt >= 45) {
        tickHost(now);
      }
    }, 33);

    // Idle Pose Throttling: 45 ms (~22 Hz) while moving/changing action, 260 ms (~3.8 Hz) when all chefs idle or locked chopping!
    let lastPoseSentAt = 0;
    let lastPoseActionSig = '';
    hostPoseTimer = setInterval(() => {
      if (!hostSim) return;
      const now = performance.now();
      const active = hostSim.hasActivePoseMotion();
      const sig = hostSim.getPoseActionSig();
      const minInterval = active || sig !== lastPoseActionSig ? 45 : 260;
      if (now - lastPoseSentAt < minInterval) return;
      lastPoseSentAt = now;
      lastPoseActionSig = sig;
      hostSendToGuests('pose', { pose: hostSim.getPosePacket() }, 'fast');
    }, 45);

    // Periodic 4 Hz full state reconciliation (tiles, timers, orders, scores)
    hostSnapTimer = setInterval(() => {
      if (!hostSim) return;
      hostSendToGuests('snapshot', { snapshot: hostSim.getSnapshot() }, 'reliable');
    }, 250);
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
                ready: false,
              },
            ],
          };
        }
        rtBroadcast('room_state', { room, joinedId: req.id });
        callbacks.onRoomUpdate?.(room, playerId);
        // Immediately establish direct WebRTC P2P DataChannel to this Guest!
        initiateWebRTCOffer(req.id);
      });

      ch.on('broadcast', { event: 'rtc_offer' }, async ({ payload }) => {
        if (!payload || payload.targetId !== playerId || !payload.sdp) return;
        try {
          const rec = createPeerConnection(payload.fromId, false);
          if (!rec) return;
          await rec.pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
          const answer = await rec.pc.createAnswer();
          await rec.pc.setLocalDescription(answer);
          rtBroadcast('rtc_answer', { fromId: playerId, targetId: payload.fromId, sdp: answer });
        } catch {
          closePeer(payload.fromId);
        }
      });

      ch.on('broadcast', { event: 'rtc_answer' }, async ({ payload }) => {
        if (!payload || payload.targetId !== playerId || !payload.sdp) return;
        const rec = peers.get(payload.fromId);
        if (!rec) return;
        try {
          await rec.pc.setRemoteDescription(new RTCSessionDescription(payload.sdp));
        } catch {
          closePeer(payload.fromId);
        }
      });

      ch.on('broadcast', { event: 'rtc_ice' }, async ({ payload }) => {
        if (!payload || payload.targetId !== playerId || !payload.candidate) return;
        const rec = peers.get(payload.fromId);
        if (!rec) return;
        try {
          await rec.pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
        } catch {
          // ignore late ICE candidate
        }
      });

      ch.on('broadcast', { event: 'ping' }, ({ payload }) => {
        if (room?.hostId === playerId && payload?.fromId) {
          rtBroadcast('pong', { targetId: payload.fromId, ts: payload.ts });
        }
      });

      ch.on('broadcast', { event: 'pong' }, ({ payload }) => {
        if (payload?.targetId === playerId && typeof payload.ts === 'number') {
          recordPingSample(performance.now() - payload.ts);
        }
      });

      ch.on('broadcast', { event: 'ping_report' }, ({ payload }) => {
        if (hostSim && room?.hostId === playerId && payload?.fromId && typeof payload.pingMs === 'number') {
          hostSim.setChefLatency(payload.fromId, payload.pingMs);
        }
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
          startPingLoop();
          resolve(room);
        }
        callbacks.onRoomUpdate?.(room, playerId);
      });

      ch.on('broadcast', { event: 'game_started' }, ({ payload }) => {
        if (!payload?.room || !payload?.snapshot) return;
        room = payload.room;
        resetInputThrottle();
        callbacks.onGameStart?.(room, payload.snapshot, playerId, 'online');
      });

      ch.on('broadcast', { event: 'returned_lobby' }, ({ payload }) => {
        if (!payload?.room) return;
        room = payload.room;
        callbacks.onReturnLobby?.(room, playerId);
      });

      ch.on('broadcast', { event: 'pose' }, ({ payload }) => {
        if (payload?.pose && room?.hostId !== playerId) {
          callbacks.onPose?.(payload.pose);
        }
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
        if (payload.state) hostSim.applyClientState(payload.fromId, payload.state);
        if (payload.input) hostSim.setInput(payload.fromId, payload.input);
        if (payload.action) hostSim.triggerAction(payload.fromId, payload.action, payload.state || null);
      });

      ch.on('broadcast', { event: 'emote' }, ({ payload }) => {
        if (!hostSim || !payload || room?.hostId !== playerId) return;
        hostSim.triggerEmote(payload.fromId, payload.emoteId);
      });

      ch.on('broadcast', { event: 'social_action' }, ({ payload }) => {
        if (!hostSim || !payload || room?.hostId !== playerId) return;
        hostSim.triggerSocialAction(payload.fromId, payload.kind);
      });

      ch.on('broadcast', { event: 'quick_chat' }, ({ payload }) => {
        if (!payload?.text) return;
        callbacks.onQuickChat?.({ chefId: payload.chefId, name: payload.name, text: payload.text });
      });

      ch.on('broadcast', { event: 'player_ready' }, ({ payload }) => {
        if (!room || room.hostId !== playerId || !payload?.fromId) return;
        room = {
          ...room,
          players: room.players.map((p) => (p.id === payload.fromId ? { ...p, ready: Boolean(payload.ready) } : p)),
        };
        rtBroadcast('room_state', { room });
        callbacks.onRoomUpdate?.(room, playerId);
      });

      ch.on('broadcast', { event: 'player_leave' }, ({ payload }) => {
        if (!room || !payload?.id) return;
        closePeer(payload.id);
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
        closePeer(key);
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

  // Cleanup cleanly when browser tab closes
  window.addEventListener('beforeunload', () => {
    if (mode === 'online_rt') {
      rtBroadcast('player_leave', { id: playerId });
      closeAllPeers();
    }
  });

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  async function createRoom(name, levelId, chefStyle = DEFAULT_CHEF_STYLES[0], isTutorial = false, difficulty = 'normal') {
    const cleanName = String(name || 'Koki').trim().slice(0, 14) || 'Koki';
    const validLevel = LEVEL_MAP[levelId] ? levelId : LEVEL_DEFS[0].id;
    const validStyle = DEFAULT_CHEF_STYLES.includes(chefStyle) ? chefStyle : DEFAULT_CHEF_STYLES[0];
    const diff = difficulty === 'hard' ? 'hard' : 'normal';

    if (shouldTryDirectWS()) {
      try {
        await connectDirectWS();
        sendWS({ type: 'create_room', name: cleanName, levelId: validLevel, chefStyle: validStyle, isTutorial, difficulty: diff });
        return;
      } catch {
        // Seamless fallback to WebRTC + Supabase Realtime WSS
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
      ready: true,
    };
    room = {
      code,
      hostId: playerId,
      levelId: validLevel,
      difficulty: diff,
      isTutorial: Boolean(isTutorial),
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
        // Seamless fallback to WebRTC + Supabase Realtime WSS
      }
    }

    playerId = makeUid();
    const me = { id: playerId, name: cleanName, chefStyle: validStyle };
    await subscribeRealtimeChannel(cleanCode, false, me);
  }

  function selectLevel(levelId, isTutorial) {
    if (!LEVEL_MAP[levelId]) return;
    if (mode === 'online_ws') {
      sendWS({ type: 'select_level', levelId, isTutorial });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      room = { ...room, levelId, ...(typeof isTutorial === 'boolean' ? { isTutorial } : {}) };
      rtBroadcast('room_state', { room });
      callbacks.onRoomUpdate?.(room, playerId);
    }
  }

  function setTutorial(flag) {
    const next = Boolean(flag);
    if (mode === 'online_ws') {
      sendWS({ type: 'set_tutorial', isTutorial: next });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      room = { ...room, isTutorial: next };
      rtBroadcast('room_state', { room });
      callbacks.onRoomUpdate?.(room, playerId);
    }
  }

  function setDifficulty(diff) {
    const next = diff === 'hard' ? 'hard' : 'normal';
    if (mode === 'online_ws') {
      sendWS({ type: 'set_difficulty', difficulty: next });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      room = { ...room, difficulty: next };
      rtBroadcast('room_state', { room });
      callbacks.onRoomUpdate?.(room, playerId);
    }
  }

  function toggleReady() {
    if (!room || room.status !== 'lobby') return;
    if (mode === 'online_ws') {
      sendWS({ type: 'toggle_ready' });
    } else if (mode === 'online_rt') {
      const me = room.players.find((p) => p.id === playerId);
      const next = !me?.ready;
      if (room.hostId === playerId) {
        room = {
          ...room,
          players: room.players.map((p) => (p.id === playerId ? { ...p, ready: next } : p)),
        };
        rtBroadcast('room_state', { room });
        callbacks.onRoomUpdate?.(room, playerId);
      } else {
        const hostPeer = peers.get(room.hostId);
        if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
          try {
            hostPeer.reliable.send(JSON.stringify({ type: 'player_ready', ready: next }));
            return;
          } catch {
            hostPeer.ready = false;
          }
        }
        rtBroadcast('player_ready', { fromId: playerId, ready: next });
      }
    }
  }

  function startOnlineGame() {
    if (mode === 'online_ws') {
      sendWS({ type: 'start_game' });
    } else if (mode === 'online_rt') {
      hostStartMatch();
    }
  }

  function restartGame(levelId, isTutorial, difficulty) {
    const nextDiff = difficulty === 'hard' ? 'hard' : difficulty === 'normal' ? 'normal' : room?.difficulty || 'normal';
    if (mode === 'solo') {
      const p0 = room?.players?.[0];
      const nextTut = typeof isTutorial === 'boolean' ? isTutorial : Boolean(room?.isTutorial);
      startSolo(levelId || soloSim?.sim.levelId || 'bistro_sunlit', p0?.name || 'Koki', p0?.chefStyle, nextTut, nextDiff);
    } else if (mode === 'online_ws') {
      if (typeof isTutorial === 'boolean') sendWS({ type: 'set_tutorial', isTutorial });
      sendWS({ type: 'set_difficulty', difficulty: nextDiff });
      sendWS({ type: 'restart_game' });
    } else if (mode === 'online_rt') {
      if (room) {
        room = {
          ...room,
          difficulty: nextDiff,
          ...(typeof isTutorial === 'boolean' ? { isTutorial } : {}),
        };
      }
      hostStartMatch();
    }
  }

  function returnLobby() {
    if (mode === 'online_ws') {
      sendWS({ type: 'return_lobby' });
    } else if (mode === 'online_rt' && room && room.hostId === playerId) {
      stopHostLoop();
      hostSim = null;
      room = {
        ...room,
        status: 'lobby',
        players: room.players.map((p) => ({ ...p, ready: p.id === room.hostId })),
      };
      rtBroadcast('returned_lobby', { room });
      callbacks.onReturnLobby?.(room, playerId);
    } else {
      leave();
      callbacks.onReturnMenu?.();
    }
  }

  function leave() {
    stopPingLoop();
    resetInputThrottle();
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

  function startSolo(levelId, playerName = 'Chef', chefStyle = DEFAULT_CHEF_STYLES[0], isTutorial = false, difficulty = 'normal') {
    leave();
    resetInputThrottle();
    mode = 'solo';
    activeChefIdx = 0;
    playerId = 'p1';
    const diff = difficulty === 'hard' ? 'hard' : 'normal';
    const partnerStyle = DEFAULT_CHEF_STYLES.find((s) => s !== chefStyle) || DEFAULT_CHEF_STYLES[1];
    const players = [
      { id: 'p1', name: playerName, color: CHEF_COLORS[0], chefStyle, isHost: true, ready: true },
      { id: 'p2', name: 'Partner', color: CHEF_COLORS[1], chefStyle: partnerStyle, isHost: false, ready: true },
    ];
    room = { code: 'SOLO', hostId: 'p1', levelId, difficulty: diff, isTutorial: Boolean(isTutorial), status: 'playing', players };
    soloSim = createKitchenSim(levelId, players, { tutorial: Boolean(isTutorial), difficulty: diff });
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

  function formatClientState(localState, nowMs) {
    if (!localState) return null;
    clientSeq = Math.max(clientSeq + 1, Math.round(nowMs));
    return {
      seq: clientSeq,
      x: Math.round(localState.x * 1000) / 1000,
      z: Math.round(localState.z * 1000) / 1000,
      vx: Math.round((localState.vx || 0) * 100) / 100,
      vz: Math.round((localState.vz || 0) * 100) / 100,
      rot: Math.round((localState.rot || 0) * 1000) / 1000,
    };
  }

  function sendInput(input, nowMs, localState = null) {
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
    const inputChanged =
      mx !== lastSentInput.moveX || mz !== lastSentInput.moveZ || wh !== lastSentInput.workHold;
    const workChanged = wh !== lastSentInput.workHold;
    const stoppedNow = mx === 0 && mz === 0 && (lastSentInput.moveX !== 0 || lastSentInput.moveZ !== 0);
    const p2pReady = mode === 'online_rt' && hasActiveP2P();
    const minGap = mode === 'online_ws' || p2pReady ? 33 : 45;
    const stateInterval = mode === 'online_ws' || p2pReady ? 45 : 55;

    let shouldSend = false;
    if (workChanged || stoppedNow) {
      shouldSend = true;
    } else if (inputChanged && nowMs - lastSendAt >= minGap) {
      shouldSend = true;
    } else if (localState) {
      const moving =
        (localState.speed || 0) > 0.04 ||
        mx !== 0 ||
        mz !== 0 ||
        (localState.dashTimer || 0) > 0;
      const posChanged =
        Math.abs((localState.x || 0) - lastSentPos.x) > 0.005 ||
        Math.abs((localState.z || 0) - lastSentPos.z) > 0.005 ||
        Math.abs((localState.rot || 0) - lastSentPos.rot) > 0.015;
      if (moving && nowMs - lastStateSentAt >= stateInterval) {
        shouldSend = true;
      } else if (posChanged && nowMs - lastStateSentAt >= 200) {
        shouldSend = true;
      } else if (nowMs - lastStateSentAt >= 420) {
        shouldSend = true;
      }
    }

    if (!shouldSend) return;

    lastSendAt = nowMs;
    lastSentInput = { moveX: mx, moveZ: mz, workHold: wh };
    const clean = { moveX: mx, moveZ: mz, workHold: wh };
    const state = formatClientState(localState, nowMs);
    if (state) {
      lastStateSentAt = nowMs;
      lastSentPos = { x: state.x, z: state.z, rot: state.rot };
    }

    if (mode === 'online_ws') {
      sendWS(state ? { type: 'input', input: clean, state } : { type: 'input', input: clean });
    } else {
      const hostPeer = room ? peers.get(room.hostId) : null;
      if (hostPeer?.ready && hostPeer.fast?.readyState === 'open') {
        try {
          hostPeer.fast.send(
            JSON.stringify(state ? { type: 'guest_input', input: clean, state } : { type: 'guest_input', input: clean })
          );
          return;
        } catch {
          hostPeer.ready = false;
        }
      }
      rtBroadcast('guest_input', state ? { fromId: playerId, input: clean, state } : { fromId: playerId, input: clean });
    }
  }

  function sendAction(action, localState = null) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.triggerAction(chef.id, action);
    } else if (mode === 'online_ws') {
      const state = formatClientState(localState, performance.now());
      sendWS(state ? { type: 'input', action, state } : { type: 'input', action });
    } else if (mode === 'online_rt') {
      if (room?.hostId === playerId && hostSim) {
        hostSim.triggerAction(playerId, action);
      } else {
        const state = formatClientState(localState, performance.now());
        const hostPeer = room ? peers.get(room.hostId) : null;
        if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
          try {
            hostPeer.reliable.send(
              JSON.stringify(state ? { type: 'guest_input', action, state } : { type: 'guest_input', action })
            );
            return;
          } catch {
            hostPeer.ready = false;
          }
        }
        rtBroadcast('guest_input', state ? { fromId: playerId, action, state } : { fromId: playerId, action });
      }
    }
  }

  function stepSolo(dt, nowMs = performance.now()) {
    if (mode !== 'solo' || !soloSim) return;
    soloSim.step(dt);
    const evs = soloSim.drainEvents();
    if (evs.length > 0) callbacks.onEvents?.(evs);
    if (evs.length > 0 || soloSim.sim.gameOver || nowMs - soloLastSnapAt >= 33) {
      soloLastSnapAt = nowMs;
      callbacks.onSnapshot?.(soloSim.getSnapshot());
    }
  }

  function getLiveChefs() {
    if (mode === 'solo' && soloSim) return soloSim.getLiveChefs();
    if (mode === 'online_rt' && room?.hostId === playerId && hostSim) return hostSim.getLiveChefs();
    return null;
  }

  function sendEmote(emoteId) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.triggerEmote(chef.id, emoteId);
    } else if (mode === 'online_ws') {
      sendWS({ type: 'emote', emoteId });
    } else if (mode === 'online_rt') {
      if (room?.hostId === playerId && hostSim) {
        hostSim.triggerEmote(playerId, emoteId);
      } else {
        const hostPeer = room ? peers.get(room.hostId) : null;
        if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
          try {
            hostPeer.reliable.send(JSON.stringify({ type: 'emote', emoteId }));
            return;
          } catch {
            hostPeer.ready = false;
          }
        }
        rtBroadcast('emote', { fromId: playerId, emoteId });
      }
    }
  }

  function sendSocialAction(kind) {
    if (mode === 'solo' && soloSim) {
      const chef = soloSim.sim.chefs[activeChefIdx];
      if (chef) soloSim.triggerSocialAction(chef.id, kind);
    } else if (mode === 'online_ws') {
      sendWS({ type: 'social_action', kind });
    } else if (mode === 'online_rt') {
      if (room?.hostId === playerId && hostSim) {
        hostSim.triggerSocialAction(playerId, kind);
      } else {
        const hostPeer = room ? peers.get(room.hostId) : null;
        if (hostPeer?.ready && hostPeer.reliable?.readyState === 'open') {
          try {
            hostPeer.reliable.send(JSON.stringify({ type: 'social_action', kind }));
            return;
          } catch {
            hostPeer.ready = false;
          }
        }
        rtBroadcast('social_action', { fromId: playerId, kind });
      }
    }
  }

  function sendQuickChat(text) {
    const clean = String(text || '').trim().slice(0, 32);
    if (!clean) return;
    const me = room?.players?.find((p) => p.id === playerId);
    const payload = { chefId: playerId, name: me?.name || 'Koki', text: clean };
    if (mode === 'solo') {
      callbacks.onQuickChat?.(payload);
    } else if (mode === 'online_ws') {
      sendWS({ type: 'quick_chat', text: clean });
    } else if (mode === 'online_rt') {
      callbacks.onQuickChat?.(payload);
      hostSendToGuests('quick_chat', payload, 'reliable');
      rtBroadcast('quick_chat', payload);
    }
  }

  return {
    createRoom,
    joinRoom,
    selectLevel,
    setTutorial,
    setDifficulty,
    toggleReady,
    startOnlineGame,
    startSolo,
    restartGame,
    returnLobby,
    leave,
    switchSoloChef,
    sendInput,
    sendAction,
    sendEmote,
    sendSocialAction,
    sendQuickChat,
    stepSolo,
    tickHost,
    getLiveChefs,
    getMode: () => (mode === 'online_ws' || mode === 'online_rt' ? 'online' : mode),
    getTransportLabel,
    getPingMs: () => pingMs,
    getJitterMs: () => jitterMs,
    getPlayerId: () => playerId,
    getRoom: () => room,
    isHost: () => !room || room.hostId === playerId,
    isGuestOnline: () => (mode === 'online_ws' || (mode === 'online_rt' && room?.hostId !== playerId)),
  };
}
