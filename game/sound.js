// Procedural WebAudio sound effects for "Mira and the Brass Cuckoo".
let sharedContext = null;

function getAudioContext() {
  if (sharedContext) return sharedContext;
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  sharedContext = new Ctor();
  return sharedContext;
}

function playTone(ctx, frequency, duration, type, gain, options) {
  const opts = options || {};
  const start = ctx.currentTime + (opts.delay || 0);
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (opts.endFrequency) {
    oscillator.frequency.linearRampToValueAtTime(opts.endFrequency, start + duration);
  }

  const peak = Math.max(gain, 0.0001);
  const attack = Math.min(0.01, duration / 4);
  envelope.gain.setValueAtTime(0.0001, start);
  envelope.gain.exponentialRampToValueAtTime(peak, start + attack);
  if (opts.slowDecay) {
    envelope.gain.setValueAtTime(peak, start + duration * 0.3);
  }
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  oscillator.connect(envelope);
  let output = envelope;

  if (opts.tremolo) {
    const tremolo = ctx.createGain();
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    tremolo.gain.setValueAtTime(0.65, start);
    lfo.frequency.setValueAtTime(opts.tremolo.rate, start);
    depth.gain.setValueAtTime(opts.tremolo.depth, start);
    lfo.connect(depth);
    depth.connect(tremolo.gain);
    envelope.connect(tremolo);
    lfo.start(start);
    lfo.stop(start + duration);
    output = tremolo;
  }

  output.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playSound(name) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
      const resumed = ctx.resume();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    }

    switch (name) {
      case 'click':
        playTone(ctx, 700, 0.05, 'square', 0.18);
        break;
      case 'creak':
        playTone(ctx, 180, 0.35, 'sawtooth', 0.15, { endFrequency: 90 });
        break;
      case 'ratchet':
        for (let i = 0; i < 5; i += 1) {
          playTone(ctx, 1200, 0.03, 'square', 0.12, { delay: i * 0.06 });
        }
        break;
      case 'cuckoo':
        playTone(ctx, 880, 0.18, 'sine', 0.2);
        playTone(ctx, 660, 0.18, 'sine', 0.2, { delay: 0.18 });
        break;
      case 'purr':
        playTone(ctx, 90, 0.9, 'triangle', 0.14, {
          tremolo: { rate: 28, depth: 0.35 },
          slowDecay: true,
        });
        break;
      case 'chime':
        [523, 659, 784].forEach((frequency, index) => {
          playTone(ctx, frequency, 0.25, 'sine', 0.16, {
            delay: index * 0.25,
            slowDecay: true,
          });
        });
        break;
      case 'tick':
        playTone(ctx, 1000, 0.03, 'square', 0.05);
        break;
      default:
        break;
    }
  } catch (error) {
    // Sound is decorative; never let an audio failure interrupt the game.
  }
}
