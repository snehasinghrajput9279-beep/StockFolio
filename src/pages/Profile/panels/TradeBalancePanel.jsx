import Button from "../../../components/ui/Button";
import { useAccount } from "../../../hooks/useAccount";
import { useBasket } from "../../../hooks/useBasket";
import { formatINR } from "../../../lib/format";
import styles from "./Panel.module.css";

export default function TradeBalancePanel({ onOpen }) {
  const { balances, sipPlans } = useAccount();
  const basket = useBasket();
  const committed = basket.isConfirmed ? basket.totalAmount : 0;
  const monthlySip = sipPlans.reduce((sum, plan) => sum + plan.amount, 0);

  const rows = [
    ["Cash balance", formatINR(balances.inr)],
    ["Committed to basket", formatINR(committed)],
    ["Monthly SIP commitments", formatINR(monthlySip)],
  ];

  return (
    <div className={styles.stack}>
      <div className={styles.balance}>
        <span>Available to trade</span>
        <strong className="tabular">{formatINR(balances.inr)}</strong>
      </div>
      <ul className={styles.rows}>
        {rows.map(([label, value]) => (
          <li key={label} className={styles.row}>
            <span className={styles.text}>{label}</span>
            <span className={`${styles.rowEnd} tabular`}>{value}</span>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <Button onClick={() => onOpen("addMoney")}>Add money</Button>
      </div>
    </div>
  );
}
