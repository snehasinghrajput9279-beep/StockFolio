import clsx from "../../lib/clsx";
import styles from "./SegmentedControl.module.css";

export default function SegmentedControl({ options, value, onChange, label, size = "md", tone }) {
  return (
    <div className={clsx(styles.group, styles[size], tone === "dark" && styles.dark)} role="tablist" aria-label={label}>
      {options.map((option) => {
        const optionValue = typeof option === "string" ? option : option.value;
        const optionLabel = typeof option === "string" ? option : option.label;
        const active = optionValue === value;

        return (
          <button
            key={optionValue}
            type="button"
            role="tab"
            aria-selected={active}
            className={clsx(styles.option, active && styles.active)}
            onClick={() => onChange(optionValue)}
          >
            {optionLabel}
          </button>
        );
      })}
    </div>
  );
}
