import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';
import { useWindows } from '../WindowManager/WindowManager';

/** Floating widget. Values reflect real UI state (window manager / session), not fabricated telemetry. */
export default function StatusWidget() {
  const [open, setOpen] = useState(false);
  const { wins } = useWindows();
  const hasTerm = wins.some((w) => w.id === 'terminal');
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT((v) => v + 1), 1000); return () => clearInterval(id); }, []);
  const mm = String(Math.floor(t / 60)).padStart(2, '0'), ss = String(t % 60).padStart(2, '0');
  return (
    <aside className={`status-widget glass ${open ? 'open' : ''}`} aria-label="System status">
      <button className="sw-toggle" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle system status"><Activity size={15} /></button>
      {open && (
        <pre>{`SYSTEM STATUS\n────────────────\nInterface : ONLINE\nPortfolio : ACTIVE\nTerminal  : ${hasTerm ? 'OPEN' : 'READY'}\nSession   : ACTIVE ${mm}:${ss}\nWindows   : ${wins.length}`}</pre>
      )}
    </aside>
  );
}
