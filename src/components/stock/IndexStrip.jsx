import { MARKET_INDICES } from "../../data/market";
import { formatNumber } from "../../lib/format";
import PriceChange from "./PriceChange";
import styles from "./IndexStrip.module.css";

export default function IndexStrip() {
  return (
    <div className={styles.strip}>
      {MARKET_INDICES.map((index) => (
        <div key={index.name} className={styles.item}>
          <span className={styles.name}>{index.name}</span>
          <span className={styles.values}>
            <strong className="tabular">{formatNumber(index.value)}</strong>
            <PriceChange change={index.change} className={styles.change} />
          </span>
        </div>
      ))}
    </div>
  );
}
