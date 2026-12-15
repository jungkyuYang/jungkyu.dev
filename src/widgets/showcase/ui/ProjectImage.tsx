'use client';
import { useRef, useState } from 'react';

import Image from 'next/image';

import { FiMaximize2, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';

import s from './portfolio-showcase.module.css';

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
};

export function ProjectImage(props: Props) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const { src, alt, width, height } = props;
  return (
    <>
      <button
        type="button"
        aria-label={alt + ' 크게 보기'}
        ref={trigger}
        aria-haspopup="dialog"
        className={s.enlarge}
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Image {...props} alt={alt} />
        <span>
          <FiMaximize2 aria-hidden size={17} />
        </span>
      </button>
      <dialog
        ref={dialog}
        className={s.viewer}
        aria-label={alt}
        onClose={() => {
          setOpen(false);
          setZoom(false);
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={s.tools}>
          <button type="button" onClick={() => setZoom(!zoom)}>
            {zoom ? (
              <>
                <FiZoomOut aria-hidden />
                화면에 맞추기
              </>
            ) : (
              <>
                <FiZoomIn aria-hidden />
                확대
              </>
            )}
          </button>
          <button type="button" onClick={() => dialog.current?.close()}>
            <FiX aria-hidden />
            닫기
          </button>
        </div>
        {open && (
          <div
            key={String(zoom)}
            className={zoom ? s.zoom : s.fit}
            tabIndex={0}
            aria-label="이미지 영역"
            role="region"
          >
            <Image unoptimized src={src} alt={alt} width={width} height={height} loading="eager" />
          </div>
        )}
      </dialog>
    </>
  );
}
