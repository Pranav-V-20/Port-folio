import { lazy, Suspense, useEffect, useState } from 'react';
import { Github, Download, Link2, TerminalSquare, Rocket, ChevronDown } from 'lucide-react';
import { profile } from '../../data/profile';
import { MagneticButton } from '../Cards/Common';
import { scrollToId } from '../Navigation/Navigation';
import { emit } from '../../utils/bus';
import { useSettings } from '../../hooks/useSettings';
import { useIsMobile } from '../../hooks/useMedia';
import { safeUrl } from '../../utils/safe';

const HeroVisual = lazy(() => import('./HeroVisual'));
const GLYPHS = '!<>-_/[]{}=+*^?#01ABCDEF';

function hasWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }

function TitleRotator({ still }: { still: boolean }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState(still ? profile.titles[0] : '');
  useEffect(() => {
    if (still) { setTxt(profile.titles[0]); return; }
    const title = profile.titles[i]; let n = 0; let t: number; let hold: number;
    const type = () => {
      n++;
      let s = title.slice(0, n);
      for (let k = 0; k < 2 && n + k < title.length; k++) s += GLYPHS[(Math.random() * GLYPHS.length) | 0]; // decoding tail
      setTxt(s);
      if (n < title.length) t = window.setTimeout(type, 38); else { setTxt(title); hold = window.setTimeout(() => setI((v) => (v + 1) % profile.titles.length), 1900); }
    };
    type();
    return () => { clearTimeout(t); clearTimeout(hold); };
  }, [i, still]);
  return <p className="hero-title" aria-live="off"><span className="sr-only">{profile.titles.join(', ')}</span><span aria-hidden="true">{txt}<i className="caret" /></span></p>;
}

export default function Hero({ ready }: { ready: boolean }) {
  const { reduced, bg, mode } = useSettings();
  const mobile = useIsMobile();
  const [gl, setGl] = useState(false);
  useEffect(() => setGl(hasWebGL()), []);
  const show3d = gl && mode === 'red';
  const resumeHref = safeUrl(profile.links.resume);
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="prompt-line"><span className="g">root@portfolio:~$</span> whoami<span className="hero-status"><i className="pulse" />SYSTEM ONLINE</span></p>
          <h1 className="hero-name glitch" data-text="PRANAV VIJAYAKUMAR">PRANAV <b>V</b></h1>
          {ready && <TitleRotator still={reduced} />}
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-cta">
            <MagneticButton variant="primary" onClick={() => scrollToId('projects')}><Rocket size={16} /> Explore My Work</MagneticButton>
            {resumeHref && <MagneticButton href={resumeHref} external><Download size={16} /> Download Resume</MagneticButton>}
            <MagneticButton href={profile.links.github} external><Github size={16} /> View GitHub</MagneticButton>
            <MagneticButton onClick={() => scrollToId('contact')}><Link2 size={16} /> Connect With Me</MagneticButton>
            <MagneticButton onClick={() => emit('launch', 'terminal')}><TerminalSquare size={16} /> Launch Terminal</MagneticButton>
          </div>
        </div>
        <div className="hero-visual" aria-hidden={show3d ? undefined : true}>
          {show3d ? (
            <Suspense fallback={<div className="hero-fallback"><i /></div>}>
              <HeroVisual paused={reduced || bg === 'off'} lite={mobile} />
            </Suspense>
          ) : <div className="hero-fallback"><i /></div>}
          <div className="float-term ft-a glass" role="img" aria-label="Simulated system status panel">
            <div className="ft-bar"><i /><i /><i /><span>status.sim</span></div>
            <pre>{`[ SYSTEM STATUS ]

PROFILE       : ONLINE
SPECIALIZATION: OFFENSIVE SECURITY
DOMAIN        : CYBERSECURITY
ENVIRONMENT   : AUTHORIZED LAB
SECURITY MODE : ENABLED`}</pre>
          </div>
        </div>
      </div>
      <button className="scroll-hint" onClick={() => scrollToId('about')} aria-label="Scroll to About"><ChevronDown size={20} /></button>
    </section>
  );
}
