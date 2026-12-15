'use client';

import { useState } from 'react';

import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub, SiNaver, SiVelog } from 'react-icons/si';

import s from './portfolio-showcase.module.css';

export interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  description: string;
  href: string;
  actionText: string;
  copyValue?: string;
}

const icons: Record<string, typeof SiGithub> = {
  github: SiGithub,
  linkedin: FaLinkedin,
  velog: SiVelog,
  blog: SiNaver,
};

export function ContactShowcase({ channels }: { channels: ContactChannel[] }) {
  const [status, setStatus] = useState('');
  const email = channels.find((c) => c.id === 'email');
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('이메일 주소를 복사했습니다.');
    } catch {
      setStatus('복사 권한이 없습니다. 위 이메일 주소를 직접 선택해 복사해 주세요.');
    }
  };
  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <p className="eyebrow">Contact</p>
      <h1 className={s.title}>연락처</h1>
      <p className={s.body}>채용이나 협업 제안, 프로젝트에 관한 질문은 이메일로 보내주세요.</p>
      {email && (
        <div className={s.mail}>
          <a href={email.href} className={s.email}>
            {email.handle}
          </a>
          <div className={s.actions}>
            <a className="button" href={email.href}>
              이메일 보내기 ↗
            </a>
            <button type="button" className="button secondary" onClick={() => copy(email.handle)}>
              주소 복사
            </button>
          </div>
          <p role="status" className={s.status}>
            {status}
          </p>
        </div>
      )}
      <div className={s.channelList}>
        {channels
          .filter((c) => c !== email)
          .map((c) => {
            const Icon = icons[c.id];
            return (
              <section key={c.id} className={s.channel}>
                <div>
                  <h2>
                    {Icon && <Icon aria-hidden="true" size={23} />} {c.label}
                  </h2>
                  <p className={s.body}>{c.description}</p>
                </div>
                <a
                  className="button secondary compact"
                  href={c.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {c.actionText}
                </a>
              </section>
            );
          })}
      </div>
    </main>
  );
}
