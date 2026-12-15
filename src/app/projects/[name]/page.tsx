import { Suspense } from 'react';

import Link from 'next/link';
import { notFound } from 'next/navigation';

import data from '@/shared/constants/data.json';
import { allWork, selectedWork, studioWork } from '@/shared/constants/work';
import * as PdfPreviewLayout from '@/widgets/pdf-preview/ui/PdfPreviewLayouts';
import { PdfPreviewWidget } from '@/widgets/pdf-preview/ui/PdfPreviewWidget';
import { FirstDayChart } from '@/widgets/showcase/ui/FirstDayChart';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';
import { ProjectImage } from '@/widgets/showcase/ui/ProjectImage';
import { ProjectLab } from '@/widgets/showcase/ui/ProjectLab';

import { pageMetadata } from '../../siteMetadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return allWork.map(({ id }) => ({ name: id }));
}
type Props = { params: Promise<{ name: string }> };

export async function generateMetadata({ params }: Props) {
  const { name } = await params;
  const item = allWork.find((p) => p.id === name);
  if (!item) notFound();
  return pageMetadata(
    item.title,
    'summary' in item ? item.summary : item.customDescription,
    '/projects/' + item.id,
    'src' in item ? item.src || undefined : 'screen' in item ? item.screen?.src : undefined,
  );
}

const sources = [
  {
    id: 'reprosnap',
    label: '테스트한 코드 · c116589',
    url: 'https://github.com/jungkyuYang/reprosnap/commit/c116589c1807c22276951a45737e4a486d785fe0',
  },
  {
    id: 'reproweb-agent',
    label: '테스트한 코드 · 5bd2cdf',
    url: 'https://github.com/jungkyuYang/reproweb-agent/commit/5bd2cdfea05918688a2fb24d07fabca4795e06e4',
  },
  {
    id: 'trends-behind',
    label: '현재 공개 RSS 보기',
    url: 'https://rss.blog.naver.com/didwjd8590.xml',
  },
];

