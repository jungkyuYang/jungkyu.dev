import data from '@/shared/constants/data.json';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

import { pageMetadata } from '../siteMetadata';

export const metadata = pageMetadata(
  '프로젝트',
  'ReproSnap, REPLAY, KT wiz 웹사이트 리뉴얼의 구현 과정과 사용 기술, 프로젝트 자료를 살펴보세요.',
  '/projects',
);
export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ username?: string; page?: string }>;
}) {
  const { username, page } = await searchParams;
  if (typeof username !== 'string' || !username || username === data.githubUsername)
    return <PortfolioShowcase />;
  const n = Number(page);
  return <PublicProfile name={username} all page={Number.isSafeInteger(n) && n > 0 ? n : 1} />;
}
