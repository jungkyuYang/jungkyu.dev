import Link from 'next/link';

import { HeroCharacter } from '@/features/hero-character';
import { SiteHeader } from '@/widgets/layout/ui/SiteHeader';

import s from './home-hero.module.css';

export function HomeHero() {
  return (
    <div className={s.shell} id="top">
      <a className={s.skipLink} href="#hero-actions">
        주요 메뉴로 바로가기
      </a>
      <HeroCharacter
        className={s.heroStage}
        topBar={<SiteHeader variant="hero" />}
        headline={
          <div className={s.clayTextGroup}>
            <span className={s.clayTag}>
              <span className={s.clayTagDot} aria-hidden="true" />
              Frontend Engineer
            </span>
            <h1 className={s.clayHeadline}>
              프론트엔드 개발자
              <br />
              <span className={s.clayHeadlineAccent}>양정규</span>입니다.
            </h1>
          </div>
        }
        actions={
          <div className={s.heroActionBlock} id="hero-actions">
            <p className={s.claySpeechCard}>
              브라우저 오류를 재현하는 ReproSnap을 만들고, 유지보수 가능한 UI 아키텍처를 설계합니다.
            </p>
            <div className={s.heroCtaRow}>
              <Link className={s.clayPillPrimary} href="/projects">
                Projects 보기 →
              </Link>
              <Link className={s.clayPillCobalt} href="/contact">
                Contact
              </Link>
            </div>
          </div>
        }
      />
    </div>
  );
}
