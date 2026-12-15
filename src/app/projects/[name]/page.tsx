import { Suspense } from 'react';

import Link from 'next/link';

import data from '@/shared/constants/data.json';
import * as PdfPreviewLayout from '@/widgets/pdf-preview/ui/PdfPreviewLayouts';
import { PdfPreviewWidget } from '@/widgets/pdf-preview/ui/PdfPreviewWidget';
import s from '@/widgets/showcase/ui/portfolio-showcase.module.css';

export default async function Page({ params }) {
  const { name: projectId } = await params;
  const project = data.projects.find((p) => p.id === projectId);

  const title = project?.title || projectId;
  const description =
    project?.fullDescription || project?.description || '상세 정보를 불러올 수 없습니다.';
  const pdfUrl = project?.src ? `/pdfs/${project.id}.pdf` : null;

  return (
    <div className={s.wrapper}>
      <div className={s.inner}>
        <section className={s.pageBanner}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
          >
            ← Projects 목록으로
          </Link>
          <h1 className={s.bannerTitle}>{title}</h1>
          {project?.period && (
            <p className="mt-2 text-xs font-semibold tracking-wider text-white/75">
              {project.period}
            </p>
          )}
          <p className={s.bannerDesc}>{description}</p>
          {(project?.deployUrl || project?.githubUrl) && (
            <div className={s.actionRow}>
              {project.deployUrl && (
                <a
                  className={s.claySecondary}
                  href={project.deployUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live 보기 ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  className={s.clayPrimary}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          )}
        </section>

        <section className="overflow-hidden rounded-[24px] border border-[#e3eaf7] bg-[#f8fafe] p-4 shadow-sm sm:p-6">
          <Suspense fallback={<PdfPreviewLayout.PdfPreviewSkeleton />}>
            <PdfPreviewWidget pdfUrl={pdfUrl} />
          </Suspense>
        </section>
      </div>
    </div>
  );
}
