import { useId } from "react";
import clsx from "../../lib/clsx";
import styles from "./TextField.module.css";

export default function TextField({ label, hint, error, prefix, className, ...inputProps }) {
  const id = useId();
  const describedBy = error || hint ? `${id}-help` : undefined;

  return (
    <div className={clsx(styles.field, className)}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <div className={clsx(styles.control, error && styles.invalid, inputProps.disabled && styles.disabled)}>
        {prefix && <span className={styles.prefix}>{prefix}</span>}
        <input id={id} className={styles.input} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...inputProps} />
      </div>
      {(error || hint) && (
        <p id={describedBy} className={error ? styles.error : styles.hint}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
