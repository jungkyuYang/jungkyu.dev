import { Suspense } from 'react';

import Link from 'next/link';

import data from '@/shared/constants/data.json';
import * as PdfPreviewLayout from '@/widgets/pdf-preview/ui/PdfPreviewLayouts';
import { PdfPreviewWidget } from '@/widgets/pdf-preview/ui/PdfPreviewWidget';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';

export default async function Page({ params }) {
  const { name: projectId } = await params;
  const project = data.projects.find((p) => p.id === projectId);

  if (!project)
    return (
      <main className={`wrap ${s.page}`}>
        <h1 className={s.title}>프로젝트를 찾을 수 없습니다.</h1>
        <Link className="textLink" href="/projects">
          ← 프로젝트 목록
        </Link>
      </main>
    );
  return (
    <main className={`wrap ${s.page}`}>
      <Link className="textLink" href="/projects">
        ← 프로젝트 목록
      </Link>
      <h1 className={s.title}>{project.title}</h1>
      <p className={s.meta}>{project.period || project.customCreatedAt}</p>
      <p className={s.body}>
        {project.fullDescription || project.customDescription || project.description}
      </p>
      <ul className={s.tags}>
        {project.techStack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <div className={s.actions}>
        {project.deployUrl && (
          <a className="button" href={project.deployUrl} target="_blank" rel="noreferrer">
            서비스 보기 ↗
          </a>
        )}
        {project.githubUrl && (
          <a className="button secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
            소스 코드 ↗
          </a>
        )}
      </div>
      {project.src && (
        <section className={s.pdf}>
          <div className={s.sectionHead}>
            <h2 className={s.sectionTitle}>프로젝트 자료</h2>
            <a
              className="textLink"
              target="_blank"
              rel="noreferrer"
              href={`/pdfs/${project.id}.pdf`}
            >
              PDF 새 창에서 보기 ↗
            </a>
          </div>
          <Suspense fallback={<PdfPreviewLayout.PdfPreviewSkeleton />}>
            <PdfPreviewWidget pdfUrl={`/pdfs/${project.id}.pdf`} />
          </Suspense>
        </section>
      )}
    </main>
  );
}
