import Link from 'next/link';

import { HeroCharacter } from '@/features/hero-character';
import data from '@/shared/constants/data.json';

import s from './home-hero.module.css';
import { SeoulClock } from './SeoulClock';

export function HomeHero() {
  return (
    <div className={s.shell} id="top">
      <a className={s.skipLink} href="#overview">
        본문으로 바로가기
      </a>
      <HeroCharacter
        topBar={
          <header className={s.heroHeader}>
            <Link className={s.heroBrand} href="/">
              <svg width="32" height="32" viewBox="0 0 36 36" aria-hidden="true">
                <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.16)" />
                <path
                  d="M8 19v2a5 5 0 0 0 10 0V9m10 0L18 18l10 9"
                  stroke="white"
                  strokeWidth="3.5"
                  fill="none"
                  strokeLinejoin="round"
                />
              </svg>
              <span>JUNGKYU.DEV</span>
            </Link>
            <SeoulClock className={s.heroMeta} />
            <nav className={s.heroNav} aria-label="주요 메뉴">
              <Link href="/projects">Projects</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/search">Try yourself</Link>
              <a href="#overview">Overview</a>
            </nav>
            <div className={s.heroHeaderActions}>
              <a
                className={s.heroHeaderCta}
                href={data.socials.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </header>
        }
        headline={
          <div className={s.heroHeadline}>
            <p className={s.heroEyebrow}>✦ FRONTEND ENGINEER · TYPESCRIPT / NEXT.JS</p>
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
              브라우저 오류를 재현하는 ReproSnap을 만들고, 개발하며 내린 결정과 이유를 코드로
              기록합니다.
            </p>
            <div className={s.heroCtaRow}>
              <a className={s.heroPrimaryCta} href="#overview">
                포트폴리오 보기 ↓
              </a>
              <Link className={s.heroGhostCta} href="/projects">
                Projects ↗
              </Link>
            </div>
          </div>
        }
      />
    </div>
  );
}
