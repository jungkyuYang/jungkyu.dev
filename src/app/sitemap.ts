import type { MetadataRoute } from 'next';

import data from '@/shared/constants/data.json';
import { selectedWork } from '@/shared/constants/work';

import { siteUrl } from './siteMetadata';
export default function sitemap(): MetadataRoute.Sitemap {
  const projects = [...selectedWork, ...data.projects.filter((p) => !p.src)];
  return ['/', '/projects', '/blog', '/contact', ...projects.map((p) => '/projects/' + p.id)].map(
    (path) => ({ url: siteUrl + path }),
  );
}
