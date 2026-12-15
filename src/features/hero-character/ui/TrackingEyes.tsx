import { useId } from 'react';

import styles from './hero-character.module.css';
import { EYES } from '../config/portrait';

// The upper lashes and corners belong to the portrait. Only the interior of
// each opening is painted here, with a fixed shadow under the upper lid.
export function TrackingEyes() {
  const id = useId().replace(/:/g, '');
  return (
    <svg className={styles.eyes} viewBox="0 0 768 768" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id + 'white'} cx="50%" cy="68%" r="64%">
          <stop stopColor="#f4f1ec" />
          <stop offset=".55" stopColor="#e4dfda" />
          <stop offset=".9" stopColor="#c3b4a8" />
          <stop offset="1" stopColor="#a28271" />
        </radialGradient>
        <radialGradient id={id + 'brown'} cx=".5" cy=".62" r=".54">
          <stop offset=".4" stopColor="#261512" />
          <stop offset=".68" stopColor="#704027" />
          <stop offset=".87" stopColor="#45271c" />
          <stop offset="1" stopColor="#211513" />
        </radialGradient>
        <linearGradient id={id + 'shadow'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#2a1005" stopOpacity=".65" />
          <stop offset=".45" stopColor="#402318" stopOpacity=".05" />
          <stop offset="1" stopColor="#402318" stopOpacity="0" />
        </linearGradient>
        {EYES.map(({ outline, cx }) => (
          <clipPath key={cx} id={id + 'clip' + Math.round(cx)}>
            <path d={outline} />
          </clipPath>
        ))}
      </defs>
      {EYES.map(({ outline, cx, cy }) => (
        <g key={cx} clipPath={'url(#' + id + 'clip' + Math.round(cx) + ')'}>
          <path d={outline} fill={'url(#' + id + 'white)'} />
          <g transform={'translate(' + cx + ' ' + cy + ')'}>
            <g data-iris="" transform="translate(0 0)">
              <circle r="14.45" fill={'url(#' + id + 'brown)'} stroke="#201612" strokeWidth="1.2" />
              <circle r="8.8" fill="#131213" />
              <circle cx="5.7" cy="-5.1" r="2.65" fill="#fff" opacity=".94" />
              <circle cx="-4.5" cy="7.2" r=".95" fill="#e6c798" opacity=".19" />
            </g>
          </g>
          <path d={outline} fill={'url(#' + id + 'shadow)'} />
        </g>
      ))}
    </svg>
  );
}
