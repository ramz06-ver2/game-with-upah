// Gorgeous gradient HUD, Online Room Lobby, Order Tickets with Customer Avatars & 3D World Overlays
import { LEVEL_DEFS, LEVEL_MAP } from '../../shared/levels.js';
import { CHEF_IDS, CHEF_META } from '../render/characters.js';
import { getCustomerForOrder, getMoodFromRatio, renderCustomerSvg } from './customers.js';

const ING_EMOJI = {
  tomato: '🍅',
  onion: '🧅',
  lettuce: '🥬',
  meat: '🥩',
  bun: '🍔',
  cheese: '🧀',
};

const KIND_EMOJI = {
  soup: '🍜',
  salad: '🥗',
  burger: '🍔',
};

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
  let selectedChef = localStorage.getItem('bistro_chef') || CHEF_IDS[0];
  if (!CHEF_IDS.includes(selectedChef)) selectedChef = CHEF_IDS[0];
  let playerName = localStorage.getItem('bistro_name') || 'KokiHebat';
  let errorMsg = '';
  let toastMsg = '';
  let toastTimer = null;
  let roomData = null;
  let myPlayerId = null;
  let gameMode = 'solo';
  let transportLabel = 'Solo';
  let busyConnect = false;

  const popups = []; // { x, y, z, text, color, born }

  // Persistent DOM containers during gameplay for silky 60fps updates
  const screenLayer = document.createElement('div');
  const worldLayer = document.createElement('div');
  worldLayer.className = 'world-layer';
  root.appendChild(worldLayer);
  root.appendChild(screenLayer);

  let hudRefs = null;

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
    popups.push({ x, y: 2.1, z, text, color, born: performance.now() });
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
    if (extra.error !== undefined) errorMsg = extra.error;
    else if (nextScreen !== 'menu') errorMsg = '';
    worldLayer.innerHTML = '';
    hudRefs = null;
    render();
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
        <div class="glass-card menu-card">
          <div class="brand-row">
            <div class="brand-pill">🔥 3D Stylized • Online Multiplayer</div>
            <h1 class="brand-title">Bistro Chaos 3D</h1>
            <p class="brand-sub">Masak cepat, lempar bahan, padamkan api &amp; capai 3 bintang bersama teman secara online!</p>
          </div>

          ${errorMsg ? `<div class="error-banner">${esc(errorMsg)}</div>` : ''}

          <div class="stage-grid">
            ${renderStageCards(true)}
          </div>

          <div class="menu-controls">
            <div class="panel-box">
              <label class="field-label" for="inp-name">Nama &amp; Karakter Koki</label>
              <input id="inp-name" class="text-input" maxlength="14" value="${esc(playerName)}" placeholder="Misal: ChefBudi" />
              <div class="chef-picker">${chefPills}</div>
            </div>
            <div class="panel-box">
              <label class="field-label" for="inp-code">Gabung Room Teman</label>
              <div class="join-row">
                <input id="inp-code" class="text-input code-input" maxlength="4" value="${esc(urlRoom.toUpperCase())}" placeholder="ABCD" />
                <button id="btn-join" class="btn btn-ocean" ${busyConnect ? 'disabled' : ''}>${busyConnect ? '⏳' : 'Gabung'}</button>
              </div>
              <div style="font-size:11.5px;color:${urlRoom ? '#fde047' : 'var(--text-muted)'};margin-top:9px;">
                ${urlRoom ? `✨ Kamu diundang ke Room <strong>${esc(urlRoom.toUpperCase())}</strong> — klik Gabung!` : '4 Koki HD & 5 Pembeli Ekspresif siap meramaikan dapurmu!'}
              </div>
            </div>
          </div>

          <div class="action-row">
            <button id="btn-create" class="btn btn-primary" ${busyConnect ? 'disabled' : ''}>${busyConnect ? '⏳ Menghubungkan...' : '🌐 Buat Room Online'}</button>
            <button id="btn-solo" class="btn btn-gold" ${busyConnect ? 'disabled' : ''}>🍳 Main Solo (2 Chef)</button>
          </div>
        </div>
      </div>
    `;

    const nameInp = screenLayer.querySelector('#inp-name');
    const codeInp = screenLayer.querySelector('#inp-code');
    nameInp.addEventListener('input', (e) => saveName(e.target.value));

    screenLayer.querySelectorAll('[data-chef]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedChef = btn.dataset.chef;
        try {
          localStorage.setItem('bistro_chef', selectedChef);
        } catch {
          // ignore
        }
        actions.onSelectChef?.(selectedChef);
        render();
      });
    });

    screenLayer.querySelectorAll('[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedLevel = btn.dataset.level;
        actions.onPreviewLevel?.(selectedLevel);
        render();
      });
    });

    screenLayer.querySelector('#btn-create').addEventListener('click', () => {
      if (busyConnect) return;
      saveName(nameInp.value);
      busyConnect = true;
      errorMsg = '';
      render();
      actions.onCreateRoom?.(playerName, selectedLevel);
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
      actions.onStartSolo?.(selectedLevel, playerName);
    });
  }

  function renderLobby() {
    if (!roomData) return;
    const isHost = roomData.hostId === myPlayerId;
    selectedLevel = roomData.levelId;

    const slots = [];
    for (let i = 0; i < 4; i++) {
      const p = roomData.players[i];
      if (p) {
        const meta = CHEF_META[p.chefStyle] || CHEF_META[CHEF_IDS[i % 4]];
        slots.push(`
          <div class="player-slot filled">
            <div class="chef-dot" style="background:${p.color}">${meta.emoji}</div>
            <div style="font-family:Fredoka,sans-serif;font-weight:600;font-size:15px;">${esc(p.name)}</div>
            <div style="font-size:11px;color:#fde047;margin-top:2px;">${p.isHost ? '👑 Host' : 'Siap'} • ${esc(meta.name.replace('Koki ', ''))}</div>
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
            <div class="brand-pill">🌐 Online Multiplayer • ${esc(transportLabel)}</div>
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
            ${isHost ? `<button id="btn-start-match" class="btn btn-primary">🔥 Mulai Masak Sekarang!</button>` : `<div class="btn btn-ghost" style="cursor:default;">⏳ Menunggu Host memulai...</div>`}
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
      screenLayer.querySelector('#btn-start-match')?.addEventListener('click', () => {
        actions.onStartOnline?.();
      });
    }

    screenLayer.querySelector('#btn-leave').addEventListener('click', () => {
      actions.onLeave?.();
    });
  }

  function renderPlayHud() {
    const codeLabel =
      gameMode === 'online' && roomData ? `Room: ${roomData.code} • ${transportLabel}` : 'SOLO • Tab Ganti Chef';
    screenLayer.innerHTML = `
      <div id="hud-orders" class="hud-orders"></div>
      <div class="hud-toolbar">
        <button id="btn-room-chip" class="room-chip">${esc(codeLabel)}</button>
        <button id="btn-mute" class="btn btn-ghost btn-icon">${actions.isMuted?.() ? '🔇' : '🔊'}</button>
        <button id="btn-exit" class="btn btn-ghost btn-icon">↩ Menu</button>
      </div>
      <div class="hud-score">
        <div class="score-pill">
          <div class="score-label">Skor Dapur</div>
          <div id="hud-score-val" class="score-val">0</div>
        </div>
        <div id="hud-combo" class="combo-badge" style="display:none;">x2 🔥</div>
      </div>
      <div class="hud-keys">
        <span><span class="keycap">WASD</span>Gerak</span>
        <span><span class="keycap">Space</span>Ambil/Taruh</span>
        <span><span class="keycap">E</span>Potong/Cuci/Lempar</span>
        <span><span class="keycap">Shift</span>Dash</span>
        ${gameMode === 'solo' ? '<span><span class="keycap">Tab</span>Ganti Chef</span>' : ''}
      </div>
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
      scoreVal: screenLayer.querySelector('#hud-score-val'),
      comboEl: screenLayer.querySelector('#hud-combo'),
      timerEl: screenLayer.querySelector('#hud-timer'),
      timerRing: screenLayer.querySelector('#timer-ring'),
      timerText: screenLayer.querySelector('#timer-text'),
      muteBtn: screenLayer.querySelector('#btn-mute'),
      lastOrderSig: '',
    };

    screenLayer.querySelector('#btn-room-chip').addEventListener('click', () => {
      if (gameMode === 'online' && roomData) {
        const shareUrl = `${location.origin}${location.pathname}?room=${encodeURIComponent(roomData.code)}`;
        navigator.clipboard?.writeText(shareUrl).catch(() => {});
        showToast(`Link room ${roomData.code} disalin!`);
      } else {
        actions.onSwitchChef?.();
      }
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
    const stars = snap.stars || 0;
    const starHtml = [0, 1, 2]
      .map(
        (i) =>
          `<span class="${i < stars ? 'star-on' : 'star-off'}" style="animation-delay:${i * 0.14}s">⭐</span>`
      )
      .join('');
    const isHost = gameMode === 'solo' || !roomData || roomData.hostId === myPlayerId;

    screenLayer.innerHTML = `
      <div class="overlay-backdrop">
        <div class="glass-card result-card">
          <div class="brand-pill">${esc(lvl.name)}</div>
          <h2 class="brand-title" style="font-size:38px;">Shift Selesai!</h2>
          <div class="stars-row">${starHtml}</div>
          <div class="score-val" style="font-size:52px;">${snap.score}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">
            Target Bintang: ${lvl.starThresholds.join(' / ')}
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
            ${isHost ? `<button id="btn-replay" class="btn btn-primary">🔁 Main Lagi</button>` : ''}
            <button id="btn-back" class="btn btn-ghost">← ${gameMode === 'online' ? 'Lobby' : 'Menu'}</button>
          </div>
        </div>
      </div>
    `;

    screenLayer.querySelector('#btn-replay')?.addEventListener('click', () => {
      actions.onRestart?.(snap.levelId);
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

  function updatePlayHud(snap, parsedTiles, projectFn, customerBubbles = []) {
    if (screen !== 'play' || !hudRefs || !snap) return;

    // Score & Combo
    hudRefs.scoreVal.textContent = String(snap.score);
    if (snap.combo >= 2) {
      hudRefs.comboEl.style.display = 'inline-block';
      hudRefs.comboEl.textContent = `x${snap.combo} 🔥`;
    } else {
      hudRefs.comboEl.style.display = 'none';
    }

    // Timer circle
    const secs = Math.ceil(snap.timeLeft);
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    hudRefs.timerText.textContent = `${mins}:${String(rem).padStart(2, '0')}`;
    const totalDur = (LEVEL_MAP[snap.levelId] || LEVEL_DEFS[0]).duration;
    const ratio = Math.max(0, Math.min(1, snap.timeLeft / totalDur));
    hudRefs.timerRing.setAttribute('stroke-dashoffset', String(264 * (1 - ratio)));
    const ringCol = snap.timeLeft <= 30 ? '#ef4444' : snap.timeLeft <= 60 ? '#fbbf24' : '#34d399';
    hudRefs.timerRing.setAttribute('stroke', ringCol);
    hudRefs.timerEl.classList.toggle('panic', snap.timeLeft <= 30);

    // Order tickets with cartoon customer avatars & mood expressions
    const sig = snap.orders.map((o) => o.id).join(',');
    if (sig !== hudRefs.lastOrderSig) {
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
              <div class="order-timer-bar"><div class="order-timer-fill" style="width:${pct * 100}%;background:#10b981;"></div></div>
              <div class="order-head">
                <div class="order-title">${esc(o.name)}</div>
                <div class="order-pts" style="background:${grad};">+${o.points}</div>
              </div>
              <div class="order-icons">${icons}</div>
            </div>
          `;
        })
        .join('');
    }
    for (const o of snap.orders) {
      const card = hudRefs.ordersEl.querySelector(`[data-oid="${o.id}"]`);
      if (!card) continue;
      const pct = Math.max(0, Math.min(1, o.timeLeft / o.timeLimit));
      const mood = getMoodFromRatio(pct);
      const fill = card.querySelector('.order-timer-fill');
      fill.style.width = `${pct * 100}%`;
      fill.style.backgroundColor = mood === 'angry' ? '#ef4444' : mood === 'impatient' ? '#f59e0b' : '#10b981';
      card.classList.toggle('urgent', mood === 'angry');
      if (card.dataset.mood !== mood) {
        card.dataset.mood = mood;
        const avatar = card.querySelector('.customer-avatar');
        if (avatar) {
          avatar.className = `customer-avatar mood-${mood}`;
          avatar.innerHTML = renderCustomerSvg(getCustomerForOrder(o.id), mood);
        }
      }
    }

    // 3D Projected World Overlays (progress bars, fire alerts, chef names, popups)
    const nodes = [];
    if (snap.tiles && parsedTiles) {
      for (const dt of snap.tiles) {
        const tile = parsedTiles[dt.i];
        if (!tile) continue;
        const item = dt.item;

        if (dt.fire > 0) {
          const pt = projectFn(tile.x, 2.35, tile.z);
          if (pt) nodes.push(`<div class="w-alert" style="left:${pt.x}px;top:${pt.y}px;">🔥!</div>`);
          continue;
        }

        if (!item) continue;
        // Chopping progress
        if (item.kind === 'ingredient' && item.chopProgress > 0 && item.chopProgress < 1) {
          const pt = projectFn(tile.x, 1.85, tile.z);
          if (pt) {
            nodes.push(`<div class="w-progress" style="left:${pt.x}px;top:${pt.y}px;"><div style="width:${item.chopProgress * 100}%;background:linear-gradient(90deg,#fbbf24,#22c55e);"></div></div>`);
          }
        }
        // Washing progress
        if (item.kind === 'plate' && item.dirty && item.washProgress > 0 && item.washProgress < 1) {
          const pt = projectFn(tile.x, 1.85, tile.z);
          if (pt) {
            nodes.push(`<div class="w-progress" style="left:${pt.x}px;top:${pt.y}px;"><div style="width:${item.washProgress * 100}%;background:linear-gradient(90deg,#38bdf8,#34d399);"></div></div>`);
          }
        }
        // Cooking / Burning progress
        if ((item.kind === 'pot' || item.kind === 'pan') && item.ingredients.length > 0 && !item.burned) {
          const pt = projectFn(tile.x, 2.05, tile.z);
          if (pt) {
            if (item.cookProgress < 1) {
              nodes.push(`<div class="w-progress" style="left:${pt.x}px;top:${pt.y}px;"><div style="width:${item.cookProgress * 100}%;background:linear-gradient(90deg,#f59e0b,#22c55e);"></div></div>`);
            } else if (item.burnProgress > 0.05) {
              const col = item.burnProgress > 0.45 ? '#ef4444' : '#fbbf24';
              nodes.push(`<div class="w-progress" style="left:${pt.x}px;top:${pt.y}px;"><div style="width:${item.burnProgress * 100}%;background:${col};"></div></div>`);
              if (item.burnProgress > 0.45) {
                nodes.push(`<div class="w-alert" style="left:${pt.x}px;top:${pt.y - 12}px;">⚠️</div>`);
              }
            } else {
              nodes.push(`<div class="w-tag" style="left:${pt.x}px;top:${pt.y}px;color:#4ade80;">SIAP!</div>`);
            }
          }
        }
      }
    }

    // 3D Customer speech bubbles outside serving window
    for (const b of customerBubbles) {
      const pt = projectFn(b.x, b.y, b.z);
      if (pt) {
        nodes.push(`<div class="cust-bubble mood-${b.mood}" style="left:${pt.x}px;top:${pt.y}px;">${KIND_EMOJI[b.kind] || '🍽️'}</div>`);
      }
    }

    // Player name tags
    for (const c of snap.chefs) {
      const pt = projectFn(c.x, 2.38, c.z);
      if (pt) {
        nodes.push(`<div class="w-tag" style="left:${pt.x}px;top:${pt.y}px;color:${c.color};">${esc(c.name)}</div>`);
      }
    }

    // Floating score popups
    const now = performance.now();
    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      const age = (now - p.born) / 1150;
      if (age >= 1) {
        popups.splice(i, 1);
        continue;
      }
      const pt = projectFn(p.x, p.y, p.z);
      if (pt) {
        nodes.push(`<div class="score-popup" style="left:${pt.x}px;top:${pt.y}px;color:${p.color};">${esc(p.text)}</div>`);
      }
    }

    worldLayer.innerHTML = nodes.join('');
  }

  return {
    setScreen,
    setError,
    showToast,
    addPopup,
    showCustomerBurst,
    updatePlayHud,
    renderGameOver: (snap) => {
      screen = 'gameover';
      worldLayer.innerHTML = '';
      renderGameOver(snap);
    },
    getSelectedLevel: () => selectedLevel,
    getSelectedChef: () => selectedChef,
  };
}
