/** Tiny typed event bus so sections can request windows/modals without importing the window layer. */
export interface BusEvents {
  launch: string;          // app id (operator_profile, terminal, ...)
  project: string;         // project slug
  experience: string;      // experience id
  aboutCard: string;       // about card id
  cert: string;            // certification id
  palette: undefined;
  goto: string;            // section id
}
type AnyHandler = (v: unknown) => void;
const handlers = new Map<keyof BusEvents, Set<AnyHandler>>();

export function on<K extends keyof BusEvents>(k: K, h: (v: BusEvents[K]) => void) {
  let set = handlers.get(k);
  if (!set) { set = new Set(); handlers.set(k, set); }
  set.add(h as AnyHandler);
  return () => { set!.delete(h as AnyHandler); };
}
export function emit<K extends keyof BusEvents>(k: K, v?: BusEvents[K]) {
  handlers.get(k)?.forEach((h) => h(v));
}
