import { Link, Navigate } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import { useBasket } from "../../hooks/useBasket";
import { formatDateTime, formatINR } from "../../lib/format";
import BasketSteps from "./components/BasketSteps";
import pageStyles from "./Basket.module.css";
import styles from "./ConfirmationPage.module.css";

export default function ConfirmationPage() {
  const basket = useBasket();

  if (!basket.isConfirmed) return <Navigate to="/basket" replace />;

  const reference = `IA${new Date(basket.confirmedAt).getTime().toString().slice(-8)}`;

  const details = [
    ["Reference", reference],
    ["Confirmed on", formatDateTime(basket.confirmedAt)],
    ["Stocks", basket.stocks.length],
    ["Total investment", formatINR(basket.totalAmount)],
  ];

  return (
    <div className={pageStyles.page}>
      <PageHeader
        step="Step 4 of 4"
        title="Basket confirmed"
        description="Your basket has been saved. This is a demo, so no order was placed and no money was moved."
      />
      <BasketSteps current={4} />
      <Card className={styles.card}>
        <CheckCircle2 size={40} className={styles.icon} />
        <h2>All set</h2>

        <dl className={styles.details}>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="tabular">{value}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.actions}>
          <Button as={Link} to="/basket" variant="secondary">
            View basket
          </Button>
          <Button as={Link} to="/home">
            Go to home
          </Button>
        </div>
      </Card>
    </div>
  );
}
