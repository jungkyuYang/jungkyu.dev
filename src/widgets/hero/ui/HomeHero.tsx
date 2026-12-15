import Link from 'next/link';

import { FiArrowRight, FiMail } from 'react-icons/fi';

import { HeroCharacter } from '@/features/hero-character';
import { SiteHeader } from '@/widgets/layout/ui/SiteHeader';

import s from './home-hero.module.css';

export function HomeHero() {
  return (
    <>
      <a className="skipToContent" href="#work">
        대표 작업으로 바로가기
      </a>
      <HeroCharacter
        topBar={<SiteHeader variant="hero" />}
        headline={
          <>
            <p className="eyebrow">Frontend Developer</p>
            <h1 className={s.title}>
              프론트엔드 개발자
              <br />
              <strong>양정규</strong>입니다<span>.</span>
            </h1>
            <p className={s.desc}>
              브라우저 오류를 재현하는 도구를 만들고,
              <br />
              복잡한 화면을 사용하기 쉽게 설계합니다.
            </p>
          </>
        }
        actions={
          <div className={s.actions}>
            <Link href="/projects" className="button">
              프로젝트 보기 <FiArrowRight aria-hidden size={19} />
            </Link>
            <Link href="/contact" className="button secondary">
              <FiMail aria-hidden size={17} /> 연락하기
            </Link>
          </div>
        }
      />
    </>
  );
}
