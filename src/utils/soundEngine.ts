// Web Audio API synthesized sound generator for subtle futuristic vehicle & station cues
let audioCtx: AudioContext | null = null;
let engineOsc: OscillatorNode | null = null;
let engineGain: GainNode | null = null;
let isMuted = true;

export const initAudio = () => {
  if (audioCtx) return;
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  } catch {
    // AudioContext not supported or blocked
  }
};

export const setAudioMuted = (muted: boolean) => {
  isMuted = muted;
  if (!audioCtx && !muted) {
    initAudio();
  }
  if (audioCtx && audioCtx.state === 'suspended' && !muted) {
    audioCtx.resume();
  }
  if (engineGain) {
    engineGain.gain.setTargetAtTime(muted ? 0 : 0.02, audioCtx?.currentTime || 0, 0.1);
  }
};

export const getAudioMuted = () => isMuted;

export const playStationChime = (stationIndex: number) => {
  if (isMuted || !audioCtx) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const now = audioCtx.currentTime;
    const notes = [440, 554.37, 659.25, 880, 987.77, 1108.73, 1318.51];
    const baseFreq = notes[stationIndex % notes.length];

    // Primary Chime
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.35);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.7);

    // Harmonic overtone
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(baseFreq * 2, now);

    gain2.gain.setValueAtTime(0.03, now);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);

    osc2.start(now);
    osc2.stop(now + 0.5);
  } catch {
    // Ignore audio errors
  }
};

export const playClickFeedback = () => {
  if (isMuted || !audioCtx) return;
  try {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, now);
    osc.frequency.exponentialRampToValueAtTime(450, now + 0.08);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  } catch {
    // Ignore
  }
};
