import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type PointerEvent as RPE, type KeyboardEvent as RKE } from 'react';
import { Minus, Maximize2, Minimize2, X } from 'lucide-react';
import { sfx } from '../../utils/sound';
import { clamp } from '../../utils/safe';
import { useIsMobile } from '../../hooks/useMedia';

export interface WinSpec { id: string; title: string; icon?: ReactNode; w?: number; h?: number; content: ReactNode; className?: string }
interface Win extends WinSpec { x: number; y: number; w: number; h: number; min: boolean; max: boolean; z: number; closing?: boolean }
interface API {
  wins: Win[]; activeId: string | null;
  open: (s: WinSpec) => void; close: (id: string) => void; focus: (id: string) => void;
  toggleMin: (id: string) => void; toggleMax: (id: string) => void;
  patch: (id: string, p: Partial<Win>) => void;
}
const Ctx = createContext<API>(null as unknown as API);
export const useWindows = () => useContext(Ctx);

export function WindowProvider({ children }: { children: ReactNode }) {
  const [wins, setWins] = useState<Win[]>([]);
  const zRef = useRef(10);
  const [activeId, setActive] = useState<string | null>(null);

  const focus = useCallback((id: string) => {
    zRef.current += 1; const z = zRef.current;
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z, min: false } : w)));
    setActive(id);
  }, []);

  const open = useCallback((s: WinSpec) => {
    sfx.open();
    zRef.current += 1; const z = zRef.current;
    setWins((ws) => {
      const exists = ws.find((w) => w.id === s.id);
      if (exists) return ws.map((w) => (w.id === s.id ? { ...w, ...s, w: w.w, h: w.h, x: w.x, y: w.y, z, min: false, closing: false } : w));
      const vw = window.innerWidth, vh = window.innerHeight;
      const w = Math.min(s.w ?? 760, vw - 24), h = Math.min(s.h ?? 520, vh - 120);
      const n = ws.length % 7;
      return [...ws, { ...s, w, h, x: clamp(Math.round((vw - w) / 2) + (n - 3) * 26, 8, Math.max(8, vw - w - 8)), y: clamp(70 + n * 26, 56, Math.max(56, vh - h - 90)), min: false, max: false, z }];
    });
    setActive(s.id);
  }, []);

  const close = useCallback((id: string) => {
    sfx.click();
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, closing: true } : w)));
    setTimeout(() => setWins((ws) => ws.filter((w) => w.id !== id)), 180);
    setActive((a) => (a === id ? null : a));
  }, []);
  const toggleMin = useCallback((id: string) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, min: !w.min } : w))), []);
  const toggleMax = useCallback((id: string) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, max: !w.max } : w))), []);
  const patch = useCallback((id: string, p: Partial<Win>) => setWins((ws) => ws.map((w) => (w.id === id ? { ...w, ...p } : w))), []);

  const api = useMemo(() => ({ wins, activeId, open, close, focus, toggleMin, toggleMax, patch }), [wins, activeId, open, close, focus, toggleMin, toggleMax, patch]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function WindowLayer() {
  const { wins } = useWindows();
  return <>{wins.map((w) => <WindowView key={w.id} win={w} />)}</>;
}

function WindowView({ win }: { win: Win }) {
  const { close, focus, toggleMin, toggleMax, patch, activeId } = useWindows();
  const mobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const resize = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);
  const active = activeId === win.id;

  useEffect(() => { const el = ref.current; if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true }); }, []);

  const onDown = (e: RPE) => {
    if (mobile || win.max || (e.target as HTMLElement).closest('button')) return;
    focus(win.id);
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPE) => {
    if (!drag.current) return;
    patch(win.id, { x: clamp(e.clientX - drag.current.dx, -win.w + 90, window.innerWidth - 90), y: clamp(e.clientY - drag.current.dy, 0, window.innerHeight - 40) });
  };
  const onUp = () => { drag.current = null; };

  const rDown = (e: RPE) => {
    e.stopPropagation(); focus(win.id);
    resize.current = { sx: e.clientX, sy: e.clientY, w: win.w, h: win.h };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const rMove = (e: RPE) => {
    const r = resize.current; if (!r) return;
    patch(win.id, { w: clamp(r.w + e.clientX - r.sx, 320, window.innerWidth), h: clamp(r.h + e.clientY - r.sy, 220, window.innerHeight) });
  };
  const rUp = () => { resize.current = null; };

  // Keyboard: Esc closes, arrows on the title bar move, Shift+arrows resize
  const onKeyTitle = (e: RKE) => {
    const step = 24; const k = e.key;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) return;
    e.preventDefault();
    const dx = k === 'ArrowLeft' ? -step : k === 'ArrowRight' ? step : 0;
    const dy = k === 'ArrowUp' ? -step : k === 'ArrowDown' ? step : 0;
    if (e.shiftKey) patch(win.id, { w: clamp(win.w + dx, 320, window.innerWidth), h: clamp(win.h + dy, 220, window.innerHeight) });
    else patch(win.id, { x: win.x + dx, y: clamp(win.y + dy, 0, window.innerHeight - 40) });
  };

  const style = mobile || win.max ? undefined : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };
  return (
    <div
      ref={ref} tabIndex={-1} role="dialog" aria-label={win.title}
      className={`win ${active ? 'active' : ''} ${win.max ? 'max' : ''} ${win.min ? 'min' : ''} ${win.closing ? 'closing' : ''} ${win.className ?? ''}`}
      style={{ ...style, zIndex: win.z }}
      onPointerDown={() => focus(win.id)}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); close(win.id); } }}
    >
      <div className="win-title" tabIndex={0} aria-label={`${win.title} title bar. Arrow keys move, Shift plus arrows resize.`}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onKeyDown={onKeyTitle}
        onDoubleClick={() => !mobile && toggleMax(win.id)}>
        <div className="win-dots">
          <button className="dot r" aria-label="Close window" onClick={() => close(win.id)}><X size={8} /></button>
          <button className="dot y" aria-label="Minimize window" onClick={() => toggleMin(win.id)}><Minus size={8} /></button>
          <button className="dot g" aria-label={win.max ? 'Restore window' : 'Maximize window'} onClick={() => toggleMax(win.id)}>{win.max ? <Minimize2 size={8} /> : <Maximize2 size={8} />}</button>
        </div>
        <span className="win-name">{win.icon}{win.title}</span>
        <span className="win-spacer" />
      </div>
      <div className="win-body">{win.content}</div>
      {!mobile && !win.max && <div className="win-resize" onPointerDown={rDown} onPointerMove={rMove} onPointerUp={rUp} aria-hidden="true" />}
    </div>
  );
}

