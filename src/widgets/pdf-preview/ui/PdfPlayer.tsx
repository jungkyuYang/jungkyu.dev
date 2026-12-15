'use client';

import { useRef, useEffect } from 'react';

import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';

import { cn } from '@/shared/lib/utils';
import { usePdfPreviewContext } from '@/widgets/pdf-preview/model/PdfPreviewContext';

// 필수 스타일 임포트
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

/**
 * PDF 렌더링 엔진을 담당하는 Entity 컴포넌트입니다.
 * Layout에서 정의한 Container 내부를 가득 채우는 역할을 합니다.
 */
export const PdfPlayer = ({ className = '' }: { className?: string }) => {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const viewer = root.current;
    if (!viewer) return;
    // The viewer remounts controls at responsive breakpoints and on full screen.
    const syncControls = () => {
      const pages = viewer.querySelector<HTMLElement>('.rpv-core__inner-pages');
      if (pages && pages.tabIndex < 0) {
        pages.tabIndex = 0;
        pages.setAttribute('role', 'region');
        pages.setAttribute('aria-label', 'PDF 문서 본문');
      }
      for (const parent of viewer.querySelectorAll<HTMLElement>(
        '.rpv-toolbar__item div[aria-expanded]',
      )) {
        const button = parent.querySelector('button');
        if (!button) continue;
        for (const attr of ['aria-haspopup', 'aria-expanded', 'aria-controls']) {
          const value = parent.getAttribute(attr);
          if (value !== null) {
            // The library spells its trigger ID "popver" but the panel ID "popover".
            const resolved =
              attr === 'aria-controls'
                ? value.replace('rpv-core__popver-body-', 'rpv-core__popover-body-')
                : value;
            button.setAttribute(attr, resolved);
            parent.removeAttribute(attr);
          }
        }
      }
    };
    const observer = new MutationObserver(syncControls);
    observer.observe(viewer, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-expanded'],
    });
    syncControls();
    return () => observer.disconnect();
  }, []);
  const { pdfUrl, workerUrl } = usePdfPreviewContext();

  // 1. 플러그인 인스턴스는 렌더링 시마다 재생성되지 않도록 설정 (필요시 useMemo 사용 가능)
  const defaultLayoutPluginInstance = defaultLayoutPlugin({
    sidebarTabs: () => [],
  });

  return (
    <div ref={root} className={cn('pdfReader h-full w-full', className)}>
      <Worker workerUrl={workerUrl}>
        <Viewer fileUrl={pdfUrl} plugins={[defaultLayoutPluginInstance]} theme="auto" />
      </Worker>
    </div>
  );
};
