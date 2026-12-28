import { Suspense } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { FiArrowRight, FiArrowUpRight, FiMail } from 'react-icons/fi';

import { loadPosts } from '@/shared/api/blogPosts';
import { allWork, archive, careerSpotlight, groups, selectedWork } from '@/shared/constants/work';

import { ArchiveEntry } from './ArchiveEntry';
import s from './portfolio-showcase.module.css';
import ps from './portfolio-spotlight.module.css';
import { PortfolioSpotlight, type SpotlightItem } from './PortfolioSpotlight';
import { ProjectLab } from './ProjectLab';

const CORE_STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'Zustand',
  'TanStack Query',
  'Vitest',
  'Playwright',
  'FSD Architecture',
] as const;

export function PortfolioShowcase({ preview = false }: { preview?: boolean }) {
  const [flagship, ...featured] = selectedWork;
  const [konda, challenz] = careerSpotlight;

  if (preview) {
    const badges: Record<string, string> = {
      'konda-kiosk': '실무 · 사고 0건',
      reprosnap: 'CWS v0.3.7',
      'challenz-on': '실무 · 전환율 +20%',
      'toy-project3-team1': '사용성 3위',
    };
    const spotlightItems: SpotlightItem[] = [
      ...(konda
        ? [
            {
              id: konda.id,
              title: konda.title,
              category: konda.status,
              badge: badges[konda.id] || '실무',
              headline: konda.headline ?? '',
              problem: konda.problem,
              contribution: konda.solution,
              result: konda.result ?? '',
              stack: (konda.stack ?? []).slice(0, 5),
              deployUrl: konda.url,
              deployLabel: '포트폴리오 PDF',
            },
          ]
        : []),
      ...(flagship
        ? [
            {
              id: flagship.id,
              title: flagship.title,
              category: flagship.category,
              badge: badges[flagship.id] || '대표',
              headline: flagship.headline,
              problem: flagship.problem,
              contribution: flagship.contribution,
              result: flagship.result,
              stack: flagship.techStack.slice(0, 5),
              imageSrc: flagship.src,
              imageAlt: flagship.alt || flagship.title,
              deployUrl: flagship.deployUrl,
              deployLabel: 'Chrome 웹 스토어',
              githubUrl: flagship.githubUrl,
            },
          ]
        : []),
      ...(challenz
        ? [
            {
              id: challenz.id,
              title: challenz.title,
              category: challenz.status,
              badge: badges[challenz.id] || '실무',
              headline: challenz.headline ?? '',
              problem: challenz.problem,
              contribution: challenz.solution,
              result: challenz.result ?? '',
              stack: (challenz.stack ?? []).slice(0, 5),
              deployUrl: challenz.url,
              deployLabel: '포트폴리오 PDF',
            },
          ]
        : []),
      ...featured.slice(0, 1).map((item) => ({
        id: item.id,
        title: item.title,
        category: `팀 프로젝트 · ${item.role}`,
        badge: badges[item.id] || '팀 프로젝트',
        headline: item.headline,
        problem: item.problem,
        contribution: item.contribution,
        result: item.result,
        stack: item.techStack.slice(0, 5),
        imageSrc: item.src,
        imageAlt: item.alt || item.title,
        deployUrl: item.deployUrl,
        deployLabel: '서비스',
        githubUrl: item.githubUrl,
      })),
    ];

    const previewGroups = [
      {
        group: '도구와 라이브 서비스',
        items: groups.flatMap((g) => g.items).slice(0, 3),
        anchor: 'studio',
      },
    ];

    return (
      <>
        <PortfolioSpotlight items={spotlightItems} />
        <div className={`wrap ${s.work}`}>
          <div id="lab" className={ps.anchorSection}>
            <ProjectLab project="shortus" />
          </div>
          {previewGroups.map(({ group, items, anchor }) => (
            <section key={group} className={`${s.block} ${ps.anchorSection}`} id={anchor}>
              <div className={s.sectionHead}>
                <h2 className={s.sectionTitle}>{group}</h2>
                <Link className="button secondary compact" href={'/projects#' + groups[0].anchor}>
                  전체 보기 <FiArrowRight aria-hidden size={17} />
                </Link>
              </div>
              {items.map((p) => (
                <article className={s.studioRow} id={'entry-' + p.id} key={p.id}>
                  <div>
                    {p.screen && (
                      <Image
                        className={s.capture}
                        src={p.screen.src}
                        width={p.screen.width}
                        height={p.screen.height}
                        sizes="(max-width:800px) 90vw, 320px"
                        alt=""
                      />
                    )}
                    <p className={s.kicker}>{p.status}</p>
                    <h3>{p.title}</h3>
                  </div>
                  <div>
                    {p.headline && <p className={s.outcome}>{p.headline}</p>}
                    <p className={s.body}>{p.summary}</p>
                  </div>
                  <DetailsLink project={p} />
                </article>
              ))}
            </section>
          ))}
          <section className={s.grid} aria-label="기술 스택과 오픈소스 기여">
            <div>
              <h2 className={s.sectionTitle}>기술 스택</h2>
              <ul className={s.tags}>
                {CORE_STACK.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={s.sectionTitle}>오픈소스 기여</h2>
              <a
                className="textLink"
                href="https://github.com/perplexityai/perplexity-node/pull/22"
                target="_blank"
                rel="noopener noreferrer"
              >
                perplexityai/perplexity-node · PR #22 병합 ↗
              </a>
              <p className={s.body}>
                TypeScript 타입 정의를 역추적해 공식 SDK 스트리밍 응답 예제의 경로 오류를 수정했고,
                2026년 2월 공식 저장소에 병합됐습니다.
              </p>
            </div>
          </section>
          <div id="writing" className={ps.anchorSection}>
            <Suspense fallback={null}>
              <LatestWriting />
            </Suspense>
            <div className={s.invite}>
              <h2 className={s.sectionTitle}>함께 이야기해요.</h2>
              <Link className="button" href="/contact">
                <FiMail aria-hidden size={18} /> 연락하기
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <main className={`wrap ${s.work}`} id="main-content" aria-labelledby="work-title">
      <p className="eyebrow">Projects</p>
      <div className={s.sectionHead} id="work">
        <h1 className={s.title} id="work-title">
          프로젝트
        </h1>
        <span className={s.meta}>{allWork.length}개 작업</span>
      </div>

      <nav className={s.jump} aria-label="프로젝트 섹션">
        <a href="#selected">
          핵심 성과 <b>{selectedWork.length + careerSpotlight.length}</b>
        </a>
        {groups.map(({ group, items, anchor }) => (
          <a key={group} href={'#' + anchor}>
            {group} <b>{items.length}</b>
          </a>
        ))}
        <a href="#archive">
          다른 작업 <b>{archive.length}</b>
        </a>
        <a href="#open-source">기술과 오픈소스 ↓</a>
      </nav>
      <section className={s.block} id="selected">
        <div className={s.sectionHead}>
          <h2 className={s.sectionTitle}>실무 핵심 성과</h2>
        </div>
        {careerSpotlight.map((p) => (
          <article className={s.studioRow} id={'entry-' + p.id} key={p.id}>
            <div>
              <p className={s.kicker}>{p.status}</p>
              <h3>{p.title}</h3>
            </div>
            <div>
              {p.headline && <p className={s.outcome}>{p.headline}</p>}
              <p className={s.body}>{p.summary}</p>
            </div>
            <DetailsLink project={p} />
          </article>
        ))}
      </section>
      {flagship && (
        <article className={s.feature}>
          <div className={s.visual}>
            <Image
              src={flagship.src}
              fill
              sizes="(max-width:760px) 89vw, 540px"
              alt={flagship.alt || flagship.title}
              priority
            />
          </div>
          <div className={s.featureText}>
            <p className={s.kicker}>{flagship.category}</p>
            <h2 className={s.featureTitle}>{flagship.title}</h2>
            <p className={s.outcome}>{flagship.headline}</p>
            <p className={s.body}>{flagship.summary}</p>
            <CommitDate id={flagship.id} />
            <ul className={s.tags}>
              {flagship.techStack.slice(0, 3).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className={s.links}>
              <DetailsLink project={flagship} />
              <a
                className="textLink"
                href={flagship.deployUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chrome 웹 스토어 ↗
              </a>
              <a
                className="textLink"
                href={flagship.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </article>
      )}
      <div className={s.grid}>
        {featured.map((p) => (
          <article key={p.id} id={p.id} className={s.project}>
            <div>
              <div className={s.thumb}>
                <Image src={p.src} fill sizes="(max-width:760px) 90vw, 530px" alt="" />
              </div>
              <p className={s.meta}>팀 프로젝트 · {p.role}</p>
              <h2>{p.title}</h2>
              <p className={s.outcome}>{p.headline}</p>
            </div>
            <p className={s.body}>{p.summary}</p>
            <p className={s.meta}>{p.period}</p>
            <ul className={s.tags}>
              {p.techStack.slice(0, 3).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className={s.links}>
              <DetailsLink project={p} />
              {p.deployUrl && (
                <a
                  className="textLink"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={p.deployUrl}
                >
                  서비스 ↗
                </a>
              )}
              {p.githubUrl && (
                <a
                  className="textLink"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={p.githubUrl}
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      {groups.map(({ group, items, anchor }) => (
        <section key={group} className={s.block} id={anchor}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>{group}</h2>
          </div>
          {items.map((p) => (
            <article className={s.studioRow} id={'entry-' + p.id} key={p.id}>
              <div>
                {p.screen && (
                  <Image
                    className={s.capture}
                    src={p.screen.src}
                    width={p.screen.width}
                    height={p.screen.height}
                    sizes="(max-width:800px) 90vw, 320px"
                    alt=""
                  />
                )}
                <p className={s.kicker}>{p.status}</p>
                <h3>{p.title}</h3>
                <CommitDate id={p.id} />
              </div>
              <div>
                {p.headline && <p className={s.outcome}>{p.headline}</p>}
                <p className={s.body}>{p.summary}</p>
              </div>
              <DetailsLink project={p} />
            </article>
          ))}
        </section>
      ))}
      <section className={s.block} id="archive">
        <h2 className={s.sectionTitle}>다른 프로젝트</h2>
        {archive.map((p) => (
          <ArchiveEntry key={p.id} id={p.id}>
            <summary>
              <span>{p.title}</span>
              <small>{p.techStack[0]}</small>
            </summary>
            <p className={s.meta}>
              {p.customCreatedAt} {p.customUpdatedAt && '– ' + p.customUpdatedAt}
            </p>
            <p className={s.body}>{p.customDescription}</p>
            <ul className={s.tags}>
              {p.techStack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link
              className="button secondary compact"
              aria-label={p.title + ' 상세 보기'}
              href={'/projects/' + p.id}
            >
              상세 보기 <FiArrowRight aria-hidden size={17} />
            </Link>
          </ArchiveEntry>
        ))}
      </section>
      <section className={s.grid} id="open-source">
        <div>
          <h2 className={s.sectionTitle}>기술 스택</h2>
          <ul className={s.tags}>
            {CORE_STACK.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={s.sectionTitle}>오픈소스 기여</h2>
          <a
            className="textLink"
            href="https://github.com/perplexityai/perplexity-node/pull/22"
            target="_blank"
            rel="noopener noreferrer"
          >
            perplexityai/perplexity-node · PR #22 ↗
          </a>
          <p className={s.body}>
            TypeScript 타입 정의를 따라가며 공식 SDK의 응답 예제에서 잘못된 본문 경로를 찾았습니다.
            README 수정안은 2026년 2월 공식 저장소에 병합됐습니다.
          </p>
        </div>
      </section>
    </main>
  );
}

async function LatestWriting() {
  const { posts } = await loadPosts('velog');
  if (!posts.length) return null;
  return (
    <section className={s.writing} aria-label="최근 기술 글">
      <div>
        <p className="eyebrow">Velog</p>
        <h2 className={s.sectionTitle}>최근 기술 글</h2>
        <Link className="button secondary compact" href="/blog" aria-label="블로그 전체 보기">
          전체 보기 <FiArrowRight aria-hidden size={17} />
        </Link>
      </div>
      <ul>
        {posts.slice(0, 3).map((post) => (
          <li key={post.href}>
            <a href={post.href} target="_blank" rel="noopener noreferrer">
              <time dateTime={post.date}>{post.date.replaceAll('-', '.')}</time>
              <span>{post.title}</span>
              <FiArrowUpRight aria-hidden size={22} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DetailsLink({ project }: { project: { id: string; title: string } }) {
  return (
    <Link
      className={'button compact ' + s.detailsLink}
      href={'/projects/' + project.id}
      aria-label={project.title + ' 상세 보기'}
    >
      상세 보기 <FiArrowRight aria-hidden size={17} />
    </Link>
  );
}

const publicRepositories = new Map([
  ['reprosnap', 'reprosnap'],
  ['reproweb-agent', 'reproweb-agent'],
  ['shortus', 'shortus-product-prototype'],
]);

async function CommitDate({ id }: { id: string }) {
  const repo = publicRepositories.get(id);
  if (!repo) return null;
  try {
    const response = await fetch(
      `https://api.github.com/repos/jungkyuYang/${repo}/commits?per_page=1`,
      { next: { revalidate: 21600 }, signal: AbortSignal.timeout(3500) },
    );
    if (!response.ok) return null;
    const value = (await response.json())?.[0]?.commit?.committer?.date;
    if (typeof value !== 'string') return null;
    const date = new Date(value).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    return (
      <p className={s.meta}>
        최근 커밋 <time dateTime={date}>{date.replaceAll('-', '.')}</time>
      </p>
    );
  } catch {
    return null;
  }
}
