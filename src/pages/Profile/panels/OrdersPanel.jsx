import { Download, ReceiptText } from "lucide-react";
import Button from "../../../components/ui/Button";
import EmptyState from "../../../components/ui/EmptyState";
import { useAccount } from "../../../hooks/useAccount";
import { formatDateTime, formatINR, formatUSD } from "../../../lib/format";
import styles from "./Panel.module.css";

function downloadCsv(transactions) {
  const header = ["Date", "Activity", "Currency", "Amount"];
  const lines = transactions.map((item) =>
    [formatDateTime(item.createdAt), item.label, item.currency.toUpperCase(), item.amount.toFixed(2)]
      .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
      .join(",")
  );
  const blob = new Blob([[header.join(","), ...lines].join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement("a"), { href: url, download: "investorai-statement.csv" });
  link.click();
  URL.revokeObjectURL(url);
}

export default function OrdersPanel() {
  const { transactions } = useAccount();

  if (!transactions.length) {
    return (
      <EmptyState
        icon={ReceiptText}
        title="No activity yet"
        description="Deposits, orders, SIPs and confirmed baskets will be listed here."
      />
    );
  }

  return (
    <div className={styles.stack}>
      <ul className={styles.rows}>
        {transactions.map((item) => (
          <li key={item.id} className={styles.row}>
            <span className={styles.rowMain}>
              <strong>{item.label}</strong>
              <small>{formatDateTime(item.createdAt)}</small>
            </span>
            <span className={`${styles.rowEnd} tabular`}>
              {item.currency === "usd" ? formatUSD(item.amount) : formatINR(item.amount)}
            </span>
          </li>
        ))}
      </ul>
      <div className={styles.actions}>
        <Button variant="secondary" icon={<Download size={16} />} onClick={() => downloadCsv(transactions)}>
          Download statement
        </Button>
      </div>
    </div>
  );
}
