import dynamic from 'next/dynamic';

import { getUser } from '@/shared/api/data';
import data from '@/shared/constants/data.json';
import { toUpper } from '@/shared/lib/format';
import { HomeHero } from '@/widgets/hero';
import { SiteFooter, SiteHeader } from '@/widgets/layout/ui/SiteHeader';
import { Profile } from '@/widgets/profile/ui/Profile';
import { ProfileActivity } from '@/widgets/profile-activity/ui/ProfileActivity';
import { PortfolioShowcase } from '@/widgets/showcase';

const DynamicBentoSection = dynamic(() =>
  import('@/widgets/bento-grid/ui/BentoSection').then((mod) => mod.BentoSection),
);

export default async function Page({ searchParams }) {
  const { username } = await searchParams;
  const isCustomUser = Boolean(username && username !== data.githubUsername);

  if (isCustomUser) {
    const user = await getUser(username);
    const bentoUsername = toUpper(username);

    return (
      <div className="flex min-h-screen flex-col bg-white text-[#151b2a]">
        <SiteHeader variant="surface" />
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-12 lg:px-8">
          <main className="flex w-full flex-1 flex-col items-center gap-4">
            <header className="w-full">
              <Profile username={username} user={user} />
            </header>
            <section className="w-full">
              <ProfileActivity username={username} />
            </section>
            <section className="w-full">
              <DynamicBentoSection username={bentoUsername} projects={data.projects} />
            </section>
          </main>
        </div>
        <SiteFooter />
      </div>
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
