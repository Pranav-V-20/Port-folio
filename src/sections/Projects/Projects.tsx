import { useMemo, useState, useEffect } from 'react';
import { Github, ExternalLink, Search, Share2, Mail, Star } from 'lucide-react';
import { projects, projectCategories } from '../../data/projects';
import type { Project } from '../../data/types';
import { profile } from '../../data/profile';
import { SectionHeading, TiltCard, Reveal, Badge, Thumb } from '../../components/Cards/Common';
import { emit } from '../../utils/bus';
import { safeUrl, asset } from '../../utils/safe';
import { sfx } from '../../utils/sound';

function ProjectImage({ p }: { p: Project }) {
  const [bad, setBad] = useState(false);
  if (p.image && !bad) return <img className="thumb" src={asset(p.image)} alt={`${p.title} screenshot`} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} />;
  return <Thumb seed={p.slug} label={p.slug} />;
}

function Card({ p }: { p: Project }) {
  const repo = safeUrl(p.repo), demo = safeUrl(p.demo);
  return (
    <TiltCard as="article" className={`proj-card ${p.featured ? 'flagship' : ''}`}>
      <div className="thumb-wrap"><ProjectImage p={p} /><span className="shimmer" aria-hidden="true" />{p.featured && <span className="flag"><Star size={11} /> FLAGSHIP</span>}</div>
      <div className="proj-body">
        <p className="cats">{p.categories.join(' / ')}</p>
        <h3>{p.title}</h3>
        <p className="proj-sum">{p.summary}</p>
        <div className="badges">{(p.stack.length ? p.stack : p.tags).slice(0, 5).map((t) => <Badge key={t} tone={p.stack.length ? 'cy' : 'dim'}>{t}</Badge>)}</div>
        <p className="status"><i /> {p.status}{p.date ? ` | ${p.date}` : ''}</p>
        <div className="proj-actions">
          <button className="btn btn-primary sm" onClick={() => { sfx.click(); emit('project', p.slug); }}>View Details</button>
          {repo ? <a className="btn btn-ghost sm" href={repo} target="_blank" rel="noopener noreferrer"><Github size={14} /> Source</a>
            : <a className="btn btn-ghost sm" href={`mailto:${profile.email}?subject=${encodeURIComponent('Source access request: ' + p.title)}`}><Mail size={14} /> Request source</a>}
          {demo && <a className="btn btn-ghost sm" href={demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={14} /> Demo</a>}
        </div>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const [cat, setCat] = useState<(typeof projectCategories)[number]>('All Projects');
  const [q, setQ] = useState('');
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return projects.filter((p) => (cat === 'All Projects' || p.categories.includes(cat as never)) &&
      (!n || [p.title, p.summary, ...p.tags, ...p.stack, ...p.categories].join(' ').toLowerCase().includes(n)));
  }, [cat, q]);
  const flagship = projects.find((p) => p.featured);
  useEffect(() => { /* keep list stable on filter change */ }, [list]);

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHeading index="04" title="SECURITY RESEARCH & OPERATIONS" sub="All security work is performed in authorized, controlled environments. Descriptions are high-level by design." />
        {flagship && (
          <Reveal>
            <TiltCard className="flagship-hero" onClick={() => emit('project', flagship.slug)} label={`Open case study: ${flagship.title}`}>
              <div className="fh-text">
                <span className="flag"><Star size={11} /> FEATURED // FLAGSHIP RESEARCH</span>
                <h3>{flagship.title}</h3>
                <p>{flagship.summary}</p>
                <div className="badges">{flagship.tags.map((t) => <Badge key={t} tone="red">{t}</Badge>)}</div>
                <span className="more">Open case study &rarr;</span>
              </div>
              <pre className="fh-art" aria-hidden="true">{`   OPERATOR (lab)
        |
   [ SIMULATION ]----> [ MONITORING ]
        |                    |
   [ TEST HOSTS ]      [ DETECTION GAPS ]
   authorized lab         report + fix`}</pre>
            </TiltCard>
          </Reveal>
        )}
        <div className="filter-bar">
          <div className="chips" role="tablist" aria-label="Project categories">
            {projectCategories.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <label className="search"><Search size={15} /><input type="search" placeholder="Search projects, tools, tags" value={q} maxLength={60} onChange={(e) => setQ(e.target.value)} aria-label="Search projects" /></label>
        </div>
        <p className="count" aria-live="polite">{list.length} of {projects.length} projects</p>
        <div className="proj-grid">
          {list.map((p, i) => <Reveal key={p.slug} delay={Math.min(i, 5) * 50}><Card p={p} /></Reveal>)}
        </div>
        {!list.length && <p className="empty">No projects match this filter.</p>}
      </div>
    </section>
  );
}

export function deepLink(slug: string) { return `${location.origin}${location.pathname}#/project/${slug}`; }

