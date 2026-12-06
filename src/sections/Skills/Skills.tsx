import { useMemo, useState } from 'react';
import { skillCategories, radarDomains } from '../../data/skills';
import { projects } from '../../data/projects';
import { certifications } from '../../data/certifications';
import { experience } from '../../data/experience';
import { SectionHeading, Reveal } from '../../components/Cards/Common';
import { emit } from '../../utils/bus';
import { sfx } from '../../utils/sound';

const HUB: Record<string, string> = { offensive: 'OFFENSE', defensive: 'DEFENSE', tools: 'TOOLS', code: 'CODE', platforms: 'PLATFORM', networking: 'NETWORK' };
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function relatedProjects(skill: string) {
  const n = norm(skill);
  return projects.filter((p) => [...p.stack, ...p.tags].some((t) => norm(t) === n || norm(t).includes(n) || n.includes(norm(t)) && norm(t).length > 3));
}

function useRadar() {
  return useMemo(() => {
    const corpus = [
      ...projects.map((p) => norm([p.title, p.summary, ...p.tags, ...p.stack, ...p.categories].join(' '))),
      ...certifications.map((c) => norm([c.title, ...c.skills, c.category].join(' '))),
      ...experience.map((e) => norm([e.role, e.summary, ...(e.tech ?? [])].join(' '))),
    ];
    // whole-word (or word-prefix) matching so short keywords never match inside longer words
    const hit = (text: string, kw: string) => {
      const k = norm(kw);
      return k.includes(' ') ? (' ' + text + ' ').includes(' ' + k + ' ') : text.split(' ').some((w) => w === k || (k.length >= 4 && w.startsWith(k)));
    };
    const counts = radarDomains.map((d) => ({ label: d.label, n: corpus.filter((t) => d.keywords.some((k) => hit(t, k))).length }));
    return counts;
  }, []);
}

function Radar() {
  const data = useRadar();
  const max = Math.max(1, ...data.map((d) => d.n));
  const R = 100, C = 130;
  const pt = (i: number, v: number) => { const a = (Math.PI * 2 * i) / data.length - Math.PI / 2; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v] as const; };
  const anchor = (i: number) => { const x = Math.cos((Math.PI * 2 * i) / data.length - Math.PI / 2); return x > 0.3 ? "start" : x < -0.3 ? "end" : "middle"; };
  const poly = data.map((d, i) => pt(i, d.n / max).join(',')).join(' ');
  return (
    <figure className="radar card">
      <figcaption>Evidence coverage<small>Number of projects, credentials and internships mapped to each domain. Computed from the data files, not self-rated.</small></figcaption>
      <svg viewBox="-55 0 370 260" role="img" aria-label={`Radar chart of evidence coverage: ${data.map((d) => `${d.label} ${d.n}`).join(', ')}`}>
        {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={data.map((_, i) => pt(i, r).join(',')).join(' ')} fill="none" stroke="#ff003c" strokeOpacity=".2" />)}
        {data.map((_, i) => <line key={i} x1={C} y1={C} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="#ff003c" strokeOpacity=".15" />)}
        <polygon points={poly} fill="#ff003c" fillOpacity=".22" stroke="#ff003c" strokeWidth="1.5" className="radar-poly" />
        {data.map((d, i) => { const [x, y] = pt(i, d.n / max); return <circle key={d.label} cx={x} cy={y} r="3" fill="#00d9ff" />; })}
        {data.map((d, i) => { const [x, y] = pt(i, 1.12); return <text key={d.label} x={x} y={y} textAnchor={anchor(i)} dominantBaseline="middle" fill="#9ca3af" fontSize="8.5" fontFamily="JetBrains Mono, monospace">{d.label} ({d.n})</text>; })}
      </svg>
    </figure>
  );
}

