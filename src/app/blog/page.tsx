import Link from 'next/link';

import data from '@/shared/constants/data.json';

import s from './blog.module.css';

export const metadata = { title: '블로그' };
export const revalidate = 3600;
const blog = data.socials.blog;

async function recentPosts() {
  try {
    const feed = await fetch('https://rss.blog.naver.com/didwjd8590.xml', {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });
    if (!feed.ok) return [];
    const xml = await feed.text();
    return xml
      .split('<item>')
      .slice(1, 7)
      .flatMap((item) => {
        const title = item.match(/<title><!\[CDATA\[([^]*?)\]\]><\/title>/)?.[1]?.trim();
        const link = item.match(/<link><!\[CDATA\[([^]*?)\]\]><\/link>/)?.[1];
        const date = new Date(item.match(/<pubDate>([^<]+)</)?.[1] ?? '');
        if (!title || !link?.startsWith(blog + '/') || Number.isNaN(date.valueOf())) return [];
        const id = link.slice(blog.length + 1).split('?')[0];
        if (!/^\d+$/.test(id)) return [];
        return [
          {
            title,
            href: blog + '/' + id,
            date: new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(date),
          },
        ];
      });
  } catch {
    return [];
  }
}

export default async function Blog() {
  const posts = await recentPosts();
  return (
    <main className={`wrap ${s.page}`}>
      <p className="eyebrow">Blog</p>
      <div className={s.heading}>
        <h1>블로그</h1>
        <Link href="/blog/write" className="button">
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
      <p className={s.intro}>AI 도구와 업무 환경을 비교하며 발견한 차이를 기록합니다.</p>
      <section aria-labelledby="recent">
        <div className={s.sub}>
          <h2 id="recent">최근 글</h2>
          <a className="textLink" href={blog} target="_blank" rel="noreferrer">
            네이버 블로그 전체 보기 ↗
          </a>
        </div>
        {posts.length ? (
          <ul>
            {posts.map((p) => (
              <li key={p.href}>
                <a className={s.post} href={p.href} target="_blank" rel="noreferrer">
                  <time dateTime={p.date}>{p.date.replaceAll('-', '.')}</time>
                  <span>{p.title}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.intro}>
            글 목록을 불러오지 못했습니다. 네이버 블로그에서 전체 글을 확인해 주세요.
          </p>
        )}
      </section>
    </main>
  );
}
