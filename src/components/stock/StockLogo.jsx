import clsx from "../../lib/clsx";
import styles from "./StockLogo.module.css";

export default function StockLogo({ symbol, size = "md" }) {
  return (
    <span className={clsx(styles.logo, styles[size])} aria-hidden="true">
      {symbol.replace(/[^A-Z]/gi, "").slice(0, 2).toUpperCase()}
    </span>
  );
}
