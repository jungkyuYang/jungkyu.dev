'use client';

import ProjectCardEntity from '@/entities/projects/ui/ProjectCardEntity';

import type { ProcessedFixedProject } from '../lib/useFixedProjects';
import { useFixedProjectsContext } from '../model/FixedProjectsContext';

export interface FixedProjectsCardProps {
  data: ProcessedFixedProject;
}

export const FixedProjectsCard = ({ data }: FixedProjectsCardProps) => {
  const { label, subLabel } = useFixedProjectsContext();

  return (
    <ProjectCardEntity
      project={{
        title: data.displayTitle,
        description: data.displayDescription,
        techStack: data.safeTechStack,
      }}
      buttons={data.buttons}
      backTitle={data.backTitle}
      header={<CardHeader label={label} language={data.displayLanguage} />}
      footer={<CardFooter subLabel={subLabel} year={data.displayYear} />}
    />
  );
};

interface CardHeaderProps {
  label: string;
  language: string;
}

const CardHeader = ({ label, language }: CardHeaderProps) => (
  <div className="flex w-full items-center justify-between text-[10px] font-semibold tracking-widest text-zinc-500 uppercase">
    <span className="text-amber-600 dark:text-amber-500">{label}</span>
    <span>{language}</span>
  </div>
);

interface CardFooterProps {
  subLabel: string;
  year: string;
}

const CardFooter = ({ subLabel, year }: CardFooterProps) => (
  <div className="mt-1 flex w-full items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800">
    <span className="font-medium">{subLabel}</span>
    <span className="opacity-70">{year}</span>
  </div>
);
