import {
  useState,
  useEffect,
  type Dispatch,
  type MouseEvent,
  type RefObject,
  type SetStateAction,
} from 'react';

export function useProjectFlip<T extends HTMLElement = HTMLElement>(
  cardRef: RefObject<T | null>,
  isFlipped: boolean,
  setIsFlipped: Dispatch<SetStateAction<boolean>>,
) {
  void cardRef;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleToggle = (e: MouseEvent<HTMLElement>) => {
    if (e.target instanceof Element && (e.target.closest('button') || e.target.closest('a'))) {
      return;
    }

    // 모바일일 때만 클릭으로 뒤집기 (데스크톱은 CSS hover가 담당)
    if (isMobile) {
      setIsFlipped(!isFlipped);
      e.stopPropagation();
    }
  };

  return { isMobile, handleToggle };
}
