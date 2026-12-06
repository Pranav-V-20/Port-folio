import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { projects } from '../../data/projects';
import { certifications } from '../../data/certifications';
import { experience } from '../../data/experience';
import { skillCategories } from '../../data/skills';
import { profile } from '../../data/profile';
import { emit } from '../../utils/bus';

interface Item { id: string; group: string; label: string; run: () => void }

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);

  const items: Item[] = useMemo(() => {
    const go = (id: string) => () => emit('goto', id);
    return [
      ...['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'education', 'contact'].map((s) => ({ id: `s-${s}`, group: 'Go to', label: s[0].toUpperCase() + s.slice(1), run: go(s) })),
      { id: 'a-term', group: 'Actions', label: 'Launch terminal', run: () => emit('launch', 'terminal') },
      { id: 'a-res', group: 'Actions', label: 'Open resume', run: () => window.open(profile.links.resume, '_blank', 'noopener,noreferrer') },
      { id: 'a-mail', group: 'Actions', label: `Email ${profile.email}`, run: () => { location.href = `mailto:${profile.email}`; } },
      { id: 'a-gh', group: 'Actions', label: 'Open GitHub', run: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer') },
      ...projects.map((p) => ({ id: `p-${p.slug}`, group: 'Projects', label: p.title, run: () => emit('project', p.slug) })),
      ...experience.map((e) => ({ id: `e-${e.id}`, group: 'Experience', label: `${e.company} - ${e.role}`, run: () => emit('experience', e.id) })),
      ...certifications.map((c) => ({ id: `c-${c.id}`, group: 'Certifications', label: c.title, run: () => emit('cert', c.id) })),
      ...skillCategories.flatMap((c) => c.skills.map((s) => ({ id: `k-${s.name}`, group: 'Skills', label: s.name, run: go('skills') }))),
    ];
  }, []);
  const res = useMemo(() => { const n = q.trim().toLowerCase(); return (n ? items.filter((x) => x.label.toLowerCase().includes(n) || x.group.toLowerCase().includes(n)) : items.slice(0, 14)).slice(0, 30); }, [q, items]);
  useEffect(() => setI(0), [q]);

  const pick = (it?: Item) => { if (!it) return; onClose(); setTimeout(it.run, 30); };
  return (
    <div className="palette-wrap" onClick={onClose}>
      <div className="palette glass" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          else if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(res.length - 1, v + 1)); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(0, v - 1)); }
          else if (e.key === 'Enter') pick(res[i]);
        }}>
        <label className="pal-in"><Search size={16} /><input ref={input} value={q} onChange={(e) => setQ(e.target.value.slice(0, 60))} placeholder="Search projects, skills, certifications, experience..." role="combobox" aria-expanded="true" aria-controls="pal-list" aria-activedescendant={res[i] ? `pal-${res[i].id}` : undefined} /></label>
        <ul id="pal-list" role="listbox">
          {res.map((it, k) => <li key={it.id} id={`pal-${it.id}`} role="option" aria-selected={k === i} className={k === i ? 'on' : ''} onMouseEnter={() => setI(k)} onClick={() => pick(it)}><small>{it.group}</small>{it.label}</li>)}
          {!res.length && <li className="empty">No results</li>}
        </ul>
        <p className="pal-foot">Up/Down to move | Enter to open | Esc to close</p>
      </div>
    </div>
  );
}
