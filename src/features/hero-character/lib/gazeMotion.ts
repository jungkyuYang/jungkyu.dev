import type { GazePoint, GazeStageRect } from '../model/gazeTypes';

// Project a pointer at finite depth onto the eyes. A shared offset keeps the
// pupils parallel even when the cursor passes between them.
export function resolveGaze(pointer: GazePoint, rect: GazeStageRect): GazePoint {
  if (!(rect.width > 0 && rect.height > 0)) return { x: 0, y: 0 };
  const x = (pointer.x - rect.left - rect.width * 0.5) / rect.width;
  const y = (pointer.y - rect.top - rect.height * (329.5 / 768)) / rect.height;
  const depth = Math.hypot(x, y, 0.47);
  return { x: (8.8 * x) / depth, y: (5.4 * y) / depth };
}

// Exact solution for a critically damped spring, in portrait units per second.
// This retains velocity when a new pointer event arrives between display frames.
export function follow(position: number, velocity: number, target: number, seconds: number) {
  const omega = 29;
  const dt = Math.max(0, Math.min(seconds, 0.064));
  const decay = Math.exp(-omega * dt);
  const offset = position - target;
  const speed = velocity + omega * offset;
  return {
    position: target + (offset + speed * dt) * decay,
    velocity: (velocity - omega * speed * dt) * decay,
  };
}
