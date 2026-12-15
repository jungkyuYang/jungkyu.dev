import Link from 'next/link';

import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';
export default function NotFound() {
  return (
    <main id="main-content" className={'wrap ' + s.page}>
      <p className="eyebrow">404</p>
      <h1 className={s.title}>페이지를 찾을 수 없습니다</h1>
      <p className={s.body}>주소를 확인하거나 아래에서 다시 시작해 주세요.</p>
      <div className={s.actions}>
        <Link href="/" className="button">
          홈으로
        </Link>
        <Link href="/projects" className="button secondary">
          프로젝트 전체 보기
        </Link>
      </div>
    </main>
  );
}
