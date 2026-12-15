import data from '@/shared/constants/data.json';
import { HomeHero } from '@/widgets/hero';
import { SiteFooter, SiteHeader } from '@/widgets/layout/ui/SiteHeader';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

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
      <main>
        <HomeHero />
        <PortfolioShowcase preview />
      </main>
      <SiteFooter />
    </>
  );
}
