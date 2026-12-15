import Link from 'next/link';

import { HeroCharacter } from '@/features/hero-character';
import data from '@/shared/constants/data.json';

import s from './home-hero.module.css';
import { SeoulClock } from './SeoulClock';

export function HomeHero() {
  return (
    <div className={s.shell} id="top">
      <a className={s.skipLink} href="#work">
        본문으로 바로가기
      </a>
      <HeroCharacter
        topBar={
          <header className={s.heroHeader}>
            <Link className={s.heroBrand} href="/">
              <span className={s.heroBrandMark} aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 36 36">
                  <path
                    d="M8 19v2a5 5 0 0 0 10 0V9m10 0L18 18l10 9"
                    stroke="white"
                    strokeWidth="4"
                    fill="none"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>JUNGKYU.DEV</span>
            </Link>
            <div className={s.heroCenterGroup}>
              <SeoulClock className={s.heroMeta} />
              <nav className={s.heroNav} aria-label="주요 메뉴">
                <a href="#work">대표 작업</a>
                <Link href="/projects">Projects</Link>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
            <a
              className={`${s.clayPillPrimary} ${s.clayPillSmall}`}
              href={data.socials.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </header>
        }
        headline={
          <div className={s.heroHeadline}>
            <p className={s.heroEyebrow}>Frontend Engineer</p>
            <h1 className={s.heroTitle}>
              프론트엔드 개발자
              <br />
              양정규입니다.
            </h1>
          </div>
        }
        actions={
          <div className={s.heroActionBlock}>
            <p className={s.heroLead}>
              브라우저 오류를 재현하는 ReproSnap을 만들고, 유지보수 가능한 UI 아키텍처를 설계합니다.
            </p>
            <div className={s.heroCtaRow}>
              <a className={s.clayPillPrimary} href="#work">
                대표 프로젝트 보기 ↓
              </a>
              <Link className={s.clayPillCobalt} href="/contact">
                연락하기
              </Link>
            </div>
          </div>
        }
      />
    </div>
  );
}
