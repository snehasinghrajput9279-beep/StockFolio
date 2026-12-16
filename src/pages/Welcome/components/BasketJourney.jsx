import { useEffect, useState } from "react";
import clsx from "../../../lib/clsx";
import { JOURNEY_STEPS, SAMPLE_BASKETS, describeStep } from "../content";
import styles from "./BasketJourney.module.css";

const STEP_INTERVAL_MS = 2600;
const TABS = Object.keys(SAMPLE_BASKETS);

/** Animated walk-through of the basket flow, shown over the hero path. */
export default function BasketJourney() {
  const [tab, setTab] = useState(TABS[0]);
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => setStep((current) => (current + 1) % JOURNEY_STEPS.length), STEP_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const basket = SAMPLE_BASKETS[tab];
  const card = describeStep(step, basket);
  const progress = ((step + 0.5) / JOURNEY_STEPS.length) * 100;

  return (
    <div className={styles.journey} onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className={styles.tabs} role="tablist" aria-label="Sample baskets">
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            role="tab"
            aria-selected={tab === name}
            className={clsx(styles.tab, tab === name && styles.activeTab)}
            onClick={() => {
              setTab(name);
              setStep(0);
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <div className={styles.track}>
        <span className={styles.line} />
        <span className={styles.progress} style={{ width: `${progress}%` }} />

        <ol className={styles.steps}>
          {JOURNEY_STEPS.map((label, index) => (
            <li key={label} style={{ left: `${((index + 0.5) / JOURNEY_STEPS.length) * 100}%` }}>
              <button
                type="button"
                className={clsx(styles.step, index <= step && styles.reached, index === step && styles.current)}
                onClick={() => setStep(index)}
              >
                <span className={styles.dot} />
                {label}
              </button>
            </li>
          ))}
        </ol>

        <div className={styles.cardStack} aria-live="polite">
          <div className={styles.ghost} />
          <div className={clsx(styles.ghost, styles.ghostBack)} />
          <div className={styles.card} key={`${tab}-${step}`}>
            <span className={styles.logo}>{basket.symbol.slice(0, 2)}</span>
            <span className={styles.text}>
              <strong>{card.title}</strong>
              <small>{card.meta}</small>
            </span>
            <span className={clsx(styles.status, step === 3 && styles.done)}>{card.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
