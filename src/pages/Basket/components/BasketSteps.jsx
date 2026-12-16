import { Check } from "lucide-react";
import clsx from "../../../lib/clsx";
import styles from "./BasketSteps.module.css";

const STEPS = ["Select stocks", "Set allocation", "Review", "Done"];

export default function BasketSteps({ current }) {
  return (
    <ol className={styles.steps} aria-label="Basket progress">
      {STEPS.map((label, index) => {
        const step = index + 1;
        const state = step < current ? "complete" : step === current ? "current" : "upcoming";
        return (
          <li key={label} className={clsx(styles.step, styles[state])} aria-current={state === "current" ? "step" : undefined}>
            <span className={styles.marker}>{state === "complete" ? <Check size={12} strokeWidth={3} /> : step}</span>
            <span className={styles.label}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}
