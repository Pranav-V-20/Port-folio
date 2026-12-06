import { useEffect, useState } from 'react';
import { Terminal as TermIcon, Volume2, VolumeX, Zap, ZapOff, Command, Menu, X, Briefcase, Skull } from 'lucide-react';
import { useSettings } from '../../hooks/useSettings';
import { emit } from '../../utils/bus';
import { sfx } from '../../utils/sound';

export const NAV = [
  { id: 'home', label: 'HOME' }, { id: 'about', label: 'ABOUT' }, { id: 'skills', label: 'SKILLS' }, { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' }, { id: 'certifications', label: 'CERTIFICATIONS' }, { id: 'education', label: 'EDUCATION' }, { id: 'contact', label: 'CONTACT' },
];

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = document.documentElement.dataset.reduced === 'true';
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

export default function Navigation({ active }: { active: string }) {
  const { sound, toggleSound, reduced, toggleReduced, mode, setMode } = useSettings();
  const [open, setOpen] = useState(false);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const on = () => { const d = document.documentElement; setProg(d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight)); };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);

  const go = (id: string) => { sfx.click(); setOpen(false); scrollToId(id); };
  return (
    <>
      <div className="progress" aria-hidden="true"><i style={{ transform: `scaleX(${prog})` }} /></div>
      <header className="nav glass">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); go('home'); }} aria-label="Pranav Vijayakumar, home"><span>PV</span>//RT</a>
        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} aria-current={active === n.id ? 'true' : undefined}
              onClick={(e) => { e.preventDefault(); go(n.id); }}>
              <small>{String(i + 1).padStart(2, '0')} /</small> {n.label}<i />
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <span className="status-pill"><i className="pulse" /> SYSTEM ONLINE</span>
          <button className="tool" title="Launch terminal" aria-label="Launch terminal" onClick={() => emit('launch', 'terminal')}><TermIcon size={16} /></button>
          <button className="tool hide-sm" title="Command palette (Ctrl/Cmd+K)" aria-label="Open command palette" onClick={() => emit('palette')}><Command size={16} /></button>
          <button className={`tool ${mode === 'recruiter' ? 'on' : ''}`} title={mode === 'recruiter' ? 'Switch to Red Team Mode' : 'Switch to Recruiter Mode'} aria-pressed={mode === 'recruiter'} aria-label="Recruiter mode" onClick={() => setMode(mode === 'recruiter' ? 'red' : 'recruiter')}>{mode === 'recruiter' ? <Briefcase size={16} /> : <Skull size={16} />}</button>
          <button className="tool hide-sm" title="Sound effects (off by default)" aria-pressed={sound} aria-label="Toggle sound effects" onClick={toggleSound}>{sound ? <Volume2 size={16} /> : <VolumeX size={16} />}</button>
          <button className="tool" title="Reduce motion and visual effects" aria-pressed={reduced} aria-label="Toggle reduced effects" onClick={toggleReduced}>{reduced ? <ZapOff size={16} /> : <Zap size={16} />}</button>
          <button className="tool burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </header>
      {open && (
        <div className="mobile-menu" role="dialog" aria-label="Menu">
          {NAV.map((n, i) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} onClick={(e) => { e.preventDefault(); go(n.id); }}><small>{String(i + 1).padStart(2, '0')} /</small> {n.label}</a>)}
          <a href="#terminal" onClick={(e) => { e.preventDefault(); setOpen(false); emit('launch', 'terminal'); }}><small>&gt;_</small> TERMINAL</a>
        </div>
      )}
    </>
  );
}
