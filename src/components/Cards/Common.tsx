import { useRef, useState, type ReactNode, type CSSProperties, type PointerEvent as RPE } from 'react';
import { useReveal, useInViewOnce } from '../../hooks/useReveal';
import { useScramble } from '../../hooks/useScramble';
import { useCoarse } from '../../hooks/useMedia';
import { sfx } from '../../utils/sound';

export function SectionHeading({ index, title, sub }: { index: string; title: string; sub?: string }) {
  const [ref, go] = useInViewOnce<HTMLDivElement>(0.4);
  const text = `${index} // ${title}`;
  const shown = useScramble(text, { duration: 800, enabled: go });
  return (
    <div ref={ref} className={`sec-head reveal ${go ? 'in' : ''}`}>
      <h2 className="sec-title" aria-label={text}><span aria-hidden="true">{go ? shown : '\u00a0'}</span></h2>
      <div className="sec-line"><i /></div>
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>{children}</div>;
}

/** 3D tilt + cursor spotlight + corner scan. Falls back to a flat card on touch devices. */
export function TiltCard({ children, className = '', onClick, label, as = 'div' }: { children: ReactNode; className?: string; onClick?: () => void; label?: string; as?: 'div' | 'article' }) {
  const ref = useRef<HTMLDivElement>(null);
  const coarse = useCoarse();
  const move = (e: RPE<HTMLElement>) => {
    if (coarse) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - py) * 9}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * 11}deg`);
    el.style.setProperty('--sx', `${px * 100}%`); el.style.setProperty('--sy', `${py * 100}%`);
  };
  const leave = () => { const el = ref.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
  const interactive = !!onClick;
  const Tag = as;
  return (
    <Tag ref={ref as never} className={`card tilt ${interactive ? 'clickable' : ''} ${className}`} onPointerMove={move} onPointerLeave={leave}
      onClick={onClick} onMouseEnter={() => sfx.hover()}
      {...(interactive ? { role: 'button', tabIndex: 0, 'aria-label': label, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick?.(); } } } : {})}>
      <span className="card-spot" aria-hidden="true" /><span className="card-scan" aria-hidden="true" />
      <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
      {children}
    </Tag>
  );
}

export function MagneticButton({ children, href, onClick, variant = 'ghost', external, download, className = '' }: {
  children: ReactNode; href?: string; onClick?: () => void; variant?: 'primary' | 'ghost'; external?: boolean; download?: boolean; className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const coarse = useCoarse();
  const move = (e: RPE) => {
    if (coarse) return; const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ''; };
  const cls = `btn btn-${variant} ${className}`;
  const common = { className: cls, onPointerMove: move, onPointerLeave: leave, onMouseEnter: () => sfx.hover() };
  if (href) return <a ref={ref as never} href={href} {...common} onClick={() => sfx.click()} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(download ? { download: '' } : {})}><span className="btn-border" />{children}</a>;
  return <button ref={ref as never} type="button" {...common} onClick={() => { sfx.click(); onClick?.(); }}><span className="btn-border" />{children}</button>;
}

export function Badge({ children, tone = 'red' }: { children: ReactNode; tone?: 'red' | 'cy' | 'gr' | 'dim' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

/** Logo with monogram fallback if the image is missing or blocked. */
export function Logo({ src, name, size = 48 }: { src?: string; name: string; size?: number }) {
  const [bad, setBad] = useState(false);
  const mono = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <span className="logo" style={{ width: size, height: size }}>
      {src && !bad ? <img src={src} alt={`${name} logo`} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} /> : <b aria-hidden="true">{mono}</b>}
    </span>
  );
}

/** Procedural project thumbnail (used when no screenshot is available). Not a screenshot; just an identity mark. */
export function Thumb({ seed, label }: { seed: string; label: string }) {
  let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = (n: number) => { h = (h * 1664525 + 1013904223) >>> 0; return (h % 1000) / 1000 * n; };
  const nodes = Array.from({ length: 9 }, () => ({ x: 20 + r(260), y: 16 + r(108) }));
  return (
    <svg viewBox="0 0 300 140" className="thumb" role="img" aria-label={`${label} thumbnail`} preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={`g${h}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1a0309" /><stop offset="1" stopColor="#0a0a0f" /></linearGradient></defs>
      <rect width="300" height="140" fill={`url(#g${h})`} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="140" stroke="#ff003c" strokeOpacity=".07" />)}
      {nodes.map((a, i) => nodes.slice(i + 1).filter((_, j) => (i + j) % 3 === 0).map((b, j) => <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ff003c" strokeOpacity=".35" />))}
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={i % 4 === 0 ? 3.4 : 2} fill={i % 4 === 0 ? '#00d9ff' : '#ff003c'} />)}
      <text x="12" y="130" fill="#f5f5f5" fillOpacity=".55" fontFamily="JetBrains Mono, monospace" fontSize="10">{`> ${label.slice(0, 34)}`}</text>
    </svg>
  );
}
