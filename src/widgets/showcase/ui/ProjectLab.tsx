'use client';

import { useEffect, useRef, useState } from 'react';

import Link from 'next/link';

import { FiArrowRight, FiPlay, FiVolume2 } from 'react-icons/fi';

import s from './project-lab.module.css';
import sounds from './sounds.json';

const samples = ['나무처럼 짧고 단단한 소리', '유리처럼 맑은 울림', '둥글고 부드러운 전자음'];
function Soundboard() {
  const player = useRef<HTMLAudioElement>(null);
  const [selection, setSelection] = useState(-1);
  const [message, setMessage] = useState('버튼을 눌러 들어보세요.');
  const [level, setLevel] = useState(25);
  useEffect(() => {
    const audio = player.current;
    return () => audio?.pause();
  }, []);
  async function play(i: number) {
    const audio = player.current;
    if (!audio) return;
    const cue = sounds[i];
    setSelection(i);
    setMessage(cue.theme.toUpperCase() + ' · ' + samples[i]);
    audio.src =
      'https://softkey-studio-preview.didwjd8590412.workers.dev/' + cue.theme + '-confirm.wav';
    audio.volume = level / 100;
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setMessage('재생할 수 없습니다. 연결을 확인하고 다시 눌러 주세요.');
    }
  }
  return (
    <div className={s.sound}>
      <div className={s.top}>
        <strong>Softkey</strong>
        <span>CONFIRM　/　48 kHz</span>
      </div>
      <div className={s.pads}>
        {sounds.map(({ theme, wave, ms }, i) => (
          <button
            type="button"
            key={theme}
            aria-label={theme + ' 확인음 재생'}
            className={selection === i ? s.picked : undefined}
            onClick={() => play(i)}
          >
            <strong>{theme}</strong>
            <svg aria-hidden viewBox="0 0 128 44">
              {wave.map((h, j) => (
                <rect
                  key={j}
                  x={j * 4}
                  y={22 - Math.max(1, h)}
                  width={2.4}
                  height={2 * Math.max(1, h)}
                  rx={1}
                />
              ))}
            </svg>
            <span>
              <FiPlay aria-hidden />
              {ms} ms
            </span>
          </button>
        ))}
      </div>
      <div className={s.mix}>
        <div role="status">{message}</div>
        <label>
          <FiVolume2 aria-hidden />
          <input
            aria-label="효과음 볼륨"
            type="range"
            min="0"
            max="100"
            value={level}
            onChange={(e) => setLevel(Number(e.target.value))}
          />
          <span>{level}%</span>
        </label>
      </div>
      <audio ref={player} preload="none"></audio>
    </div>
  );
}

function SwitchTest() {
  const [improved, setImproved] = useState(false);
  const [reading, setReading] = useState('');
  const [enabled, setEnabled] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  function probe() {
    const el = target.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let hits = 0;
    for (const x of [0.12, 0.5, 0.88])
      for (const y of [0.15, 0.5, 0.85]) {
        const top = document.elementFromPoint(
          rect.left + x * rect.width,
          rect.top + y * rect.height,
        );
        if (!top) {
          setReading('스위치가 보이도록 스크롤한 뒤 다시 검사해 주세요.');
          return;
        }
        if (el.contains(top)) hits++;
      }
    setReading('클릭 가능한 지점 ' + hits + ' / 9개');
  }
  return (
    <div className={s.experiment}>
      <div className={s.modes}>
        {['기존 배치', '개선 배치'].map((label, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={improved === Boolean(i)}
            onClick={() => {
              setImproved(Boolean(i));
              setReading('');
              setEnabled(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={s.editor}>
        <div className={s.setting}>
          완성 전 미리 보기
          <button
            role="switch"
            aria-checked={enabled}
            aria-label="완성 전 미리 보기"
            ref={target}
            type="button"
            onClick={() => {
              setEnabled(!enabled);
              setReading(enabled ? '미리 보기를 껐습니다.' : '미리 보기를 켰습니다.');
            }}
          >
            <span />
          </button>
        </div>
        <div className={improved ? s.offer : s.cover}>Pro 구독 혜택</div>
      </div>
      <div className={s.testLine}>
        <button type="button" className="button compact" onClick={probe}>
          가림 검사
        </button>
        <span role="status">{reading || '스위치 안의 9곳을 검사합니다.'}</span>
      </div>
    </div>
  );
}
export function ProjectLab({ project }: { project?: 'softkey' | 'shortus' }) {
  const [active, setActive] = useState<'softkey' | 'shortus'>('softkey');
  const id = project ?? active;
  const sound = id === 'softkey';
  return (
    <section className={s.lab} aria-label="프로젝트 체험">
      {!project && (
        <div className={s.head}>
          <h2>직접 써보는 프로젝트</h2>
          <div className={s.modes}>
            {(['softkey', 'shortus'] as const).map((key, i) => (
              <button
                type="button"
                key={key}
                aria-pressed={id === key}
                onClick={() => setActive(key)}
              >
                {i ? 'ShortUs' : 'Softkey'}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className={project ? s.single : s.pair}>
        <div className={s.copy}>
          <p className="eyebrow">{sound ? 'Softkey · 사운드 디자인' : 'ShortUs · 화면 재현'}</p>
          {project ? (
            <h2>{sound ? '확인음 세 가지 들어보기' : '편집 스위치 가림 검사'}</h2>
          ) : (
            <h3>
              {sound
                ? '같은 버튼도 소리에 따라 다르게 느껴집니다.'
                : '버튼이 보여도 클릭할 수 있을까요?'}
            </h3>
          )}
          <p>
            {sound
              ? '코드로 합성한 세 가지 확인음입니다. 파형을 누르면 같은 길이의 소리가 서로 어떻게 다르게 울리는지 비교할 수 있습니다.'
              : '구독 안내가 편집 스위치 위에 겹쳤습니다. 두 배치에서 가림 검사를 눌러 브라우저가 실제로 어느 요소를 선택하는지 비교해 보세요.'}
          </p>
          {!project && (
            <Link className="button secondary compact" href={'/projects/' + id}>
              {sound ? 'Softkey' : 'ShortUs'} 상세 보기 <FiArrowRight aria-hidden />
            </Link>
          )}
        </div>
        {sound ? <Soundboard /> : <SwitchTest />}
      </div>
    </section>
  );
}
