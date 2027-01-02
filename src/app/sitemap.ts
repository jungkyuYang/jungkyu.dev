import type { MetadataRoute } from 'next';

import { allWork } from '@/shared/constants/work';

import { siteUrl } from './siteMetadata';

const LAST_MODIFIED = new Date('2027-01-03T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...['/projects', '/blog', '/contact'].map((path) => ({
      url: siteUrl + path,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...allWork.map((p) => ({
      url: `${siteUrl}/projects/${p.id}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
