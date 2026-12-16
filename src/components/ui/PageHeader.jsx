import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import clsx from "../../lib/clsx";
import styles from "./PageHeader.module.css";

/**
 * Full-width navy band that opens every app page, matching the landing hero.
 * Ends in a glowing curved edge that hands over to the light content area.
 */
export default function PageHeader({
  title,
  description,
  backTo,
  backLabel = "Back",
  step,
  leading,
  actions,
  narrow = false,
  children,
}) {
  return (
    <header className={styles.band}>
      <div className={clsx(styles.inner, narrow && styles.narrow)}>
        {backTo && (
          <Link to={backTo} className={styles.back}>
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
        )}
        <div className={styles.row}>
          <div className={styles.heading}>
            {leading}
            <div>
              {step && <p className={styles.step}>{step}</p>}
              <h1 className={styles.title}>{title}</h1>
              {description && <p className={styles.description}>{description}</p>}
            </div>
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </header>
  );
}
