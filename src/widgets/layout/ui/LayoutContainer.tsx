'use client';

import type { ReactNode } from 'react';

import { usePathname } from 'next/navigation';

import { SiteFooter, SiteHeader } from './SiteHeader';

export const LayoutContainer = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  if (pathname === '/') {
    return <div className="portfolio">{children}</div>;
  }

  return (
    <div className="portfolio">
      <SiteHeader variant="surface" />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </div>
  );
};
