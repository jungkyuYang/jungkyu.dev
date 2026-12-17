'use client';

import { createContext, useContext, type ReactNode } from 'react';

import {
  useFixedProjects,
  type FixedProjectRawItem,
  type FixedProjectsContextValue,
} from '../lib/useFixedProjects';

const FixedProjectsContext = createContext<FixedProjectsContextValue | null>(null);

export const useFixedProjectsContext = (): FixedProjectsContextValue => {
  const context = useContext(FixedProjectsContext);
  if (!context) {
    throw new Error('useFixedProjectsContext must be used within FixedProjectsProvider');
  }
  return context;
};

export interface FixedProjectsProviderProps {
  children: ReactNode;
  projects: FixedProjectRawItem[];
  isInternal?: boolean;
}

export const FixedProjectsProvider = ({
  children,
  projects,
  isInternal = false,
}: FixedProjectsProviderProps) => {
  const value = useFixedProjects({ projects }, isInternal);

  return <FixedProjectsContext.Provider value={value}>{children}</FixedProjectsContext.Provider>;
};
