import { Link } from "react-router-dom";
import { formatINR } from "../../lib/format";
import { stockPath } from "../../lib/routes";
import PriceChange from "./PriceChange";
import StockLogo from "./StockLogo";
import styles from "./StockRow.module.css";

export default function StockRow({ stock, action }) {
  return (
    <div className={styles.row}>
      <Link to={stockPath(stock)} className={styles.link}>
        <StockLogo symbol={stock.symbol} />
        <span className={styles.identity}>
          <span className={styles.name}>{stock.name}</span>
          <span className={styles.meta}>
            {stock.symbol} · {stock.sector}
          </span>
        </span>
        <span className={styles.pricing}>
          <span className={`${styles.price} tabular`}>{formatINR(stock.price)}</span>
          <PriceChange price={stock.price} change={stock.change} className={styles.change} />
        </span>
      </Link>
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
