import { useEffect, useState } from 'react';
import { Github, Star, GitBranch, ExternalLink } from 'lucide-react';
import { profile } from '../../data/profile';
import { tryhackme } from '../../data/activity';
import { SectionHeading, Reveal } from '../../components/Cards/Common';
import { safeUrl } from '../../utils/safe';

interface Repo { name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; fork: boolean; pushed_at: string }
interface Ev { id: string; type: string; repo: { name: string }; created_at: string }
interface GH { user: { public_repos: number; followers: number; html_url: string }; repos: Repo[]; events: Ev[]; at: number }
const KEY = 'pv.gh.v1';

async function load(): Promise<GH> {
  try { const c = JSON.parse(sessionStorage.getItem(KEY) || 'null') as GH | null; if (c && Date.now() - c.at < 600_000) return c; } catch { /* no cache */ }
  const base = `https://api.github.com/users/${encodeURIComponent(profile.github.user)}`;
  const get = async (u: string) => { const r = await fetch(u, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error(r.status === 403 ? 'rate' : `http ${r.status}`); return r.json(); };
  const [user, repos, events] = await Promise.all([get(base), get(`${base}/repos?per_page=100&sort=pushed`), get(`${base}/events/public?per_page=8`).catch(() => [])]);
  const data: GH = { user, repos, events, at: Date.now() };
  try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ }
  return data;
}

const EVT: Record<string, string> = { PushEvent: 'pushed to', CreateEvent: 'created', WatchEvent: 'starred', ForkEvent: 'forked', IssuesEvent: 'issue on', PullRequestEvent: 'pull request on', PublicEvent: 'published' };

export default function Activity() {
  const [s, setS] = useState<{ st: 'loading' | 'ok' | 'err'; d?: GH; msg?: string }>({ st: 'loading' });
  useEffect(() => {
    let live = true;
    load().then((d) => live && setS({ st: 'ok', d })).catch((e: Error) => live && setS({ st: 'err', msg: e.message === 'rate' ? 'GitHub API rate limit reached. Live data will return shortly.' : 'Live GitHub data is unavailable right now.' }));
    return () => { live = false; };
  }, []);
  const d = s.d;
  const own = d?.repos.filter((r) => !r.fork) ?? [];
  const stars = own.reduce((n, r) => n + r.stargazers_count, 0);
  const langs = Object.entries(own.reduce<Record<string, number>>((a, r) => { if (r.language) a[r.language] = (a[r.language] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const featured = [...own].sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 6);
  const thm = tryhackme;

  return (
    <section id="activity" className="section">
      <div className="wrap">
        <SectionHeading index="//" title="ACTIVITY DASHBOARD" sub="GitHub data is fetched live from the public API. TryHackMe has no public CORS API, so it shows static, labelled values." />
        <div className="dash">
          <Reveal className="card dash-card">
            <h3><Github size={16} /> GitHub <a href={safeUrl(profile.links.github)} target="_blank" rel="noopener noreferrer">@{profile.github.user} <ExternalLink size={12} /></a></h3>
            {s.st === 'loading' && <p className="dim">Fetching public data...</p>}
            {s.st === 'err' && <p className="warn">{s.msg} <a href={safeUrl(profile.links.github)} target="_blank" rel="noopener noreferrer">View profile on GitHub</a>.</p>}
            {d && (
              <>
                <div className="stat-row"><div><b>{d.user.public_repos}</b><span>public repos</span></div><div><b>{stars}</b><span>stars</span></div><div><b>{langs.length}</b><span>languages</span></div></div>
                {langs.length > 0 && <div className="lang-bar" role="img" aria-label={`Languages: ${langs.map(([l, n]) => `${l} ${n}`).join(', ')}`}>{langs.map(([l, n]) => <span key={l} style={{ flexGrow: n }} title={`${l}: ${n}`}><i />{l} <small>{n}</small></span>)}</div>}
                <h4>Featured repositories</h4>
                <ul className="repo-list">{featured.map((r) => (
                  <li key={r.name}><a href={safeUrl(r.html_url)} target="_blank" rel="noopener noreferrer"><GitBranch size={13} /> {r.name}</a>{r.language && <span className="lang">{r.language}</span>}{r.stargazers_count > 0 && <span className="lang"><Star size={11} /> {r.stargazers_count}</span>}{r.description && <p>{r.description}</p>}</li>
                ))}</ul>
                {d.events.length > 0 && <><h4>Recent public activity</h4><ul className="ev-list">{d.events.slice(0, 6).map((e) => <li key={e.id}>{EVT[e.type] ?? e.type.replace('Event', '')} <b>{e.repo.name}</b> <time dateTime={e.created_at}>{new Date(e.created_at).toLocaleDateString()}</time></li>)}</ul></>}
                <p className="note">Contribution graph is not available through the unauthenticated API. <a href={safeUrl(profile.links.github)} target="_blank" rel="noopener noreferrer">See it on GitHub</a>.</p>
              </>
            )}
          </Reveal>
          <Reveal delay={90} className="card dash-card">
            <h3>TryHackMe <a href={safeUrl(thm.profile)} target="_blank" rel="noopener noreferrer">{thm.username} <ExternalLink size={12} /></a></h3>
            <p className="note">Static values, updated manually{thm.updated ? ` (${thm.updated})` : ''}.</p>
            {(thm.globalRank || thm.roomsCompleted !== null || thm.badges !== null) ? (
              <div className="stat-row">
                {thm.globalRank && <div><b>{thm.globalRank}</b><span>global rank</span></div>}
                {thm.roomsCompleted !== null && <div><b>{thm.roomsCompleted}</b><span>rooms completed</span></div>}
                {thm.badges !== null && <div><b>{thm.badges}</b><span>badges</span></div>}
              </div>
            ) : <p>Public profile with rooms, badges and learning paths is available on TryHackMe.</p>}
            <a className="btn btn-ghost sm" href={safeUrl(thm.profile)} target="_blank" rel="noopener noreferrer">Open TryHackMe profile</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
