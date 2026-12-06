import { useEffect, useRef } from 'react';
import { useSettings } from '../../hooks/useSettings';

type Layer = 'particles' | 'hex' | 'binary' | 'rain' | 'radar';
/** Each section gets its own visual personality by weighting the layers. */
const PERSONALITY: Record<string, Partial<Record<Layer, number>>> = {
  home: { particles: 1, hex: 0.5, binary: 0.25, rain: 0.2, radar: 0.5 },
  about: { particles: 0.7, hex: 1, binary: 0.15 },
  skills: { particles: 1.4, hex: 0.3 },
  experience: { particles: 0.5, binary: 1 },
  projects: { particles: 0.7, radar: 1 },
  certifications: { particles: 0.3, rain: 0.9 },
  education: { particles: 0.5, hex: 0.6 },
  activity: { particles: 0.6, binary: 0.6 },
  contact: { particles: 0.8, radar: 0.8 },
};
const LAYERS: Layer[] = ['particles', 'hex', 'binary', 'rain', 'radar'];
const HEX = ['0x4F', '0xFF', '0x7A', '0xDE', '0xAD', '0xBE', '0xEF', '0x00', '0x1F', '0xC0', '0xFE', '0x90'];
const SYMS = ['</>', '{ }', '::', '>_', '#!', '&&', '0x', '[ ]', '/*', '*/', '||'];
const RAIN = 'アイウエオカキクケコ0123456789ABCDEF<>/\\{}';

interface P { x: number; y: number; vx: number; vy: number; r: number; red: boolean }
interface F { x: number; y: number; t: string; s: number; v: number; a: number }
interface Col { x: number; y: number; v: number; len: number; chars: string[] }

