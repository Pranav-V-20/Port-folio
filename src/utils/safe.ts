/** Only allow http(s) and same-site relative URLs to be opened from data. */
export function safeUrl(u: string | undefined): string | undefined {
  if (!u) return undefined;
  try {
    const parsed = new URL(u, window.location.href);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined;
  } catch { return undefined; }
}
/** Resolve a path in public/ relative to the current base (works under a repo subpath). */
export const asset = (p: string) => (/^(https?:|data:|blob:)/.test(p) ? p : import.meta.env.BASE_URL + p);
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
