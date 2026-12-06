let enabled = false;
let ctx: AudioContext | null = null;
export const setSoundEnabled = (v: boolean) => { enabled = v; };

function tone(freq: number, dur: number, vol = 0.03, type: OscillatorType = 'square') {
  if (!enabled) return;
  try {
    ctx ??= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.value = vol;
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  } catch { /* audio unavailable */ }
}
export const sfx = {
  click: () => tone(880, 0.05),
  hover: () => tone(1320, 0.025, 0.012, 'sine'),
  open: () => { tone(520, 0.08); setTimeout(() => tone(780, 0.1), 70); },
  key: () => tone(1800 + Math.random() * 400, 0.015, 0.012),
  deny: () => tone(160, 0.2, 0.04, 'sawtooth'),
};
