'use client';

import { SocialCard } from './SocialCard';
import * as Layout from './SocialCardLayouts';
import type { SocialCardItemData } from '../model/SocialCardContext';

export interface SocialCardGridProps {
  items: SocialCardItemData[];
}

export const SocialCardGrid = ({ items }: SocialCardGridProps) => {
  return (
    <Layout.SocialCardGridRoot>
      {items.map((item) => (
        <SocialCard key={item.label} item={item} />
      ))}
    </Layout.SocialCardGridRoot>
  );
};
