declare module '*.css';
declare module '*.scss';
declare module '*.svg';
declare module '*.png';
declare module '*.jpg';
declare module '*.webp';

interface Window {
  gtag?: (..._args: unknown[]) => void;
}
