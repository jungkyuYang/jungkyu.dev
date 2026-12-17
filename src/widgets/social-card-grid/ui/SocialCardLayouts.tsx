import type { ReactNode } from 'react';

interface SocialCardGridRootProps {
  children: ReactNode;
}

export const SocialCardGridRoot = ({ children }: SocialCardGridRootProps) => (
  <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
    {children}
  </section>
);
