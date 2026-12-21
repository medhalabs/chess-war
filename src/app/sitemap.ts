import type { MetadataRoute } from 'next';
import { siteUrl } from '@/site';

export const dynamic = 'force-static';
const site = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', 'campaign/', 'daily/', 'practice/', 'how-to-play/'];
  const levels = Array.from({ length: 100 }, (_, i) => [`campaign/${i + 1}/`, `practice/${i + 1}/`]).flat();
  return [...pages, ...levels].map(p => ({ url: `${site}/${p}` }));
}
