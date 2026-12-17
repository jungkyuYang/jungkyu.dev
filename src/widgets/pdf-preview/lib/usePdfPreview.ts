'use client';

import { useMemo } from 'react';

export interface PdfPreviewContextValue {
  pdfUrl: string;
  workerUrl: string;
}

export const usePdfPreview = (pdfUrl: string): PdfPreviewContextValue => {
  const pdfData = useMemo(
    () => ({
      pdfUrl,
      workerUrl: 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
    }),
    [pdfUrl],
  ); // pdfUrl이 바뀔 때만 객체를 새로 생성함

  return pdfData;
};
