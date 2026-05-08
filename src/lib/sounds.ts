type SoundType = 'bird' | 'cat' | 'anvil';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function playBird(ctx: AudioContext) {
  const now = ctx.currentTime;

  // Chirp 1
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(2200, now);
  osc1.frequency.exponentialRampToValueAtTime(3200, now + 0.08);
  osc1.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
  gain1.gain.setValueAtTime(0.3, now);
  gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
  osc1.connect(gain1).connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.2);

  // Chirp 2
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(2800, now + 0.25);
  osc2.frequency.exponentialRampToValueAtTime(3600, now + 0.33);
  osc2.frequency.exponentialRampToValueAtTime(2600, now + 0.4);
  gain2.gain.setValueAtTime(0.3, now + 0.25);
  gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
  osc2.connect(gain2).connect(ctx.destination);
  osc2.start(now + 0.25);
  osc2.stop(now + 0.45);

  // Chirp 3
  const osc3 = ctx.createOscillator();
  const gain3 = ctx.createGain();
  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(3000, now + 0.5);
  osc3.frequency.exponentialRampToValueAtTime(4000, now + 0.56);
  gain3.gain.setValueAtTime(0.25, now + 0.5);
  gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.65);
  osc3.connect(gain3).connect(ctx.destination);
  osc3.start(now + 0.5);
  osc3.stop(now + 0.65);
}

function playCat(ctx: AudioContext) {
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(600, now);
  osc.frequency.linearRampToValueAtTime(900, now + 0.15);
  osc.frequency.linearRampToValueAtTime(500, now + 0.4);
  osc.frequency.linearRampToValueAtTime(700, now + 0.5);
  osc.frequency.linearRampToValueAtTime(400, now + 0.7);
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.75);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.75);
}

function playAnvil(ctx: AudioContext) {
  const now = ctx.currentTime;

  // Metallic strike
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(800, now);
  osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);
  gain.gain.setValueAtTime(0.4, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);

  // Resonance
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(400, now + 0.02);
  osc2.frequency.exponentialRampToValueAtTime(150, now + 0.3);
  gain2.gain.setValueAtTime(0.2, now + 0.02);
  gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
  osc2.connect(gain2).connect(ctx.destination);
  osc2.start(now + 0.02);
  osc2.stop(now + 0.4);

  // Second strike
  const osc3 = ctx.createOscillator();
  const gain3 = ctx.createGain();
  osc3.type = 'square';
  osc3.frequency.setValueAtTime(750, now + 0.5);
  osc3.frequency.exponentialRampToValueAtTime(180, now + 0.55);
  gain3.gain.setValueAtTime(0.35, now + 0.5);
  gain3.gain.exponentialRampToValueAtTime(0.01, now + 0.65);
  osc3.connect(gain3).connect(ctx.destination);
  osc3.start(now + 0.5);
  osc3.stop(now + 0.65);
}

export function playSound(type: SoundType): void {
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    switch (type) {
      case 'bird':
        playBird(ctx);
        break;
      case 'cat':
        playCat(ctx);
        break;
      case 'anvil':
        playAnvil(ctx);
        break;
    }
  } catch {
    // Audio not available
  }
}

export function previewSound(type: SoundType): void {
  playSound(type);
}
