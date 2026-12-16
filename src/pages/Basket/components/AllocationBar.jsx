import styles from "./AllocationBar.module.css";

export default function AllocationBar({ percent }) {
  const width = Math.min(100, Math.max(0, Number(percent) || 0));
  return (
    <div className={styles.track} role="presentation">
      <span className={styles.fill} style={{ width: `${width}%` }} />
    </div>
  );
}
