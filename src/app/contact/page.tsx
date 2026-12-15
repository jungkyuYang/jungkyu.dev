import data from '@/shared/constants/data.json';
import { ContactShowcase } from '@/widgets/showcase';
import type { ContactChannel } from '@/widgets/showcase';

import { pageMetadata } from '../siteMetadata';

export const metadata = pageMetadata(
  '연락처',
  '양정규에게 채용과 협업을 제안하거나 프로젝트에 관한 질문을 보낼 수 있는 연락처입니다.',
  '/contact',
);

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
      description: 'ReproSnap 소스 코드와 오픈소스 기여 내역을 볼 수 있습니다.',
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
      id: 'velog',
      label: 'Velog',
      handle: '@jungkyu_lol',
      description: '프론트엔드 설계와 문제 해결 과정을 기록합니다.',
      href: data.socials.velog + '/posts',
      actionText: '기술 글 읽기 ↗',
    },
    {
      id: 'blog',
      label: '트렌드 비하인드',
      handle: 'Naver Blog',
      description: 'AI 도구와 업무 환경을 직접 비교한 글을 씁니다.',
      href: data.socials.blog,
      actionText: '블로그 보기 ↗',
    },
  ];

  return <ContactShowcase channels={channels} />;
}
