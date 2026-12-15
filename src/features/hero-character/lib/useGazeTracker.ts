'use client';

import { useEffect, useRef, useState } from 'react';

import { follow, resolveGaze } from './gazeMotion';
import type { CharacterReaction, GazePoint } from '../model/gazeTypes';

const pauseKey = 'jungkyu.character.paused';
export function useGazeTracker(ready: boolean) {
  const stageRef = useRef<HTMLElement | null>(null);
  const figureRef = useRef<HTMLButtonElement | null>(null);
  const [userPaused, setPaused] = useState(false);
  const [reducedMotion, setReduced] = useState(false);
  const [reaction, setReaction] = useState<CharacterReaction>('neutral');
  const [initialized, setInitialized] = useState(false);
  const isInteractive = initialized && ready && !reducedMotion && !userPaused;
  const motionStatus = reducedMotion
    ? 'reduced-motion'
    : userPaused
      ? 'user-paused'
      : ready
        ? 'interactive'
        : 'static-poster';

  useEffect(() => {
    try {
      setPaused(sessionStorage.getItem(pauseKey) === '1');
    } catch {
      /* Storage may be blocked. */
    }
    setInitialized(true);
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const figure = figureRef.current;
    if (!stage || !figure || !isInteractive) return;
    const header = document.querySelector<HTMLElement>('[data-character-controls]');
    const areas = header ? [stage, header] : [stage];
    const eyes = figure.querySelectorAll('[data-iris]');
    const rest = { x: 0, y: 0 };
    let pointer: GazePoint | null = null;
    let target = rest;
    let horizontal = { position: 0, velocity: 0 };
    let vertical = { position: 0, velocity: 0 };
    let frame = 0,
      previous = 0;
    let hoverTimer = 0,
      expressionTimer = 0,
      blinkTimer = 0;
    let visible = true;
    let active: Element | null = null;
    let lastWink = -Infinity;
    let busy: CharacterReaction = 'neutral';
    const running = () => visible && !document.hidden;
    const paint = () => {
      const value =
        'translate(' + horizontal.position.toFixed(3) + ' ' + vertical.position.toFixed(3) + ')';
      eyes.forEach((eye) => eye.setAttribute('transform', value));
    };
    const tick = (now: number) => {
      frame = 0;
      const dt = (now - previous) / 1000;
      previous = now;
      horizontal = follow(horizontal.position, horizontal.velocity, target.x, dt);
      vertical = follow(vertical.position, vertical.velocity, target.y, dt);
      if (
        Math.hypot(horizontal.position - target.x, vertical.position - target.y) < 0.006 &&
        Math.hypot(horizontal.velocity, vertical.velocity) < 0.15
      ) {
        horizontal = { position: target.x, velocity: 0 };
        vertical = { position: target.y, velocity: 0 };
      } else frame = requestAnimationFrame(tick);
      paint();
    };
    const aim = (point: GazePoint | null) => {
      if (!running()) return;
      pointer = point;
      target = point ? resolveGaze(point, figure.getBoundingClientRect()) : rest;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    const express = (next: CharacterReaction, duration: number) => {
      window.clearTimeout(expressionTimer);
      busy = next;
      setReaction(next);
      expressionTimer = window.setTimeout(() => {
        busy = 'neutral';
        setReaction('neutral');
      }, duration);
    };
    const blink = () => {
      if (running() && busy === 'neutral' && !active) express('blink', 190);
      blinkTimer = window.setTimeout(blink, 5200 + Math.random() * 3400);
    };
    const hover = (control: Element | null) => {
      if (control === active) return;
      active = control;
      window.clearTimeout(hoverTimer);
      if (!control || control === figure) return;
      hoverTimer = window.setTimeout(() => {
        if (!running() || busy !== 'neutral' || performance.now() - lastWink < 1800) return;
        lastWink = performance.now();
        express('wink', 480);
      }, 260);
    };
    const move = (event: PointerEvent) => {
      if (!running() || event.pointerType === 'touch') return;
      const control = event.target instanceof Element ? event.target.closest('a,button') : null;
      hover(areas.some((area) => area.contains(control)) ? control : null);
      aim({ x: event.clientX, y: event.clientY });
    };
    const focus = (event: FocusEvent) => {
      const control = event.target;
      if (!(control instanceof Element) || !control.matches('a:focus-visible,button:focus-visible'))
        return;
      const rect = control.getBoundingClientRect();
      hover(control);
      aim({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    };
    const press = (event: Event) => {
      if (
        !running() ||
        busy === 'nod' ||
        !(event.target instanceof Element) ||
        !event.target.closest('a,button')
      )
        return;
      window.clearTimeout(hoverTimer);
      express('nod', 520);
    };
    const leave = () => {
      hover(null);
      aim(null);
    };
    const refresh = () => {
      if (pointer) aim(pointer);
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      window.clearTimeout(hoverTimer);
      window.clearTimeout(expressionTimer);
      window.clearTimeout(blinkTimer);
      horizontal = vertical = { position: 0, velocity: 0 };
      pointer = null;
      target = rest;
      active = null;
      busy = 'neutral';
      setReaction('neutral');
      paint();
    };
    const sync = () => {
      if (!running()) reset();
      else {
        window.clearTimeout(blinkTimer);
        blinkTimer = window.setTimeout(blink, 6000);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(figure);
    sync();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('blur', leave);
    window.addEventListener('scroll', refresh, { passive: true });
    window.addEventListener('resize', refresh);
    document.documentElement.addEventListener('mouseleave', leave);
    document.addEventListener('visibilitychange', sync);
    for (const area of areas) {
      area.addEventListener('focusin', focus);
      area.addEventListener('focusout', leave);
      area.addEventListener('click', press);
    }
    return () => {
      observer.disconnect();
      reset();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('blur', leave);
      window.removeEventListener('scroll', refresh);
      window.removeEventListener('resize', refresh);
      document.documentElement.removeEventListener('mouseleave', leave);
      document.removeEventListener('visibilitychange', sync);
      for (const area of areas) {
        area.removeEventListener('focusin', focus);
        area.removeEventListener('focusout', leave);
        area.removeEventListener('click', press);
      }
    };
  }, [isInteractive]);
  return {
    stageRef,
    figureRef,
    motionStatus,
    userPaused,
    reducedMotion,
    isInteractive,
    reaction,
    toggleUserPaused: () => {
      setPaused(!userPaused);
      try {
        sessionStorage.setItem(pauseKey, userPaused ? '0' : '1');
      } catch {
        /* Keep the in-memory setting. */
      }
    },
  };
}