export function ProjectCase({ slug }: { slug: string }) {
  const p = projects.find((x) => x.slug === slug);
  const [tab, setTab] = useState<'report' | 'gallery'>('report');
  const [zoom, setZoom] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  if (!p) return null;
  const repo = safeUrl(p.repo);
  const S = ({ k, children }: { k: string; children: React.ReactNode }) => <section className="rep-sec"><h4>{k}</h4>{children}</section>;
  const L = ({ a }: { a: string[] }) => <ul className="doc-list">{a.map((x) => <li key={x}>{x}</li>)}</ul>;
  const share = async () => {
    const url = deepLink(p.slug);
    try { if (navigator.share) await navigator.share({ title: p.title, url }); else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1600); } } catch { /* cancelled */ }
  };
  const gallery = [...(p.image ? [p.image] : []), ...(p.gallery ?? [])];
  return (
    <div className="doc report case">
      <div className="case-head">
        <div><p className="doc-kicker">{p.categories.join(' / ').toUpperCase()}</p><h3>{p.title}</h3></div>
        <button className="btn btn-ghost sm" onClick={share}><Share2 size={14} /> {copied ? 'Link copied' : 'Share'}</button>
      </div>
      {gallery.length > 0 && (
        <div className="tabs" role="tablist"><button role="tab" aria-selected={tab === 'report'} className={tab === 'report' ? 'on' : ''} onClick={() => setTab('report')}>REPORT</button><button role="tab" aria-selected={tab === 'gallery'} className={tab === 'gallery' ? 'on' : ''} onClick={() => setTab('gallery')}>SCREENSHOTS ({gallery.length})</button></div>
      )}
      {tab === 'gallery' ? (
        <div className="gallery">
          {gallery.map((g) => <button key={g} className="shot" onClick={() => setZoom(g)} aria-label="Zoom screenshot"><img src={asset(g)} alt={`${p.title} screenshot`} loading="lazy" referrerPolicy="no-referrer" /></button>)}
        </div>
      ) : (
        <>
          <S k="PROJECT OVERVIEW"><p>{p.overview ?? p.summary}</p></S>
          {p.problem && <S k="PROBLEM STATEMENT"><p>{p.problem}</p></S>}
          {p.objective && <S k="PROJECT OBJECTIVE"><p>{p.objective}</p></S>}
          {p.scope && <S k="RESEARCH SCOPE"><L a={p.scope} /></S>}
          {p.architecture && <S k="SYSTEM ARCHITECTURE"><L a={p.architecture} /></S>}
          {p.stack.length > 0 && <S k="TECHNOLOGY STACK"><div className="badges">{p.stack.map((t) => <Badge key={t} tone="cy">{t}</Badge>)}</div></S>}
          {p.implementation && <S k="IMPLEMENTATION OVERVIEW"><p>{p.implementation}</p></S>}
          {p.features && <S k="KEY FEATURES"><L a={p.features} /></S>}
          {p.environment && <S k="TESTING ENVIRONMENT"><p>{p.environment}</p></S>}
          {p.results && <S k="RESULTS AND OBSERVATIONS"><L a={p.results} /></S>}
          {p.implications && <S k="SECURITY IMPLICATIONS"><p>{p.implications}</p></S>}
          {p.defensive && <S k="DEFENSIVE APPLICATIONS"><L a={p.defensive} /></S>}
          {p.future && <S k="FUTURE ENHANCEMENTS"><L a={p.future} /></S>}
          <S k="SOURCE CODE">
            {repo ? <a className="btn btn-primary sm" href={repo} target="_blank" rel="noopener noreferrer"><Github size={14} /> Open repository</a>
              : <p>Source is not public. <a href={`mailto:${profile.email}?subject=${encodeURIComponent('Source access request: ' + p.title)}`}>Request access by email</a>.</p>}
          </S>
          <p className="disclaimer">Scope note: security-sensitive work is described at a high level. No credentials, client data or operational attack instructions are published.</p>
        </>
      )}
      {zoom && <div className="zoom" onClick={() => setZoom(null)} role="dialog" aria-label="Screenshot preview"><img src={asset(zoom)} alt="Enlarged screenshot" referrerPolicy="no-referrer" /><button className="x" aria-label="Close preview">×</button></div>}
    </div>
  );
}

export function ProjectsApp() {
  return (
    <div className="doc">
      <p className="doc-kicker">security_projects.db</p>
      <table className="db"><thead><tr><th>#</th><th>project</th><th>category</th><th>status</th></tr></thead>
        <tbody>{projects.map((p, i) => (
          <tr key={p.slug}><td>{String(i + 1).padStart(2, '0')}</td><td><button className="link" onClick={() => emit('project', p.slug)}>{p.title}</button></td><td>{p.categories[0]}</td><td>{p.status}</td></tr>
        ))}</tbody></table>
    </div>
  );
}
