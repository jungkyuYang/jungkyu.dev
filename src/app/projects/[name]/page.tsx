import { Suspense } from 'react';

import Link from 'next/link';
import { notFound } from 'next/navigation';

import data from '@/shared/constants/data.json';
import { allWork, archive, selectedWork, studioWork } from '@/shared/constants/work';
import * as PdfPreviewLayout from '@/widgets/pdf-preview/ui/PdfPreviewLayouts';
import { PdfPreviewWidget } from '@/widgets/pdf-preview/ui/PdfPreviewWidget';
import { FirstDayChart } from '@/widgets/showcase/ui/FirstDayChart';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';
import { ProjectImage } from '@/widgets/showcase/ui/ProjectImage';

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
    'src' in item ? item.src || undefined : undefined,
  );
}

export default async function Page({ params }: Props) {
  const { name } = await params;
  const index = studioWork.findIndex((p) => p.id === name);
  const item = studioWork[index];
  if (item) {
    const following = studioWork[(index + 1) % studioWork.length];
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
          {item.result && (
            <section className={s.impact}>
              <div>
                <p className={s.kicker}>
                  {['career-manager', 'content-check', 'product-hub', 'market-dashboard'].includes(
                    name,
                  )
                    ? '내부 검증'
                    : '운영 기록'}{' '}
                  · {item.verified?.replaceAll('-', '.')} 기준
                </p>
                <h2>{item.headline}</h2>
                <p className={s.body}>{item.result}</p>
              </div>
              {name === 'shorts-studio' && <FirstDayChart />}
            </section>
          )}
          {item.url && (
            <a className="button compact" href={item.url} target="_blank" rel="noreferrer">
              사이트 보기 ↗
            </a>
          )}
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
        <nav className={s.next} aria-label="프로젝트 이동">
          <Link className="button secondary compact" href="/projects">
            ← 전체 프로젝트
          </Link>
          <Link className="button compact" href={'/projects/' + following.id}>
            다음 작업 · {following.title} →
          </Link>
        </nav>
      </main>
    );
  }
  const current = selectedWork.findIndex((p) => p.id === name);
  const project = selectedWork[current];
  const next = selectedWork[(current + 1) % selectedWork.length];
  const repro = name === 'reprosnap';
  if (!project) {
    const other = data.projects.find((p) => p.id === name);
    if (!other) notFound();
    const following = archive[(archive.indexOf(other) + 1) % archive.length];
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
        <nav className={s.next} aria-label="프로젝트 이동">
          <Link href="/projects" className="button secondary compact">
            ← 전체 프로젝트
          </Link>
          {following && (
            <Link href={'/projects/' + following.id} className="button compact">
              다음 작업 · {following.title} →
            </Link>
          )}
        </nav>
      </main>
    );
  }
  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <Link className="button secondary compact" href="/projects">
        ← 프로젝트 목록
      </Link>
      <div className={s.case}>
        <div>
          <p className={s.kicker}>{project.category}</p>
          <h1 className={s.title}>{project.title}</h1>
          <p className={s.body}>{project.summary}</p>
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
              <p className={s.body}>
                이 과정을 Chrome 확장 프로그램으로 단독 개발해 웹 스토어에 출시했습니다.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <section>
          <h2 className={s.sectionTitle}>주요 구현</h2>
          <p className={s.body}>
            {name === 'toy-project3-team1'
              ? '영상 등록과 프로필, 댓글 기능을 분리하고 Supabase로 실시간 데이터를 처리했습니다. 영상 목록을 불러오는 동안에는 썸네일과 제목 자리를 미리 표시합니다.'
              : '팬이 원하는 경기 정보를 쉽게 찾을 수 있도록 화면 구성을 바꾸고, 실시간 경기 데이터를 한눈에 비교할 수 있도록 시각화했습니다.'}
          </p>
          {name === 'toy-project3-team1' && (
            <a
              className="textLink"
              href={data.socials.velog + '/20250425'}
              target="_blank"
              rel="noreferrer"
            >
              관련 글 · Supabase 프로필 이미지 업로드 ↗
            </a>
          )}
        </section>
      )}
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
      <nav className={s.next} aria-label="프로젝트 이동">
        <Link href="/projects" className="button secondary compact">
          ← 전체 프로젝트
        </Link>
        <Link href={'/projects/' + next.id} className="button compact">
          다음 작업 · {next.title} →
        </Link>
      </nav>
    </main>
  );
}
