import Image from 'next/image';
import Link from 'next/link';

import { publicProfile } from '@/entities/user/api/publicProfile';

import s from './portfolio-showcase.module.css';
export async function PublicProfile({
  name,
  all = false,
  page = 1,
}: {
  name: string;
  all?: boolean;
  page?: number;
}) {
  const result = await publicProfile(name, page);
  if (!result)
    return (
      <main id="main-content" className={'wrap ' + s.page}>
        <p className="eyebrow">GitHub</p>
        <h1 className={s.title}>계정을 불러오지 못했습니다</h1>
        <p className={s.body}>사용자 이름을 확인하거나 잠시 후 다시 시도해 주세요.</p>
        <Link href="/search" className="button">
          다시 조회하기
        </Link>
      </main>
    );
  const { account, repos, latest, orgs } = result;
  const user = account.login;
  const home = 'https://github.com/' + user;
  const list = '/projects?username=' + user;
  return (
    <main id="main-content" className={'wrap ' + s.page}>
      <Link
        className="button secondary compact"
        href={all ? '/?username=' + user : '/search?customUsername=' + user}
      >
        {all ? '← 공개 활동' : '← GitHub 조회'}
      </Link>
      <div className={s.person}>
        <Image unoptimized src={account.avatar_url} alt="" width={84} height={84} />
        <div>
          <p className="eyebrow">GitHub · {all ? '공개 저장소' : '공개 활동'}</p>
          <h1 className={s.title}>{user}</h1>
          {account.name && <p className={s.body}>{account.name}</p>}
        </div>
      </div>
      {!all && (
        <>
          {account.bio && <p className={s.body}>{account.bio}</p>}
          <ul className={s.tags}>
            <li>저장소 {account.public_repos}</li>
            <li>팔로워 {account.followers}</li>
            <li>팔로잉 {account.following}</li>
          </ul>
          {latest && (
            <p className={s.body}>
              최근 공개 활동 · {latest.created_at.slice(0, 10)} · {latest.repo.name}
            </p>
          )}
          {orgs && orgs.length > 0 && (
            <p className={s.body}>
              소속 조직 ·{' '}
              {orgs.map((o) => (
                <a
                  key={o.login}
                  className="textLink mr-3"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={'https://github.com/' + o.login}
                >
                  {o.login} ↗
                </a>
              ))}
            </p>
          )}
          <div className={s.actions}>
            <a className="button" href={home} target="_blank" rel="noopener noreferrer">
              GitHub 프로필 ↗
            </a>
          </div>
        </>
      )}
      <section className={s.block}>
        <div className={s.sectionHead}>
          <h2 className={s.sectionTitle}>{all ? '공개 저장소' : '최근 업데이트'}</h2>
          {all ? (
            <a
              className="button secondary compact"
              target="_blank"
              rel="noopener noreferrer"
              href={home + '?tab=repositories'}
            >
              GitHub에서 보기 ↗
            </a>
          ) : (
            <Link className="button secondary compact" href={list}>
              전체 보기 →
            </Link>
          )}
        </div>
        {!repos ? (
          <p className={s.body}>
            저장소 목록을 불러오지 못했습니다.{' '}
            <a
              className="textLink"
              target="_blank"
              rel="noopener noreferrer"
              href={home + '?tab=repositories'}
            >
              GitHub에서 확인 ↗
            </a>
          </p>
        ) : !repos.length ? (
          <p className={s.body}>표시할 공개 저장소가 없습니다.</p>
        ) : (
          <ul>
            {repos.slice(0, all ? 30 : 4).map((repo) => (
              <li key={repo.name} className={s.channel}>
                <div>
                  <h3>{repo.name}</h3>
                  <p className={s.meta}>
                    {repo.updated_at.slice(0, 10)} · {repo.language || '언어 정보 없음'} · ★{' '}
                    {repo.stargazers_count}
                  </p>
                  {repo.description && <p className={s.body}>{repo.description}</p>}
                </div>
                <div className={s.links}>
                  <a
                    className="button secondary compact"
                    aria-label={repo.name + ' 저장소 보기'}
                    href={home + '/' + repo.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    저장소 보기 ↗
                  </a>
                  {repo.homepage?.startsWith('https://') && (
                    <a
                      className="textLink"
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      서비스 ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {all && account.public_repos > 30 && (
          <nav className={s.next} aria-label="저장소 목록 페이지">
            {page > 1 && (
              <Link className="button secondary compact" href={list + '&page=' + (page - 1)}>
                ← 이전
              </Link>
            )}
            <span>{page} 페이지</span>
            {page * 30 < account.public_repos && (
              <Link className="button compact" href={list + '&page=' + (page + 1)}>
                다음 →
              </Link>
            )}
          </nav>
        )}
      </section>
    </main>
  );
}
