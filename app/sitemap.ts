import type { MetadataRoute } from 'next';
import { pages } from '@/lib/tools';
import { guides } from '@/lib/guides';

const BASE = 'https://www.easypdf.website';

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ['', '/compress-to-custom-size', '/convert-image-to-jpeg', '/merge-jpeg', '/guides', '/about', '/privacy', '/terms', '/contact'];
  const urls = [
    ...fixed,
    ...pages.map((p) => `/${p.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ];
  return urls.map((path) => ({ url: `${BASE}${path}` }));
}
