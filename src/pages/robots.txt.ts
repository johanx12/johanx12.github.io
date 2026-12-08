import type { APIRoute } from 'astro';
import { isIndexable } from '../lib/seo.ts';

export const GET: APIRoute = ({ site }) => {
  const body = isIndexable(site)
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site).href}\n`
    : 'User-agent: *\nDisallow: /\n'; // not published yet: block all crawling
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
