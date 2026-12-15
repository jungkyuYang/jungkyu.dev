'use client';

import { usePathname } from 'next/navigation';

import { SiteFooter, SiteHeader } from './SiteHeader';

export const LayoutContainer = ({ children }) => {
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
