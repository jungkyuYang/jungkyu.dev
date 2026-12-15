import type { MetadataRoute } from 'next';

import { allWork } from '@/shared/constants/work';

import { siteUrl } from './siteMetadata';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/projects', '/blog', '/contact', ...allWork.map((p) => '/projects/' + p.id)].map(
    (path) => ({ url: siteUrl + path }),
  );
}
