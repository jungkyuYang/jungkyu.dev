// Coordinates refer to the 768px square portrait, independent of its CSS size.
export const GAZE_ASSETS = {
  posterSrc: '/images/hero-character/center-poster.webp',
  atlasSrc: '/images/hero-character/gaze-atlas.webp',
  alt: '프론트엔드 개발자 양정규의 3D 스타일 캐릭터 일러스트',
} as const;

export const EYES = [
  {
    cx: 332.4,
    cy: 329.5,
    outline: 'M301 331 C311 310 347 305 354.5 339.5 C340 346 314 345 301 331Z',
  },
  {
    cx: 435.8,
    cy: 329.5,
    outline: 'M413.5 339.5 C421 305 457 310 467 331 C454 345 428 346 413.5 339.5Z',
  },
] as const;
