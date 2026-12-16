import clsx from "../../lib/clsx";
import styles from "./Chip.module.css";

export default function Chip({ active = false, className, children, ...props }) {
  return (
    <button type="button" className={clsx(styles.chip, active && styles.active, className)} aria-pressed={active} {...props}>
      {children}
    </button>
  );
}
