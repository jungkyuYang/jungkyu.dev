import Link from 'next/link';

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
      <div className={s.heading}>
        <h1>블로그</h1>
        <Link href="/blog/write" className="button secondary compact">
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4" />
          </svg>
          글쓰기
        </Link>
      </div>

      <BlogList velog={velog} naver={naver} />
    </main>
  );
}
