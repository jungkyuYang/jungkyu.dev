'use client';
import { useEffect, useRef, type ReactNode } from 'react';

import s from './portfolio-showcase.module.css';

export function ArchiveEntry({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const anchor = 'work-' + id;
  useEffect(() => {
    function restore() {
      const item = ref.current;
      if (!item || window.location.hash !== '#' + anchor) return;
      item.open = true;
      item.scrollIntoView({ block: 'start' });
      item.querySelector('summary')?.focus({ preventScroll: true });
    }
    restore();
    window.addEventListener('hashchange', restore);
    return () => window.removeEventListener('hashchange', restore);
  }, [anchor]);
  return (
    <details
      id={anchor}
      ref={ref}
      className={s.detail}
      onClickCapture={(e) => {
        if (
          e.target instanceof Element &&
          e.target.closest('a') &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.shiftKey
        ) {
          window.history.replaceState(null, '', '#' + anchor);
        }
      }}
    >
      {children}
    </details>
  );
}
