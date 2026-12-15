'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import data from '@/shared/constants/data.json';

import s from './site-header.module.css';

export interface SiteHeaderProps {
  variant?: 'hero' | 'surface';
}

const NAV_ITEMS = [
  { label: '홈', href: '/' },
  { label: '프로젝트', href: '/projects' },
  { label: '블로그', href: '/blog' },
  { label: '연락처', href: '/contact' },
] as const;

export function SiteHeader({ variant = 'surface' }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHero = variant === 'hero';

  return (
    <header className={`${s.header} ${isHero ? s.headerHero : s.headerSurface}`}>
      <div className={s.inner}>
        <Link className={s.brand} href="/" aria-label="jungkyu.dev 홈">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <path
              d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2m0-21.2L5.4 26.6"
              stroke="var(--blue)"
              strokeWidth="5"
            />
          </svg>
          jungkyu.dev
        </Link>

        <nav className={s.nav} aria-label="주요 메뉴">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname?.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={active ? `${s.navLink} ${s.navLinkActive}` : s.navLink}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a className={s.githubPill} href={data.socials.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.footerInner}>
        <a href={`mailto:${data.email}`}>{data.email} ↗</a>
        <a href={data.socials.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href={data.socials.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <Link href="/projects">프로젝트</Link>
        <Link href="/blog">블로그</Link>
        <Link href="/contact">연락처</Link>
        <Link href="/search">GitHub 조회</Link>
        <Link className={s.footerRight} href="/">
          홈으로
        </Link>
      </div>
    </footer>
  );
}
