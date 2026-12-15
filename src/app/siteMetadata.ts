import type { Metadata } from 'next';

import data from '@/shared/constants/data.json';

export const siteUrl = 'https://jungkyu-dev-pro.vercel.app';
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  cover?: string,
): Metadata {
  const shareTitle =
    path === '/' ? data.displayName + ' | 프론트엔드 개발자' : title + ' | ' + data.displayName;
  const images = cover
    ? [{ url: cover, alt: title }]
    : [
        {
          url: '/images/portfolio-cover.png',
          width: 1200,
          height: 630,
          alt: '프론트엔드 개발자 양정규',
        },
      ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: 'jungkyu.dev',
      locale: 'ko_KR',
      type: 'website',
      images,
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description, images },
  };
}
