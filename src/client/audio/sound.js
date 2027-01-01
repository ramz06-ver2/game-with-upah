// Pure Web Audio API procedural kitchen SFX + cheerful dynamic bistro music (zero external assets)

export function createAudioSystem() {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let muted = false;
  let musicTimer = null;
  let musicStep = 0;
  let isPlayingMusic = false;
  let panicMode = false;
  let duckLevel = 1;

  function unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.value = muted ? 0 : 0.72;
      masterGain.connect(ctx.destination);

      musicGain = ctx.createGain();
      musicGain.gain.value = 0.2;
      musicGain.connect(masterGain);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.88;
      sfxGain.connect(masterGain);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function setMuted(next) {
    muted = next;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, ctx.currentTime, 0.03);
    }
  }

  function toggleMute() {
    setMuted(!muted);
    return muted;
  }

  function duck(amount = 0.55) {
    duckLevel = Math.min(duckLevel, amount);
  }

  function tone(freq, dur, type = 'sine', vol = 0.25, x = 0, slideTo = null) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);

    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(g);
    if (pan) {
      pan.pan.value = Math.max(-0.75, Math.min(0.75, x / 9));
      g.connect(pan);
      pan.connect(sfxGain);
    } else {
      g.connect(sfxGain);
    }
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function noiseBurst(dur, filterFreq = 1200, vol = 0.2, x = 0) {
    if (!ctx || muted) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);

    const src = ctx.createBufferSource();
    src.buffer = buf;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = filterFreq;
    f.Q.value = 1.2;

    const g = ctx.createGain();
    g.gain.value = vol;

    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    src.connect(f);
    f.connect(g);
    if (pan) {
      pan.pan.value = Math.max(-0.75, Math.min(0.75, x / 9));
      g.connect(pan);
      pan.connect(sfxGain);
    } else {
      g.connect(sfxGain);
    }
    src.start();
  }

  function playEvent(ev) {
    if (!ctx || muted) return;
    const x = ev.x || 0;
    switch (ev.type) {
      case 'pickup':
        tone(420, 0.09, 'triangle', 0.22, x, 640);
        break;
      case 'drop':
        tone(340, 0.08, 'triangle', 0.2, x, 210);
        break;
      case 'chop_hit':
        noiseBurst(0.06, 1700, 0.22, x);
        tone(190, 0.06, 'triangle', 0.22, x, 95);
        break;
      case 'chop_done':
        tone(523, 0.1, 'triangle', 0.22, x);
        setTimeout(() => tone(784, 0.14, 'triangle', 0.24, x), 60);
        break;
      case 'cook_add':
        noiseBurst(0.18, 2800, 0.15, x);
        tone(310, 0.1, 'sine', 0.16, x, 460);
        break;
      case 'cook_done':
        tone(880, 0.16, 'sine', 0.25, x);
        setTimeout(() => tone(1174, 0.24, 'sine', 0.28, x), 90);
        break;
      case 'plate_add':
        tone(760, 0.08, 'sine', 0.18, x, 920);
        break;
      case 'dash':
        noiseBurst(0.14, 900, 0.24, x);
        tone(220, 0.12, 'sine', 0.14, x, 440);
        break;
      case 'throw':
        tone(380, 0.11, 'sine', 0.16, x, 720);
        break;
      case 'wash_tick':
        noiseBurst(0.1, 2400, 0.14, x);
        break;
      case 'wash_done':
        tone(660, 0.11, 'sine', 0.2, x);
        setTimeout(() => tone(990, 0.18, 'sine', 0.22, x), 75);
        break;
      case 'burn_warn':
        tone(940, 0.12, 'square', 0.14, x);
        setTimeout(() => tone(940, 0.12, 'square', 0.14, x), 160);
        break;
      case 'fire_start':
        duck(0.45);
        noiseBurst(0.4, 520, 0.34, x);
        tone(180, 0.35, 'sawtooth', 0.22, x, 80);
        break;
      case 'fire_out':
        noiseBurst(0.28, 3200, 0.2, x);
        tone(523, 0.14, 'triangle', 0.2, x, 784);
        break;
      case 'serve_ok':
        duck(0.45);
        // Classic bright service bell + celebratory chord!
        tone(1568, 0.48, 'sine', 0.32, x);
        tone(3136, 0.32, 'sine', 0.14, x);
        setTimeout(() => tone(523, 0.18, 'triangle', 0.22, x), 70);
        setTimeout(() => tone(659, 0.18, 'triangle', 0.22, x), 140);
        setTimeout(() => tone(784, 0.25, 'triangle', 0.24, x), 210);
        break;
      case 'serve_wrong':
      case 'order_expire':
        duck(0.5);
        tone(240, 0.18, 'sawtooth', 0.18, x, 190);
        setTimeout(() => tone(175, 0.28, 'sawtooth', 0.2, x, 130), 150);
        break;
      case 'trash':
        tone(240, 0.14, 'triangle', 0.18, x, 110);
        break;
      case 'game_over':
        stopMusic();
        tone(523, 0.22, 'triangle', 0.26);
        setTimeout(() => tone(659, 0.22, 'triangle', 0.26), 170);
        setTimeout(() => tone(784, 0.22, 'triangle', 0.26), 340);
        setTimeout(() => tone(1046, 0.55, 'triangle', 0.3), 510);
        break;
      default:
        break;
    }
  }

  // Cheerful French-bistro / kitchen-rush arpeggio melody
  const BASS = [130.8, 130.8, 164.8, 196.0, 146.8, 146.8, 174.6, 196.0];
  const MEL = [523.3, 659.3, 784.0, 659.3, 587.3, 698.5, 880.0, 784.0, 659.3, 523.3, 587.3, 659.3, 784.0, 659.3, 587.3, 523.3];

  function scheduleMusicTick() {
    if (!isPlayingMusic || !ctx) return;
    const tempoMs = panicMode ? 185 : 235;
    if (!muted) {
      const now = ctx.currentTime;
      // Smooth duck recovery
      duckLevel += (1 - duckLevel) * 0.25;
      musicGain.gain.setTargetAtTime(0.18 * duckLevel, now, 0.04);

      // Bouncy bass
      if (musicStep % 2 === 0) {
        const bf = BASS[(musicStep >> 1) % BASS.length] * (panicMode ? 1.06 : 1);
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = bf;
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.28, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
        o.connect(g);
        g.connect(musicGain);
        o.start(now);
        o.stop(now + 0.24);
      }

      // Playful marimba melody
      const mf = MEL[musicStep % MEL.length] * (panicMode ? 1.06 : 1);
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.type = 'sine';
      o2.frequency.value = mf;
      g2.gain.setValueAtTime(0.001, now);
      g2.gain.linearRampToValueAtTime(0.16, now + 0.01);
      g2.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      o2.connect(g2);
      g2.connect(musicGain);
      o2.start(now);
      o2.stop(now + 0.18);
    }
    musicStep++;
    musicTimer = setTimeout(scheduleMusicTick, tempoMs);
  }

  function startMusic() {
    if (isPlayingMusic) return;
    unlock();
    isPlayingMusic = true;
    musicStep = 0;
    scheduleMusicTick();
  }

  function stopMusic() {
    isPlayingMusic = false;
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
  }

  function setPanic(flag) {
    panicMode = flag;
  }

  return {
    unlock,
    toggleMute,
    isMuted: () => muted,
    playEvent,
    startMusic,
    stopMusic,
    setPanic,
  };
}
