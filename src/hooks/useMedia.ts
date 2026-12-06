import { useEffect, useState } from 'react';
export function useMedia(q: string) {
  const [m, setM] = useState(() => (typeof matchMedia !== 'undefined' ? matchMedia(q).matches : false));
  useEffect(() => {
    const mq = matchMedia(q);
    const h = () => setM(mq.matches);
    mq.addEventListener('change', h); h();
    return () => mq.removeEventListener('change', h);
  }, [q]);
  return m;
}
export const useIsMobile = () => useMedia('(max-width: 767px)');
export const useCoarse = () => useMedia('(pointer: coarse)');
