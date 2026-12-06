import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { User, Wrench, History, Database, KeyRound, FileJson, MessageSquare, TerminalSquare } from 'lucide-react';
import { useSettings } from './hooks/useSettings';
import { useActiveSection } from './hooks/useActiveSection';
import { on, emit } from './utils/bus';
import { sfx } from './utils/sound';
import BackgroundFx from './components/Particles/BackgroundFx';
import Preloader from './components/Preloader';
import Navigation, { scrollToId } from './components/Navigation/Navigation';
import StatusWidget from './components/Navigation/StatusWidget';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';
import Terminal from './components/Terminal/Terminal';
import { Dock, WindowLayer, useWindows, type DockItem } from './components/WindowManager/WindowManager';
import RecruiterPanel from './components/Modals/RecruiterPanel';
import About, { AboutCardView, OperatorProfileApp } from './sections/About/About';
import Skills, { ArsenalApp } from './sections/Skills/Skills';
import ExperienceSection, { OperationReport, HistoryApp } from './sections/Experience/Experience';
import Projects, { ProjectCase, ProjectsApp } from './sections/Projects/Projects';
import Certifications, { VaultApp } from './sections/Certifications/Certifications';
import EducationSection, { RecordsApp } from './sections/Education/Education';
import Activity from './sections/Activity/Activity';
import Contact, { ContactApp } from './sections/Contact/Contact';
import { projects } from './data/projects';
import { experience } from './data/experience';
import { profile } from './data/profile';

const CertViewer = lazy(() => import('./components/Modals/CertViewer'));
const CommandPalette = lazy(() => import('./components/Modals/CommandPalette'));

const ICON = 15;
function NotFound({ path }: { path: string }) {
  return (
    <div className="nf" role="alert">
      <pre>{`HTTP/1.1 404 NOT FOUND\n\n> route: ${path.slice(0, 60)}\n> status: target not found in this scope\n> hint: nothing to exploit here`}</pre>
      <button className="btn btn-primary" onClick={() => { history.replaceState(null, '', '#home'); window.dispatchEvent(new HashChangeEvent('hashchange')); scrollToId('home'); }}>Return to command center</button>
    </div>
  );
}

