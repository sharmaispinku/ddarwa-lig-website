import type { APIRoute } from 'astro';
import { isLive } from '../data/site';
import { url } from '../lib/url';

/**
 * Preview builds stay out of search engines (`SITE_LIVE=false`, the default).
 * Once the RWA approves launch, set SITE_LIVE=true to allow crawling and
 * point crawlers at the generated sitemap.
 */
export const GET: APIRoute = ({ site }) => {
  if (!isLive) {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const sitemap = new URL(url('sitemap-index.xml'), site ?? 'https://example.invalid').href;
  const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap}`, ''].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
