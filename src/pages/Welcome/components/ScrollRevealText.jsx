import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./ScrollRevealText.module.css";

const DIM_OPACITY = 0.22;

function splitLines(lines) {
  let position = 0;
  return lines.map((line) => line.split(" ").map((word) => ({ word, position: position++ })));
}

/** Lights up words one by one as the block scrolls through the viewport. */
export default function ScrollRevealText({ lines }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  const lineWords = useMemo(() => splitLines(lines), [lines]);
  const total = lineWords.reduce((sum, line) => sum + line.length, 0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.9;
      const distance = viewport * 0.55 + rect.height;
      setProgress(Math.min(1, Math.max(0, (start - rect.top) / distance)));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <p ref={ref} className={styles.text}>
      {lineWords.map((line, lineIndex) => (
        <span key={lineIndex} className={styles.line}>
          {line.map(({ word, position }) => {
            const lit = Math.min(1, Math.max(0, progress * total * 1.1 - position));
            return (
              <span key={position} style={{ opacity: DIM_OPACITY + (1 - DIM_OPACITY) * lit }}>
                {word}{" "}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}
