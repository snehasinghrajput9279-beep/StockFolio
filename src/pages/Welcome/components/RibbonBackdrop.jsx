import { useId } from "react";
import styles from "./RibbonBackdrop.module.css";

const RIBBON = "M-80 560 C 220 520, 430 380, 640 440 S 780 600, 1010 600 S 1320 500, 1540 450";
const HILL = `${RIBBON} L1540 960 L-80 960 Z`;

/** Glowing path across rolling terrain, drawn in SVG so it scales crisply. */
export default function RibbonBackdrop() {
  const id = useId();

  return (
    <div className={styles.backdrop} aria-hidden="true">
      <svg viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice" className={styles.svg}>
        <defs>
          <linearGradient id={`${id}-hill`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#3f8f3a" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#1c4a2c" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#0a1d15" stopOpacity="0" />
          </linearGradient>
          <filter id={`${id}-wide`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="38" />
          </filter>
          <filter id={`${id}-soft`} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        <ellipse cx="900" cy="300" rx="520" ry="160" fill="#3c8a3a" opacity="0.18" filter={`url(#${id}-wide)`} />
        <path d={HILL} fill={`url(#${id}-hill)`} />
        <path d={RIBBON} className={styles.glow} stroke="#58a845" strokeWidth="120" filter={`url(#${id}-wide)`} />
        <path d={RIBBON} className={styles.glow} stroke="#8fd174" strokeWidth="22" filter={`url(#${id}-soft)`} />
        <path d={RIBBON} className={styles.core} stroke="#dcf7cc" strokeWidth="2" />
      </svg>
      <div className={styles.grain} />
    </div>
  );
}
