'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import data from '@/shared/constants/data.json';

import s from './editor.module.css';

type Draft = { id: string; title: string; body: string; updated: number };
const prefix = 'jungkyu.blog.draft.v1.';
const empty: Draft = { id: '', title: '', body: '', updated: 0 };
const failure = '저장할 수 없습니다. 다른 화면으로 이동하기 전에 파일로 내려받아 주세요.';

function readDrafts() {
  const items: Draft[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key?.startsWith(prefix)) continue;
    try {
      const item = JSON.parse(localStorage.getItem(key) ?? 'null');
      if (
        item &&
        prefix + item.id === key &&
        typeof item.id === 'string' &&
        item.id.length > 0 &&
        typeof item.title === 'string' &&
        typeof item.body === 'string' &&
        typeof item.updated === 'number'
      )
        items.push(item);
    } catch {
      continue;
    }
  }
  items.sort((a, b) => b.updated - a.updated);

  return items;
}

export function BlogEditor({ source = 'velog' }: { source?: 'naver' | 'velog' }) {
  const [draft, setDraft] = useState(empty);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [preview, setPreview] = useState(false);
  const [status, setStatus] = useState('불러오는 중…');
  const [feedback, setFeedback] = useState('');
  const [ready, setReady] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState<{
    message: string;
    actionLabel: string;
    onConfirm: () => void;
  } | null>(null);

  useEffect(() => {
    try {
      const items = readDrafts();
      setDrafts(items);
      setDraft(items[0] ?? empty);
      setStatus(items.length ? '저장된 초안' : '새 초안');
    } catch {
      setStatus(failure);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== null && !event.key.startsWith(prefix)) return;
      try {
        const items = readDrafts();
        setDrafts(items);
        if (!draft.id) return;
        const latest = items.find((item) => item.id === draft.id);
        if (!latest || latest.updated !== draft.updated) {
          setStatus(
            latest
              ? '다른 탭에서 수정했습니다. 지금 내용을 편집하면 새 초안으로 저장됩니다.'
              : '다른 탭에서 삭제했습니다. 편집하면 새 초안으로 저장됩니다.',
          );
        }
      } catch {
        setStatus(failure);
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [draft.id, draft.updated]);

  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };
    const guard = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a');
      if (
        !link ||
        link.target === '_blank' ||
        link.hasAttribute('download') ||
        event.ctrlKey ||
        event.metaKey
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      const href = link.href;
      setPendingConfirm({
        message: '아직 저장되지 않은 내용이 있습니다. 이 페이지를 나갈까요?',
        actionLabel: '이동하기',
        onConfirm: () => {
          setPendingConfirm(null);
          setUnsaved(false);
          window.location.assign(href);
        },
      });
    };
    document.addEventListener('click', guard, true);
    window.addEventListener('beforeunload', warn);
    return () => {
      document.removeEventListener('click', guard, true);
      window.removeEventListener('beforeunload', warn);
    };
  }, [unsaved]);

  function change(values: Partial<Pick<Draft, 'title' | 'body'>>) {
    const updated = Math.max(Date.now(), draft.updated + 1);
    const next = { ...draft, ...values, id: draft.id || crypto.randomUUID(), updated };
    setFeedback('');
    try {
      const key = prefix + next.id;
      const previous = localStorage.getItem(key);

      if (previous ? JSON.parse(previous).updated !== draft.updated : draft.updated !== 0) {
        next.id = crypto.randomUUID();
      }
      localStorage.setItem(prefix + next.id, JSON.stringify(next));
      setStatus(
        next.id !== draft.id && draft.id
          ? '다른 탭의 변경을 보존하고 새 초안으로 저장했습니다.'
          : '이 브라우저에 저장됨',
      );
      setDrafts((items) => [next, ...items.filter((item) => item.id !== next.id)]);
      setUnsaved(false);
    } catch {
      setStatus(failure);
      // Keep the last persisted revision as the conflict baseline until a write succeeds.
      next.updated = next.id === draft.id ? draft.updated : 0;
      setUnsaved(true);
    }
    setDraft(next);
  }
  function applyOpen(item: Draft) {
    setDraft(item);
    setPreview(false);
    setFeedback('');
    setUnsaved(false);
    setPendingConfirm(null);
    setStatus(item.id ? '저장된 초안' : '새 초안');
  }
  function open(item: Draft) {
    if (unsaved) {
      setPendingConfirm({
        message: '저장되지 않은 내용이 사라집니다. 계속할까요?',
        actionLabel: '계속하기',
        onConfirm: () => applyOpen(item),
      });
      return;
    }
    applyOpen(item);
  }
  const text = [draft.title, draft.body].filter(Boolean).join('\n\n');
  const hasText = !!text.trim();
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('제목과 본문을 복사했습니다.');
    } catch {
      setFeedback('복사 권한이 없습니다. 파일로 내려받아 주세요.');
    }
  }

  function executeRemoveDraft() {
    setPendingConfirm(null);
    try {
      const key = prefix + draft.id;
      const latest = localStorage.getItem(key);
      if (latest && JSON.parse(latest).updated !== draft.updated) {
        setStatus('다른 탭에서 변경된 글입니다. 내 초안에서 최신 글을 열어 주세요.');
        return;
      }
      localStorage.removeItem(key);
      const remaining = drafts.filter((item) => item.id !== draft.id);
      setDrafts(remaining);
      applyOpen(remaining[0] || empty);
      setFeedback('초안을 삭제했습니다.');
    } catch {
      setFeedback('초안을 삭제하지 못했습니다. 브라우저 저장 권한을 확인해 주세요.');
    }
  }

  function removeDraft() {
    if (!draft.id || unsaved) return;
    setPendingConfirm({
      message: '현재 초안을 이 브라우저에서 삭제할까요? 삭제한 글은 복구할 수 없습니다.',
      actionLabel: '삭제하기',
      onConfirm: executeRemoveDraft,
    });
  }

  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download =
      (draft.title
        .trim()
        .replace(/[^가-힣a-z0-9 _-]/gi, '')
        .slice(0, 60) || 'blog-draft') + '.txt';
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main id="main-content" className={`wrap ${s.page}`}>
      <Link
        href={source === 'naver' ? '/blog?source=naver' : '/blog'}
        className="button secondary compact"
      >
        ← 블로그 목록
      </Link>
      <div className={s.row}>
        <h1>글쓰기</h1>
        <button
          type="button"
          className="button secondary compact"
          disabled={!ready || !draft.id}
          onClick={() => open(empty)}
        >
          ＋ 새 글
        </button>
      </div>
      <p className={s.note}>
        초안은 이 브라우저에만 저장됩니다. 글을 복사한 뒤 Velog나 네이버에서 직접 발행하세요.
      </p>
      {pendingConfirm && (
        <div
          className={s.recovery}
          role="alertdialog"
          aria-labelledby="editor-confirm-title"
          aria-live="assertive"
        >
          <p id="editor-confirm-title">{pendingConfirm.message}</p>
          <button type="button" className="button compact" onClick={pendingConfirm.onConfirm}>
            {pendingConfirm.actionLabel}
          </button>
          <button
            type="button"
            className="button secondary compact"
            onClick={() => setPendingConfirm(null)}
          >
            취소
          </button>
        </div>
      )}
      <div className={s.grid}>
        <section aria-label="초안 편집">
          <div className={s.tools}>
            <span role="status">{status}</span>
            <button
              type="button"
              className="button secondary compact"
              aria-pressed={preview}
              onClick={() => setPreview(!preview)}
              disabled={!ready}
            >
              {preview ? '편집하기' : '미리보기'}
            </button>
          </div>
          {unsaved && (
            <div className={s.recovery}>
              <p role="alert">아직 저장되지 않은 변경 사항이 있습니다.</p>
              <button type="button" className="button compact" onClick={() => change({})}>
                다시 저장
              </button>
              <button
                type="button"
                className="button secondary compact"
                onClick={download}
                disabled={!hasText}
              >
                파일로 백업
              </button>
            </div>
          )}
          <div className={s.paper}>
            {preview ? (
              <article>
                <h2>{draft.title || '제목 없음'}</h2>
                <p>{draft.body || '본문이 비어 있습니다.'}</p>
              </article>
            ) : (
              <>
                <input
                  aria-label="글 제목"
                  placeholder="제목을 입력하세요"
                  value={draft.title}
                  disabled={!ready}
                  onChange={(e) => change({ title: e.target.value })}
                />
                <textarea
                  aria-label="본문"
                  placeholder="어떤 문제를 만났고, 어떻게 해결했나요?"
                  value={draft.body}
                  disabled={!ready}
                  onChange={(e) => change({ body: e.target.value })}
                />
              </>
            )}
            <span className={s.count}>본문 {draft.body.length.toLocaleString('ko-KR')}자</span>
          </div>
          <div className={s.actions}>
            <button type="button" className="button" disabled={!hasText} onClick={copy}>
              글 복사
            </button>
            <button
              type="button"
              className="button secondary"
              disabled={!hasText}
              onClick={download}
            >
              파일 저장
            </button>
            <a
              className="textLink"
              href="https://velog.io/write"
              target="_blank"
              rel="noopener noreferrer"
            >
              Velog 글쓰기 ↗
            </a>
            <a
              className="textLink"
              href={data.socials.blog + '/postwrite'}
              target="_blank"
              rel="noopener noreferrer"
            >
              네이버 글쓰기 ↗
            </a>
          </div>
          {draft.id && !unsaved && (
            <button type="button" className={s.remove} onClick={removeDraft}>
              현재 초안 삭제
            </button>
          )}
          <p role="status" className={s.note}>
            {feedback}
          </p>
        </section>
        <aside className={s.list}>
          <h2>내 초안 · {drafts.length}</h2>
          {ready && !drafts.length && <p className={s.note}>첫 글을 쓰면 여기에 표시됩니다.</p>}
          {drafts.map((item) => (
            <button
              type="button"
              key={item.id}
              aria-current={
                item.id === draft.id && item.updated === draft.updated ? 'true' : undefined
              }
              onClick={() => open(item)}
            >
              {item.title.trim() || item.body.trim().slice(0, 32) || '제목 없음'}
              {item.title.trim() && item.body.trim() && (
                <span className={s.excerpt}>{item.body.trim().slice(0, 80)}</span>
              )}
              <small>
                {new Date(item.updated).toLocaleString('ko-KR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                })}
              </small>
            </button>
          ))}
        </aside>
      </div>
    </main>
  );
}
