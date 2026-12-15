'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { resolveGazeCell } from './resolveGazeCell';
import { GAZE_ASSETS, GAZE_BLINK_CELL, GAZE_CENTER_CELL, GAZE_TIMINGS } from '../config/gazeGrid';
import type { CharacterMotionStatus, GazeCellIndex } from '../model/gazeTypes';

export interface UseGazeTrackerResult {
  stageRef: React.RefObject<HTMLElement | null>;
  figureRef: React.RefObject<HTMLButtonElement | null>;
  cell: GazeCellIndex;
  atlasReady: boolean;
  motionStatus: CharacterMotionStatus;
  userPaused: boolean;
  reducedMotion: boolean;
  isInteractive: boolean;
  toggleUserPaused: () => void;
  reaction: 'neutral' | 'wink' | 'nod';
}

export function useGazeTracker(atlasSrc: string = GAZE_ASSETS.atlasSrc): UseGazeTrackerResult {
  const stageRef = useRef<HTMLElement | null>(null);
  const figureRef = useRef<HTMLButtonElement | null>(null);
  const [reaction, setReaction] = useState<UseGazeTrackerResult['reaction']>('neutral');
  const [cell, setCell] = useState<GazeCellIndex>(GAZE_CENTER_CELL);
  const [atlasReady, setAtlasReady] = useState(false);
  const [atlasFailed, setAtlasFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  const cellRef = useRef<GazeCellIndex>(GAZE_CENTER_CELL);
  const targetTiltRef = useRef({ nx: 0, ny: 0 });
  const currentTiltRef = useRef({ nx: 0, ny: 0 });
  const tiltRafRef = useRef<number | null>(null);
  const pointerRafRef = useRef<number | null>(null);
  const pendingPointerRef = useRef<{ x: number; y: number } | null>(null);
  const leaveTimerRef = useRef<number | null>(null);
  const blinkIntervalTimerRef = useRef<number | null>(null);
  const blinkEndTimerRef = useRef<number | null>(null);

  const isInteractive = atlasReady && !atlasFailed && !reducedMotion && !userPaused;
  const isActivelyRunning = isInteractive && inViewport && tabVisible;

  const motionStatus: CharacterMotionStatus = reducedMotion
    ? 'reduced-motion'
    : userPaused
      ? 'user-paused'
      : atlasFailed
        ? 'atlas-fallback'
        : atlasReady
          ? 'interactive'
          : 'static-poster';

  const applyFigureVars = useCallback((nx: number, ny: number) => {
    const el = figureRef.current;
    if (!el) return;
    const ry = (nx * GAZE_TIMINGS.tiltMaxDeg).toFixed(2);
    const rx = (-ny * GAZE_TIMINGS.tiltMaxDeg).toFixed(2);
    el.style.setProperty('--gaze-nx', nx.toFixed(3));
    el.style.setProperty('--gaze-ny', ny.toFixed(3));
    el.style.setProperty('--gaze-rx', `${rx}deg`);
    el.style.setProperty('--gaze-ry', `${ry}deg`);
  }, []);

  const resetFigureVars = useCallback(() => {
    targetTiltRef.current = { nx: 0, ny: 0 };
    currentTiltRef.current = { nx: 0, ny: 0 };
    if (tiltRafRef.current !== null) {
      window.cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    applyFigureVars(0, 0);
  }, [applyFigureVars]);

  const startTiltLoop = useCallback(() => {
    if (tiltRafRef.current !== null) return;
    let lastTime = performance.now();
    const step = (now: number) => {
      const blend = 1 - Math.exp(-Math.max(0, now - lastTime) / GAZE_TIMINGS.tiltTimeMs);
      lastTime = now;
      const cur = currentTiltRef.current;
      const tgt = targetTiltRef.current;
      cur.nx += (tgt.nx - cur.nx) * blend;
      cur.ny += (tgt.ny - cur.ny) * blend;
      applyFigureVars(cur.nx, cur.ny);

      if (Math.abs(tgt.nx - cur.nx) < 0.002 && Math.abs(tgt.ny - cur.ny) < 0.002) {
        cur.nx = tgt.nx;
        cur.ny = tgt.ny;
        applyFigureVars(cur.nx, cur.ny);
        tiltRafRef.current = null;
        return;
      }
      tiltRafRef.current = window.requestAnimationFrame(step);
    };
    tiltRafRef.current = window.requestAnimationFrame(step);
  }, [applyFigureVars]);

  const commitCell = useCallback((nextCell: GazeCellIndex) => {
    if (cellRef.current !== nextCell) {
      cellRef.current = nextCell;
      setCell(nextCell);
    }
  }, []);

  const cancelBlink = useCallback(() => {
    if (blinkEndTimerRef.current !== null) {
      window.clearTimeout(blinkEndTimerRef.current);
      blinkEndTimerRef.current = null;
    }
    if (cellRef.current === GAZE_BLINK_CELL) {
      commitCell(GAZE_CENTER_CELL);
    }
  }, [commitCell]);

  // 1. OS prefers-reduced-motion subscription
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // 2. Preload & decode sprite atlas off-screen before activating interactive mode
  useEffect(() => {
    if (reducedMotion || userPaused || atlasReady || atlasFailed) return;
    let cancelled = false;
    const img = new window.Image();
    img.decoding = 'async';
    img.src = atlasSrc;

    const onReady = () => {
      if (!cancelled) setAtlasReady(true);
    };
    const onFail = () => {
      if (!cancelled) setAtlasFailed(true);
    };

    if (typeof img.decode === 'function') {
      img.decode().then(onReady).catch(onFail);
    } else {
      img.onload = onReady;
      img.onerror = onFail;
    }

    return () => {
      cancelled = true;
    };
  }, [atlasSrc, reducedMotion, userPaused, atlasReady, atlasFailed]);

  // 3. Viewport & tab visibility observers (pause tracking/blink when offscreen)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // 4. Reset immediately whenever motion becomes inactive
  useEffect(() => {
    if (!isActivelyRunning) {
      cancelBlink();
      commitCell(GAZE_CENTER_CELL);
      resetFigureVars();
    }
  }, [isActivelyRunning, cancelBlink, commitCell, resetFigureVars]);

  // 5. Mouse pointer tracking with rAF throttling + leave reset
  useEffect(() => {
    if (!isActivelyRunning) return;

    const processPointer = () => {
      pointerRafRef.current = null;
      const pointer = pendingPointerRef.current;
      const targetEl = figureRef.current ?? stageRef.current;
      if (!pointer || !targetEl) return;

      const rect = targetEl.getBoundingClientRect();
      const resolved = resolveGazeCell(pointer, rect, cellRef.current);
      cancelBlink();
      commitCell(resolved.cell);
      targetTiltRef.current = { nx: resolved.normalizedX, ny: resolved.normalizedY };
      startTiltLoop();
    };

    const track = (x: number, y: number) => {
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
      pendingPointerRef.current = { x, y };
      if (pointerRafRef.current === null) {
        pointerRafRef.current = window.requestAnimationFrame(processPointer);
      }
    };

    const stage = stageRef.current;
    let hoverTimer: number | undefined;
    let nodTimer: number | undefined;
    let lastWink = -Infinity;
    let activeControl: Element | null = null;

    const reactTo = (control: Element | null) => {
      if (control === activeControl) return;
      activeControl = control;
      window.clearTimeout(hoverTimer);
      if (nodTimer !== undefined) return;
      setReaction('neutral');
      if (!control) return;
      hoverTimer = window.setTimeout(() => {
        if (performance.now() - lastWink < 850) return;
        lastWink = performance.now();
        setReaction('wink');
      }, 135);
    };

    const handlePress = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest('a,button') || nodTimer !== undefined)
        return;
      window.clearTimeout(hoverTimer);
      setReaction('nod');
      nodTimer = window.setTimeout(() => {
        nodTimer = undefined;
        setReaction('neutral');
      }, 520);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const control = e.target instanceof Element ? e.target.closest('a, button') : null;
      reactTo(stage?.contains(control) && control !== figureRef.current ? control : null);
      track(e.clientX, e.clientY);
    };

    const handleFocus = (e: FocusEvent) => {
      const control = e.target;
      if (
        !(control instanceof Element) ||
        !control.matches('a:focus-visible, button:focus-visible')
      )
        return;
      if (control === figureRef.current) return;
      const rect = control.getBoundingClientRect();
      reactTo(control);
      track(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    const handlePointerLeave = () => {
      reactTo(null);
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
      }
      leaveTimerRef.current = window.setTimeout(() => {
        leaveTimerRef.current = null;
        commitCell(GAZE_CENTER_CELL);
        targetTiltRef.current = { nx: 0, ny: 0 };
        startTiltLoop();
      }, GAZE_TIMINGS.leaveResetDelayMs);
    };

    stage?.addEventListener('click', handlePress);
    stage?.addEventListener('focusin', handleFocus);
    stage?.addEventListener('focusout', handlePointerLeave);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.clearTimeout(hoverTimer);
      window.clearTimeout(nodTimer);
      setReaction('neutral');
      stage?.removeEventListener('click', handlePress);
      if (tiltRafRef.current !== null) {
        window.cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
      }
      stage?.removeEventListener('focusin', handleFocus);
      stage?.removeEventListener('focusout', handlePointerLeave);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('mouseleave', handlePointerLeave);
      if (pointerRafRef.current !== null) {
        window.cancelAnimationFrame(pointerRafRef.current);
        pointerRafRef.current = null;
      }
      if (leaveTimerRef.current !== null) {
        window.clearTimeout(leaveTimerRef.current);
        leaveTimerRef.current = null;
      }
    };
  }, [isActivelyRunning, cancelBlink, commitCell, startTiltLoop]);

  // 6. Calm idle blink (only while centered & active)
  useEffect(() => {
    if (!isActivelyRunning) return;

    const scheduleNextBlink = () => {
      const span = GAZE_TIMINGS.blinkMaxIntervalMs - GAZE_TIMINGS.blinkMinIntervalMs;
      const delay = GAZE_TIMINGS.blinkMinIntervalMs + Math.round(Math.random() * span);
      blinkIntervalTimerRef.current = window.setTimeout(() => {
        if (cellRef.current === GAZE_CENTER_CELL) {
          commitCell(GAZE_BLINK_CELL);
          blinkEndTimerRef.current = window.setTimeout(() => {
            blinkEndTimerRef.current = null;
            if (cellRef.current === GAZE_BLINK_CELL) {
              commitCell(GAZE_CENTER_CELL);
            }
          }, GAZE_TIMINGS.blinkDurationMs);
        }
        scheduleNextBlink();
      }, delay);
    };

    scheduleNextBlink();

    return () => {
      if (blinkIntervalTimerRef.current !== null) {
        window.clearTimeout(blinkIntervalTimerRef.current);
        blinkIntervalTimerRef.current = null;
      }
      if (blinkEndTimerRef.current !== null) {
        window.clearTimeout(blinkEndTimerRef.current);
        blinkEndTimerRef.current = null;
      }
    };
  }, [isActivelyRunning, commitCell]);

  const toggleUserPaused = useCallback(() => {
    setUserPaused((prev) => !prev);
  }, []);

  return {
    stageRef,
    figureRef,
    cell,
    atlasReady,
    motionStatus,
    userPaused,
    reducedMotion,
    isInteractive,
    toggleUserPaused,
    reaction: isActivelyRunning ? reaction : 'neutral',
  };
}
