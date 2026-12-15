import React from 'react';

import UserSearch from '@/shared/ui/search-input';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';

export const runtime = 'nodejs';

export default async function SearchPage(props) {
  const searchParams = await props.searchParams;
  const { customUsername } = searchParams;
  const username = customUsername || process.env.GITHUB_USERNAME;

  return (
    <div className={s.wrapper}>
      <div className={s.inner}>
        <section className={s.pageBanner} aria-labelledby="search-page-title">
          <span className={s.bannerTag}>GitHub Portfolio Viewer</span>
          <h1 className={s.bannerTitle} id="search-page-title">
            GitHub 조회
          </h1>
          <p className={s.bannerDesc}>
            GitHub 사용자명을 입력하면 해당 계정의 공개 활동과 프로젝트를 포트폴리오 레이아웃으로
            미리 볼 수 있습니다.
          </p>
        </section>

        <section className={s.infoBox}>
          <div className="flex flex-col items-center py-6">
            <UserSearch user={username} />
          </div>
        </section>
      </div>
    </div>
  );
}
