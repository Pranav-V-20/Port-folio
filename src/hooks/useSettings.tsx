import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { setSoundEnabled } from '../utils/sound';

export type Mode = 'red' | 'recruiter';
interface Settings {
  mode: Mode; reduced: boolean; sound: boolean; matrix: boolean;
  /** full = every layer, lite = few particles only, off = static */
  bg: 'full' | 'lite' | 'off';
  setMode: (m: Mode) => void;
  toggleReduced: () => void; toggleSound: () => void; toggleMatrix: () => void;
}
const KEY = 'pv.settings.v1';
const Ctx = createContext<Settings>(null as unknown as Settings);
export const useSettings = () => useContext(Ctx);

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Partial<{ mode: Mode; reduced: boolean }>; } catch { return {}; }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const saved = useMemo(load, []);
  const prefersReduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [mode, setModeState] = useState<Mode>(saved.mode ?? 'red');
  const [reduced, setReduced] = useState<boolean>(saved.reduced ?? prefersReduced);
  const [sound, setSound] = useState(false);          // always off by default
  const [matrix, setMatrix] = useState(false);

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify({ mode, reduced })); } catch { /* ignore */ } }, [mode, reduced]);
  useEffect(() => { setSoundEnabled(sound); }, [sound]);
  useEffect(() => {
    const r = document.documentElement;
    r.dataset.mode = mode; r.dataset.reduced = String(reduced);
  }, [mode, reduced]);

  const setMode = useCallback((m: Mode) => setModeState(m), []);
  const value: Settings = {
    mode, reduced, sound, matrix,
    bg: reduced ? 'off' : mode === 'recruiter' ? 'lite' : 'full',
    setMode,
    toggleReduced: () => setReduced((v) => !v),
    toggleSound: () => setSound((v) => !v),
    toggleMatrix: () => setMatrix((v) => !v),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
