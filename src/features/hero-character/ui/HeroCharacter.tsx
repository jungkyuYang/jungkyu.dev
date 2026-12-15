'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

import styles from './hero-character.module.css';
import { GAZE_ASSETS, getAtlasCellOffset } from '../config/gazeGrid';
import { useGazeTracker } from '../lib/useGazeTracker';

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
    triggerBlink,
  } = useGazeTracker(atlasSrc);

  const offset = getAtlasCellOffset(cell);
  const showAtlas = isInteractive && atlasReady && !posterFailed;

  const handlePointerDown = () => {
    triggerBlink();
  };

  return (
    <section
      ref={stageRef}
      className={className ? `${styles.stage} ${className}` : styles.stage}
      data-motion-status={motionStatus}
      data-gaze-cell={String(cell)}
      aria-label="포트폴리오 메인 히어로"
    >
      {topBar && <div className={styles.topBarSlot}>{topBar}</div>}

      <div className={styles.figureLayer}>
        <div
          ref={figureRef}
          className={styles.figureBox}
          role="img"
          aria-label={alt}
          onPointerDown={handlePointerDown}
        >
          {posterFailed ? (
            <div className={styles.monogramFallback} aria-hidden="true">
              JY
            </div>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={showAtlas ? `${styles.poster} ${styles.posterHidden}` : styles.poster}
                src={posterSrc}
                alt=""
                width={640}
                height={640}
                fetchPriority="high"
                decoding="async"
                draggable={false}
                onError={() => setPosterFailed(true)}
              />
              {showAtlas && (
                <div
                  className={`${styles.atlas} ${styles.atlasVisible}`}
                  aria-hidden="true"
                  style={{
                    backgroundImage: `url(${atlasSrc})`,
                    backgroundPosition: `${offset.backgroundPositionX} ${offset.backgroundPositionY}`,
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.headlineSlot}>{headline}</div>
        <div className={styles.actionsSlot}>
          {actions}
          {!reducedMotion && !posterFailed && (
            <div className={styles.controlsRow}>
              <button
                type="button"
                className={styles.motionToggle}
                aria-pressed={userPaused}
                onClick={toggleUserPaused}
              >
                <span
                  className={
                    showAtlas ? styles.motionDot : `${styles.motionDot} ${styles.motionDotStatic}`
                  }
                  aria-hidden="true"
                />
                {userPaused ? '캐릭터 움직임 켜기' : '캐릭터 움직임 끄기'}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
