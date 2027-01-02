// Gorgeous gradient HUD, Online Room Lobby, Order Tickets with Customer Avatars & 3D World Overlays
import { LEVEL_DEFS, LEVEL_MAP } from '../../shared/levels.js';
import { CHEF_IDS, CHEF_META } from '../render/characters.js';
import { createChefPreviewRenderer } from '../render/chefPreview.js';
import { getCustomerForOrder, getMoodFromRatio, renderCustomerSvg } from './customers.js';

const MEAT_SVG = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 17C3 10 10 5 18 6c7 1 11 6 10 12-1 6-8 9-15 8-5-1-7-4-8-9Z" fill="#fff1f2" stroke="#7f1d1d" stroke-width="1.8"/><path d="M7.5 16.8C6.2 11.8 11.5 8 17.5 8.8c5.2.7 8.2 4.3 7.5 8.8-.8 4.4-6 6.6-11.5 5.9-3.6-.5-5.2-2.9-6-6.7Z" fill="#dc2626"/><path d="M10.5 14c3 1 5.5-2 9-1.2M12 19.2c3-.8 5.2 1.2 8.2-.4" stroke="#fee2e2" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`;

const ING_EMOJI = {
  tomato: '🍅',
  onion: '🧅',
  lettuce: '🥬',
  meat: MEAT_SVG,
  bun: '🍔',
  cheese: '🧀',
};

const KIND_EMOJI = {
  soup: '🍲',
  salad: '🥗',
  burger: '🍔',
};

const EMOTE_DEFS = [
  { id: 'angry', icon: '😡', key: '1', label: 'Marah' },
  { id: 'cry', icon: '😭', key: '2', label: 'Nangis' },
  { id: 'happy', icon: '😄', key: '3', label: 'Senang' },
  { id: 'cool', icon: '😎', key: '4', label: 'Keren' },
  { id: 'fire', icon: '🔥', key: '5', label: 'Api' },
  { id: 'panic', icon: '😱', key: '6', label: 'Panik' },
];

const QUICK_CHAT_PRESETS = [
  'Butuh Piring!',
  'Awas Gosong!',
  'Bantu Potong!',
  'Siap Saji!',
];

