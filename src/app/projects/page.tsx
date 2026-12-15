import { Suspense } from 'react';

import data from '@/shared/constants/data.json';
import { PageHeader } from '@/shared/ui/PageHeader';
import { WidgetErrorBoundary } from '@/shared/ui/WidgetErrorBoundary';
import { FixedProjectsWidget, FixedProjectsSkeleton } from '@/widgets/fixed-projects';
import { PortfolioShowcase } from '@/widgets/showcase';

export const metadata = { title: '프로젝트' };

export default async function ProjectsPage({ searchParams }) {
  const { username } = await searchParams;
  const isJungkyu = !username || username === data.githubUsername;

  if (isJungkyu) {
    return <PortfolioShowcase />;
  }

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <PageHeader title="Projects" description={`${username}님의 프로젝트 목록입니다.`} />
      <main className="flex flex-col gap-10">
        <WidgetErrorBoundary title="All Projects">
          <Suspense fallback={<FixedProjectsSkeleton />}>
            <FixedProjectsWidget username={username} isPublic={true} />
          </Suspense>
        </WidgetErrorBoundary>
      </main>
    </div>
  );
}
