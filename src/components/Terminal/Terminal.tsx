import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { run, completions, type Line, type Action } from './commands';
import { useSettings } from '../../hooks/useSettings';
import { sfx } from '../../utils/sound';
import { safeUrl } from '../../utils/safe';
import { emit } from '../../utils/bus';

interface Row { id: number; kind: 'in' | 'out'; line: Line }
const QUICK = ['help', 'about', 'skills', 'projects', 'contact', 'neofetch', 'clear'];
const PROMPT = 'visitor@portfolio:~$';
const startedAt = Date.now();

export default function Terminal({ onClose }: { onClose: () => void }) {
  const { matrix, toggleMatrix, toggleReduced, mode } = useSettings();
  const [rows, setRows] = useState<Row[]>([]);
  const [val, setVal] = useState('');
  const [hist, setHist] = useState<string[]>([]);
  const idx = useRef(-1);
  const idc = useRef(0);
  const queue = useRef<Row[]>([]);
  const timer = useRef<number>();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const pump = useCallback(() => {
    if (timer.current) return;
    timer.current = window.setInterval(() => {
      const batch = queue.current.splice(0, 2);
      if (!batch.length) { clearInterval(timer.current); timer.current = undefined; return; }
      setRows((r) => [...r, ...batch].slice(-600));
    }, 18);
  }, []);
  useEffect(() => () => { clearInterval(timer.current); timer.current = undefined; }, []);

  const print = useCallback((lines: Line[], kind: 'in' | 'out' = 'out') => {
    queue.current.push(...lines.map((line) => ({ id: idc.current++, kind, line })));
    pump();
  }, [pump]);

  const welcomed = useRef(false);
  useEffect(() => {
    if (!welcomed.current) { welcomed.current = true;
    print([
      { t: 'Welcome to the interactive security console.', c: 'acc' },
      { t: "Type 'help' to get started. (client-side simulation: no real shell, no network)", c: 'dim' }, { t: '' },
    ]); }
    input.current?.focus();
  }, [print]);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [rows]);

  const doAction = (a: Action | undefined) => {
    if (!a) return;
    switch (a.type) {
      case 'clear': queue.current = []; setRows([]); break;
      case 'close': setTimeout(onClose, 250); break;
      case 'matrix': toggleMatrix(); break;
      case 'reduce': toggleReduced(); break;
      case 'launch': emit('launch', a.id); break;
      case 'project': emit('project', a.slug); break;
      case 'goto': emit('goto', a.id); break;
      case 'open': { const u = safeUrl(a.url); if (u) window.open(u, '_blank', 'noopener,noreferrer'); break; }
    }
  };

  const submit = (cmd: string) => {
    const text = cmd.slice(0, 200);
    print([{ t: `${PROMPT} ${text}` }], 'in');
    if (text.trim()) setHist((h) => (h[h.length - 1] === text ? h : [...h, text].slice(-100)));
    idx.current = -1;
    const res = run(text, { history: hist, matrix, startedAt, mode });
    if (res.lines.length) print(res.lines);
    doAction(res.action);
    setVal('');
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    sfx.key();
    if (e.key === 'Enter') { submit(val); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (!hist.length) return; idx.current = idx.current < 0 ? hist.length - 1 : Math.max(0, idx.current - 1); setVal(hist[idx.current]); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (idx.current < 0) return; idx.current += 1; if (idx.current >= hist.length) { idx.current = -1; setVal(''); } else setVal(hist[idx.current]); }
    else if (e.key === 'Tab') {
      e.preventDefault();
      const c = completions(val);
      if (c.length === 1) { const p = val.split(/\s+/); p[p.length - 1] = c[0]; setVal(p.join(' ') + (p.length === 1 ? ' ' : '')); }
      else if (c.length > 1) print([{ t: `${PROMPT} ${val}` }, { t: c.join('   '), c: 'dim' }], 'in');
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); doAction({ type: 'clear' }); }
    else if (e.key === 'c' && e.ctrlKey) { print([{ t: `${PROMPT} ${val}^C` }], 'in'); setVal(''); }
  };

  const rendered = useMemo(() => rows.map((r) => {
    const l = r.line;
    const cls = `tl ${r.kind === 'in' ? 'tl-in' : ''} tl-${l.c ?? 'n'}`;
    if (l.href) { const u = l.href.startsWith('mailto:') ? l.href : safeUrl(l.href); return <div key={r.id} className={cls}>{u ? <a href={u} target="_blank" rel="noopener noreferrer">{l.t}</a> : l.t}</div>; }
    return <div key={r.id} className={cls}>{l.t || '\u00a0'}</div>;
  }), [rows]);

  return (
    <div className="term" onClick={() => { if (!getSelection()?.toString()) input.current?.focus(); }}>
      <div className="term-out" ref={box} role="log" aria-live="polite">{rendered}</div>
      <div className="term-quick" role="toolbar" aria-label="Quick commands">
        {QUICK.map((q) => <button key={q} type="button" onClick={() => { submit(q); input.current?.focus(); }}>{q}</button>)}
      </div>
      <label className="term-line">
        <span className="term-prompt">{PROMPT}</span>
        <input ref={input} value={val} onChange={(e) => setVal(e.target.value.slice(0, 200))} onKeyDown={onKey}
          spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" aria-label="Terminal input" maxLength={200} />
      </label>
    </div>
  );
}
