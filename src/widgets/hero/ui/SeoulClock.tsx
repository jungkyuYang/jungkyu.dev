'use client';

import { useEffect, useState } from 'react';

function formatSeoulTime(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function SeoulClock({ className }: { className?: string }) {
  const [timeText, setTimeText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTimeText(formatSeoulTime(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {timeText ? `SEOUL · ${timeText}` : 'SEOUL · FRONTEND'}
    </span>
  );
}
