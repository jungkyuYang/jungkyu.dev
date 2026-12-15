import assert from 'node:assert/strict';
import test from 'node:test';

import { resolveGaze, follow } from '../src/features/hero-character/lib/gazeMotion.ts';

const rect = { left: 0, top: 0, width: 768, height: 768 };
test('center and invalid dimensions keep the pupils at rest', () => {
  assert.deepEqual(resolveGaze({ x: 384, y: 329.5 }, rect), { x: 0, y: 0 });
  assert.deepEqual(resolveGaze({ x: 24, y: -500 }, { ...rect, width: 0 }), { x: 0, y: 0 });
});
test('horizontal movement is continuous, including the old direction thresholds', () => {
  let previous = -10;
  for (let x = -768; x <= 1536; x++) {
    const next = resolveGaze({ x, y: 329.5 }, rect);
    assert.ok(next.x > previous);
    if (x > -768) assert.ok(next.x - previous < 0.028);
    assert.equal(next.y, 0);
    previous = next.x;
  }
});
test('all quadrants preserve direction, bounded by the lid opening', () => {
  for (const x of [-5000, 0, 5000])
    for (const y of [-5000, 0, 5000]) {
      const point = resolveGaze({ x: 384 + x, y: 329.5 + y }, rect);
      assert.equal(Math.sign(point.x), Math.sign(x));
      assert.equal(Math.sign(point.y), Math.sign(y));
      assert.ok(Math.hypot(point.x / 10, point.y / 6.3) < 1);
    }
});
test('same response over time on slow and fast screens with no overshoot', () => {
  for (const hz of [30, 60, 90, 120, 144]) {
    let p = { position: 0, velocity: 0 };
    for (let i = 0; i < hz; i++) {
      const next = follow(p.position, p.velocity, 10, 1 / hz);
      assert.ok(next.position >= p.position && next.position <= 10);
      p = next;
      if (i === hz / 2 - 1) assert.ok(Math.abs(p.position - 9.9999218291) < 0.00001);
    }
    assert.ok(Math.abs(10 - p.position) < 0.0001);
  }
});
test('reversal carries velocity and settles without oscillation', () => {
  let p = follow(0, 0, 10, 1 / 60);
  const next = follow(p.position, p.velocity, -10, 1 / 120);
  assert.ok(next.position > p.position);
  p = next;
  for (let i = 0; i < 90; i++) p = follow(p.position, p.velocity, -10, 1 / 120);
  assert.ok(Math.abs(p.position + 10) < 0.001);
});
