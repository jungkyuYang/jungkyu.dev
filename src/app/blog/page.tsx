import { loadPosts } from '@/shared/api/blogPosts';

import s from './blog.module.css';
import { BlogList } from './BlogList';
export const metadata = { title: '기술 블로그' };
export const revalidate = 3600;
export default async function Blog() {
  const [velog, naver] = await Promise.all([loadPosts('velog'), loadPosts('naver')]);
  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <p className="eyebrow">Blog</p>

      <BlogList velog={velog} naver={naver} />
    </main>
  );
}