function Graph({ active, onPick }: { active: string; onPick: (id: string) => void }) {
  const cats = skillCategories;
  const W = 520, H = 330, cx = W / 2, cy = H / 2;
  const [hover, setHover] = useState<string | null>(null);
  return (
    <figure className="graph card">
      <figcaption>Technology network<small>Click a hub to filter</small></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Skill network graph">
        {cats.map((c, i) => {
          const a = (Math.PI * 2 * i) / cats.length - Math.PI / 2; const hx = cx + Math.cos(a) * 105, hy = cy + Math.sin(a) * 105;
          const on = active === c.id || hover === c.id;
          return (
            <g key={c.id}>
              <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#ff003c" strokeOpacity={on ? 0.7 : 0.25} />
              {c.skills.slice(0, 8).map((s, k, arr) => {
                const b = a + ((k - (arr.length - 1) / 2) * 0.17); const sx = cx + Math.cos(b) * 150, sy = cy + Math.sin(b) * 142;
                return <g key={s.name}><line x1={hx} y1={hy} x2={sx} y2={sy} stroke="#00d9ff" strokeOpacity={on ? 0.45 : 0.12} /><circle cx={sx} cy={sy} r={on ? 3.2 : 2.2} fill="#00d9ff" fillOpacity={on ? 1 : 0.5} /></g>;
              })}
              <g tabIndex={0} role="button" aria-label={`Filter ${c.title}`} className="g-hub" onClick={() => onPick(c.id)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onPick(c.id)} onMouseEnter={() => setHover(c.id)} onMouseLeave={() => setHover(null)}>
                <circle cx={hx} cy={hy} r="22" fill="#101014" stroke="#ff003c" strokeOpacity={on ? 1 : 0.5} />
                <text x={hx} y={hy} textAnchor="middle" dominantBaseline="middle" fontSize="7" fill="#f5f5f5" fontFamily="JetBrains Mono, monospace">{HUB[c.id] ?? c.id.toUpperCase()}</text>
              </g>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="20" fill="#ff003c" fillOpacity=".15" stroke="#ff003c" className="g-core" />
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="10" fill="#ff003c" fontFamily="Orbitron, sans-serif">PV</text>
      </svg>
    </figure>
  );
}

export default function Skills() {
  const [cat, setCat] = useState<string>('all');
  const [sel, setSel] = useState<{ cat: string; name: string } | null>(null);
  const list = skillCategories.filter((c) => cat === 'all' || c.id === cat);
  const selected = sel && skillCategories.find((c) => c.id === sel.cat)?.skills.find((s) => s.name === sel.name);
  const rel = sel ? relatedProjects(sel.name) : [];

  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHeading index="02" title="TECHNICAL ARSENAL" sub="Skills are shown by what they are used for and where they appear, not by arbitrary percentages." />
        <Reveal className="viz-row"><Radar /><Graph active={cat} onPick={(id) => { setCat(id); sfx.click(); }} /></Reveal>
        <div className="chips" role="tablist" aria-label="Skill categories">
          <button role="tab" aria-selected={cat === 'all'} className={cat === 'all' ? 'on' : ''} onClick={() => setCat('all')}>All</button>
          {skillCategories.map((c) => <button key={c.id} role="tab" aria-selected={cat === c.id} className={cat === c.id ? 'on' : ''} onClick={() => setCat(c.id)}>{c.title}</button>)}
        </div>
        {selected && sel && (
          <div className="skill-detail card" role="region" aria-live="polite" aria-label={`${sel.name} details`}>
            <button className="x" aria-label="Close details" onClick={() => setSel(null)}>×</button>
            <p className="doc-kicker">MODULE // {sel.name.toUpperCase()}</p>
            <p>{selected.use}</p>
            {rel.length > 0 && <p className="rel">Used in: {rel.map((p) => <button key={p.slug} className="link" onClick={() => emit('project', p.slug)}>{p.title}</button>)}</p>}
          </div>
        )}
        {list.map((c) => (
          <div key={c.id} className="skill-cat">
            <h3><span>&gt;</span> {c.title} <small>{c.blurb}</small></h3>
            <div className="hex-grid">
              {c.skills.map((s, i) => (
                <button key={s.name} className={`hex ${sel?.name === s.name ? 'on' : ''}`} style={{ '--i': i } as React.CSSProperties} aria-expanded={sel?.name === s.name}
                  onClick={() => { setSel(sel?.name === s.name ? null : { cat: c.id, name: s.name }); sfx.click(); }}>
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ArsenalApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">technical_arsenal.sh</p>
      {skillCategories.map((c) => (
        <details key={c.id} open={c.id === 'offensive'}><summary>{c.title} ({c.skills.length})</summary>
          <ul className="doc-list">{c.skills.map((s) => <li key={s.name}><b>{s.name}</b> - {s.use}</li>)}</ul></details>
      ))}
    </div>
  );
}
