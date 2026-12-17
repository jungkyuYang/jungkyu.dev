'use client';

import { createContext, useContext } from 'react';

import type { NavigationContextValue } from '../lib/useNavigation';

const NavigationContext = createContext<NavigationContextValue | null>(null);

// 시니어 팁: useContext를 직접 쓰는 것보다 커스텀 훅으로 감싸면 에러 잡기가 편합니다.
export const useNavigationContext = (): NavigationContextValue => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavContext는 NavigationProvider 안에서만 쓰세요!');
  return context;
};

export const NavigationProvider = NavigationContext.Provider;
