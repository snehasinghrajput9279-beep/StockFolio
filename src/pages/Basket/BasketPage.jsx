import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ShoppingBasket, X } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeader from "../../components/ui/SectionHeader";
import StatTile from "../../components/ui/StatTile";
import StockLogo from "../../components/stock/StockLogo";
import { useBasket } from "../../hooks/useBasket";
import { useToast } from "../../hooks/useToast";
import { formatDateTime, formatINR, formatPercent } from "../../lib/format";
import AllocationBar from "./components/AllocationBar";
import styles from "./Basket.module.css";

export default function BasketPage() {
  const basket = useBasket();
  const { notify } = useToast();
  const [confirmReset, setConfirmReset] = useState(false);

  if (!basket.stocks.length) {
    return (
      <div className={styles.page}>
        <PageHeader title="My basket" />
        <Card>
          <EmptyState
            icon={ShoppingBasket}
            title="Your basket is empty"
            description="Pick a few companies, set how much goes into each, and confirm your basket."
            action={
              <Button as={Link} to="/basket/select">
                Start building
              </Button>
            }
          />
        </Card>
      </div>
    );
  }

  const resetBasket = () => {
    basket.reset();
    setConfirmReset(false);
    notify("Basket cleared");
  };

  return (
    <div className={styles.page}>
      <PageHeader
        title="My basket"
        description={
          basket.isConfirmed
            ? `Confirmed on ${formatDateTime(basket.confirmedAt)}.`
            : "Draft basket. Finish your allocation and confirm when ready."
        }
        actions={
          <>
            <Button variant="outlineLight" icon={<Plus size={16} />} as={Link} to="/basket/select">
              Add stocks
            </Button>
            <Button variant="light" as={Link} to="/basket/allocate">
              {basket.isConfirmed ? "Edit allocation" : "Continue"}
            </Button>
          </>
        }
      />

      <Card>
        <div className={styles.summary}>
          <StatTile label="Total investment" value={formatINR(basket.totalAmount)} />
          <StatTile label="Stocks" value={basket.stocks.length} />
          <StatTile label="Split" value={basket.mode === "equal" ? "Equal" : "Custom"} />
          <StatTile
            label="Status"
            value={basket.isConfirmed ? "Confirmed" : "Draft"}
            tone={basket.isConfirmed ? "positive" : undefined}
          />
        </div>
      </Card>

      <section>
        <SectionHeader
          title="Holdings"
          action={
            <button type="button" className={styles.textButton} onClick={() => setConfirmReset(true)}>
              Clear basket
            </button>
          }
        />
        <Card padded={false}>
          <ul className={styles.list}>
            {basket.stocks.map((stock) => (
              <li key={stock.id} className={styles.item}>
                <StockLogo symbol={stock.symbol} />
                <Link to={`/stocks/${encodeURIComponent(stock.symbol)}`} className={styles.identity}>
                  <strong>{stock.name}</strong>
                  <small>
                    {stock.symbol} · {stock.sector}
                  </small>
                </Link>
                <span className={styles.figure}>
                  <strong className="tabular">{formatINR(stock.amount)}</strong>
                  <small className="tabular">{formatPercent(stock.allocation, { signed: false })}</small>
                </span>
                <div className={styles.barRow}>
                  <AllocationBar percent={stock.allocation} />
                </div>
                {!basket.isConfirmed && (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<X size={14} />}
                    className={styles.removeButton}
                    onClick={() => basket.removeStock(stock.id)}
                  >
                    Remove
                  </Button>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <Modal
        open={confirmReset}
        title="Clear basket?"
        description="All selected stocks and allocations will be removed."
        onClose={() => setConfirmReset(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={resetBasket}>
              Clear basket
            </Button>
          </>
        }
      >
        <p className={styles.footerInfo}>You can build a new basket at any time.</p>
      </Modal>
    </div>
  );
}
