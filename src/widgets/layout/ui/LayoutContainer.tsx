'use client';

import { usePathname } from 'next/navigation';

import { SiteFooter, SiteHeader } from './SiteHeader';

export const LayoutContainer = ({ children }) => {
  const pathname = usePathname();

  if (pathname === '/') {
    return <div className="flex min-h-screen flex-col">{children}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#151b2a]">
      <SiteHeader variant="surface" />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </div>
  );
};
