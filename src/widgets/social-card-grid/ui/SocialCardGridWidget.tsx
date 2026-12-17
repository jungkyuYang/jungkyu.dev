'use client';

import { useCopyToClipboard } from '@/shared/lib/hooks/use-copy-to-clipboard';

import { SocialCardGrid } from './SocialCardGrid';
import { SocialCardProvider, type SocialCardItemData } from '../model/SocialCardContext';

export interface SocialCardGridWidgetProps {
  items: SocialCardItemData[];
}

export const SocialCardGridWidget = ({ items }: SocialCardGridWidgetProps) => {
  const copyState = useCopyToClipboard();

  return (
    <SocialCardProvider value={copyState}>
      <SocialCardGrid items={items} />
    </SocialCardProvider>
  );
};
