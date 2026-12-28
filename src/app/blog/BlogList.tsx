'use client';
import { Suspense } from 'react';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import type { Feed } from '@/shared/api/blogPosts';
import data from '@/shared/constants/data.json';

import s from './blog.module.css';

export function BlogList({ velog, naver }: { velog: Feed; naver: Feed }) {
  const feeds = { velog, naver };
  return (
    <Suspense fallback={<Posts {...feeds} source="velog" />}>
      <SelectedPosts {...feeds} />
    </Suspense>
  );
}

type Feeds = { velog: Feed; naver: Feed };
function SelectedPosts(feeds: Feeds) {
  const params = useSearchParams();
  return <Posts {...feeds} source={params?.get('source') === 'naver' ? 'naver' : 'velog'} />;
}

function Posts({ velog, naver, source }: Feeds & { source: keyof Feeds }) {
  function setSource(next: keyof Feeds) {
    if (next === source) return;
    const url = new URL(window.location.href);
    if (next === 'naver') url.searchParams.set('source', next);
    else url.searchParams.delete('source');
    window.history.pushState(null, '', url);
  }

  const tech = source === 'velog';
  const { posts, unavailable } = tech ? velog : naver;
  const [first, ...rest] = posts;
  return (
    <>
      <div className={s.heading}>
        <h1>블로그</h1>
        <Link
          href={tech ? '/blog/write' : '/blog/write?source=naver'}
          className="button secondary compact"
        >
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
      <div className={s.sub}>
        <div className={s.tabs} role="group" aria-label="글 출처">
          <button type="button" aria-pressed={tech} onClick={() => setSource('velog')}>
            기술 · Velog
          </button>
          <button type="button" aria-pressed={!tech} onClick={() => setSource('naver')}>
            도구와 일상 · 네이버
          </button>
        </div>
        <a
          className="button secondary compact"
          href={tech ? data.socials.velog + '/posts' : data.socials.blog}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tech ? 'Velog' : '네이버'} 전체 보기 ↗
        </a>
      </div>
      <section aria-label={tech ? 'Velog 기술 글' : '네이버 블로그 글'}>
        {first ? (
          <>
            <a className={s.lead} href={first.href} target="_blank" rel="noopener noreferrer">
              <div>
                <p className="eyebrow">
                  {tech ? 'Velog' : 'Naver Blog'} &nbsp; / &nbsp;{' '}
                  <time dateTime={first.date}>{first.date.replaceAll('-', '.')}</time>
                </p>
                <h2>{first.title}</h2>
                <span className="button compact">최신 글 읽기 ↗</span>
              </div>
              <svg aria-hidden="true" viewBox="0 0 220 160" fill="none">
                <circle cx="110" cy="80" r="72" fill="var(--sun)" />
                <g
                  stroke="var(--blue)"
                  strokeWidth="12"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  {tech ? (
                    <path d="m66 51-32 29 32 29m86-58 32 29-32 29M125 30l-30 100" />
                  ) : (
                    <path d="M56 112V42h41l11 14h58v56zM85 84h48" />
                  )}
                </g>
                <path
                  d="M184 15v32m-16-16h32M21 117v24M9 129h24"
                  stroke="var(--ink)"
                  strokeWidth="5"
                />
              </svg>
            </a>
            <ul>
              {rest.map((p) => (
                <li key={p.href}>
                  <a className={s.post} href={p.href} target="_blank" rel="noopener noreferrer">
                    <time dateTime={p.date}>{p.date.replaceAll('-', '.')}</time>
                    <span>{p.title}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p role="status" className={s.intro}>
            {unavailable
              ? '글 목록을 불러오지 못했습니다. 위의 전체 보기에서 원문을 확인해 주세요.'
              : '아직 공개된 글이 없습니다.'}
          </p>
        )}
      </section>
    </>
  );
}
