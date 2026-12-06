import { useEffect, useState } from 'react';

const STEPS = [
  'Initializing Security Environment', 'Establishing Secure Connection', 'Loading Professional Profile',
  'Mounting Project Repository', 'Synchronizing Security Credentials', 'Starting Red Team Interface',
];

/** Short boot sequence, shown once per browser session, with a skip button. */
export default function Preloader({ onDone, fast }: { onDone: () => void; fast: boolean }) {
  const [n, setN] = useState(0);
  const [typed, setTyped] = useState('');
  const [phase, setPhase] = useState<'boot' | 'granted' | 'glitch'>('boot');

  useEffect(() => {
    if (fast) { const t = setTimeout(onDone, 50); return () => clearTimeout(t); }
    if (phase !== 'boot') return;
    if (n >= STEPS.length) { const t = setTimeout(() => setPhase('granted'), 150); return () => clearTimeout(t); }
    const text = STEPS[n]; let i = 0;
    const id = setInterval(() => {
      i += 2; setTyped(text.slice(0, i));
      if (i >= text.length) { clearInterval(id); setTimeout(() => { setN((v) => v + 1); setTyped(''); }, 110); }
    }, 14);
    return () => clearInterval(id);
  }, [n, phase, fast, onDone]);

  useEffect(() => {
    if (phase === 'granted') { const t = setTimeout(() => setPhase('glitch'), 750); return () => clearTimeout(t); }
    if (phase === 'glitch') { const t = setTimeout(onDone, 450); return () => clearTimeout(t); }
  }, [phase, onDone]);

  const pct = Math.min(100, Math.round(((n + (typed ? 0.5 : 0)) / STEPS.length) * 100));
  return (
    <div className={`preloader ${phase === 'glitch' ? 'glitch-out' : ''}`} role="status" aria-label="Loading portfolio">
      <div className="pre-box">
        <div className="pre-spin" aria-hidden="true" />
        <pre className="pre-log">
          {STEPS.slice(0, n).map((s) => <div key={s}><span className="ok">[ OK ]</span> {s}</div>)}
          {phase === 'boot' && n < STEPS.length && <div><span className="dim">[ .. ]</span> {typed}<i className="caret" /></div>}
          {phase !== 'boot' && (<><br /><div className="granted">ACCESS GRANTED</div><div className="welcome">WELCOME TO THE COMMAND CENTER</div></>)}
        </pre>
        <div className="pre-bar" aria-hidden="true"><i style={{ width: `${phase === 'boot' ? pct : 100}%` }} /></div>
        <div className="pre-foot"><span>{phase === 'boot' ? `${pct}%` : '100%'}</span><button type="button" onClick={onDone}>Skip &gt;&gt;</button></div>
      </div>
    </div>
  );
}
