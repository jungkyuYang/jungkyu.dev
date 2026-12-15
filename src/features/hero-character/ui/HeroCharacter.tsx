'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import styles from './hero-character.module.css';
import { GAZE_ASSETS, getAtlasCellOffset } from '../config/gazeGrid';
import { useGazeTracker } from '../lib/useGazeTracker';
import type { GazeCellIndex } from '../model/gazeTypes';

export interface HeroCharacterProps {
  posterSrc?: string;
  atlasSrc?: string;
  alt?: string;
  className?: string;
  topBar?: ReactNode;
  headline?: ReactNode;
  actions?: ReactNode;
}

export function HeroCharacter({
  posterSrc = GAZE_ASSETS.posterSrc,
  atlasSrc = GAZE_ASSETS.atlasSrc,
  alt = GAZE_ASSETS.alt,
  className,
  topBar,
  headline,
  actions,
}: HeroCharacterProps) {
  const [posterFailed, setPosterFailed] = useState(false);
  const [fadingCell, setFadingCell] = useState<GazeCellIndex | null>(null);
  const [fadeKey, setFadeKey] = useState(0);
  const prevCellRef = useRef<GazeCellIndex>(4);

  const {
    stageRef,
    figureRef,
    cell,
    atlasReady,
    motionStatus,
    userPaused,
    reducedMotion,
    isInteractive,
    toggleUserPaused,
    reaction,
  } = useGazeTracker(atlasSrc);

  useEffect(() => {
    const prev = prevCellRef.current;
    if (prev !== cell && isInteractive && !reducedMotion) {
      prevCellRef.current = cell;
      setFadingCell(prev);
      setFadeKey((k) => k + 1);
      const timer = window.setTimeout(() => setFadingCell(null), 110);
      return () => window.clearTimeout(timer);
    }
    prevCellRef.current = cell;
    setFadingCell(null);
    return undefined;
  }, [cell, isInteractive, reducedMotion]);

  const offset = getAtlasCellOffset(cell);
  const fadingOffset = fadingCell !== null ? getAtlasCellOffset(fadingCell) : null;
  const showAtlas = isInteractive && atlasReady && !posterFailed;

  return (
    <section
      ref={stageRef}
      className={className ? `${styles.stage} ${className}` : styles.stage}
      data-motion-status={motionStatus}
      data-gaze-cell={String(cell)}
      aria-label="포트폴리오 메인 히어로"
    >
      {topBar}

      <div className={styles.content}>
        <div className={styles.copy}>
          {headline}
          {actions}
        </div>
        <div className={styles.portrait}>
          <svg viewBox="0 0 400 400" className={styles.spark} aria-hidden="true">
            <path d="M41 49Q44 83 72 84Q44 87 41 117Q37 87 10 84Q37 81 41 49" fill="var(--blue)" />
            <path d="M74 27Q76 44 90 45Q76 47 74 63Q72 47 58 45Q72 44 74 27" fill="var(--ink)" />
            <path
              d="M349 80l16-24m-4 39 28-11m-23 28 21 4"
              stroke="var(--ink)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <div className={styles.figureLayer}>
            <button
              type="button"
              ref={figureRef}
              className={styles.figureBox}
              disabled={!showAtlas}
              aria-label={showAtlas ? '양정규 캐릭터에게 인사하기' : alt}
              data-reaction={reaction}
            >
              {posterFailed ? (
                <span className={styles.monogramFallback} aria-hidden="true">
                  JY
                </span>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className={
                      showAtlas ? `${styles.poster} ${styles.posterHidden}` : styles.poster
                    }
                    src={posterSrc}
                    alt=""
                    width={768}
                    height={768}
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    onError={() => setPosterFailed(true)}
                  />
                  {showAtlas && fadingOffset && (
                    <span
                      key={fadeKey}
                      className={styles.atlasPrev}
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url(${atlasSrc})`,
                        backgroundPosition: `${fadingOffset.backgroundPositionX} ${fadingOffset.backgroundPositionY}`,
                      }}
                    />
                  )}
                  {showAtlas && (
                    <span
                      className={`${styles.atlas} ${styles.atlasVisible}`}
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url(${atlasSrc})`,
                        backgroundPosition: `${offset.backgroundPositionX} ${offset.backgroundPositionY}`,
                      }}
                    />
                  )}
                  {showAtlas && (
                    <>
                      <span aria-hidden="true" className={styles.cheeks} />
                      <span
                        aria-hidden="true"
                        className={styles.lids}
                        style={{ backgroundImage: 'url(' + atlasSrc + ')' }}
                      />
                    </>
                  )}
                </>
              )}
            </button>
          </div>

          {!reducedMotion && !posterFailed && (
            <button
              type="button"
              className={styles.motionToggle}
              aria-pressed={userPaused}
              onClick={toggleUserPaused}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={userPaused ? 'M4 2v12l10-6z' : 'M3 2h4v12H3zM10 2h4v12h-4z'} />
              </svg>
              {userPaused ? '움직임 켜기' : '움직임 끄기'}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
