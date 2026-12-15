import { BlogEditor } from '@/features/blog-editor';
export const metadata = { title: '블로그 글쓰기', robots: { index: false } };
export default async function WritePage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const { source } = await searchParams;
  return <BlogEditor source={source === 'naver' ? 'naver' : 'velog'} />;
}
