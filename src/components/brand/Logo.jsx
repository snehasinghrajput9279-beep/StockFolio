import styles from "./Logo.module.css";

export default function Logo({ compact = false, onDark = false }) {
  return (
    <span className={onDark ? `${styles.logo} ${styles.onDark}` : styles.logo}>
      <svg className={styles.mark} viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="7" />
        <path d="M8 21l5.5-5.5 4 4L24 13M19 13h5v5" />
      </svg>
      {!compact && (
        <span className={styles.wordmark}>
          Investor<span>Ai</span>
        </span>
      )}
    </span>
  );
}
