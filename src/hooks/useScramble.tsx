import { useEffect, useRef, useState } from 'react';
const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEF';

/** Returns text that decodes from random glyphs into `text`. */
export function useScramble(text: string, { duration = 700, enabled = true }: { duration?: number; enabled?: boolean } = {}) {
  const [out, setOut] = useState(enabled ? '' : text);
  useEffect(() => {
    if (!enabled) { setOut(text); return; }
    let raf = 0; const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const reveal = Math.floor(p * text.length);
      let s = text.slice(0, reveal);
      for (let i = reveal; i < text.length; i++) s += text[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      setOut(s);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, enabled]);
  return out;
}

/** Hover-triggered scramble for labels. */
export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const [on, setOn] = useState(false);
  const shown = useScramble(text, { duration: 450, enabled: on });
  const ref = useRef<number>();
  return (
    <span className={className}
      onMouseEnter={() => { setOn(false); clearTimeout(ref.current); ref.current = window.setTimeout(() => setOn(true), 0); }}
      onMouseLeave={() => setOn(false)}>
      {on ? shown : text}
    </span>
  );
}
