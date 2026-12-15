import data from '@/shared/constants/data.json';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

import { pageMetadata } from '../siteMetadata';

export const metadata = pageMetadata(
  '프로젝트',
  'ReproSnap부터 운영 자동화, 영상 제작 도구, 웹 서비스까지 각 프로젝트의 문제와 구현 과정을 살펴보세요.',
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
