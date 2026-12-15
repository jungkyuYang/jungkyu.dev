import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && !/\.\w+$/.test(specifier) && context.parentURL) {
      const candidate = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(candidate))) {
        return nextResolve(pathToFileURL(fileURLToPath(candidate)).href, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const { GAZE_BLINK_CELL, GAZE_CENTER_CELL, getAtlasCellOffset } = await import(
  '../src/features/hero-character/config/gazeGrid.ts'
);
const { resolveAxisWithHysteresis, resolveGazeCell } = await import(
  '../src/features/hero-character/lib/resolveGazeCell.ts'
);

const STAGE = { left: 500, top: 200, width: 300, height: 300 };
// Center is (650, 200 + 300 * 0.44 = 332), radius is max(300 * 0.65, 180) = 195

test('resolveGazeCell maps all 9 directions accurately around eye level center', () => {
  const cases = [
    { name: 'nw', x: 450, y: 150, expected: 0 },
    { name: 'n', x: 650, y: 150, expected: 1 },
    { name: 'ne', x: 850, y: 150, expected: 2 },
    { name: 'w', x: 450, y: 332, expected: 3 },
    { name: 'c', x: 650, y: 332, expected: 4 },
    { name: 'e', x: 850, y: 332, expected: 5 },
    { name: 'sw', x: 450, y: 520, expected: 6 },
    { name: 's', x: 650, y: 520, expected: 7 },
    { name: 'se', x: 850, y: 520, expected: 8 },
  ] as const;

  for (const item of cases) {
    const resolved = resolveGazeCell({ x: item.x, y: item.y }, STAGE, GAZE_CENTER_CELL);
    assert.equal(resolved.cell, item.expected, `direction ${item.name}`);
    assert.equal(resolved.direction, item.name);
  }
});

test('resolveAxisWithHysteresis prevents boundary jitter between center and outer cells', () => {
  // Entering +1 requires >= 0.26
  assert.equal(resolveAxisWithHysteresis(0.25, 0), 0);
  assert.equal(resolveAxisWithHysteresis(0.27, 0), 1);

  // Staying in +1 tolerates jitter down to 0.18 (does NOT bounce back to 0 at 0.22)
  assert.equal(resolveAxisWithHysteresis(0.22, 1), 1);
  assert.equal(resolveAxisWithHysteresis(0.19, 1), 1);
  assert.equal(resolveAxisWithHysteresis(0.17, 1), 0);

  // Symmetric negative side
  assert.equal(resolveAxisWithHysteresis(-0.25, 0), 0);
  assert.equal(resolveAxisWithHysteresis(-0.27, 0), -1);
  assert.equal(resolveAxisWithHysteresis(-0.21, -1), -1);
  assert.equal(resolveAxisWithHysteresis(-0.17, -1), 0);

  // Rapid sweep across center jumps directly to opposite side
  assert.equal(resolveAxisWithHysteresis(-0.4, 1), -1);
  assert.equal(resolveAxisWithHysteresis(0.4, -1), 1);
});

test('resolveGazeCell safely falls back to center for degenerate rect or blink prevCell', () => {
  const zeroRect = resolveGazeCell({ x: 100, y: 100 }, { left: 0, top: 0, width: 0, height: 0 });
  assert.equal(zeroRect.cell, GAZE_CENTER_CELL);

  const fromBlink = resolveGazeCell({ x: 650, y: 350 }, STAGE, GAZE_BLINK_CELL);
  assert.equal(fromBlink.cell, GAZE_CENTER_CELL);
});

test('getAtlasCellOffset computes exact percentage offsets for 5x2 atlas', () => {
  assert.deepEqual(getAtlasCellOffset(0), {
    col: 0,
    row: 0,
    backgroundPositionX: '0%',
    backgroundPositionY: '0%',
  });
  assert.deepEqual(getAtlasCellOffset(4), {
    col: 4,
    row: 0,
    backgroundPositionX: '100%',
    backgroundPositionY: '0%',
  });
  assert.deepEqual(getAtlasCellOffset(9), {
    col: 4,
    row: 1,
    backgroundPositionX: '100%',
    backgroundPositionY: '100%',
  });
});
