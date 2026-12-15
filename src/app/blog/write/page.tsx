import { BlogEditor } from '@/features/blog-editor';
export const metadata = { title: '블로그 글쓰기', robots: { index: false } };
export default function WritePage() {
  return <BlogEditor />;
}
