export type GazeAxis = -1 | 0 | 1;

export type GazeDirection = 'nw' | 'n' | 'ne' | 'w' | 'c' | 'e' | 'sw' | 's' | 'se' | 'blink';

export type GazeCellIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface GazePointer {
  x: number;
  y: number;
}

export interface GazeStageRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface GazeResolvedState {
  cell: GazeCellIndex;
  direction: GazeDirection;
  axisX: GazeAxis;
  axisY: GazeAxis;
  normalizedX: number;
  normalizedY: number;
}

export type CharacterMotionStatus =
  | 'static-poster'
  | 'interactive'
  | 'reduced-motion'
  | 'user-paused'
  | 'atlas-fallback';
