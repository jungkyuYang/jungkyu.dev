import data from '@/shared/constants/data.json';
import { HomeHero } from '@/widgets/hero';
import { SiteFooter, SiteHeader } from '@/widgets/layout/ui/SiteHeader';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

import { pageMetadata } from '../siteMetadata';

export const metadata = pageMetadata(
  '프론트엔드 개발자',
  '프론트엔드·프로덕트 엔지니어 양정규의 포트폴리오입니다. 무인 환전 키오스크(KONDA) 거래 정합성·FSD 아키텍처, Chrome 웹 스토어 출시 도구 ReproSnap(v0.3.7), 오픈소스 기여를 소개합니다.',
  '/',
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ username?: string }>;
}) {
  const { username } = await searchParams;
  if (typeof username === 'string' && username && username !== data.githubUsername) {
    return (
      <>
        <SiteHeader />
        <PublicProfile name={username} />
        <SiteFooter />
      </>
    );
  }
  return (
    <>
      <SiteHeader variant="hero" />
      <main id="main-content">
        <HomeHero />
        <PortfolioShowcase preview />
      </main>
      <SiteFooter />
    </>
  );
}
