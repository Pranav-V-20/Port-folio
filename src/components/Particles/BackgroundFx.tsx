import { useEffect } from 'react';
import { useCoarse } from '../../hooks/useMedia';
import BackgroundCanvas from './BackgroundCanvas';

/** Static/CSS background layers + the canvas. Layers are decorative and hidden from assistive tech. */
export default function BackgroundFx({ section }: { section: string }) {
  const coarse = useCoarse();
  useEffect(() => {
    if (coarse) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = document.documentElement.style;
        r.setProperty('--mx', e.clientX + 'px'); r.setProperty('--my', e.clientY + 'px');
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, [coarse]);
  return (
    <div className="bg-stack" aria-hidden="true" data-section={section}>
      <div className="bg-gradient" />
      <div className="bg-grid" />
      <div className="bg-circuit" />
      <BackgroundCanvas section={section} />
      <div className="bg-spot" />
      <div className="bg-noise" />
      <div className="bg-scan" />
      <div className="bg-vignette" />
    </div>
  );
}
