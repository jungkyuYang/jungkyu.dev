import { loadPosts } from '@/shared/api/blogPosts';

import { pageMetadata } from '../siteMetadata';
import s from './blog.module.css';
import { BlogList } from './BlogList';
export const metadata = pageMetadata(
  '기술 블로그',
  '프론트엔드 개발과 문제 해결 과정을 담은 Velog 글과 도구 사용 경험을 담은 네이버 글을 모았습니다.',
  '/blog',
);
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
