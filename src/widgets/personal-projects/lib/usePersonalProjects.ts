'use client';

import { useMemo } from 'react';

const getYearFromDate = (dateString: unknown): string => {
  if (
    typeof dateString !== 'string' &&
    typeof dateString !== 'number' &&
    !(dateString instanceof Date)
  ) {
    return '';
  }
  if (!dateString) return '';
  const date = new Date(dateString);
  return isNaN(date.getTime()) ? '' : String(date.getFullYear());
};

export interface PersonalProjectRawItem {
  id?: unknown;
  name?: unknown;
  title?: unknown;
  description?: unknown;
  customDescription?: unknown;
  created_at?: unknown;
  customCreatedAt?: unknown;
  language?: unknown;
  techStack?: unknown;
  githubUrl?: unknown;
  liveUrl?: unknown;
  backTitle?: unknown;
}

export interface PersonalProjectButton {
  label: string;
  url: string;
  type: 'external' | 'internal';
}

export interface ProcessedPersonalProject extends PersonalProjectRawItem {
  id: string | number;
  displayTitle: string;
  displayDescription: string;
  displayYear: string;
  displayLanguage: string;
  safeTechStack: string[];
  backTitle: string;
  buttons: PersonalProjectButton[];
}

export interface PersonalProjectsContextValue {
  projects: ProcessedPersonalProject[];
  title: string;
  label: string;
  subLabel: string;
}

export interface PersonalProjectsInput {
  projects?: PersonalProjectRawItem[];
  title?: string;
  label?: string;
  subLabel?: string;
  githubLabel?: string;
  demoLabel?: string;
  backTitle?: string;
}

export const usePersonalProjects = (
  data: PersonalProjectsInput = {},
): PersonalProjectsContextValue => {
  const {
    projects: rawProjects = [],
    title = 'Personal Projects',
    label = 'Personal Project',
    subLabel = 'Solo Development',
    githubLabel = 'GitHub',
    demoLabel = 'Live Demo',
    backTitle = 'Project Details',
  } = data;

  return useMemo(() => {
    const processedProjects: ProcessedPersonalProject[] = rawProjects.map((p, index) => {
      const buttons: PersonalProjectButton[] = [];
      if (typeof p.githubUrl === 'string' && p.githubUrl) {
        buttons.push({ label: githubLabel, url: p.githubUrl, type: 'external' });
      }
      if (typeof p.liveUrl === 'string' && p.liveUrl) {
        buttons.push({ label: demoLabel, url: p.liveUrl, type: 'external' });
      }

      const rawId = p.id || p.name;
      const id: string | number =
        typeof rawId === 'string' || typeof rawId === 'number' ? rawId : index;
      const displayTitle =
        (typeof p.title === 'string' && p.title) ||
        (typeof p.name === 'string' && p.name) ||
        'Untitled Project';
      const displayDescription =
        (typeof p.customDescription === 'string' && p.customDescription) ||
        (typeof p.description === 'string' && p.description) ||
        '';
      const displayLanguage = (typeof p.language === 'string' && p.language) || 'TypeScript';
      const safeTechStack = Array.isArray(p.techStack)
        ? p.techStack.filter((tech): tech is string => typeof tech === 'string')
        : [];
      const resolvedBackTitle = (typeof p.backTitle === 'string' && p.backTitle) || backTitle;

      return {
        ...p,
        id,
        displayTitle,
        displayDescription,
        displayYear: getYearFromDate(p.customCreatedAt || p.created_at),
        displayLanguage,
        safeTechStack,
        backTitle: resolvedBackTitle,
        buttons,
      };
    });

    return {
      projects: processedProjects,
      title,
      label,
      subLabel,
    };
  }, [rawProjects, title, label, subLabel, githubLabel, demoLabel, backTitle]);
};
