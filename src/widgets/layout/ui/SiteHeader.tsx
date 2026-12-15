'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import data from '@/shared/constants/data.json';
import { SeoulClock } from '@/widgets/hero/ui/SeoulClock';

import s from './site-header.module.css';

export interface SiteHeaderProps {
  variant?: 'hero' | 'surface';
}

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
] as const;

export function SiteHeader({ variant = 'surface' }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHero = variant === 'hero';

  return (
    <header className={`${s.header} ${isHero ? s.headerHero : s.headerSurface}`}>
      <div className={s.inner}>
        <Link className={s.brand} href="/">
          <span className={s.brandMark} aria-hidden="true">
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

        <div className={s.centerGroup}>
          <SeoulClock className={s.clock} />
          <nav className={s.nav} aria-label="주요 메뉴">
            {NAV_ITEMS.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname?.startsWith(item.href);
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
        </div>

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
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/search">GitHub 조회</Link>
        <Link className={s.footerRight} href="/">
          Home ↑
        </Link>
      </div>
    </footer>
  );
}
