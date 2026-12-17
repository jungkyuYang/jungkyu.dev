import React from 'react';

import UserSearch from '@/shared/ui/search-input';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';

export const runtime = 'nodejs';

export const metadata = { title: 'GitHub 조회', robots: { index: false } };

interface SearchPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SearchPage(props: SearchPageProps) {
  const searchParams = await props.searchParams;
  const { customUsername } = searchParams;

  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <p className="eyebrow">GitHub</p>
      <h1 className={s.title}>GitHub 조회</h1>
      <p className={s.body}>GitHub 사용자 이름으로 공개 활동과 프로젝트를 조회할 수 있습니다.</p>
      <UserSearch user={typeof customUsername === 'string' ? customUsername : ''} />
    </main>
  );
}
