'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { FiArrowRight } from 'react-icons/fi';

import s from './portfolio-spotlight.module.css';

export type SpotlightItem = {
  id: string;
  title: string;
  category: string;
  badge: string;
  headline: string;
  problem: string;
  contribution: string;
  result: string;
  stack: string[];
  imageSrc?: string;
  imageAlt?: string;
  useChart?: boolean;
  deployUrl?: string | null;
  deployLabel?: string;
  githubUrl?: string | null;
};

const RAIL_SECTIONS = [
  { id: 'work', num: '01', label: '핵심 성과' },
  { id: 'lab', num: '02', label: '인터랙션 검증' },
  { id: 'studio', num: '03', label: '도구·서비스' },
  { id: 'writing', num: '04', label: '글·연락' },
] as const;

export function PortfolioSpotlight({
  items,
  chartSlot,
}: {
  items: SpotlightItem[];
  chartSlot?: ReactNode;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeSection, setActiveSection] = useState<string>(RAIL_SECTIONS[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const targets = RAIL_SECTIONS.map((sec) => document.getElementById(sec.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -58% 0px', threshold: [0.1, 0.4] },
    );

    targets.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActiveSection(RAIL_SECTIONS[RAIL_SECTIONS.length - 1].id);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const current = items[activeIndex] ?? items[0];
  if (!current) return null;

  return (
    <>
      <div className={s.railWrap}>
        <nav className={`wrap ${s.rail}`} aria-label="포트폴리오 섹션 이동">
          <div className={s.railSteps}>
            {RAIL_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={'#' + sec.id}
                className={s.railLink}
                aria-current={activeSection === sec.id ? 'location' : undefined}
                onClick={() => setActiveSection(sec.id)}
              >
                <span className={s.railNum} aria-hidden>
                  {sec.num}
                </span>
                {sec.label}
              </a>
            ))}
          </div>
          <p className={s.proofSummary}>
            <strong>KONDA 사고 0건</strong> · Chrome 스토어 v0.3.7 · Perplexity SDK PR #22
          </p>
        </nav>
      </div>

      <section className={`wrap ${s.spotlightBlock}`} id="work" aria-labelledby="work-title">
        <div className={s.headRow}>
          <div>
            <h2 className={s.sectionTitle} id="work-title">
              대표 프로젝트
            </h2>
            <p className={s.headHint}>
              항목을 클릭하거나 방향키(↑↓)로 이동하면 문제·기여·결과를 한 화면에서 비교할 수
              있습니다.
            </p>
          </div>
          <Link
            className="button secondary compact"
            href="/projects"
            aria-label="프로젝트 전체 보기"
          >
            전체 보기 <FiArrowRight aria-hidden size={17} />
          </Link>
        </div>

        <div className={s.split}>
          <div className={s.list} role="tablist" aria-label="대표 프로젝트 4선">
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  id={`spotlight-tab-${item.id}`}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="spotlight-panel"
                  tabIndex={active ? 0 : -1}
                  className={`${s.item} ${active ? s.itemActive : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                      e.preventDefault();
                      const next = (idx + 1) % items.length;
                      setActiveIndex(next);
                      tabRefs.current[next]?.focus();
                    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const prev = (idx - 1 + items.length) % items.length;
                      setActiveIndex(prev);
                      tabRefs.current[prev]?.focus();
                    } else if (e.key === 'Home') {
                      e.preventDefault();
                      setActiveIndex(0);
                      tabRefs.current[0]?.focus();
                    } else if (e.key === 'End') {
                      e.preventDefault();
                      const last = items.length - 1;
                      setActiveIndex(last);
                      tabRefs.current[last]?.focus();
                    }
                  }}
                >
                  <div className={s.itemTop}>
                    <span className={s.itemTitle}>{item.title}</span>
                    <span className={s.itemBadge}>{item.badge}</span>
                  </div>
                  <p className={s.itemOutcome}>{item.headline}</p>
                  <p className={s.itemMeta}>{item.category}</p>
                </button>
              );
            })}
          </div>

          <article
            id="spotlight-panel"
            role="tabpanel"
            aria-labelledby={`spotlight-tab-${current.id}`}
            className={s.panel}
          >
            {current.useChart ? (
              <div className={s.chartWrap}>{chartSlot}</div>
            ) : current.imageSrc ? (
              <div className={s.mediaWrap}>
                <Image
                  src={current.imageSrc}
                  fill
                  priority={activeIndex === 0}
                  sizes="(max-width: 900px) 90vw, 560px"
                  alt={current.imageAlt || current.title}
                />
              </div>
            ) : null}

            <p className={s.panelKicker}>{current.category}</p>
            <h3 className={s.panelTitle}>{current.title}</h3>
            <p className={s.panelHeadline}>{current.headline}</p>

            <div className={s.pcr}>
              <div className={s.pcrRow}>
                <span className={s.pcrLabel}>문제</span>
                {current.problem}
              </div>
              <div className={s.pcrRow}>
                <span className={s.pcrLabel}>기여</span>
                {current.contribution}
              </div>
              <div className={s.pcrRow}>
                <span className={s.pcrLabel}>결과</span>
                {current.result}
              </div>
            </div>

            <ul className={s.tags}>
              {current.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className={s.panelLinks}>
              <Link
                className="button compact"
                href={'/projects/' + current.id}
                aria-label={current.title + ' 상세 보기'}
              >
                상세 보기 <FiArrowRight aria-hidden size={17} />
              </Link>
              {current.deployUrl && (
                <a
                  className="textLink"
                  href={current.deployUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {current.deployLabel || '서비스'} ↗
                </a>
              )}
              {current.githubUrl && (
                <a
                  className="textLink"
                  href={current.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
