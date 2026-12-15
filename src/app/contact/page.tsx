import data from '@/shared/constants/data.json';
import { ContactShowcase } from '@/widgets/showcase';
import type { ContactChannel } from '@/widgets/showcase';

export default async function ContactPage() {
  const channels: ContactChannel[] = [
    {
      id: 'email',
      label: 'Direct Email',
      handle: data.email,
      description: '가장 빠르게 답변드릴 수 있는 공식 연락 창구입니다.',
      href: `mailto:${data.email}`,
      actionText: '이메일 보내기 ↗',
      copyValue: data.email,
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: `@${data.githubUsername}`,
      description: 'ReproSnap, FSD 프론트엔드 프로젝트 및 오픈소스 PR 이력을 확인할 수 있습니다.',
      href: data.socials.github,
      actionText: 'GitHub 열기 ↗',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'Jungkyu Yang',
      description: '경력 요약 및 커리어 관련 메시지를 주고받을 수 있습니다.',
      href: data.socials.linkedin,
      actionText: 'LinkedIn 열기 ↗',
    },
    {
      id: 'blog',
      label: 'Tech Blog',
      handle: 'Naver Blog',
      description: '개발 기록과 문제 해결 아카이브를 정리하고 있습니다.',
      href: data.socials.blog,
      actionText: '블로그 보기 ↗',
    },
  ];

  return <ContactShowcase channels={channels} />;
}