const BURN_DANGER_SECS = 5.5;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createHud(root, actions) {
  let screen = 'menu'; // 'menu' | 'lobby' | 'play' | 'gameover'
  let selectedLevel = LEVEL_DEFS[0].id;
  let selectedDifficulty = localStorage.getItem('bistro_diff') === 'hard' ? 'hard' : 'normal';
  let selectedChef = localStorage.getItem('bistro_chef') || CHEF_IDS[0];
  if (!CHEF_IDS.includes(selectedChef)) selectedChef = CHEF_IDS[0];
  let playerName = localStorage.getItem('bistro_name') || 'KokiHebat';
  let quickChatOpen = false;
  let errorMsg = '';
  let toastMsg = '';
  let toastTimer = null;
  let roomData = null;
  let myPlayerId = null;
  let gameMode = 'solo';
  let transportLabel = 'Solo';
  let livePingMs = null;
  let busyConnect = false;

  const popups = []; // { id, x, y, z, text, color, born }
  let nextPopupId = 1;

  // Persistent DOM containers during gameplay for silky 60fps updates
  const screenLayer = document.createElement('div');
  const worldLayer = document.createElement('div');
  worldLayer.className = 'world-layer';
  root.appendChild(worldLayer);
  root.appendChild(screenLayer);

  let hudRefs = null;
  const chefPreview = createChefPreviewRenderer();

  function showToast(msg) {
    toastMsg = msg;
    clearTimeout(toastTimer);
    renderToast();
    toastTimer = setTimeout(() => {
      toastMsg = '';
      renderToast();
    }, 2200);
  }

  let toastEl = null;
  function renderToast() {
    if (toastEl) {
      toastEl.remove();
      toastEl = null;
    }
    if (!toastMsg) return;
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.textContent = toastMsg;
    root.appendChild(toastEl);
  }

  function saveName(v) {
    playerName = (v || '').trim().slice(0, 14) || 'Koki';
    try {
      localStorage.setItem('bistro_name', playerName);
    } catch {
      // ignore
    }
  }

  function addPopup(x, z, text, color = '#fde047') {
    popups.push({ id: nextPopupId++, x, y: 2.1, z, text, color, born: performance.now() });
  }

  function showCustomerBurst(text, color = '#fde047') {
    const el = document.createElement('div');
    el.className = 'cust-burst';
    el.style.color = color;
    el.textContent = text;
    root.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }

  function setError(msg) {
    busyConnect = false;
    errorMsg = msg || '';
    if (screen === 'menu' || screen === 'lobby') render();
  }

  function setScreen(nextScreen, extra = {}) {
    busyConnect = false;
    screen = nextScreen;
    if (extra.room !== undefined) roomData = extra.room;
    if (extra.playerId !== undefined) myPlayerId = extra.playerId;
    if (extra.mode !== undefined) gameMode = extra.mode;
    if (extra.transport !== undefined) transportLabel = extra.transport;
    if (extra.pingMs !== undefined) livePingMs = extra.pingMs;
    if (extra.error !== undefined) errorMsg = extra.error;
    else if (nextScreen !== 'menu') errorMsg = '';
    worldLayer.innerHTML = '';
    hudRefs = null;
    if (nextScreen !== 'menu') chefPreview.unmount();
    render();
  }

  function formatConnBadge() {
    const pingPart = livePingMs != null ? ` • ${livePingMs}ms` : '';
    const icon =
      transportLabel === 'WebRTC P2P'
        ? '🟢 '
        : transportLabel === 'Supabase WSS'
          ? '🟡 '
          : transportLabel === 'Server WS'
            ? '🔵 '
            : '';
    return `${icon}${transportLabel}${pingPart}`;
  }

  function updateTransport(label, ping) {
    transportLabel = label || transportLabel;
    livePingMs = ping ?? livePingMs;
    const lobbyPill = screenLayer.querySelector('#lobby-transport-pill');
    if (lobbyPill) lobbyPill.textContent = `🌐 Online Multiplayer • ${formatConnBadge()}`;
    const roomChip = screenLayer.querySelector('#btn-room-chip');
    if (roomChip && gameMode === 'online' && roomData) {
      roomChip.textContent = `Room: ${roomData.code} • ${formatConnBadge()}`;
    }
  }

  function renderStageCards(canChange) {
    return LEVEL_DEFS.map((lvl) => {
      const active = lvl.id === selectedLevel || (roomData && roomData.levelId === lvl.id);
      const isSelected = screen === 'lobby' && roomData ? roomData.levelId === lvl.id : lvl.id === selectedLevel;
      const grad = `linear-gradient(135deg, ${lvl.theme.accentGradient[0]}, ${lvl.theme.accentGradient[1]})`;
      const stars = '★'.repeat(lvl.difficulty) + '☆'.repeat(3 - lvl.difficulty);
      return `
        <button class="stage-card ${isSelected ? 'active' : ''}" data-level="${lvl.id}" ${canChange ? '' : 'disabled'}>
          <div class="stage-bar" style="background:${grad}"></div>
          <div class="stage-name">${esc(lvl.name)}</div>
          <div class="stage-sub">${esc(lvl.subtitle)}</div>
          <div class="stage-stars">${stars}</div>
        </button>
      `;
    }).join('');
  }

  function renderMenu() {
    const urlRoom = new URLSearchParams(location.search).get('room') || '';
    const activeMeta = CHEF_META[selectedChef] || CHEF_META[CHEF_IDS[0]];
    const chefPills = CHEF_IDS.map((cid) => {
      const m = CHEF_META[cid];
      const active = cid === selectedChef;
      return `
        <button class="chef-pick ${active ? 'active' : ''}" data-chef="${cid}" type="button">
          <span>${m.emoji}</span>
          <span>${esc(m.name.replace('Koki ', ''))}</span>
        </button>
      `;
    }).join('');
    screenLayer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="glass-card menu-card menu-card-wide">
          <div class="menu-layout">
            <!-- LEFT COLUMN: Live 3D Character Preview + Player Name Editor underneath -->
            <aside class="menu-char-col">
              <div class="preview-header">
                <div id="preview-role" class="preview-role">${activeMeta.emoji} ${esc(activeMeta.name)}</div>
              </div>
              <div id="chef-preview-stage" class="chef-preview-stage" title="Seret untuk memutar karakter 360°"></div>
              <div class="preview-hint">↔ Seret untuk putar 360°</div>
              <div class="preview-name-box">
                <label class="field-label" for="inp-name">Nama Pemain</label>
                <input id="inp-name" class="text-input" maxlength="14" value="${esc(playerName)}" placeholder="Misal: ChefBudi" />
              </div>
            </aside>

            <!-- RIGHT COLUMN: Branding, Stages, Difficulty, Chef Picker & Play Buttons -->
            <div class="menu-main-col">
              <div class="brand-row" style="margin-bottom:16px;">
                <div class="brand-pill">🔥 3D Stylized • Online Multiplayer</div>
                <h1 class="brand-title">Bistro Chaos 3D</h1>
                <p class="brand-sub">Masak cepat, lempar bahan, padamkan api &amp; capai target pesanan bersama teman!</p>
              </div>

              ${errorMsg ? `<div class="error-banner">${esc(errorMsg)}</div>` : ''}

              <div class="stage-grid">
                ${renderStageCards(true)}
              </div>

              <div class="mode-toggle-row" style="max-width:540px;margin:0 auto 14px;">
                <button type="button" class="mode-pill normal ${selectedDifficulty === 'normal' ? 'active' : ''}" data-diff="normal">😊 Normal</button>
                <button type="button" class="mode-pill hard ${selectedDifficulty === 'hard' ? 'active' : ''}" data-diff="hard">🔥 Sulit</button>
              </div>

              <div class="menu-controls">
                <div class="panel-box">
                  <label class="field-label">Pilih Karakter Koki (10 Pilihan)</label>
                  <div class="chef-picker" style="margin-top:4px;">${chefPills}</div>
                </div>
                <div class="panel-box">
                  <label class="field-label" for="inp-code">Gabung Room Teman</label>
                  <div class="join-row">
                    <input id="inp-code" class="text-input code-input" maxlength="4" value="${esc(urlRoom.toUpperCase())}" placeholder="ABCD" />
                    <button id="btn-join" class="btn btn-ocean" ${busyConnect ? 'disabled' : ''}>${busyConnect ? '⏳' : 'Gabung'}</button>
                  </div>
                  <div style="font-size:11.5px;color:${urlRoom ? '#fde047' : 'var(--text-muted)'};margin-top:9px;">
                    ${urlRoom ? `✨ Kamu diundang ke Room <strong>${esc(urlRoom.toUpperCase())}</strong> — klik Gabung!` : '10 Koki HD & 9 Pembeli Ekspresif bersuara siap meramaikan dapurmu!'}
                  </div>
                </div>
              </div>

              <div class="action-row">
                <button id="btn-create" class="btn btn-primary" ${busyConnect ? 'disabled' : ''}>${busyConnect ? '⏳ Menghubungkan...' : '🌐 Buat Room Online'}</button>
                <button id="btn-solo" class="btn btn-gold" ${busyConnect ? 'disabled' : ''}>🍳 Main Solo (2 Chef)</button>
                <button id="btn-tutorial" class="btn btn-mint" ${busyConnect ? 'disabled' : ''}>🎓 Tutorial Level Ini</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const nameInp = screenLayer.querySelector('#inp-name');
    const codeInp = screenLayer.querySelector('#inp-code');
    const previewStage = screenLayer.querySelector('#chef-preview-stage');
    const roleEl = screenLayer.querySelector('#preview-role');

    // Mount persistent singleton 3D preview renderer
    chefPreview.mount(previewStage, selectedChef);

    // Update name live WITHOUT re-rendering the menu or losing input focus
    nameInp.addEventListener('input', (e) => {
      saveName(e.target.value);
    });

    // Switch 3D preview character instantaneously WITHOUT re-rendering the DOM
    screenLayer.querySelectorAll('[data-chef]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChef = btn.dataset.chef;
        try {
          localStorage.setItem('bistro_chef', selectedChef);
        } catch {
          // ignore
        }
        screenLayer.querySelectorAll('[data-chef]').forEach((b) => b.classList.toggle('active', b.dataset.chef === selectedChef));
        const meta = CHEF_META[selectedChef] || CHEF_META[CHEF_IDS[0]];
        roleEl.textContent = `${meta.emoji} ${meta.name}`;
        chefPreview.setChef(selectedChef);
        actions.onSelectChef?.(selectedChef);
      });
    });

    screenLayer.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedLevel = btn.dataset.level;
        actions.onPreviewLevel?.(selectedLevel, selectedDifficulty);
        render();
      });
    });

    screenLayer.querySelectorAll('[data-diff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDifficulty = btn.dataset.diff === 'hard' ? 'hard' : 'normal';
        try {
          localStorage.setItem('bistro_diff', selectedDifficulty);
        } catch {
          // ignore
        }
        actions.onPreviewLevel?.(selectedLevel, selectedDifficulty);
        render();
      });
    });

    screenLayer.querySelector('#btn-create').addEventListener('click', () => {
      if (busyConnect) return;
      saveName(nameInp.value);
      busyConnect = true;
      errorMsg = '';
      render();
      actions.onCreateRoom?.(playerName, selectedLevel, false, selectedDifficulty);
    });

    screenLayer.querySelector('#btn-join').addEventListener('click', () => {
      if (busyConnect) return;
      saveName(nameInp.value);
      const code = codeInp.value.trim().toUpperCase();
      if (code.length < 3) {
        setError('Masukkan kode room 4 huruf terlebih dahulu.');
        return;
      }
      busyConnect = true;
      errorMsg = '';
      render();
      actions.onJoinRoom?.(code, playerName);
    });

    screenLayer.querySelector('#btn-solo').addEventListener('click', () => {
      saveName(nameInp.value);
      actions.onStartSolo?.(selectedLevel, playerName, false, selectedDifficulty);
    });

    screenLayer.querySelector('#btn-tutorial').addEventListener('click', () => {
      saveName(nameInp.value);
      actions.onStartSolo?.(selectedLevel, playerName, true, 'normal');
    });
  }

  function renderLobby() {
    if (!roomData) return;
    const isHost = roomData.hostId === myPlayerId;
    const diff = roomData.difficulty === 'hard' ? 'hard' : 'normal';
    selectedLevel = roomData.levelId;
    selectedDifficulty = diff;
    const me = roomData.players.find((p) => p.id === myPlayerId);
    const readyCount = roomData.players.filter((p) => p.isHost || p.ready).length;
    const totalCount = roomData.players.length;

    const slots = [];
    for (let i = 0; i < 4; i++) {
      const p = roomData.players[i];
      if (p) {
        const meta = CHEF_META[p.chefStyle] || CHEF_META[CHEF_IDS[i % CHEF_IDS.length]];
        const isReady = p.isHost || Boolean(p.ready);
        slots.push(`
          <div class="player-slot filled">
            <div class="chef-dot" style="background:${p.color}">${meta.emoji}</div>
            <div style="font-family:Fredoka,sans-serif;font-weight:600;font-size:15px;">${esc(p.name)}</div>
            <div style="font-size:11px;color:${isReady ? '#86efac' : '#fde047'};margin-top:2px;">${p.isHost ? '👑 Host' : isReady ? '✅ Siap' : '⏳ Menunggu'} • ${esc(meta.name.replace('Koki ', ''))}</div>
          </div>
        `);
      } else {
        slots.push(`
          <div class="player-slot">
            <div class="chef-dot" style="background:rgba(255,255,255,0.08);opacity:0.5;">＋</div>
            <div style="font-size:13px;color:rgba(255,240,220,0.45);">Menunggu...</div>
          </div>
        `);
      }
    }

    screenLayer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="glass-card menu-card">
          <div class="brand-row" style="margin-bottom:14px;">
            <div id="lobby-transport-pill" class="brand-pill">🌐 Online Multiplayer • ${esc(formatConnBadge())}</div>
            <h2 class="brand-title" style="font-size:36px;">Siapkan Tim Dapur!</h2>
          </div>

          <div class="room-code-hero">
            <span style="font-size:13px;font-weight:700;color:var(--text-muted);">KODE ROOM:</span>
            <div class="room-badge-big">${esc(roomData.code)}</div>
            <button id="btn-copy-link" class="btn btn-mint btn-icon">📋 Salin Link Undangan</button>
          </div>

          ${errorMsg ? `<div class="error-banner">${esc(errorMsg)}</div>` : ''}

          <div class="player-grid">${slots.join('')}</div>

          <div class="stage-grid">${renderStageCards(isHost)}</div>

          <div class="action-row">
            ${
              isHost
                ? `<button id="btn-toggle-diff" class="btn ${diff === 'hard' ? 'btn-primary' : 'btn-mint'}">${diff === 'hard' ? '🔥 Sulit' : '😊 Normal'}</button>`
                : `<div class="btn btn-ghost" style="cursor:default;">${diff === 'hard' ? '🔥 Sulit' : '😊 Normal'}</div>`
            }
            ${isHost ? `<button id="btn-toggle-tut" class="btn ${roomData.isTutorial ? 'btn-mint' : 'btn-ghost'}">${roomData.isTutorial ? '🎓 Tutorial (1x Menu)' : '🎯 Mode Target Pesanan'}</button>` : `<div class="btn btn-ghost" style="cursor:default;">${roomData.isTutorial ? '🎓 Tutorial' : '🎯 Target Pesanan'}</div>`}
            ${
              isHost
                ? `<button id="btn-start-match" class="btn btn-primary">🔥 Mulai Masak (${readyCount}/${totalCount} Siap)</button>`
                : `<button id="btn-ready" class="btn ${me?.ready ? 'btn-mint' : 'btn-gold'}">${me?.ready ? '✅ Batal Siap' : '✋ Saya Siap!'}</button>`
            }
            <button id="btn-leave" class="btn btn-ghost">← Keluar</button>
          </div>
        </div>
      </div>
    `;

    screenLayer.querySelector('#btn-copy-link').addEventListener('click', () => {
      const shareUrl = `${location.origin}${location.pathname}?room=${encodeURIComponent(roomData.code)}`;
      navigator.clipboard?.writeText(shareUrl).catch(() => {});
      showToast(`Link room ${roomData.code} disalin!`);
    });

    if (isHost) {
      screenLayer.querySelectorAll('[data-level]').forEach((btn) => {
        btn.addEventListener('click', () => {
          actions.onSelectLevel?.(btn.dataset.level);
        });
      });
      screenLayer.querySelector('#btn-toggle-diff')?.addEventListener('click', () => {
        actions.onSetDifficulty?.(diff === 'hard' ? 'normal' : 'hard');
      });
      screenLayer.querySelector('#btn-toggle-tut')?.addEventListener('click', () => {
        actions.onToggleTutorial?.(!roomData.isTutorial);
      });
      screenLayer.querySelector('#btn-start-match')?.addEventListener('click', () => {
        actions.onStartOnline?.();
      });
    } else {
      screenLayer.querySelector('#btn-ready')?.addEventListener('click', () => {
        actions.onToggleReady?.();
      });
    }

    screenLayer.querySelector('#btn-leave').addEventListener('click', () => {
      actions.onLeave?.();
    });
  }

  function renderPlayHud() {
    const codeLabel =
      gameMode === 'online' && roomData
        ? `Room: ${roomData.code} • ${formatConnBadge()}`
        : roomData?.isTutorial
          ? '🎓 TUTORIAL • Tab Ganti Chef'
          : 'SOLO • Tab Ganti Chef';
    screenLayer.innerHTML = `
      <div id="hud-orders" class="hud-orders"></div>
      <div id="hud-tutorial" class="tutorial-banner" style="display:none;"></div>
      <div class="hud-toolbar">
        <button id="btn-room-chip" class="room-chip">${esc(codeLabel)}</button>
        <button id="btn-hint" class="btn btn-ghost btn-icon" title="Tampilkan/Sembunyikan Hint Kontrol">💡 Hint</button>
        <button id="btn-quality" class="btn btn-ghost btn-icon" title="Kualitas Grafis">${actions.getQuality?.() === 'lite' ? '⚡ Ringan' : '✨ HD'}</button>
        <button id="btn-mute" class="btn btn-ghost btn-icon">${actions.isMuted?.() ? '🔇' : '🔊'}</button>
        <button id="btn-exit" class="btn btn-ghost btn-icon">↩ Menu</button>
      </div>
      <div class="hud-score">
        <div class="score-pill">
          <div class="score-label">Skor Dapur</div>
          <div id="hud-score-val" class="score-val">0</div>
        </div>
        <div id="hud-target" class="target-pill">🎯 0 / 6</div>
        <div id="hud-combo" class="combo-badge" style="display:none;">x2 🔥</div>
        <div id="hud-buffs" class="buff-strip"></div>
      </div>
      <div id="hud-keys" class="hud-keys" style="display:none;">
        <span><span class="keycap">WASD</span>Gerak</span>
        <span><span class="keycap">Space</span>Ambil/Taruh</span>
        <span><span class="keycap">E</span>Potong/Cuci/Lempar</span>
        <span><span class="keycap">Shift</span>Dash</span>
        <span><span class="keycap">Z/X/C</span>Aksi Teman</span>
        <span><span class="keycap">1-6</span>Emot</span>
        <span><span class="keycap">T</span>Chat</span>
        ${gameMode === 'solo' ? '<span><span class="keycap">Tab</span>Ganti Chef</span>' : ''}
      </div>
      <div class="hud-social-dock">
        <div id="quick-chat-pop" class="quick-chat-pop" style="display:none;">
          ${QUICK_CHAT_PRESETS.map((msg) => `<button type="button" class="dock-btn" data-qchat="${esc(msg)}">${esc(msg)}</button>`).join('')}
        </div>
        <div class="dock-row">
          <button type="button" class="dock-btn" data-social="grab" title="Jambak teman 0,65s"><span class="dock-key">Z</span>✋ Jambak</button>
          <button type="button" class="dock-btn" data-social="shove" title="Lempar teman 1,3 ubin"><span class="dock-key">X</span>💨 Lempar</button>
          <button type="button" class="dock-btn" data-social="bonk" title="Pukul teman (stun 0,8s)"><span class="dock-key">C</span>🔨 Pukul</button>
          <span id="social-cd-label" style="font-size:10.5px;color:#fde68a;font-weight:700;padding:0 4px;"></span>
          <button type="button" class="dock-btn" id="btn-qchat"><span class="dock-key">T</span>💬</button>
        </div>
        <div class="dock-row">
          ${EMOTE_DEFS.map((em) => `<button type="button" class="dock-btn" data-emote="${em.id}" title="${em.label}"><span class="dock-key">${em.key}</span>${em.icon}</button>`).join('')}
        </div>
      </div>
      <div id="freeze-overlay" class="freeze-overlay"></div>
      <div id="freeze-badge" class="freeze-badge" style="display:none;">❄️ WAKTU BEKU • 3.5d</div>
      <div id="hud-timer" class="hud-timer">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8" />
          <circle id="timer-ring" cx="50" cy="50" r="42" fill="none" stroke="#34d399" stroke-width="8" stroke-linecap="round" stroke-dasharray="264" stroke-dashoffset="0" />
        </svg>
        <div id="timer-text" class="timer-text">3:00</div>
      </div>
    `;

    hudRefs = {
      ordersEl: screenLayer.querySelector('#hud-orders'),
      tutorialEl: screenLayer.querySelector('#hud-tutorial'),
      scoreVal: screenLayer.querySelector('#hud-score-val'),
      targetEl: screenLayer.querySelector('#hud-target'),
      comboEl: screenLayer.querySelector('#hud-combo'),
      buffsEl: screenLayer.querySelector('#hud-buffs'),
      socialBtns: [...screenLayer.querySelectorAll('[data-social]')],
      emoteBtns: [...screenLayer.querySelectorAll('[data-emote]')],
      socialCdEl: screenLayer.querySelector('#social-cd-label'),
      qchatPop: screenLayer.querySelector('#quick-chat-pop'),
      timerEl: screenLayer.querySelector('#hud-timer'),
      timerRing: screenLayer.querySelector('#timer-ring'),
      timerText: screenLayer.querySelector('#timer-text'),
      qualityBtn: screenLayer.querySelector('#btn-quality'),
      muteBtn: screenLayer.querySelector('#btn-mute'),
      hintBtn: screenLayer.querySelector('#btn-hint'),
      keysBar: screenLayer.querySelector('#hud-keys'),
      lastOrderSig: '',
      orderCards: new Map(),
      lastOrderBarAt: 0,
      lastTutText: '',
      lastTutVisible: false,
      lastScore: -1,
      lastTargetText: '',
      lastBuffSig: '',
      lastSocialCdText: '',
      lastCombo: -1,
      lastTimerText: '',
      lastTimerDash: '',
      lastTimerColor: '',
      lastTimerPanic: false,
      lastFrozen: false,
      lastFreezeBadge: '',
      freezeOverlay: screenLayer.querySelector('#freeze-overlay'),
      freezeBadge: screenLayer.querySelector('#freeze-badge'),
      worldPool: new Map(),
      worldSeen: new Set(),
      lastWorldAt: 0,
    };

    screenLayer.querySelectorAll('[data-emote]').forEach((btn) => {
      btn.addEventListener('click', () => actions.onEmote?.(btn.dataset.emote));
    });
    screenLayer.querySelectorAll('[data-social]').forEach((btn) => {
      btn.addEventListener('click', () => actions.onSocialAction?.(btn.dataset.social));
    });
    screenLayer.querySelector('#btn-qchat')?.addEventListener('click', () => {
      quickChatOpen = !quickChatOpen;
      hudRefs.qchatPop.style.display = quickChatOpen ? 'flex' : 'none';
    });
    screenLayer.querySelectorAll('[data-qchat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quickChatOpen = false;
        hudRefs.qchatPop.style.display = 'none';
        actions.onQuickChat?.(btn.dataset.qchat);
      });
    });

    screenLayer.querySelector('#btn-room-chip').addEventListener('click', () => {
      if (gameMode === 'online' && roomData) {
        const shareUrl = `${location.origin}${location.pathname}?room=${encodeURIComponent(roomData.code)}`;
        navigator.clipboard?.writeText(shareUrl).catch(() => {});
        showToast(`Link room ${roomData.code} disalin!`);
      } else {
        actions.onSwitchChef?.();
      }
    });

    hudRefs.qualityBtn.addEventListener('click', () => {
      const q = actions.onToggleQuality?.();
      hudRefs.qualityBtn.textContent = q === 'lite' ? '⚡ Ringan' : '✨ HD';
      showToast(q === 'lite' ? 'Mode Grafis Ringan aktif' : 'Mode Grafis HD aktif');
    });

    // Restore saved hint preference (default hidden so screen stays unobstructed)
    let showHints = false;
    try {
      showHints = localStorage.getItem('bistro_show_hints') === '1';
    } catch {
      showHints = false;
    }
    const applyHintState = () => {
      if (hudRefs.keysBar) hudRefs.keysBar.style.display = showHints ? 'flex' : 'none';
      if (hudRefs.hintBtn) hudRefs.hintBtn.classList.toggle('hint-active', showHints);
    };
    applyHintState();
    hudRefs.hintBtn?.addEventListener('click', () => {
      showHints = !showHints;
      try {
        localStorage.setItem('bistro_show_hints', showHints ? '1' : '0');
      } catch {
        // ignore
      }
      applyHintState();
    });

    hudRefs.muteBtn.addEventListener('click', () => {
      const m = actions.onToggleMute?.();
      hudRefs.muteBtn.textContent = m ? '🔇' : '🔊';
    });

    screenLayer.querySelector('#btn-exit').addEventListener('click', () => {
      actions.onLeave?.();
    });
  }

  function renderGameOver(snap) {
    const lvl = LEVEL_MAP[snap.levelId] || LEVEL_DEFS[0];
    const isTut = Boolean(snap.isTutorial);
    const won = isTut || Boolean(snap.victory);
    const isHard = snap.difficulty === 'hard';
    const stars = isTut ? 3 : won ? Math.max(1, snap.stars || 0) : 0;
    const starHtml = [0, 1, 2]
      .map(
        (i) =>
          `<span class="${i < stars ? 'star-on' : 'star-off'}" style="animation-delay:${i * 0.14}s">⭐</span>`
      )
      .join('');
    const isHost = gameMode === 'solo' || !roomData || roomData.hostId === myPlayerId;
    const target = snap.orderTarget || 0;

    screenLayer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="glass-card result-card">
          <div class="brand-pill">${isTut ? '🎓 Tutorial Selesai • ' : `${isHard ? '🔥 Sulit' : '😊 Normal'} • `}${esc(lvl.name)}</div>
          <h2 class="brand-title" style="font-size:38px;">${isTut ? 'Siap Memasak!' : won ? '🏆 Target Tercapai!' : '⏰ Waktu Habis!'}</h2>
          <div class="stars-row">${starHtml}</div>
          <div class="score-val" style="font-size:52px;">${snap.score}</div>
          <div style="font-size:12.5px;color:${won ? '#86efac' : '#fda4af'};margin-top:4px;">
            ${isTut ? 'Semua resep di level ini berhasil kamu selesaikan!' : `Pesanan: ${snap.servedCount} / ${target} • Bintang: ${lvl.starThresholds.join(' / ')}`}
          </div>
          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-val">${snap.servedCount}</div>
              <div class="stat-lbl">Pesanan Selesai</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">+${snap.tipsTotal}</div>
              <div class="stat-lbl">Total Tip</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">x${Math.max(1, snap.maxCombo)}</div>
              <div class="stat-lbl">Max Combo</div>
            </div>
            <div class="stat-box">
              <div class="stat-val">${snap.failedCount}</div>
              <div class="stat-lbl">Gagal / Hangus</div>
            </div>
          </div>
          <div class="action-row">
            ${isHost && isTut ? `<button id="btn-play-normal" class="btn btn-primary">🔥 Main Mode Normal!</button>` : ''}
            ${isHost ? `<button id="btn-replay" class="btn ${isTut ? 'btn-gold' : 'btn-primary'}">🔁 ${isTut ? 'Ulang Tutorial' : 'Main Lagi'}</button>` : ''}
            <button id="btn-back" class="btn btn-ghost">← ${gameMode === 'online' ? 'Lobby' : 'Menu'}</button>
          </div>
        </div>
      </div>
    `;

    screenLayer.querySelector('#btn-play-normal')?.addEventListener('click', () => {
      actions.onRestart?.(snap.levelId, false);
    });
    screenLayer.querySelector('#btn-replay')?.addEventListener('click', () => {
      actions.onRestart?.(snap.levelId, isTut);
    });
    screenLayer.querySelector('#btn-back').addEventListener('click', () => {
      actions.onReturnLobby?.();
    });
  }

  function render(lastSnap = null) {
    if (screen === 'menu') renderMenu();
    else if (screen === 'lobby') renderLobby();
    else if (screen === 'play') renderPlayHud();
    else if (screen === 'gameover' && lastSnap) renderGameOver(lastSnap);
  }

  function getOrCreateWorldNode(key, kind) {
    let rec = hudRefs.worldPool.get(key);
    if (rec && rec.kind === kind) return rec;
    if (rec) {
      rec.anchor.remove();
      hudRefs.worldPool.delete(key);
    }

    const anchor = document.createElement('div');
    anchor.className = 'w-anchor';
    const el = document.createElement('div');
    let fillEl = null;

    if (kind === 'progress') {
      el.className = 'w-progress';
      fillEl = document.createElement('div');
      el.appendChild(fillEl);
    } else if (kind === 'tag') {
      el.className = 'w-tag';
    } else if (kind === 'alert') {
      el.className = 'w-alert';
    } else if (kind === 'pot_badge') {
      el.className = 'w-pot-badge';
    } else if (kind === 'burn_timer') {
      el.className = 'w-burn-timer';
      const bar = document.createElement('div');
      bar.className = 'w-burn-bar';
      fillEl = document.createElement('div');
      bar.appendChild(fillEl);
      const lbl = document.createElement('div');
      lbl.className = 'w-burn-label';
      el.appendChild(bar);
      el.appendChild(lbl);
      el._lbl = lbl;
    } else if (kind === 'emote') {
      el.className = 'w-emote';
    } else if (kind === 'chat') {
      el.className = 'w-chat';
    } else if (kind === 'bubble') {
      el.className = 'cust-bubble';
    } else if (kind === 'popup') {
      el.className = 'score-popup';
    }

    anchor.appendChild(el);
    worldLayer.appendChild(anchor);
    rec = {
      kind,
      anchor,
      el,
      fillEl,
      lastX: NaN,
      lastY: NaN,
      lastW: '',
      lastBg: '',
      lastText: '',
      lastColor: '',
      lastClass: el.className,
    };
    hudRefs.worldPool.set(key, rec);
    return rec;
  }

  function placeWorldAnchor(rec, x, y) {
    const rx = Math.round(x);
    const ry = Math.round(y);
    if (rx !== rec.lastX || ry !== rec.lastY) {
      rec.lastX = rx;
      rec.lastY = ry;
      rec.anchor.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    }
  }

  function updatePlayHud(snap, parsedTiles, projectFn, customerBubbles = [], displayChefs = null, chopOverrides = null, washOverrides = null, quickChats = null) {
    if (screen !== 'play' || !hudRefs || !snap) return;
    const now = performance.now();

    // Score & Target & Combo (skip redundant DOM writes)
    if (snap.score !== hudRefs.lastScore) {
      hudRefs.lastScore = snap.score;
      hudRefs.scoreVal.textContent = String(snap.score);
    }
    const targetTxt = snap.isTutorial
      ? `🎓 ${snap.servedCount} / ${snap.orderTarget || 3}`
      : `🎯 ${snap.servedCount} / ${snap.orderTarget || 6}${snap.difficulty === 'hard' ? ' • SULIT' : ''}`;
    if (targetTxt !== hudRefs.lastTargetText && hudRefs.targetEl) {
      hudRefs.lastTargetText = targetTxt;
      hudRefs.targetEl.textContent = targetTxt;
    }
    const myChef = (displayChefs || snap.chefs).find((c) => c.id === myPlayerId);
    if (myChef) {
      const sCd = myChef.socialCooldown || 0;
      const sTxt = sCd > 0.05 ? `${sCd.toFixed(1)}s` : '';
      if (sTxt !== hudRefs.lastSocialCdText) {
        hudRefs.lastSocialCdText = sTxt;
        hudRefs.socialCdEl.textContent = sTxt;
        for (const b of hudRefs.socialBtns) b.classList.toggle('on-cd', sCd > 0.05);
      }
      const eCd = (myChef.emoteCooldown || 0) > 0.05;
      for (const b of hudRefs.emoteBtns) b.classList.toggle('on-cd', eCd);

      const buffs = [];
      if ((myChef.speedBoostTimer || 0) > 0.1) buffs.push(`<div class="buff-badge" style="color:#fde047;">⚡ Sepatu ${myChef.speedBoostTimer.toFixed(1)}s</div>`);
      if ((myChef.sharpKnifeTimer || 0) > 0.1) buffs.push(`<div class="buff-badge" style="color:#38bdf8;">🔪 Pisau ${myChef.sharpKnifeTimer.toFixed(1)}s</div>`);
      const buffSig = buffs.join('');
      if (buffSig !== hudRefs.lastBuffSig && hudRefs.buffsEl) {
        hudRefs.lastBuffSig = buffSig;
        hudRefs.buffsEl.innerHTML = buffSig;
      }
    }
    const comboKey = snap.combo >= 2 ? snap.combo : 0;
    if (comboKey !== hudRefs.lastCombo) {
      hudRefs.lastCombo = comboKey;
      if (comboKey >= 2) {
        hudRefs.comboEl.style.display = 'inline-block';
        hudRefs.comboEl.textContent = `x${comboKey} 🔥`;
      } else {
        hudRefs.comboEl.style.display = 'none';
      }
    }

    // Timer circle (or Tutorial progress indicator!) — only mutate DOM on change
    if (snap.isTutorial && snap.tutorialGuide) {
      const g = snap.tutorialGuide;
      const prog = g.totalCount > 0 ? g.doneCount / g.totalCount : 1;
      const nextText = `${g.doneCount}/${g.totalCount}`;
      const nextDash = String(Math.round(264 * (1 - prog) * 10) / 10);
      if (nextText !== hudRefs.lastTimerText) {
        hudRefs.lastTimerText = nextText;
        hudRefs.timerText.textContent = nextText;
      }
      if (nextDash !== hudRefs.lastTimerDash) {
        hudRefs.lastTimerDash = nextDash;
        hudRefs.timerRing.setAttribute('stroke-dashoffset', nextDash);
      }
      if (hudRefs.lastTimerColor !== '#38bdf8') {
        hudRefs.lastTimerColor = '#38bdf8';
        hudRefs.timerRing.setAttribute('stroke', '#38bdf8');
      }
      if (hudRefs.lastTimerPanic) {
        hudRefs.lastTimerPanic = false;
        hudRefs.timerEl.classList.remove('panic');
      }

      const tutSig = `${g.doneCount}|${g.recipeName}|${g.stepText}`;
      if (!hudRefs.lastTutVisible) {
        hudRefs.lastTutVisible = true;
        hudRefs.tutorialEl.style.display = 'flex';
      }
      if (tutSig !== hudRefs.lastTutText) {
        hudRefs.lastTutText = tutSig;
        hudRefs.tutorialEl.innerHTML = `
          <div class="tut-head">🎓 TUTORIAL (${g.doneCount + 1}/${g.totalCount}) • <span>${esc(g.recipeName)}</span></div>
          <div class="tut-body">${esc(g.stepText)}</div>
        `;
      }
    } else {
      const prepLeft = snap.prepTimer || 0;
      const waveCd = snap.waveCooldown || 0;
      const freezeLeft = snap.timeFreezeTimer || 0;
      const isFrozen = freezeLeft > 0;

      // Show between-wave customer cooldown (7s) cleanly; prep banner removed so timer ring stays clean
      if (waveCd > 0) {
        const wSecs = Math.ceil(waveCd);
        if (!hudRefs.lastTutVisible) {
          hudRefs.lastTutVisible = true;
          hudRefs.tutorialEl.style.display = 'flex';
        }
        const phaseSig = `wavecd:${snap.waveNumber}:${wSecs}`;
        if (phaseSig !== hudRefs.lastTutText) {
          hudRefs.lastTutText = phaseSig;
          hudRefs.tutorialEl.innerHTML = `
            <div class="tut-head">☕ JEDA PELANGGAN • <span>${wSecs} detik</span></div>
            <div class="tut-body">Gelombang #${snap.waveNumber || 1} selesai! Pesanan baru segera datang berkala...</div>
          `;
        }
      } else if (hudRefs.lastTutVisible) {
        hudRefs.lastTutVisible = false;
        hudRefs.tutorialEl.style.display = 'none';
      }

      const displaySecs = prepLeft > 0 ? Math.ceil(prepLeft) : Math.ceil(snap.timeLeft);
      const mins = Math.floor(displaySecs / 60);
      const rem = displaySecs % 60;
      const nextText = prepLeft > 0 ? `0:${String(displaySecs).padStart(2, '0')}` : `${mins}:${String(rem).padStart(2, '0')}`;
      if (nextText !== hudRefs.lastTimerText) {
        hudRefs.lastTimerText = nextText;
        hudRefs.timerText.textContent = nextText;
      }
      const totalDur = prepLeft > 0 ? 30 : snap.durationTotal || (LEVEL_MAP[snap.levelId] || LEVEL_DEFS[0]).duration;
      const ratio = prepLeft > 0 ? Math.max(0, Math.min(1, prepLeft / 30)) : Math.max(0, Math.min(1, snap.timeLeft / totalDur));
      const nextDash = String(Math.round(264 * (1 - ratio) * 4) / 4);
      if (nextDash !== hudRefs.lastTimerDash) {
        hudRefs.lastTimerDash = nextDash;
        hudRefs.timerRing.setAttribute('stroke-dashoffset', nextDash);
      }
      // During Time Freeze (3.5s), timer ring & digits ALWAYS turn glowing icy blue (even if <= 30s panic!)
      const ringCol =
        isFrozen || prepLeft > 0
          ? '#38bdf8'
          : snap.timeLeft <= 30
            ? '#ef4444'
            : snap.timeLeft <= 60
              ? '#fbbf24'
              : '#34d399';
      if (ringCol !== hudRefs.lastTimerColor) {
        hudRefs.lastTimerColor = ringCol;
        hudRefs.timerRing.setAttribute('stroke', ringCol);
      }
      const isPanic = !isFrozen && prepLeft <= 0 && snap.timeLeft <= 30;
      if (isPanic !== hudRefs.lastTimerPanic) {
        hudRefs.lastTimerPanic = isPanic;
        hudRefs.timerEl.classList.toggle('panic', isPanic);
      }
      if (isFrozen !== hudRefs.lastFrozen) {
        hudRefs.lastFrozen = isFrozen;
        hudRefs.timerEl.classList.toggle('frozen', isFrozen);
        if (hudRefs.freezeOverlay) hudRefs.freezeOverlay.classList.toggle('active', isFrozen);
        if (hudRefs.freezeBadge) hudRefs.freezeBadge.style.display = isFrozen ? 'inline-flex' : 'none';
      }
      if (isFrozen && hudRefs.freezeBadge) {
        const fbTxt = `❄️ BEKU • ${freezeLeft.toFixed(1)}d`;
        if (fbTxt !== hudRefs.lastFreezeBadge) {
          hudRefs.lastFreezeBadge = fbTxt;
          hudRefs.freezeBadge.textContent = fbTxt;
        }
      }
    }

    // Order tickets with cartoon customer avatars & cached DOM references (zero per-frame querySelector!)
    hudRefs.ordersEl.classList.toggle('wave-compact', snap.orders.length >= 6);
    const sig = snap.orders.map((o) => o.id).join(',');
    const orderListChanged = sig !== hudRefs.lastOrderSig;
    if (orderListChanged) {
      hudRefs.lastOrderSig = sig;
      hudRefs.ordersEl.innerHTML = snap.orders
        .map((o) => {
          const customer = getCustomerForOrder(o.id);
          const pct = Math.max(0, Math.min(1, o.timeLeft / o.timeLimit));
          const mood = getMoodFromRatio(pct);
          const grad = `linear-gradient(135deg, ${o.badgeGradient[0]}, ${o.badgeGradient[1]})`;
          const icons = o.icons
            .map((ic) => `<div class="ing-chip">${ING_EMOJI[ic] || '🍽️'}</div>`)
            .join('');
          return `
            <div class="order-ticket" data-oid="${o.id}" data-mood="${mood}">
              <div class="customer-avatar mood-${mood}" title="${esc(customer.name)}">
                ${renderCustomerSvg(customer, mood)}
              </div>
              <div class="order-timer-bar"><div class="order-timer-fill" style="width:${(pct * 100).toFixed(1)}%;background:#10b981;"></div></div>
              <div class="order-head">
                <div class="order-title">${esc(o.name)}</div>
                <div class="order-pts" style="background:${grad};">+${o.points}</div>
              </div>
              <div class="order-icons">${icons}</div>
            </div>
          `;
        })
        .join('');

      hudRefs.orderCards.clear();
      const cardNodes = hudRefs.ordersEl.querySelectorAll('.order-ticket');
      for (let i = 0; i < cardNodes.length; i++) {
        const card = cardNodes[i];
        const oid = Number(card.dataset.oid);
        hudRefs.orderCards.set(oid, {
          card,
          fill: card.querySelector('.order-timer-fill'),
          avatar: card.querySelector('.customer-avatar'),
          lastPctStep: -1,
          lastCol: '',
          lastMood: card.dataset.mood || '',
          lastUrgent: false,
        });
      }
    }

    // Throttle order bar updates to ~10 Hz (immediately on order list change)
    if (orderListChanged || now - hudRefs.lastOrderBarAt >= 100) {
      hudRefs.lastOrderBarAt = now;
      for (let i = 0; i < snap.orders.length; i++) {
        const o = snap.orders[i];
        const rec = hudRefs.orderCards.get(o.id);
        if (!rec) continue;
        const pct = Math.max(0, Math.min(1, o.timeLeft / o.timeLimit));
        const pctStep = Math.round(pct * 200);
        const mood = getMoodFromRatio(pct);
        const col = mood === 'angry' ? '#ef4444' : mood === 'impatient' ? '#f59e0b' : '#10b981';
        if (pctStep !== rec.lastPctStep) {
          rec.lastPctStep = pctStep;
          rec.fill.style.width = `${(pctStep * 0.5).toFixed(1)}%`;
        }
        if (col !== rec.lastCol) {
          rec.lastCol = col;
          rec.fill.style.backgroundColor = col;
        }
        const urgent = mood === 'angry';
        if (urgent !== rec.lastUrgent) {
          rec.lastUrgent = urgent;
          rec.card.classList.toggle('urgent', urgent);
        }
        if (rec.lastMood !== mood) {
          rec.lastMood = mood;
          rec.card.dataset.mood = mood;
          if (rec.avatar) {
            rec.avatar.className = `customer-avatar mood-${mood}`;
            rec.avatar.innerHTML = renderCustomerSvg(getCustomerForOrder(o.id), mood);
          }
        }
      }
    }

    // 3D Projected World Overlays — pooled persistent DOM elements moved via GPU translate3d
    if (now - hudRefs.lastWorldAt < 20) return;
    hudRefs.lastWorldAt = now;

    const seen = hudRefs.worldSeen;
    seen.clear();

    if (snap.tiles && parsedTiles) {
      for (let i = 0; i < snap.tiles.length; i++) {
        const dt = snap.tiles[i];
        const tile = parsedTiles[dt.i];
        if (!tile) continue;
        const item = dt.item;

        if (dt.fire > 0) {
          const isFireFrozen = (snap.timeFreezeTimer || 0) > 0;
          const pt = projectFn(tile.x, 2.38, tile.z);
          if (pt) {
            const key = `fire:${dt.i}`;
            seen.add(key);
            const rec = getOrCreateWorldNode(key, 'alert');
            placeWorldAnchor(rec, pt.x, pt.y);
            const fireTxt = isFireFrozen ? '🧊 API BEKU!' : '🔥 API!';
            if (rec.lastText !== fireTxt) {
              rec.lastText = fireTxt;
              rec.el.textContent = fireTxt;
            }
            const fireCls = isFireFrozen ? 'w-alert frozen-fire' : 'w-alert';
            if (rec.lastClass !== fireCls) {
              rec.lastClass = fireCls;
              rec.el.className = fireCls;
            }
          }
          continue;
        }

        if (!item) continue;

        // Chopping progress (uses smooth local Guest prediction override when available!)
        if (item.kind === 'ingredient' && item.state === 'raw') {
          const ov = chopOverrides ? chopOverrides.get(dt.i) : null;
          const prog = ov ? ov.visVal : item.chopProgress;
          if (prog > 0 && prog < 1) {
            const pt = projectFn(tile.x, 1.85, tile.z);
            if (pt) {
              const key = `chop:${dt.i}`;
              seen.add(key);
              const rec = getOrCreateWorldNode(key, 'progress');
              placeWorldAnchor(rec, pt.x, pt.y);
              const wStr = `${Math.round(prog * 1000) / 10}%`;
              if (rec.lastW !== wStr) {
                rec.lastW = wStr;
                rec.fillEl.style.width = wStr;
              }
              const bg = 'linear-gradient(90deg,#fbbf24,#22c55e)';
              if (rec.lastBg !== bg) {
                rec.lastBg = bg;
                rec.fillEl.style.background = bg;
              }
            }
          }
        }

        // Washing progress (uses smooth local Guest prediction override when available!)
        if (item.kind === 'plate' && item.dirty) {
          const ov = washOverrides ? washOverrides.get(dt.i) : null;
          const prog = ov ? ov.visVal : item.washProgress;
          if (prog > 0 && prog < 1) {
            const pt = projectFn(tile.x, 1.85, tile.z);
            if (pt) {
              const key = `wash:${dt.i}`;
              seen.add(key);
              const rec = getOrCreateWorldNode(key, 'progress');
              placeWorldAnchor(rec, pt.x, pt.y);
              const wStr = `${Math.round(prog * 1000) / 10}%`;
              if (rec.lastW !== wStr) {
                rec.lastW = wStr;
                rec.fillEl.style.width = wStr;
              }
              const bg = 'linear-gradient(90deg,#38bdf8,#34d399)';
              if (rec.lastBg !== bg) {
                rec.lastBg = bg;
                rec.fillEl.style.background = bg;
              }
            }
          }
        }

        // Pot 0/3..3/3 counter badge (always shown on pots so player tracks count clearly!)
        if (item.kind === 'pot' && !item.burned) {
          const count = item.ingredients?.length || 0;
          const isReady = count >= 3 && item.cookProgress >= 1;
          const pt = projectFn(tile.x, 2.38, tile.z);
          if (pt) {
            const key = `potcnt:${dt.i}`;
            seen.add(key);
            const rec = getOrCreateWorldNode(key, 'pot_badge');
            placeWorldAnchor(rec, pt.x, pt.y);
            const txt = isReady ? '3/3 • SIAP!' : `${count}/3`;
            if (rec.lastText !== txt) {
              rec.lastText = txt;
              rec.el.textContent = txt;
            }
            const cls = isReady ? 'w-pot-badge ready' : 'w-pot-badge';
            if (rec.lastClass !== cls) {
              rec.lastClass = cls;
              rec.el.className = cls;
            }
          }
        }

        // Cooking / 2-Phase Burn Countdown (Phase 1: ancang-ancang, Phase 2: danger <= 5.5s!)
        if ((item.kind === 'pot' || item.kind === 'pan') && item.ingredients.length > 0 && !item.burned) {
          const pt = projectFn(tile.x, 1.98, tile.z);
          if (pt) {
            const needed = item.kind === 'pot' ? 3 : 1;
            if (item.cookProgress < 1) {
              const key = `cook:${dt.i}`;
              seen.add(key);
              const rec = getOrCreateWorldNode(key, 'progress');
              placeWorldAnchor(rec, pt.x, pt.y);
              const wStr = `${Math.round(item.cookProgress * 1000) / 10}%`;
              if (rec.lastW !== wStr) {
                rec.lastW = wStr;
                rec.fillEl.style.width = wStr;
              }
              const bg = 'linear-gradient(90deg,#f59e0b,#22c55e)';
              if (rec.lastBg !== bg) {
                rec.lastBg = bg;
                rec.fillEl.style.background = bg;
              }
            } else if (!snap.isTutorial && item.ingredients.length >= needed && (item.burnTimeTotal || 0) > 0) {
              const left = Math.max(0, item.burnTimeLeft ?? item.burnTimeTotal * (1 - item.burnProgress));
              const isDanger = left <= BURN_DANGER_SECS;
              const pctLeft = Math.max(0, Math.min(1, left / item.burnTimeTotal));
              const key = `burn:${dt.i}`;
              seen.add(key);
              const rec = getOrCreateWorldNode(key, 'burn_timer');
              placeWorldAnchor(rec, pt.x, pt.y);
              const cls = isDanger ? 'w-burn-timer phase-danger' : 'w-burn-timer phase-prep';
              if (rec.lastClass !== cls) {
                rec.lastClass = cls;
                rec.el.className = cls;
              }
              const wStr = `${(pctLeft * 100).toFixed(1)}%`;
              if (rec.lastW !== wStr) {
                rec.lastW = wStr;
                rec.fillEl.style.width = wStr;
              }
              const bg = isDanger ? '#ef4444' : '#f59e0b';
              if (rec.lastBg !== bg) {
                rec.lastBg = bg;
                rec.fillEl.style.background = bg;
              }
              const lblText = isDanger ? `🔥 BAHAYA ${left.toFixed(1)}s` : `⏳ ${left.toFixed(1)}s`;
              if (rec.lastText !== lblText) {
                rec.lastText = lblText;
                rec.el._lbl.textContent = lblText;
              }
            } else if (item.kind === 'pan') {
              const key = `ready:${dt.i}`;
              seen.add(key);
              const rec = getOrCreateWorldNode(key, 'tag');
              placeWorldAnchor(rec, pt.x, pt.y);
              if (rec.lastText !== 'SIAP!') {
                rec.lastText = 'SIAP!';
                rec.el.textContent = 'SIAP!';
              }
              if (rec.lastColor !== '#4ade80') {
                rec.lastColor = '#4ade80';
                rec.el.style.color = '#4ade80';
              }
            }
          }
        }
      }
    }

    // 3D Customer speech bubbles outside serving window
    for (let i = 0; i < customerBubbles.length; i++) {
      const b = customerBubbles[i];
      const pt = projectFn(b.x, b.y, b.z);
      if (pt) {
        const key = `cust:${b.orderId ?? i}`;
        seen.add(key);
        const rec = getOrCreateWorldNode(key, 'bubble');
        placeWorldAnchor(rec, pt.x, pt.y);
        const cls = `cust-bubble mood-${b.mood}`;
        if (rec.lastClass !== cls) {
          rec.lastClass = cls;
          rec.el.className = cls;
        }
        const emoji = KIND_EMOJI[b.kind] || '🍽️';
        if (rec.lastText !== emoji) {
          rec.lastText = emoji;
          rec.el.textContent = emoji;
        }
      }
    }

    // Player name tags, status badges (stun/jambak), active emotes & quick-chat bubbles
    const chefsList = displayChefs || snap.chefs;
    const emoteIcons = { angry: '😡', cry: '😭', happy: '😄', cool: '😎', fire: '🔥', panic: '😱' };
    for (let i = 0; i < chefsList.length; i++) {
      const c = chefsList[i];
      const pt = projectFn(c.x, 2.38, c.z);
      if (pt) {
        const key = `chef:${c.id}`;
        seen.add(key);
        const rec = getOrCreateWorldNode(key, 'tag');
        placeWorldAnchor(rec, pt.x, pt.y);
        const nameTxt = c.name;
        if (rec.lastText !== nameTxt) {
          rec.lastText = nameTxt;
          rec.el.textContent = nameTxt;
        }
        if (rec.lastColor !== c.color) {
          rec.lastColor = c.color;
          rec.el.style.color = c.color;
        }
      }
      if (c.activeEmote && emoteIcons[c.activeEmote]) {
        const ept = projectFn(c.x, 3.05, c.z);
        if (ept) {
          const eKey = `emo:${c.id}`;
          seen.add(eKey);
          const eRec = getOrCreateWorldNode(eKey, 'emote');
          placeWorldAnchor(eRec, ept.x, ept.y);
          const icon = emoteIcons[c.activeEmote];
          if (eRec.lastText !== icon) {
            eRec.lastText = icon;
            eRec.el.textContent = icon;
          }
        }
      }
      if (quickChats && quickChats.has(c.id)) {
        const qc = quickChats.get(c.id);
        if (qc.expiresAt > now) {
          const qpt = projectFn(c.x, 3.35, c.z);
          if (qpt) {
            const qKey = `qc:${c.id}`;
            seen.add(qKey);
            const qRec = getOrCreateWorldNode(qKey, 'chat');
            placeWorldAnchor(qRec, qpt.x, qpt.y);
            if (qRec.lastText !== qc.text) {
              qRec.lastText = qc.text;
              qRec.el.textContent = qc.text;
            }
          }
        } else {
          quickChats.delete(c.id);
        }
      }
    }

    // Floating score popups (stable IDs prevent CSS floatUp animation from restarting!)
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      const age = (now - p.born) / 1150;
      if (age >= 1) {
        popups.splice(i, 1);
        continue;
      }
      const pt = projectFn(p.x, p.y, p.z);
      if (pt) {
        const key = `pop:${p.id}`;
        seen.add(key);
        const rec = getOrCreateWorldNode(key, 'popup');
        placeWorldAnchor(rec, pt.x, pt.y);
        if (rec.lastText !== p.text) {
          rec.lastText = p.text;
          rec.el.textContent = p.text;
        }
        if (rec.lastColor !== p.color) {
          rec.lastColor = p.color;
          rec.el.style.color = p.color;
        }
      }
    }

    // Remove expired world overlay nodes
    for (const [key, rec] of hudRefs.worldPool.entries()) {
      if (!seen.has(key)) {
        rec.anchor.remove();
        hudRefs.worldPool.delete(key);
      }
    }
  }

  return {
    setScreen,
    setError,
    showToast,
    addPopup,
    showCustomerBurst,
    updateTransport,
    updatePlayHud,
    toggleQuickChat: () => {
      if (screen !== 'play' || !hudRefs?.qchatPop) return;
      quickChatOpen = !quickChatOpen;
      hudRefs.qchatPop.style.display = quickChatOpen ? 'flex' : 'none';
    },
    renderGameOver: (snap) => {
      screen = 'gameover';
      worldLayer.innerHTML = '';
      renderGameOver(snap);
    },
    getSelectedLevel: () => selectedLevel,
    getSelectedDifficulty: () => selectedDifficulty,
    getSelectedChef: () => selectedChef,
  };
}
