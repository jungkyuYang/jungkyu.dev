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

export function PortfolioShowcase() {
  const flagship = data.personal.find((p) => p.id === 'reprosnap') ?? data.personal[0];
  const featuredProjects = data.projects.filter((p) => Boolean(p.src));
  const archiveProjects = data.projects.filter((p) => !p.src);

  return (
    <div className={s.wrapper}>
      <div className={s.inner}>
        <section className={s.pageBanner} aria-labelledby="projects-page-title">
          <span className={s.bannerTag}>Selected Work · 2023 – 2026</span>
          <h1 className={s.bannerTitle} id="projects-page-title">
            Projects
          </h1>
          <p className={s.bannerDesc}>
            실제 문제를 해결한 Chrome 웹 스토어 출시작부터 팀 협업 프로젝트, 오픈소스 기여까지
            검증된 작업물을 정리했습니다.
          </p>
        </section>

        <main>
          <section className={s.section} id="work" aria-labelledby="work-heading">
            <div className={s.sectionHeader}>
              <h2 className={s.sectionTitle} id="work-heading">
                대표 프로젝트
              </h2>
              <span className={s.sectionMeta}>
                총 {data.personal.length + data.projects.length}개 프로젝트
              </span>
            </div>

            {flagship && (
              <article className={s.flagship}>
                <div>
                  <span className={s.flagshipBadge}>
                    <span className={s.flagshipBadgeDot} aria-hidden="true" />
                    Chrome Web Store 공식 출시 · 2026.12
                  </span>
                  <h3 className={s.flagshipTitle}>ReproSnap</h3>
                  <p className={s.flagshipDesc}>{flagship.customDescription}</p>
                  <div className={s.tagRow}>
                    {flagship.techStack.map((tech) => (
                      <span className={s.tag} key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className={s.actionRow}>
                    <a
                      className={s.clayPrimary}
                      href={flagship.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chrome 웹 스토어 ↗
                    </a>
                    <a
                      className={s.claySecondary}
                      href={flagship.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      소스 코드 ↗
                    </a>
                  </div>
                </div>

                <div className={s.flowCard} aria-label="ReproSnap 동작 흐름">
                  <span className={s.flowLabel}>How It Works</span>
                  <ol className={s.flowList}>
                    <li className={s.flowItem}>
                      <span className={s.flowStep}>01</span>
                      <span>클릭 인과 체인·네트워크·콘솔 오류 로컬 캡처</span>
                    </li>
                    <li className={s.flowItem}>
                      <span className={s.flowStep}>02</span>
                      <span>토큰·이메일·개인정보 자동 마스킹 처리</span>
                    </li>
                    <li className={s.flowItem}>
                      <span className={s.flowStep}>03</span>
                      <span>Playwright .spec.ts 및 AI 디버깅 컨텍스트 내보내기</span>
                    </li>
                  </ol>
                </div>
              </article>
            )}

            <div className={s.projectGrid}>
              {featuredProjects.map((project) => (
                <article className={s.projectCard} key={project.id}>
                  {project.src && (
                    <div className={s.thumbWrap}>
                      <Image
                        className={s.thumbImg}
                        src={project.src}
                        alt={project.alt || project.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 50vw"
                      />
                    </div>
                  )}
                  <div className={s.cardBody}>
                    <span className={s.cardMeta}>팀 프로젝트 · {project.period}</span>
                    <h3 className={s.cardTitle}>{project.title}</h3>
                    <p className={s.cardDesc}>{project.fullDescription || project.description}</p>
                    <div className={s.tagRow}>
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span className={s.tag} key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className={s.cardLinks}>
                      <Link href={`/projects/${project.id}`}>PDF 상세 보기 →</Link>
                      {project.deployUrl && (
                        <a href={project.deployUrl} target="_blank" rel="noreferrer">
                          Live ↗
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noreferrer">
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {archiveProjects.length > 0 && (
            <section className={s.archiveSection} aria-labelledby="archive-heading">
              <div className={s.sectionHeader}>
                <h2 className={s.sectionTitle} id="archive-heading">
                  추가 구현 아카이브
                </h2>
                <span className={s.sectionMeta}>프론트엔드 패턴·아키텍처 실습</span>
              </div>
              <div className={s.archiveGrid}>
                {archiveProjects.map((project) => (
                  <article className={s.archiveCard} key={project.id}>
                    <span className={s.cardMeta}>
                      {project.customCreatedAt
                        ? `${project.customCreatedAt}${project.customUpdatedAt ? ` – ${project.customUpdatedAt}` : ''}`
                        : 'Frontend Archive'}
                    </span>
                    <h3 className={s.archiveTitle}>{project.title}</h3>
                    <p className={s.archiveDesc}>{project.customDescription}</p>
                    <div className={s.tagRow}>
                      {project.techStack.map((tech) => (
                        <span className={s.tag} key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section className={s.infoGrid} aria-label="핵심 기술 및 오픈소스">
            <div className={s.infoBox}>
              <h2 className={s.infoTitle}>Core Tech Stack</h2>
              <ul className={s.stackList}>
                {CORE_STACK.map((tech) => (
                  <li className={s.stackChip} key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className={s.infoBox}>
              <h2 className={s.infoTitle}>Open Source</h2>
              <a
                className={s.ossLink}
                href="https://github.com/perplexityai/perplexity-node/pull/22"
                target="_blank"
                rel="noreferrer"
              >
                perplexityai/perplexity-node · PR #22 머지 ↗
              </a>
              <p className={s.ossDesc}>
                스트리밍 응답 예제 오류를 TypeScript 타입 정의 기준으로 추적해 실제 데이터 경로로
                수정하고 공식 저장소에 반영했습니다.
              </p>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
