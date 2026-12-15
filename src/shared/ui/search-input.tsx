'use client';
import { useState } from 'react';

import Link from 'next/link';
export default function UserSearch({ user }: { user: string }) {
  const [username, setUsername] = useState(user || '');
  const [state, setState] = useState<
    'idle' | 'loading' | 'success' | 'error' | 'missing' | 'invalid'
  >('idle');
  const name = username.trim();
  const loading = state === 'loading';
  return (
    <form
      className="mt-8 max-w-xl"
      onSubmit={async (e) => {
        e.preventDefault();
        if (loading) return;
        if (!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(name)) {
          setState('invalid');
          return;
        }
        setState('loading');
        try {
          const response = await fetch('/api/users/' + encodeURIComponent(name), {
            signal: AbortSignal.timeout(12000),
          });
          const result = await response.json();
          setState(
            response.ok && result.id ? 'success' : response.status === 404 ? 'missing' : 'error',
          );
        } catch {
          setState('error');
        }
      }}
    >
      <label htmlFor="username" className="font-semibold">
        GitHub 사용자 이름
      </label>
      <div className="mt-2 flex gap-2">
        <input
          className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-3"
          type="text"
          id="username"
          placeholder="예: octocat"
          value={username}
          readOnly={loading}
          autoCapitalize="none"
          onChange={(e) => {
            setUsername(e.target.value);
            setState('idle');
          }}
        />
        <button className="button" disabled={loading} type="submit">
          조회
        </button>
      </div>
      <div role="status" className="mt-4">
        {state === 'success' ? (
          <Link
            className="button secondary compact"
            href={`/?username=${encodeURIComponent(name)}`}
          >
            {name}님의 공개 활동 보기 →
          </Link>
        ) : (
          {
            idle: '',
            invalid: '사용자 이름을 확인해 주세요. 영문, 숫자, 하이픈을 사용할 수 있습니다.',
            loading: '조회 중입니다.',
            missing: '해당 계정을 찾지 못했습니다. 이름을 확인해 주세요.',
            error: '지금은 조회할 수 없습니다. 잠시 후 다시 시도해 주세요.',
          }[state]
        )}
      </div>
    </form>
  );
}
