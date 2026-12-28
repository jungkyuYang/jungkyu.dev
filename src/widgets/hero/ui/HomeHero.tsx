import Link from 'next/link';

import { FiArrowRight, FiArrowUpRight, FiMail } from 'react-icons/fi';

import { HeroCharacter } from '@/features/hero-character';
import data from '@/shared/constants/data.json';

import s from './home-hero.module.css';

export function HomeHero() {
  return (
    <HeroCharacter
      headline={
        <>
          <p className="eyebrow">Frontend &amp; Product Engineer</p>
          <h1 className={s.title}>
            프론트엔드 개발자
            <br />
            <strong>양정규</strong>입니다<span>.</span>
          </h1>
          <p className={s.desc}>
            결제·환전 키오스크의 거래 정합성과
            <br />
            예측 가능한 프론트엔드 아키텍처를 설계합니다.
          </p>
        </>
      }
      actions={
        <div className={s.actions}>
          <a
            href={data.socials.portfolioPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            포트폴리오 PDF <FiArrowUpRight aria-hidden size={19} />
          </a>
          <Link href="/projects" className="button secondary">
            프로젝트 보기 <FiArrowRight aria-hidden size={17} />
          </Link>
          <Link href="/contact" className="button secondary">
            <FiMail aria-hidden size={17} /> 연락하기
          </Link>
        </div>
      }
    />
  );
}
