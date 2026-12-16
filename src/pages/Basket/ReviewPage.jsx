import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeader from "../../components/ui/SectionHeader";
import StatTile from "../../components/ui/StatTile";
import StockLogo from "../../components/stock/StockLogo";
import { useAccount } from "../../hooks/useAccount";
import { useBasket } from "../../hooks/useBasket";
import { summarizeAllocation } from "../../lib/allocation";
import { formatINR, formatPercent } from "../../lib/format";
import AllocationBar from "./components/AllocationBar";
import BasketSteps from "./components/BasketSteps";
import styles from "./Basket.module.css";

export default function ReviewPage() {
  const navigate = useNavigate();
  const basket = useBasket();
  const { logActivity } = useAccount();
  const summary = summarizeAllocation(basket.stocks, basket.totalAmount);

  if (!basket.stocks.length) return <Navigate to="/basket/select" replace />;
  if (!summary.isValid) return <Navigate to="/basket/allocate" replace />;

  const confirmBasket = () => {
    basket.confirm();
    logActivity({
      type: "basket",
      label: `Basket confirmed · ${basket.stocks.length} stocks`,
      currency: "inr",
      amount: basket.totalAmount,
    });
    navigate("/basket/confirmation");
  };

  return (
    <div className={styles.page}>
      <PageHeader
        backTo="/basket/allocate"
        backLabel="Allocation"
        step="Step 3 of 4"
        title="Review your basket"
        description="Check every company and amount before you confirm."
      />

      <div>
        <BasketSteps current={3} />
        <Card>
          <div className={`${styles.summary} ${styles.three}`}>
            <StatTile label="Total investment" value={formatINR(basket.totalAmount)} />
            <StatTile label="Stocks" value={basket.stocks.length} />
            <StatTile label="Split" value={basket.mode === "equal" ? "Equal" : "Custom"} />
          </div>
        </Card>
      </div>

      <section>
        <SectionHeader
          title="Companies"
          action={
            <Link to="/basket/allocate" className={styles.textButton}>
              Edit allocation
            </Link>
          }
        />
        <Card padded={false}>
          <ul className={styles.list}>
            {basket.stocks.map((stock) => (
              <li key={stock.id} className={styles.item}>
                <StockLogo symbol={stock.symbol} />
                <span className={styles.identity}>
                  <strong>{stock.name}</strong>
                  <small>
                    {stock.symbol} · {stock.sector}
                  </small>
                </span>
                <span className={styles.figure}>
                  <strong className="tabular">{formatINR(stock.amount)}</strong>
                  <small className="tabular">{formatPercent(stock.allocation, { signed: false })}</small>
                </span>
                <div className={styles.barRow}>
                  <AllocationBar percent={stock.allocation} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <p className={styles.notice}>
        This prototype uses sample prices. Confirming saves your basket; no real order is placed and no money moves.
      </p>

      <div className={styles.footer}>
        <span className={styles.footerInfo}>
          Ready to confirm <strong>{formatINR(basket.totalAmount)}</strong>
        </span>
        <div className={styles.footerActions}>
          <Button as={Link} to="/basket/allocate" variant="secondary">
            Back
          </Button>
          <Button onClick={confirmBasket}>Confirm basket</Button>
        </div>
      </div>
    </div>
  );
}
