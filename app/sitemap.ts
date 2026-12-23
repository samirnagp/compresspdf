import type { MetadataRoute } from 'next';
import { pages } from '@/lib/tools';
import { guides } from '@/lib/guides';
import { examSizes } from '@/lib/examSizes';

const BASE = 'https://www.easypdf.website';

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = ['', '/compress-to-custom-size', '/convert-image-to-jpeg', '/merge-jpeg', '/exam-photo-resizer', '/guides', '/about', '/privacy', '/terms', '/contact'];
  const urls = [
    ...fixed,
    ...pages.map((p) => `/${p.slug}`),
    ...examSizes.map((e) => `/${e.slug}`),
    ...guides.map((g) => `/guides/${g.slug}`),
  ];
  return urls.map((path) => ({ url: `${BASE}${path}` }));
}
