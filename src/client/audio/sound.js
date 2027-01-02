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

  // Procedural formant-filtered vocal synthesizer for male / female / child customer voices
  function playCustomerVoice(voiceProfile = 'male', emotion = 'angry', x = 0) {
    if (!ctx || muted) return;
    const now = ctx.currentTime;
    const profile = voiceProfile === 'female' ? 'female' : voiceProfile === 'child' ? 'child' : 'male';
    const basePitch = profile === 'child' ? 410 : profile === 'female' ? 255 : 148;
    const f1Freq = profile === 'child' ? 1050 : profile === 'female' ? 760 : 520;
    const f2Freq = profile === 'child' ? 2350 : profile === 'female' ? 1750 : 1150;
    const wave = profile === 'child' ? 'triangle' : 'sawtooth';

    function syllable(startOffset, startMul, endMul, dur, vol) {
      const t0 = now + startOffset;
      const osc = ctx.createOscillator();
      osc.type = wave;
      osc.frequency.setValueAtTime(basePitch * startMul, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, basePitch * endMul), t0 + dur);

      const f1 = ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.value = f1Freq;
      f1.Q.value = 2.6;

      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.value = f2Freq;
      f2.Q.value = 3.2;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      osc.connect(f1);
      osc.connect(f2);
      f1.connect(g);
      f2.connect(g);
      if (pan) {
        pan.pan.value = Math.max(-0.75, Math.min(0.75, x / 9));
        g.connect(pan);
        pan.connect(sfxGain);
      } else {
        g.connect(sfxGain);
      }
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }

    if (emotion === 'angry') {
      // Sharp 2-syllable growl/grumble ("hmph! hmph!")
      syllable(0.0, 1.18, 0.78, 0.14, profile === 'male' ? 0.34 : 0.28);
      syllable(0.16, 1.32, 0.7, 0.2, profile === 'male' ? 0.36 : 0.3);
    } else if (emotion === 'leave') {
      // Disappointed descending sigh ("aahh...")
      syllable(0.0, 1.12, 0.58, 0.36, 0.28);
    } else {
      // Happy ascending chirp ("hm-hmm!")
      syllable(0.0, 0.96, 1.24, 0.12, 0.22);
      syllable(0.13, 1.18, 1.48, 0.16, 0.24);
    }
  }

  function playUiSound(kind) {
    if (!ctx || muted) return;
    if (kind === 'lobby_ready') {
      tone(660, 0.08, 'triangle', 0.18, 0, 880);
    } else if (kind === 'quick_chat') {
      tone(740, 0.09, 'sine', 0.18, 0, 990);
      setTimeout(() => tone(1110, 0.11, 'sine', 0.15, 0), 75);
    } else if (kind === 'burn_danger_tick') {
      tone(1040, 0.075, 'square', 0.09, 0);
    }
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
      case 'order_new':
        tone(880, 0.11, 'sine', 0.18, 0.6);
        setTimeout(() => tone(1318, 0.16, 'sine', 0.18, 0.6), 90);
        break;
      case 'wave_start':
        tone(784, 0.12, 'sine', 0.2, 0.4);
        setTimeout(() => tone(1046, 0.14, 'sine', 0.2, 0.4), 85);
        setTimeout(() => tone(1318, 0.22, 'sine', 0.22, 0.4), 170);
        break;
      case 'wave_clear':
        tone(659, 0.12, 'triangle', 0.18, 0);
        setTimeout(() => tone(880, 0.14, 'triangle', 0.18, 0), 90);
        setTimeout(() => tone(1174, 0.24, 'sine', 0.2, 0), 180);
        break;
      case 'customer_angry':
        playCustomerVoice(ev.voice || 'male', 'angry', x);
        break;
      case 'burn_warn':
        tone(940, 0.12, 'square', 0.14, x);
        setTimeout(() => tone(940, 0.12, 'square', 0.14, x), 160);
        break;
      case 'burn_danger_tick':
        playUiSound('burn_danger_tick');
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
        tone(1568, 0.48, 'sine', 0.32, x);
        tone(3136, 0.32, 'sine', 0.14, x);
        setTimeout(() => tone(523, 0.18, 'triangle', 0.22, x), 70);
        setTimeout(() => tone(659, 0.18, 'triangle', 0.22, x), 140);
        setTimeout(() => tone(784, 0.25, 'triangle', 0.24, x), 210);
        setTimeout(() => playCustomerVoice(ev.voice || 'male', 'happy', x), 120);
        break;
      case 'serve_wrong':
        duck(0.5);
        tone(220, 0.16, 'sawtooth', 0.22, x, 170);
        setTimeout(() => tone(155, 0.26, 'square', 0.2, x, 115), 150);
        break;
      case 'order_expire':
        duck(0.5);
        tone(240, 0.16, 'sawtooth', 0.16, x, 180);
        setTimeout(() => tone(155, 0.24, 'triangle', 0.18, x, 100), 130);
        setTimeout(() => playCustomerVoice(ev.voice || 'male', 'leave', x), 120);
        break;
      case 'emote': {
        const em = ev.emoteId;
        if (em === 'angry') tone(260, 0.14, 'sawtooth', 0.14, x, 180);
        else if (em === 'cry') tone(520, 0.22, 'sine', 0.16, x, 310);
        else if (em === 'happy') {
          tone(660, 0.1, 'triangle', 0.18, x);
          setTimeout(() => tone(880, 0.14, 'triangle', 0.18, x), 70);
        } else if (em === 'cool') {
          tone(587, 0.12, 'sine', 0.18, x);
          setTimeout(() => tone(740, 0.14, 'sine', 0.18, x), 80);
        } else if (em === 'fire') {
          noiseBurst(0.14, 700, 0.18, x);
          tone(440, 0.12, 'triangle', 0.16, x, 660);
        } else {
          tone(780, 0.1, 'square', 0.1, x, 1120);
        }
        break;
      }
      case 'social_grab':
        noiseBurst(0.12, 1600, 0.2, x);
        tone(320, 0.12, 'sawtooth', 0.14, x, 460);
        break;
      case 'social_shove':
        noiseBurst(0.18, 700, 0.26, x);
        tone(420, 0.15, 'triangle', 0.18, x, 180);
        break;
      case 'social_bonk':
        tone(360, 0.09, 'square', 0.2, x, 120);
        setTimeout(() => tone(1180, 0.12, 'sine', 0.16, x, 920), 70);
        setTimeout(() => tone(1380, 0.14, 'sine', 0.14, x, 1080), 150);
        break;
      case 'powerup_spawn':
        tone(880, 0.12, 'sine', 0.16, x);
        setTimeout(() => tone(1320, 0.18, 'sine', 0.18, x), 80);
        break;
      case 'powerup_pickup':
        if (ev.kind === 'time_freeze') {
          tone(1320, 0.24, 'sine', 0.24, x, 1760);
          setTimeout(() => tone(1976, 0.28, 'sine', 0.2, x, 2489), 65);
          setTimeout(() => tone(180, 0.28, 'triangle', 0.2, x, 90), 20);
        } else {
          tone(523, 0.09, 'triangle', 0.22, x);
          setTimeout(() => tone(659, 0.09, 'triangle', 0.22, x), 60);
          setTimeout(() => tone(784, 0.09, 'triangle', 0.22, x), 120);
          setTimeout(() => tone(1046, 0.22, 'triangle', 0.26, x), 180);
        }
        break;
      case 'quick_chat':
        playUiSound('quick_chat');
        break;
      case 'trash':
        tone(240, 0.14, 'triangle', 0.18, x, 110);
        break;
      case 'game_over':
        stopMusic();
        if (ev.victory === false) {
          // Defeat sad trombone descending minor motif
          tone(392, 0.26, 'sawtooth', 0.18);
          setTimeout(() => tone(370, 0.26, 'sawtooth', 0.18), 260);
          setTimeout(() => tone(349, 0.26, 'sawtooth', 0.18), 520);
          setTimeout(() => tone(330, 0.65, 'sawtooth', 0.2, 0, 290), 780);
        } else {
          // Victory celebratory rising fanfare
          tone(523, 0.18, 'triangle', 0.26);
          setTimeout(() => tone(659, 0.18, 'triangle', 0.26), 140);
          setTimeout(() => tone(784, 0.18, 'triangle', 0.26), 280);
          setTimeout(() => tone(1046, 0.55, 'triangle', 0.32), 420);
          setTimeout(() => tone(1318, 0.45, 'sine', 0.2), 460);
        }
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
    playCustomerVoice,
    playUiSound,
    startMusic,
    stopMusic,
    setPanic,
  };
}
