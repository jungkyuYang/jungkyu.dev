'use client';

import { createContext, useContext, type ReactNode } from 'react';

import {
  useTeamProjects,
  type TeamProjectRawItem,
  type TeamProjectsContextValue,
} from '../lib/useTeamProjects'; // 가공 훅 임포트

const TeamProjectsContext = createContext<TeamProjectsContextValue | null>(null);

export const useTeamProjectsContext = (): TeamProjectsContextValue => {
  const context = useContext(TeamProjectsContext);
  if (!context) {
    throw new Error('useTeamProjectsContext must be used within TeamProjectsProvider');
  }
  return context;
};

export interface TeamProjectsProviderProps {
  children: ReactNode;
  projects: TeamProjectRawItem[];
}

export const TeamProjectsProvider = ({ children, projects }: TeamProjectsProviderProps) => {
  // 서버에서 전달받은 projects 데이터를 클라이언트 훅으로 처리
  const value = useTeamProjects({ projects });

  return <TeamProjectsContext.Provider value={value}>{children}</TeamProjectsContext.Provider>;
};
