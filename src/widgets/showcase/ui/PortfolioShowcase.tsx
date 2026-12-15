import Image from 'next/image';
import Link from 'next/link';

import data from '@/shared/constants/data.json';

import s from './portfolio-showcase.module.css';

const CORE_STACK = [
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Zustand',
  'TanStack Query',
  'Playwright',
  'FSD Architecture',
] as const;

export function PortfolioShowcase({ preview = false }: { preview?: boolean }) {
  const flagship = data.personal.find((p) => p.id === 'reprosnap');
  const featured = data.projects.filter((p) => p.src);
  const archive = data.projects.filter((p) => !p.src);
  const Heading = preview ? 'h2' : 'h1';
  const Container = preview ? 'section' : 'main';
  return (
    <Container className={`wrap ${s.work}`} id="work" aria-labelledby="work-title">
      <div className={s.sectionHead}>
        <Heading className={preview ? s.sectionTitle : s.title} id="work-title">
          {preview ? '대표 프로젝트' : '프로젝트'}
        </Heading>
        {preview ? (
          <Link className="textLink" href="/projects">
            전체 보기 →
          </Link>
        ) : (
          <span className={s.meta}>{data.personal.length + data.projects.length}개 작업</span>
        )}
      </div>
      {flagship && (
        <article className={s.feature}>
          <div className={s.visual} aria-hidden="true">
            <div className={s.browser}>
              <div className={s.bar}>
                <i />
                <i />
                <i /> <b>ReproSnap</b>
              </div>
              <div className={s.report}>
                <small>예시 기록</small>
                <strong>버그 재현 보고서</strong>
                <p>
                  <b>01</b> ‘저장’ 버튼 클릭
                </p>
                <p>
                  <b>02</b> <code>POST /save</code> <em>500</em>
                </p>
                <p>
                  <b>03</b> <code>replay.spec.ts</code>
                </p>
              </div>
            </div>
          </div>
          <div className={s.featureText}>
            <p className="eyebrow">Chrome Extension</p>
            <h2 className={s.featureTitle}>ReproSnap</h2>
            <p className={s.body}>
              {preview
                ? '오류가 나기 전의 클릭 순서와 네트워크 기록을 모아 버그 보고서와 Playwright 테스트 코드로 내보내는 확장 프로그램입니다.'
                : flagship.customDescription}
            </p>
            {!preview && (
              <ul className={s.tags}>
                {flagship.techStack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            <div className={s.links}>
              <a className="textLink" href={flagship.liveUrl} target="_blank" rel="noreferrer">
                Chrome 웹 스토어 ↗
              </a>
              <a className="textLink" href={flagship.githubUrl} target="_blank" rel="noreferrer">
                소스 코드 ↗
              </a>
            </div>
          </div>
        </article>
      )}
      <div className={s.grid}>
        {featured.map((p) => (
          <article key={p.id} className={s.project}>
            <Link href={`/projects/${p.id}`}>
              <div className={s.thumb}>
                <Image src={p.src!} fill sizes="(max-width:760px) 90vw, 530px" alt="" />
              </div>
              <p className={s.meta}>팀 프로젝트 · {p.period}</p>
              <h3>
                {p.title} <span aria-hidden="true">→</span>
              </h3>
            </Link>
            {!preview && (
              <>
                <p className={s.body}>{p.fullDescription}</p>
                <ul className={s.tags}>
                  {p.techStack.slice(0, 5).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={s.links}>
                  <Link className="textLink" href={`/projects/${p.id}`}>
                    상세 보기 →
                  </Link>
                  {p.deployUrl && (
                    <a className="textLink" target="_blank" rel="noreferrer" href={p.deployUrl}>
                      서비스 ↗
                    </a>
                  )}
                  {p.githubUrl && (
                    <a className="textLink" target="_blank" rel="noreferrer" href={p.githubUrl}>
                      GitHub ↗
                    </a>
                  )}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
      {preview ? (
        <div className={s.invite}>
          <h2 className={s.sectionTitle}>함께 이야기해요.</h2>
          <Link className="button" href="/contact">
            연락하기 →
          </Link>
        </div>
      ) : (
        <>
          <section className={s.block}>
            <h2 className={s.sectionTitle}>다른 프로젝트</h2>
            {archive.map((p) => (
              <details key={p.id} className={s.detail}>
                <summary>{p.title}</summary>
                <p className={s.meta}>
                  {p.customCreatedAt} {p.customUpdatedAt && '– ' + p.customUpdatedAt}
                </p>
                <p className={s.body}>{p.customDescription}</p>
                <ul className={s.tags}>
                  {p.techStack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </details>
            ))}
          </section>
          <section className={s.grid}>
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
                rel="noreferrer"
              >
                perplexityai/perplexity-node · PR #22 ↗
              </a>
              <p className={s.body}>
                스트리밍 응답 예제의 오류를 TypeScript 타입 정의와 대조해 실제 데이터 경로로
                수정했습니다.
              </p>
            </div>
          </section>
        </>
      )}
    </Container>
  );
}
