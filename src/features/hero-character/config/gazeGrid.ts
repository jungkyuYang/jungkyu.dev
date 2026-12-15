import type { GazeAxis, GazeCellIndex, GazeDirection } from '../model/gazeTypes';

export const GAZE_ATLAS_COLS = 5;
export const GAZE_ATLAS_ROWS = 2;

export const GAZE_CENTER_CELL: GazeCellIndex = 4;
export const GAZE_BLINK_CELL: GazeCellIndex = 9;

export const GAZE_THRESHOLDS = {
  enter: 0.26,
  exit: 0.18,
  minRadiusPx: 180,
  radiusScale: 0.65,
  eyeLevelRatio: 0.44,
} as const;

export const GAZE_TIMINGS = {
  leaveResetDelayMs: 300,
  blinkDurationMs: 130,
  blinkMinIntervalMs: 5200,
  blinkMaxIntervalMs: 8400,
  tiltMaxDeg: 3.4,
  tiltTimeMs: 134,
} as const;

export const GAZE_ASSETS = {
  posterSrc: '/images/hero-character/center-poster.webp',
  atlasSrc: '/images/hero-character/gaze-atlas.webp',
  alt: '프론트엔드 개발자 양정규의 3D 스타일 캐릭터 일러스트',
} as const;

export const GAZE_CELL_DIRECTION: Record<GazeCellIndex, GazeDirection> = {
  0: 'nw',
  1: 'n',
  2: 'ne',
  3: 'w',
  4: 'c',
  5: 'e',
  6: 'sw',
  7: 's',
  8: 'se',
  9: 'blink',
};

export const GAZE_AXIS_TO_CELL: Record<`${GazeAxis},${GazeAxis}`, GazeCellIndex> = {
  '-1,-1': 0,
  '0,-1': 1,
  '1,-1': 2,
  '-1,0': 3,
  '0,0': 4,
  '1,0': 5,
  '-1,1': 6,
  '0,1': 7,
  '1,1': 8,
};

export function getAtlasCellOffset(cell: GazeCellIndex): {
  col: number;
  row: number;
  backgroundPositionX: string;
  backgroundPositionY: string;
} {
  const col = cell % GAZE_ATLAS_COLS;
  const row = Math.floor(cell / GAZE_ATLAS_COLS);
  const posX = GAZE_ATLAS_COLS > 1 ? (col / (GAZE_ATLAS_COLS - 1)) * 100 : 0;
  const posY = GAZE_ATLAS_ROWS > 1 ? (row / (GAZE_ATLAS_ROWS - 1)) * 100 : 0;

  return {
    col,
    row,
    backgroundPositionX: `${posX}%`,
    backgroundPositionY: `${posY}%`,
  };
}
