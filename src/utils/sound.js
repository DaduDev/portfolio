// Synthesized Web Audio FX + Ambient Futuristic Soundscape (zero external audio files)
let audioCtx = null;
let masterGain = null;
let masterConnected = false;
let muteDisconnectTimer = null;
let soundEnabled = true;

// Ambient background music engine state
const MUSIC_VOLUME = 0.28;
let musicGain = null;
let musicPlaying = false;
let musicTimer = null;
let chordStep = 0;

// Warm futuristic ambient chord progression (Cmaj9 -> Am9 -> Fmaj9 -> G6)
const AMBIENT_CHORDS = [
  [130.81, 196.0, 246.94, 293.66, 329.63], // Cmaj9
  [110.0, 164.81, 220.0, 246.94, 261.63],  // Am9
  [87.31, 130.81, 174.61, 220.0, 261.63],  // Fmaj9
  [98.0, 146.83, 196.0, 246.94, 329.63],   // G6
];

const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
};

const cancelAudioParamAutomation = (param, now) => {
  const currentValue = param.value;
  if (typeof param.cancelAndHoldAtTime === 'function') {
    param.cancelAndHoldAtTime(now);
  } else {
    param.cancelScheduledValues(now);
    param.setValueAtTime(currentValue, now);
  }
};

const clearMuteDisconnectTimer = () => {
  if (muteDisconnectTimer) {
    clearTimeout(muteDisconnectTimer);
    muteDisconnectTimer = null;
  }
};

const ensureMasterGain = (ctx) => {
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.value = soundEnabled ? 1 : 0;
    masterConnected = false;
  }
  if (soundEnabled && !masterConnected) {
    masterGain.connect(ctx.destination);
    masterConnected = true;
  }
  return masterGain;
};

const disconnectMasterGain = () => {
  if (!masterGain || !masterConnected) return;
  try {
    masterGain.disconnect();
  } catch {
    // ignore
  }
  masterConnected = false;
};

export const isSoundEnabled = () => soundEnabled;

export const setSoundEnabled = (enabled) => {
  soundEnabled = enabled;
  clearMuteDisconnectTimer();

  if (!audioCtx || !masterGain) return;

  try {
    const now = audioCtx.currentTime;
    if (enabled) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      if (!masterConnected) {
        masterGain.connect(audioCtx.destination);
        masterConnected = true;
      }
      cancelAudioParamAutomation(masterGain.gain, now);
      masterGain.gain.linearRampToValueAtTime(1, now + 0.08);
    } else if (audioCtx.state === 'running') {
      cancelAudioParamAutomation(masterGain.gain, now);
      masterGain.gain.linearRampToValueAtTime(0, now + 0.025);
      masterGain.gain.setValueAtTime(0, now + 0.025);
      muteDisconnectTimer = setTimeout(() => {
        muteDisconnectTimer = null;
        if (!soundEnabled && masterGain) {
          disconnectMasterGain();
        }
      }, 40);
    } else {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.value = 0;
      disconnectMasterGain();
    }
  } catch {
    if (!enabled) {
      disconnectMasterGain();
    }
  }
};

export const isAmbientMusicPlaying = () => musicPlaying;

const triggerAmbientChord = (ctx, destination, freqs, durationSec = 5.6) => {
  const now = ctx.currentTime;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(340, now);
  filter.frequency.linearRampToValueAtTime(640, now + durationSec * 0.45);
  filter.frequency.linearRampToValueAtTime(300, now + durationSec);
  filter.Q.value = 0.8;

  filter.connect(destination);

  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const voiceGain = ctx.createGain();

    osc.type = idx === 0 ? 'triangle' : 'sine';
    // Gentle micro-detune for warm analog pad feel
    osc.frequency.setValueAtTime(freq, now);
    osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4.5, now);

    const peak = idx === 0 ? 0.16 : 0.08;
    voiceGain.gain.setValueAtTime(0.0001, now);
    voiceGain.gain.linearRampToValueAtTime(peak, now + 1.6);
    voiceGain.gain.setValueAtTime(peak * 0.85, now + durationSec - 1.8);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(voiceGain);
    voiceGain.connect(filter);

    osc.start(now);
    osc.stop(now + durationSec + 0.1);
  });

  // Soft futuristic high harmonic shimmer
  const shimmerOsc = ctx.createOscillator();
  const shimmerGain = ctx.createGain();
  const shimmerNote = freqs[freqs.length - 1] * 2;

  shimmerOsc.type = 'sine';
  shimmerOsc.frequency.setValueAtTime(shimmerNote, now + 1.2);
  shimmerGain.gain.setValueAtTime(0.0001, now + 1.2);
  shimmerGain.gain.linearRampToValueAtTime(0.025, now + 2.1);
  shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec - 0.3);

  shimmerOsc.connect(shimmerGain);
  shimmerGain.connect(destination);
  shimmerOsc.start(now + 1.2);
  shimmerOsc.stop(now + durationSec);
};

export const startAmbientMusic = () => {
  if (musicPlaying) return true;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const master = ensureMasterGain(ctx);
    musicGain = ctx.createGain();
    musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    musicGain.gain.linearRampToValueAtTime(MUSIC_VOLUME, ctx.currentTime + 1.5);
    musicGain.connect(master);

    musicPlaying = true;
    chordStep = 0;

    const scheduleNext = () => {
      if (!musicPlaying || !musicGain) return;
      const chord = AMBIENT_CHORDS[chordStep % AMBIENT_CHORDS.length];
      chordStep += 1;
      triggerAmbientChord(ctx, musicGain, chord, 5.6);
    };

    scheduleNext();
    musicTimer = setInterval(scheduleNext, 4800);
    return true;
  } catch {
    musicPlaying = false;
    return false;
  }
};

export const stopAmbientMusic = () => {
  musicPlaying = false;
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  try {
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      const currentValue = musicGain.gain.value;
      musicGain.gain.cancelScheduledValues(now);
      if (currentValue > 0.0001) {
        musicGain.gain.setValueAtTime(currentValue, now);
        musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      } else {
        musicGain.gain.setValueAtTime(0, now);
      }
      const oldGain = musicGain;
      musicGain = null;
      setTimeout(() => {
        try {
          oldGain.disconnect();
        } catch {
          // ignore
        }
      }, 650);
    }
  } catch {
    musicGain = null;
  }
};

export const playHoverSound = () => {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.04);

    gain.gain.setValueAtTime(0.015, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(ensureMasterGain(ctx));

    osc.start();
    osc.stop(ctx.currentTime + 0.04);
  } catch {
    // silently catch audio block
  }
};

export const playClickSound = () => {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(450, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ensureMasterGain(ctx));

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch {
    // ignore
  }
};

export const playSuccessSound = () => {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);

      gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.06 + 0.2);

      osc.connect(gain);
      gain.connect(ensureMasterGain(ctx));

      osc.start(ctx.currentTime + idx * 0.06);
      osc.stop(ctx.currentTime + idx * 0.06 + 0.25);
    });
  } catch {
    // ignore
  }
};
