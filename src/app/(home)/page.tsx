import { Suspense } from 'react';

import { getUser } from '@/shared/api/data';
import data from '@/shared/constants/data.json';
import { toUpper } from '@/shared/lib/format';
import { BentoSection } from '@/widgets/bento-grid/ui/BentoSection';
import { HomeHero } from '@/widgets/hero';
import { NavigationWidget } from '@/widgets/navigation/ui/NavigationWidget';
import { Profile } from '@/widgets/profile/ui/Profile';
import { ProfileActivity } from '@/widgets/profile-activity/ui/ProfileActivity';

export default async function Page({ searchParams }) {
  const { username } = await searchParams;
  const isCustomUser = Boolean(username && username !== data.githubUsername);
  const finalUsername = username || process.env.GITHUB_USERNAME || data.githubUsername;

  const user = await getUser(finalUsername);
  const bentoUsername = toUpper(finalUsername);

  if (isCustomUser) {
    return (
      <>
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-900/80">
          <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
            <Suspense fallback={null}>
              <NavigationWidget />
            </Suspense>
          </div>
        </header>
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 lg:px-8">
          <main className="flex flex-1 flex-col py-12">
            <article className="animate-fade-in flex w-full flex-1 flex-col items-center gap-2">
              <header className="w-full">
                <Profile username={finalUsername} user={user} />
              </header>
              <section className="w-full">
                <ProfileActivity username={finalUsername} />
              </section>
              <section className="w-full">
                <BentoSection username={bentoUsername} projects={data.projects} />
              </section>
            </article>
          </main>
        </div>
      </>
    );
  }

  return (
    <div className="flex w-full flex-1 flex-col">
      <HomeHero />
      <div
        id="overview"
        className="mx-auto flex w-full max-w-7xl flex-1 scroll-mt-6 flex-col px-6 py-12 lg:px-8"
      >
        <main className="animate-fade-in flex w-full flex-1 flex-col items-center gap-6">
          <section className="w-full">
            <ProfileActivity username={finalUsername} />
          </section>
          <section className="w-full">
            <BentoSection username={bentoUsername} projects={data.projects} />
          </section>
        </main>
      </div>
    </div>
  );
}
