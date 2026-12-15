import data from '@/shared/constants/data.json';
import { HomeHero } from '@/widgets/hero';
import { SiteFooter, SiteHeader } from '@/widgets/layout/ui/SiteHeader';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

import { pageMetadata } from '../siteMetadata';

export const metadata = pageMetadata(
  '프론트엔드 개발자',
  '양정규의 프론트엔드 프로젝트와 기술 블로그입니다. 브라우저 오류 재현 도구 ReproSnap과 운영 자동화 도구, 웹 서비스를 소개합니다.',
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
