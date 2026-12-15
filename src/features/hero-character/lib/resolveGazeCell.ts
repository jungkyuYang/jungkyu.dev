import {
  GAZE_AXIS_TO_CELL,
  GAZE_CELL_DIRECTION,
  GAZE_CENTER_CELL,
  GAZE_THRESHOLDS,
} from '../config/gazeGrid';
import type {
  GazeAxis,
  GazeCellIndex,
  GazePointer,
  GazeResolvedState,
  GazeStageRect,
} from '../model/gazeTypes';

function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(max, Math.max(min, value));
}

export function resolveAxisWithHysteresis(
  normalized: number,
  prevAxis: GazeAxis,
  enter = GAZE_THRESHOLDS.enter,
  exit = GAZE_THRESHOLDS.exit,
): GazeAxis {
  if (prevAxis === -1) {
    if (normalized >= enter) return 1;
    return normalized > -exit ? 0 : -1;
  }
  if (prevAxis === 1) {
    if (normalized <= -enter) return -1;
    return normalized < exit ? 0 : 1;
  }
  if (normalized <= -enter) return -1;
  if (normalized >= enter) return 1;
  return 0;
}

export function getAxisFromCell(cell: GazeCellIndex): { axisX: GazeAxis; axisY: GazeAxis } {
  if (cell === 9) {
    return { axisX: 0, axisY: 0 };
  }
  const col = cell % 3;
  const row = Math.floor(cell / 3);
  return {
    axisX: (col - 1) as GazeAxis,
    axisY: (row - 1) as GazeAxis,
  };
}

export function resolveGazeCell(
  pointer: GazePointer,
  rect: GazeStageRect,
  prevCell: GazeCellIndex = GAZE_CENTER_CELL,
): GazeResolvedState {
  if (rect.width <= 0 || rect.height <= 0) {
    return {
      cell: GAZE_CENTER_CELL,
      direction: GAZE_CELL_DIRECTION[GAZE_CENTER_CELL],
      axisX: 0,
      axisY: 0,
      normalizedX: 0,
      normalizedY: 0,
    };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height * GAZE_THRESHOLDS.eyeLevelRatio;
  const radiusX = Math.max(rect.width * GAZE_THRESHOLDS.radiusScale, GAZE_THRESHOLDS.minRadiusPx);
  const radiusY = Math.max(rect.height * GAZE_THRESHOLDS.radiusScale, GAZE_THRESHOLDS.minRadiusPx);

  const normalizedX = clamp((pointer.x - centerX) / radiusX, -1, 1);
  const normalizedY = clamp((pointer.y - centerY) / radiusY, -1, 1);

  const prev = getAxisFromCell(prevCell);
  const axisX = resolveAxisWithHysteresis(normalizedX, prev.axisX);
  const axisY = resolveAxisWithHysteresis(normalizedY, prev.axisY);
  const cell = GAZE_AXIS_TO_CELL[`${axisX},${axisY}`];

  return {
    cell,
    direction: GAZE_CELL_DIRECTION[cell],
    axisX,
    axisY,
    normalizedX,
    normalizedY,
  };
}
