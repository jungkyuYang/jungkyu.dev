import type { ReactNode } from 'react';

import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { GoMail, GoPerson } from 'react-icons/go';

import type { GitHubSocialAccount } from '@/shared/api/data';

export interface ParsedContact {
  icon: ReactNode;
  href: string;
  label: string;
  handle: string;
  displayHandle: string[];
}

export const parseContacts = (
  username: string,
  email: string | null | undefined,
  githubSocials: GitHubSocialAccount[],
): ParsedContact[] => {
  const contacts: ParsedContact[] = [];

  // 1. Email 처리
  if (email) {
    contacts.push({
      icon: <GoMail size={20} />,
      href: `mailto:${email}`,
      label: 'Email',
      handle: email, // 복사용 원본 데이터
      // UI 출력용: @를 기준으로 쪼개서 배열로 전달
      displayHandle: email.includes('@')
        ? [email.split('@')[0], `@${email.split('@')[1]}`]
        : [email],
    });
  }

  // 2. Github 처리
  contacts.push({
    icon: <FaGithub size={20} />,
    href: `https://github.com/${username}`,
    label: 'Github',
    handle: username,
    displayHandle: [username], // 일관성을 위해 배열로 감쌈
  });

  // 3. 외부 소셜 계정 처리
  githubSocials.forEach((s) => {
    const handle = s.url.split('/').filter(Boolean).pop();
    const iconMap: Record<string, ReactNode> = {
      linkedin: <FaLinkedin size={20} />,
      twitter: <FaXTwitter size={20} />,
      instagram: <FaInstagram size={20} />,
    };

    contacts.push({
      icon: iconMap[s.provider] || <GoPerson size={20} />,
      href: s.url,
      label: s.provider.charAt(0).toUpperCase() + s.provider.slice(1), // 첫글자 대문자화
      handle: handle || 'Profile',
      displayHandle: [handle || 'Profile'],
    });
  });

  return contacts;
};
