'use client';

import { createContext, useContext, type ReactNode } from 'react';

import {
  usePersonalProjects,
  type PersonalProjectRawItem,
  type PersonalProjectsContextValue,
} from '../lib/usePersonalProjects';

const PersonalProjectsContext = createContext<PersonalProjectsContextValue | null>(null);

export const usePersonalProjectsContext = (): PersonalProjectsContextValue => {
  const context = useContext(PersonalProjectsContext);
  if (!context) {
    throw new Error('usePersonalProjectsContext must be used within PersonalProjectsProvider');
  }
  return context;
};

export interface PersonalProjectsProviderProps {
  children: ReactNode;
  projects: PersonalProjectRawItem[];
}

export const PersonalProjectsProvider = ({ children, projects }: PersonalProjectsProviderProps) => {
  const value = usePersonalProjects({ projects });

  return (
    <PersonalProjectsContext.Provider value={value}>{children}</PersonalProjectsContext.Provider>
  );
};
