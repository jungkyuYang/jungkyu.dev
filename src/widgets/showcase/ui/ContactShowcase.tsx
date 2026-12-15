'use client';

import { useState } from 'react';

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

export function ContactShowcase({ channels }: { channels: ContactChannel[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <div className={s.wrapper}>
      <div className={s.inner}>
        <section className={s.pageBanner} aria-labelledby="contact-page-title">
          <span className={s.bannerTag}>Open for Collaboration & Frontend Roles</span>
          <h1 className={s.bannerTitle} id="contact-page-title">
            Contact
          </h1>
          <p className={s.bannerDesc}>
            채용 제안, 협업, 프로젝트 관련 문의는 이메일이나 아래 채널로 편하게 연락해 주세요.
          </p>
        </section>

        <main className={s.projectGrid}>
          {channels.map((item) => (
            <article className={s.infoBox} key={item.id}>
              <span className={s.cardMeta}>{item.label}</span>
              <h2 className={s.cardTitle}>{item.handle}</h2>
              <p className={s.ossDesc}>{item.description}</p>
              <div className={s.actionRow}>
                <a
                  className={s.clayPrimary}
                  href={item.href}
                  target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={item.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                >
                  {item.actionText}
                </a>
                {item.copyValue && (
                  <button
                    type="button"
                    className={s.claySecondary}
                    onClick={() => handleCopy(item.id, item.copyValue!)}
                  >
                    {copiedId === item.id ? '복사됨 ✓' : '주소 복사'}
                  </button>
                )}
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
