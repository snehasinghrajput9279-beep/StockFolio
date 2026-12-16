import clsx from "../../lib/clsx";
import styles from "./StatTile.module.css";

export default function StatTile({ label, value, hint, tone }) {
  return (
    <div className={styles.tile}>
      <span className={styles.label}>{label}</span>
      <strong className={clsx(styles.value, "tabular", tone && styles[tone])}>{value}</strong>
      {hint && <span className={clsx(styles.hint, tone && styles[tone])}>{hint}</span>}
    </div>
  );
}
