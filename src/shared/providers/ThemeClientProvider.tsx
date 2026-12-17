'use client';

import type { ReactNode } from 'react';

import { ThemeProvider } from 'next-themes';

export default function ThemeClientProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}
