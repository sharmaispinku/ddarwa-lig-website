/**
 * Base-path aware URL helper.
 * Works for a root custom domain ("/") and GitHub Pages project sites
 * ("/ddarwa-lig-website/") without changing page code.
 */
const rawBase = import.meta.env.BASE_URL || '/';
export const BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export function url(path = ''): string {
  if (!path) return BASE;
  if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(path)) return path;
  return `${BASE}${path.replace(/^\/+/, '')}`;
}

/** Resolve a base-aware path against the configured site origin. */
export function absoluteUrl(path = '', site?: URL | string | undefined): string {
  const origin = site ? new URL(site.toString()) : new URL('https://example.invalid');
  return new URL(url(path), origin).href;
}