export default function App() {
  const { mode, reduced } = useSettings();
  const { open, wins, close } = useWindows();
  const active = useActiveSection();
  const [booted, setBooted] = useState(() => { try { return sessionStorage.getItem('pv.booted') === '1'; } catch { return false; } });
  const [cert, setCert] = useState<string | null>(null);
  const [palette, setPalette] = useState(false);
  const [lost, setLost] = useState<string | null>(null);

  const finish = useCallback(() => { setBooted(true); try { sessionStorage.setItem('pv.booted', '1'); } catch { /* ignore */ } }, []);

  const apps = useMemo(() => {
    const w = (id: string, title: string, icon: ReactNode, content: ReactNode, size?: { w: number; h: number }) => ({ id, title, icon, content, ...size });
    return {
      operator_profile: () => w('operator_profile', 'operator_profile.exe', <User size={ICON} />, <OperatorProfileApp />),
      technical_arsenal: () => w('technical_arsenal', 'technical_arsenal.sh', <Wrench size={ICON} />, <ArsenalApp />),
      operation_history: () => w('operation_history', 'operation_history.log', <History size={ICON} />, <HistoryApp />),
      security_projects: () => w('security_projects', 'security_projects.db', <Database size={ICON} />, <ProjectsApp />, { w: 820, h: 540 }),
      credentials_vault: () => w('credentials_vault', 'credentials_vault.key', <KeyRound size={ICON} />, <VaultApp />),
      academic_records: () => w('academic_records', 'academic_records.json', <FileJson size={ICON} />, <RecordsApp />),
      contact_console: () => w('contact_console', 'contact_console.sh', <MessageSquare size={ICON} />, <ContactApp />, { w: 680, h: 600 }),
      terminal: () => w('terminal', 'PRANAV@REDTEAM:~', <TerminalSquare size={ICON} />, <Terminal onClose={() => close('terminal')} />, { w: 760, h: 460 }),
    } as Record<string, () => Parameters<typeof open>[0]>;
  }, [close, open]);

  useEffect(() => {
    const offs = [
      on('launch', (id) => { const a = apps[id]; if (a) open({ ...a(), className: id === 'terminal' ? 'terminal-win' : '' }); }),
      on('project', (slug) => { const p = projects.find((x) => x.slug === slug); if (p) { open({ id: `project-${slug}`, title: `${slug}.report`, w: 900, h: 640, content: <ProjectCase slug={slug} /> }); history.replaceState(null, '', `#/project/${slug}`); } }),
      on('experience', (id) => { const e = experience.find((x) => x.id === id); if (e) open({ id: `op-${id}`, title: `${id}.record`, w: 700, h: 560, content: <OperationReport id={id} /> }); }),
      on('aboutCard', (id) => open({ id: `about-${id}`, title: `${id}.txt`, w: 560, h: 380, content: <AboutCardView id={id} /> })),
      on('cert', (id) => setCert(id)),
      on('palette', () => setPalette(true)),
      on('goto', (id) => scrollToId(id)),
    ];
    return () => offs.forEach((f) => f());
  }, [apps, open]);

  // Deep links: #/project/<slug>. Unknown #/ routes show the 404 panel.
  useEffect(() => {
    if (!booted) return;
    const route = () => {
      const h = location.hash;
      const m = h.match(/^#\/project\/([a-z0-9-]+)$/);
      if (m && projects.some((p) => p.slug === m[1])) { setLost(null); emit('project', m[1]); return; }
      if (h.startsWith('#/')) { setLost(h); return; }
      setLost(null);
      if (h.length > 1 && document.getElementById(h.slice(1))) setTimeout(() => scrollToId(h.slice(1)), 60);
    };
    route(); window.addEventListener('hashchange', route);
    return () => window.removeEventListener('hashchange', route);
  }, [booted]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((v) => !v); }
      else if (e.key === '`' && !typing && !e.ctrlKey && !e.metaKey) { e.preventDefault(); emit('launch', 'terminal'); }
      else if (e.key === 'Escape') setPalette(false);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const dock: DockItem[] = [
    { id: 'terminal', label: 'Terminal', icon: <TerminalSquare size={18} />, onClick: () => emit('launch', 'terminal') },
    ...(['operator_profile', 'technical_arsenal', 'operation_history', 'security_projects', 'credentials_vault', 'academic_records', 'contact_console'] as const).map((id) => {
      const spec = apps[id]();
      return { id, label: spec.title, icon: spec.icon, onClick: () => emit('launch', id) } as DockItem;
    }),
  ];

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <BackgroundFx section={active} />
      {!booted && <Preloader onDone={finish} fast={reduced} />}
      <div className={`app ${booted ? 'ready' : ''} mode-${mode}`} aria-hidden={!booted}>
        <Navigation active={active} />
        <main>
          <Hero ready={booted} />
          {mode === 'recruiter' && <RecruiterPanel />}
          <About /><Skills /><ExperienceSection /><Projects /><Certifications /><EducationSection /><Activity /><Contact />
        </main>
        <Footer />
      </div>
      {booted && (
        <>
          <WindowLayer />
          <Dock items={dock} />
          <StatusWidget />
          <button className="fab-term" aria-label="Launch terminal" onClick={() => { sfx.click(); emit('launch', 'terminal'); }}><TerminalSquare size={20} /></button>
          {lost && <NotFound path={lost} />}
          <Suspense fallback={null}>
            {cert && <CertViewer id={cert} onClose={() => setCert(null)} />}
            {palette && <CommandPalette onClose={() => setPalette(false)} />}
          </Suspense>
        </>
      )}
      <noscript><p style={{ padding: 24 }}>{profile.name} | {profile.role}. Please enable JavaScript to view this portfolio. Contact: {profile.email}</p></noscript>
      <span hidden>{wins.length}</span>
    </>
  );
}
