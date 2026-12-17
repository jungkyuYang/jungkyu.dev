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

export interface FixedProjectRawItem {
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

export interface FixedProjectButton {
  label: string;
  url: string;
  type: 'external' | 'internal';
}

export interface ProcessedFixedProject extends FixedProjectRawItem {
  id: string | number;
  displayTitle: string;
  displayDescription: string;
  displayYear: string;
  displayLanguage: string;
  safeTechStack: string[];
  backTitle: string;
  buttons: FixedProjectButton[];
}

export interface FixedProjectsContextValue {
  projects: ProcessedFixedProject[];
  title: string;
  label: string;
  subLabel: string;
}

// 🌟 isInternal (본인 여부) 인자 추가
export interface FixedProjectsInput {
  projects?: FixedProjectRawItem[];
  title?: string;
  label?: string;
  subLabel?: string;
  githubLabel?: string;
  demoLabel?: string;
  pdfLabel?: string;
  backTitle?: string;
}

export const useFixedProjects = (
  data: FixedProjectsInput = {},
  isInternal = false,
): FixedProjectsContextValue => {
  const {
    projects: rawProjects = [],
    title = 'Main Projects',
    label = 'Featured Project',
    subLabel = 'Core Architecture',
    githubLabel = 'GitHub',
    demoLabel = 'Live Demo',
    pdfLabel = 'PDF',
    backTitle = 'Project Links',
  } = data;

  return useMemo(() => {
    const processedProjects: ProcessedFixedProject[] = rawProjects.map((p, index) => {
      // 🌟 기본 버튼 구성
      const buttons: FixedProjectButton[] = [];

      if (typeof p.githubUrl === 'string' && p.githubUrl) {
        buttons.push({ label: githubLabel, url: p.githubUrl, type: 'external' });
      }
      if (typeof p.liveUrl === 'string' && p.liveUrl) {
        buttons.push({ label: demoLabel, url: p.liveUrl, type: 'external' });
      }

      // 🌟 본인(isInternal)일 때만 PDF 버튼 추가
      if (isInternal) {
        const projectName = typeof p.name === 'string' ? p.name : '';
        buttons.push({
          label: pdfLabel,
          url: `/projects/${projectName}`,
          type: 'internal',
        });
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
  }, [
    rawProjects,
    title,
    label,
    subLabel,
    githubLabel,
    demoLabel,
    backTitle,
    pdfLabel,
    isInternal,
  ]);
};
