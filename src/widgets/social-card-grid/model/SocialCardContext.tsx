'use client';

import { createContext, useContext, type ReactNode } from 'react';

export interface SocialCardItemData {
  label: string;
  handle: string;
  displayHandle: string[];
  href: string;
  icon: ReactNode;
}

export interface SocialCardContextValue {
  isCopied: boolean;
  copy: (text: string, callback?: () => void) => Promise<void>;
}

const SocialCardContext = createContext<SocialCardContextValue | null>(null);

export const SocialCardProvider = SocialCardContext.Provider;

export const useSocialCard = (): SocialCardContextValue => {
  const context = useContext(SocialCardContext);
  if (!context) {
    throw new Error('useSocialCard는 SocialCardProvider 내부에서 사용되어야 합니다.');
  }
  return context;
};
