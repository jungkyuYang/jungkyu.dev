'use client';

import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';

import ReactDOM from 'react-dom';

export interface TooltipTechItem {
  name: string;
  level?: string;
  description: string;
  color?: string;
}

export interface TooltipCoords {
  x: number;
  y: number;
}

interface TooltipPortalProps {
  item: TooltipTechItem;
  coords: TooltipCoords;
}

export const TooltipPortal = ({ item, coords }: TooltipPortalProps) => {
  const [isMobile, setIsMobile] = useState(false);

  // 모바일 여부 체크
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const accentColor = item.color || 'bg-blue-500';

  // --- 모바일/데스크톱 조건부 스타일 ---
  const mobileStyles: CSSProperties = {
    left: '50%',
    bottom: '20px',
    top: 'auto',
    transform: 'translateX(-50%)',
    position: 'fixed',
  };

  const desktopStyles: CSSProperties = {
    left: `${coords.x + 20}px`,
    top: `${coords.y}px`,
    transform: 'translateY(-50%)',
    position: 'fixed',
  };

  return ReactDOM.createPortal(
    <div
      className="pointer-events-none fixed z-[9999] transition-all duration-300 ease-out"
      style={isMobile ? mobileStyles : desktopStyles}
    >
      <div
        className={`group animate-in fade-in relative duration-200 ${
          isMobile ? 'zoom-in-95 slide-in-from-bottom-4' : 'zoom-in-95 slide-in-from-left-2'
        }`}
      >
        {/* --- 배경 및 컨테이너 (모바일에서는 가로를 조금 더 넓게 사용 가능) --- */}
        <div
          className={`${isMobile ? 'w-[85vw] max-w-[320px]' : 'w-52'} rounded-2xl border border-white/40 bg-white/90 p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/90`}
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <span className={`block h-2 w-2 rounded-full ${accentColor}`} />
                <span
                  className={`absolute inset-0 h-2 w-2 rounded-full ${accentColor} animate-ping opacity-40`}
                />
              </div>
              <span className="text-[11px] font-black tracking-wider text-zinc-900 uppercase dark:text-zinc-100">
                {item.name}
              </span>
            </div>
            <span className="rounded-md bg-zinc-900/5 px-1.5 py-0.5 text-[9px] font-black text-zinc-500 dark:bg-white/10 dark:text-zinc-400">
              {item.level || 'Expert'}
            </span>
          </div>

          <p className="text-[11px] leading-[1.6] font-bold tracking-tight text-zinc-600 dark:text-zinc-400">
            {item.description}
          </p>

          <div className="mt-3 h-[1px] w-full bg-gradient-to-r from-transparent via-zinc-200 to-transparent opacity-50 dark:via-zinc-700" />
        </div>

        {/* --- 화살표: 모바일에서는 숨김 (중앙 하단 배치이므로) --- */}
        {!isMobile && (
          <div className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-white/40 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-zinc-950/80" />
        )}
      </div>
    </div>,
    document.body,
  );
};
