import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ZoomOut, Maximize, ExternalLink, ShieldCheck, Lock } from 'lucide-react';
import { certifications } from '../../data/certifications';
import { safeUrl, asset } from '../../utils/safe';

export default function CertViewer({ id, onClose }: { id: string; onClose: () => void }) {
  const c = certifications.find((x) => x.id === id);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 550);   // vault door animation
    box.current?.focus();
    return () => clearTimeout(t);
  }, []);
  if (!c) return null;
  const verify = safeUrl(c.verifyUrl);
  const img = c.image ? asset(c.image) : undefined;
  const z = (d: number) => setZoom((v) => Math.min(4, Math.max(1, +(v + d).toFixed(2))));
  const full = () => { const el = stage.current; if (!el) return; if (document.fullscreenElement) void document.exitFullscreen(); else void el.requestFullscreen?.(); };

  return (
    <div className="vault" role="dialog" aria-modal="true" aria-label={`Credential: ${c.title}`} ref={box} tabIndex={-1}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`vault-door ${open ? 'open' : ''}`} aria-hidden="true"><i /><i /><Lock size={34} /></div>
      <div className={`vault-panel glass ${open ? 'open' : ''}`}>
        <button className="x" onClick={onClose} aria-label="Close credential viewer"><X size={18} /></button>
        <div className="vault-stage" ref={stage}
          onWheel={(e) => { if (img) { e.preventDefault(); z(e.deltaY < 0 ? 0.2 : -0.2); } }}
          onPointerDown={(e) => { if (zoom > 1) { drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } }}
          onPointerMove={(e) => { if (drag.current) setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y }); }}
          onPointerUp={() => { drag.current = null; }}>
          {img ? <img src={img} alt={`Certificate image: ${c.title}`} style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom})` }} draggable={false} referrerPolicy="no-referrer" />
            : (
              <div className="cert-plate" style={{ transform: `scale(${zoom})` }}>
                <p>CERTIFICATE OF CREDENTIAL</p><h3>{c.title}</h3>{c.issuer && <p className="issuer">Issued by {c.issuer}</p>}
                <b>{c.short}</b>
              </div>
            )}
        </div>
        <div className="vault-tools">
          <button onClick={() => z(0.4)} aria-label="Zoom in"><ZoomIn size={16} /></button>
          <button onClick={() => { z(-0.4); setPos({ x: 0, y: 0 }); }} aria-label="Zoom out"><ZoomOut size={16} /></button>
          <button onClick={full} aria-label="Fullscreen"><Maximize size={16} /></button>
        </div>
        <dl className="vault-info">
          <div><dt>Credential</dt><dd>{c.title}</dd></div>
          {c.issuer && <div><dt>Issuer</dt><dd>{c.issuer}</dd></div>}
          <div><dt>Category</dt><dd>{c.category}</dd></div>
          {c.issued && <div><dt>Issued</dt><dd>{c.issued}</dd></div>}
          {c.credentialId && <div><dt>Credential ID</dt><dd>{c.credentialId}</dd></div>}
          <div><dt>Skills</dt><dd>{c.skills.join(', ')}</dd></div>
        </dl>
        {verify ? <a className="btn btn-primary sm" href={verify} target="_blank" rel="noopener noreferrer"><ShieldCheck size={14} /> Verify with issuer <ExternalLink size={12} /></a>
          : <p className="meta">No public verification link is configured for this credential.</p>}
      </div>
    </div>
  );
}