export interface DockItem { id: string; label: string; icon: ReactNode; onClick: () => void }
export function Dock({ items }: { items: DockItem[] }) {
  const { wins, activeId, toggleMin, focus } = useWindows();
  const extra = wins.filter((w) => !items.some((i) => i.id === w.id));
  return (
    <nav className="dock" aria-label="Application dock">
      {items.map((it) => {
        const w = wins.find((x) => x.id === it.id);
        return (
          <button key={it.id} className={`dock-item ${w ? 'running' : ''} ${w && activeId === it.id && !w.min ? 'focused' : ''}`} aria-label={it.label}
            onClick={() => (w ? (w.min || activeId !== it.id ? focus(it.id) : toggleMin(it.id)) : it.onClick())}>
            {it.icon}<span className="dock-tip">{it.label}</span>
          </button>
        );
      })}
      {extra.map((w) => (
        <button key={w.id} className={`dock-item running ${activeId === w.id && !w.min ? 'focused' : ''}`} aria-label={w.title}
          onClick={() => (w.min || activeId !== w.id ? focus(w.id) : toggleMin(w.id))}>
          {w.icon ?? <span className="dock-glyph">{w.title.slice(0, 2).toUpperCase()}</span>}<span className="dock-tip">{w.title}</span>
        </button>
      ))}
    </nav>
  );
}
