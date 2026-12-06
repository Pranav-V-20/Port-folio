import { useEffect, useState } from 'react';
export const SECTION_IDS = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'education', 'activity', 'contact'] as const;
export function useActiveSection() {
  const [active, setActive] = useState<string>('home');
  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.1, 0.5] });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}