export default function BackgroundCanvas({ section }: { section: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { bg, matrix } = useSettings();
  const sectionRef = useRef(section);
  const matrixRef = useRef(matrix);
  sectionRef.current = section; matrixRef.current = matrix;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: true })!;
    const mobile = matchMedia('(max-width: 767px)').matches || matchMedia('(pointer: coarse)').matches;
    let w = 0, h = 0, dpr = 1, raf = 0, running = true, last = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    let scrollY = window.scrollY;
    let parts: P[] = [], floats: F[] = [], cols: Col[] = [];
    const weights: Record<Layer, number> = { particles: 0, hex: 0, binary: 0, rain: 0, radar: 0 };
    let sweep = 0;
    const blips: { a: number; r: number; life: number }[] = [];

    const lite = bg === 'lite';
    const still = bg === 'off';

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(130, Math.max(36, (w * h) / 15000)) * (mobile ? 0.45 : 1) * (lite ? 0.4 : 1));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, red: Math.random() < 0.72,
      }));
      const nf = mobile ? 8 : 18;
      floats = Array.from({ length: nf }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h * 1.4,
        t: i % 3 === 0 ? SYMS[(Math.random() * SYMS.length) | 0] : HEX[(Math.random() * HEX.length) | 0],
        s: 10 + Math.random() * 8, v: 0.1 + Math.random() * 0.25, a: 0.12 + Math.random() * 0.2,
      }));
      const spacing = mobile ? 40 : 30;
      cols = Array.from({ length: Math.floor(w / spacing) }, (_, i) => ({
        x: i * spacing + 8, y: Math.random() * h, v: 0.8 + Math.random() * 1.6, len: 7 + ((Math.random() * 6) | 0),
        chars: Array.from({ length: 14 }, () => RAIN[(Math.random() * RAIN.length) | 0]),
      }));
    }

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; };
    const onLeave = () => { mouse.active = false; mouse.x = mouse.y = -9999; };
    const onScroll = () => { scrollY = window.scrollY; };
    const onVis = () => {
      running = !document.hidden;
      if (running && !still) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf);
    };

    function drawParticles(alpha: number, dt: number) {
      const linkD = mobile ? 90 : 125, linkD2 = linkD * linkD;
      for (const p of parts) {
        if (mouse.active) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y, d2 = dx * dx + dy * dy;
          if (d2 < 22500) {
            const d = Math.sqrt(d2) || 1;
            // gentle attraction at range, firm repulsion up close
            const f = d < 70 ? -(70 - d) / 70 * 0.9 : (1 - d / 150) * 0.08;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.985; p.vy *= 0.985;
        p.vx += (Math.random() - 0.5) * 0.02; p.vy += (Math.random() - 0.5) * 0.02;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }
      ctx.lineWidth = 0.7;
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i];
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j];
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < linkD2) {
            ctx.strokeStyle = `rgba(255,0,60,${(1 - d2 / linkD2) * 0.32 * alpha})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        // connect to the cursor like a live node
        if (mouse.active) {
          const dx = a.x - mouse.x, dy = a.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 19600) { ctx.strokeStyle = `rgba(255,0,60,${(1 - d2 / 19600) * 0.5 * alpha})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        }
      }
      for (const p of parts) {
        ctx.fillStyle = p.red ? `rgba(255,0,60,${0.85 * alpha})` : `rgba(245,245,245,${0.65 * alpha})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
    }

    function drawHex(alpha: number, dt: number) {
      ctx.textBaseline = 'top';
      for (const f of floats) {
        f.y -= f.v * dt;
        if (f.y < -30) { f.y = h + 30; f.x = Math.random() * w; }
        // parallax: faster floaters drift more with scroll
        const py = ((f.y - scrollY * f.v * 0.35) % (h + 60) + (h + 60)) % (h + 60) - 30;
        ctx.font = `${f.s}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(255,60,90,${f.a * alpha})`;
        ctx.fillText(f.t, f.x, py);
      }
    }

    function drawBinary(alpha: number, dt: number) {
      ctx.font = '12px "JetBrains Mono", monospace'; ctx.textBaseline = 'top';
      for (let i = 0; i < cols.length; i += 3) {
        const c = cols[i];
        c.y += c.v * 0.6 * dt;
        if (c.y > h + 200) c.y = -200;
        for (let k = 0; k < 10; k++) {
          ctx.fillStyle = `rgba(220,20,60,${(1 - k / 10) * 0.35 * alpha})`;
          ctx.fillText(((c.x + k + ((c.y / 14) | 0)) & 1) ? '1' : '0', c.x, c.y - k * 14);
        }
      }
    }

    function drawRain(alpha: number, dt: number) {
      ctx.font = '14px "JetBrains Mono", monospace'; ctx.textBaseline = 'top';
      for (const c of cols) {
        c.y += c.v * dt;
        if (c.y - c.len * 16 > h) { c.y = -20; c.v = 0.8 + Math.random() * 1.6; }
        if (Math.random() < 0.05) c.chars[(Math.random() * c.chars.length) | 0] = RAIN[(Math.random() * RAIN.length) | 0];
        for (let k = 0; k < c.len; k++) {
          const a = (1 - k / c.len) * (k === 0 ? 0.9 : 0.4) * alpha;
          ctx.fillStyle = k === 0 ? `rgba(200,255,210,${a})` : `rgba(0,255,65,${a})`;
          ctx.fillText(c.chars[k % c.chars.length], c.x, c.y - k * 16);
        }
      }
    }

    function drawRadar(alpha: number, dt: number) {
      const cx = w * (w > 900 ? 0.78 : 0.5), cy = h * 0.52, R = Math.min(w, h) * (mobile ? 0.42 : 0.38);
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) { ctx.strokeStyle = `rgba(255,0,60,${0.12 * alpha})`; ctx.beginPath(); ctx.arc(cx, cy, (R * i) / 4, 0, 6.2832); ctx.stroke(); }
      ctx.strokeStyle = `rgba(255,0,60,${0.1 * alpha})`;
      ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy); ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R); ctx.stroke();
      sweep = (sweep + 0.018 * dt) % 6.2832;
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = `rgba(255,0,60,${(0.2 - i * 0.014) * alpha})`;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, sweep - i * 0.045 - 0.045, sweep - i * 0.045); ctx.closePath(); ctx.fill();
      }
      if (Math.random() < 0.03 * dt && blips.length < 6) blips.push({ a: Math.random() * 6.28, r: (0.2 + Math.random() * 0.75) * R, life: 1 });
      for (let i = blips.length - 1; i >= 0; i--) {
        const b = blips[i]; b.life -= 0.004 * dt;
        if (b.life <= 0) { blips.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(0,217,255,${b.life * 0.8 * alpha})`;
        ctx.beginPath(); ctx.arc(cx + Math.cos(b.a) * b.r, cy + Math.sin(b.a) * b.r, 2.5, 0, 6.2832); ctx.fill();
      }
    }

    function render(dt: number) {
      ctx.clearRect(0, 0, w, h);
      const target = lite ? { particles: 1, hex: 0, binary: 0, rain: 0, radar: 0 } as Partial<Record<Layer, number>> : { ...(PERSONALITY[sectionRef.current] ?? PERSONALITY.home) };
      if (matrixRef.current && !lite) target.rain = 1;
      for (const l of LAYERS) weights[l] += ((target[l] ?? 0) - weights[l]) * Math.min(1, 0.04 * dt);
      const eff = (l: Layer) => Math.min(1, weights[l]);
      if (weights.radar > 0.02) drawRadar(eff('radar'), dt);
      if (weights.rain > 0.02) drawRain(eff('rain') * 0.8, dt);
      if (weights.binary > 0.02) drawBinary(eff('binary'), dt);
      if (weights.hex > 0.02) drawHex(eff('hex'), dt);
      drawParticles(Math.min(1, 0.35 + weights.particles * 0.65), dt);
    }

    function frame(t: number) {
      if (!running) return;
      const elapsed = t - last;
      const minGap = mobile ? 33 : 16;
      if (elapsed >= minGap) {
        render(Math.min(3, elapsed / 16.67)); last = t;
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    for (const l of LAYERS) weights[l] = (PERSONALITY.home[l] ?? 0);
    if (still) { render(0); } else { last = performance.now(); raf = requestAnimationFrame(frame); }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [bg]);

  return <canvas ref={ref} className="bg-canvas" aria-hidden="true" />;
}
