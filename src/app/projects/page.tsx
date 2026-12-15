import data from '@/shared/constants/data.json';
import { PortfolioShowcase, PublicProfile } from '@/widgets/showcase';

export const metadata = { title: '프로젝트' };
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
