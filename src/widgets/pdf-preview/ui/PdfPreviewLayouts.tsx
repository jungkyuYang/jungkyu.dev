import type { ReactNode } from 'react';

interface PdfPreviewLayoutProps {
  children: ReactNode;
}

/**
 * PDF 위젯의 전체 프레임 (구획)
 */
export const PdfPreviewRoot = ({ children }: PdfPreviewLayoutProps) => (
  <section className="mb-12 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
    {children}
  </section>
);

/**
 * PDF 뷰어 영역 (메인 콘텐츠)
 */
export const PdfPreviewPdfViewerContainer = ({ children }: PdfPreviewLayoutProps) => (
  <div className="relative h-[500px] w-full overflow-hidden bg-zinc-50 md:h-[70vh]">{children}</div>
);

/**
 * 하단 정보 및 액션 바 (섹션 푸터)
 */
export const PdfPreviewPdfBottomBar = ({ children }: PdfPreviewLayoutProps) => (
  <footer className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/50 px-5 py-3">
    {children}
  </footer>
);

export const PdfPreviewSkeleton = () => (
  <PdfPreviewRoot>
    <PdfPreviewPdfViewerContainer>
      {/* 뷰어 영역: 정적 자리 표시자 */}
      <div className="h-full w-full bg-zinc-200/50" />
    </PdfPreviewPdfViewerContainer>

    <PdfPreviewPdfBottomBar>
      {/* 하단 바: 텍스트와 버튼이 들어갈 자리에 회색 박스 배치 */}
      <div className="h-4 w-24 rounded bg-zinc-200" />
      <div className="h-4 w-16 rounded bg-zinc-200" />
    </PdfPreviewPdfBottomBar>
  </PdfPreviewRoot>
);