function ProjectSource({ id }: { id: string }) {
  const source = sources.find((entry) => entry.id === id);
  if (!source) return null;
  return (
    <div className={s.actions}>
      <a className="button secondary compact" href={source.url} target="_blank" rel="noreferrer">
        {source.label} ↗
      </a>
    </div>
  );
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  const position = allWork.findIndex((p) => p.id === name);
  if (position < 0) notFound();
  const next = allWork[(position + 1) % allWork.length];
  const navigation = (
    <nav className={s.next} aria-label="프로젝트 이동">
      <Link className="button secondary compact" href="/projects">
        ← 전체 프로젝트
      </Link>
      <span className={s.meta}>
        {position + 1} / {allWork.length}
      </span>
      <Link href={'/projects/' + next.id} className="button compact">
        {position + 1 === allWork.length ? '첫 작업' : '다음 작업'} · {next.title} →
      </Link>
    </nav>
  );
  const item = studioWork.find((p) => p.id === name);
  if (item) {
    return (
      <main id="main-content" className={'wrap ' + s.page}>
        <Link className="button secondary compact" href={'/projects#entry-' + name}>
          ← 프로젝트 목록
        </Link>
        <article className={s.studioCase}>
          <p className={s.kicker}>
            {item.group} · {item.status}
          </p>
          <h1 className={s.title}>{item.title}</h1>
          <p className={s.body}>{item.summary}</p>
          {item.stack && (
            <ul className={s.tags}>
              {item.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          {item.screen && (
            <figure className={s.evidence}>
              <ProjectImage {...item.screen} sizes="(max-width:960px) 91vw,850px" priority />
              <figcaption className={s.meta}>
                2026.12.15 공개 {name === 'shortus' ? '프로토타입 비교' : '화면'} · 눌러서 확대
              </figcaption>
            </figure>
          )}
          {item.result && (
            <section className={s.impact}>
              <div>
                <p className={s.kicker}>
                  {name === 'shortus'
                    ? '프로토타입 실측'
                    : name === 'softkey'
                      ? '공개 데모'
                      : [
                            'career-manager',
                            'content-check',
                            'product-hub',
                            'market-dashboard',
                          ].includes(name)
                        ? '내부 검증'
                        : name === 'fan-journal'
                          ? '브라우저 실측'
                          : name === 'reproweb-agent'
                            ? '테스트 결과'
                            : '운영 기록'}{' '}
                  · {item.verified?.replaceAll('-', '.')} 기준
                </p>
                <h2>{item.headline}</h2>
                <p className={s.body}>{item.result}</p>
                <ProjectSource id={name} />
              </div>
              {name === 'shorts-studio' && <FirstDayChart />}
            </section>
          )}
          {item.url && (
            <a className="button compact" href={item.url} target="_blank" rel="noreferrer">
              사이트 보기 ↗
            </a>
          )}
          {name === 'shortus' && (
            <a
              className="button secondary compact"
              href={item.url + 'occlusion-demo/wait.html'}
              target="_blank"
              rel="noreferrer"
            >
              원본 비교 시연 ↗
            </a>
          )}
          {(name === 'shortus' || name === 'softkey') && <ProjectLab project={name} />}
          <ol aria-label="사용 흐름">
            {item.steps.map((step, i) => (
              <li key={step}>
                <b>0{i + 1}</b>
                {step}
              </li>
            ))}
          </ol>
          <h2>{item.result ? '해결하려던 문제' : '어떤 불편이 있었나요?'}</h2>
          <p className={s.body}>{item.problem}</p>
          <h2>{item.result ? '내가 설계한 방식' : '어떻게 구현했나요?'}</h2>
          <p className={s.body}>{item.solution}</p>
        </article>
        {navigation}
      </main>
    );
  }
  const current = selectedWork.findIndex((p) => p.id === name);
  const project = selectedWork[current];
  const repro = name === 'reprosnap';
  if (!project) {
    const other = data.projects.find((p) => p.id === name);
    if (!other) notFound();
    return (
      <main id="main-content" className={`wrap ${s.page}`}>
        <Link className="button secondary compact" href={'/projects#work-' + other.id}>
          ← 다른 프로젝트
        </Link>
        <h1 className={s.title}>{other.title}</h1>
        <p className={s.meta}>
          {other.customCreatedAt} {other.customUpdatedAt && '– ' + other.customUpdatedAt}
        </p>
        <p className={s.body}>{other.customDescription}</p>
        <ul className={s.tags}>
          {other.techStack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {navigation}
      </main>
    );
  }
  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <Link
        className="button secondary compact"
        href={repro ? '/projects#selected' : '/projects#' + name}
      >
        ← 프로젝트 목록
      </Link>
      <div className={s.case}>
        <div>
          <p className={s.kicker}>{project.category}</p>
          <h1 className={s.title}>{project.title}</h1>
          <p className={s.body}>{project.summary}</p>
          <p className={s.outcome}>{project.role}</p>
          <p className={s.meta}>
            {repro ? '개발 시작 · ' : ''}
            {project.period}
          </p>
          <div className={s.actions}>
            {project.deployUrl && (
              <a className="button" href={project.deployUrl} target="_blank" rel="noreferrer">
                {repro ? 'Chrome 웹 스토어' : '서비스 보기'} ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                className="button secondary"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                소스 코드 ↗
              </a>
            )}
          </div>
        </div>
        <ProjectImage
          src={project.src}
          width={1280}
          height={repro ? 800 : 720}
          alt={project.alt || project.title}
          sizes="(max-width:760px) 89vw,540px"
          priority
        />
      </div>
      <section className={s.contribution} aria-label="프로젝트 기여와 성과">
        <div>
          <h2>{repro ? '출시와 검증' : '팀 성과'}</h2>
          <p>{project.result}</p>
          <ProjectSource id={name} />
        </div>
        <div>
          <h2>해결하려던 문제</h2>
          <p>{project.problem}</p>
        </div>
        <div>
          <h2>내가 맡은 일</h2>
          <p>{project.contribution}</p>
        </div>
      </section>
      {repro ? (
        <section>
          <h2 className={s.sectionTitle}>오류를 재현하는 과정</h2>
          <ol className={s.steps}>
            {[
              [
                '발생 순서 기록',
                '오류 직전의 클릭 순서와 실패한 네트워크 요청, 콘솔 오류를 브라우저 안에 기록합니다.',
              ],
              [
                '민감 정보 가리기',
                '보고서를 공유하기 전에 이메일과 토큰 등 민감한 값을 자동으로 가립니다.',
              ],
              [
                '재현 코드 내보내기',
                '팀에 전달할 Markdown 보고서나 같은 동작을 반복하는 Playwright 테스트를 복사합니다.',
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <span className="eyebrow">0{i + 1}</span>
                <strong>{title}</strong>
                <p className={s.body}>{body}</p>
              </li>
            ))}
          </ol>
          <div className={s.story}>
            <ProjectImage
              src="/images/reprosnap-demo.png"
              alt="데모 결제 오류에서 생성된 보고서와 요청 기록"
              width={1280}
              height={800}
              sizes="(max-width:760px) 89vw,540px"
            />
            <div>
              <h2 className={s.sectionTitle}>결제 오류 예시</h2>
              <p className={s.body}>
                데모에서 결제 버튼을 누르면 서버 오류가 발생합니다. 기록에는 버튼 클릭과 실패한
                요청이 순서대로 남고, 인증 토큰은 가려집니다.
              </p>
            </div>
          </div>
        </section>
      ) : name === 'toy-project3-team1' ? (
        <a
          className="textLink"
          href={data.socials.velog + '/20250425'}
          target="_blank"
          rel="noreferrer"
        >
          관련 글 · Supabase 프로필 이미지 업로드 ↗
        </a>
      ) : null}
      <ul className={s.tags}>
        {project.techStack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {project.pdf && (
        <section className={s.pdf}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>프로젝트 자료</h2>
            <a
              className="button secondary compact"
              target="_blank"
              rel="noreferrer"
              href={project.pdf}
            >
              PDF 새 창에서 보기 ↗
            </a>
          </div>
          <Suspense fallback={<PdfPreviewLayout.PdfPreviewSkeleton />}>
            <PdfPreviewWidget pdfUrl={project.pdf} />
          </Suspense>
        </section>
      )}
      {navigation}
    </main>
  );
}
