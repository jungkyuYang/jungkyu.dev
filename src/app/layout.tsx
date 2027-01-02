import './global.css';

import type { ReactNode } from 'react';

import { Inter } from 'next/font/google';
import LocalFont from 'next/font/local';
import Script from 'next/script';

import data from '@/shared/constants/data.json';
import AnalyticsProvider from '@/shared/providers/AnalyticsProvider';
import ThemeClientProvider from '@/shared/providers/ThemeClientProvider';
import { LayoutContainer } from '@/widgets/layout/ui/LayoutContainer';

import { siteUrl } from './siteMetadata';

const username = process.env.GITHUB_USERNAME || data.githubUsername;
const displayName = data.displayName || username;
const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || 'G-3SJJSW4ND6';
const googleVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || 'bAh4jtN2eht-I2sar6pb9J7fM4vMXA63Jwi1-BRdzWU';
const naverVerification =
  process.env.NAVER_SITE_VERIFICATION?.trim() || 'be21a73abdc8180d24458a23e34f8b42bdc27d7a';

/** @type {import('next').Metadata} */
export const metadata = {
  // 1. 기본 도메인 설정 (상대 경로 이미지를 절대 경로로 자동 변환)
  metadataBase: new URL(siteUrl),

  // 2. 제목 설정 (template 활용)
  title: {
    default: `${displayName} | Frontend Developer Portfolio`,
    template: `%s | ${displayName}`,
  },

  // 3. 설명 및 키워드 (변수 활용)
  description: `프론트엔드 개발자 ${displayName}의 포트폴리오입니다. Next.js로 구축된 다양한 프로젝트와 기술 스택을 확인해보세요.`,
  keywords: [
    displayName,
    '프론트엔드 개발자',
    'Frontend Engineer',
    'React',
    'Next.js',
    '포트폴리오',
  ],
  authors: [{ name: displayName }],
  creator: displayName,

  // 4. 검색 엔진 수집 최적화
  ...(googleVerification || naverVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(naverVerification ? { other: { 'naver-site-verification': naverVerification } } : {}),
        },
      }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  icons: {
    icon: [
      { url: '/favicon.ico?v=face1', sizes: '16x16 32x32 48x48' },
      { url: '/images/character-icon.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: { url: '/apple-touch-icon.png?v=face1', sizes: '180x180' },
  },
};

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const calSans = LocalFont({
  src: '../../public/fonts/CalSans-SemiBold.ttf',
  variable: '--font-calsans',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: `${displayName} | 프론트엔드 개발자 포트폴리오`,
      dateModified: '2027-01-03',
      inLanguage: 'ko-KR',
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: displayName,
      alternateName: 'Jungkyu Yang',
      jobTitle: 'Frontend & Product Engineer',
      url: siteUrl,
      sameAs: [`https://github.com/${username}`, 'https://www.linkedin.com/in/yangjungkyu/'],
      knowsAbout: [
        'React',
        'TypeScript',
        'Next.js',
        'Node.js',
        'Playwright',
        'Frontend Architecture',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'jungkyu.dev',
      inLanguage: 'ko-KR',
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ko" className={`${inter.variable} ${calSans.variable}`} suppressHydrationWarning>
      <body className="min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} window.gtag = gtag; gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });`}
        </Script>
        <ThemeClientProvider>
          <AnalyticsProvider />
          <LayoutContainer>{children}</LayoutContainer>
        </ThemeClientProvider>
      </body>
    </html>
  );
}
