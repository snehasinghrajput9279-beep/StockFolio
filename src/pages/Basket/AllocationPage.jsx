import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Chip from "../../components/ui/Chip";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeader from "../../components/ui/SectionHeader";
import SegmentedControl from "../../components/ui/SegmentedControl";
import StatTile from "../../components/ui/StatTile";
import TextField from "../../components/ui/TextField";
import StockLogo from "../../components/stock/StockLogo";
import { useBasket } from "../../hooks/useBasket";
import { MIN_AMOUNT_PER_STOCK, setStockAmount, setStockPercent, summarizeAllocation } from "../../lib/allocation";
import { formatINR, formatPercent } from "../../lib/format";
import AllocationBar from "./components/AllocationBar";
import BasketSteps from "./components/BasketSteps";
import styles from "./Basket.module.css";

const PRESET_AMOUNTS = [5000, 10000, 25000, 50000];

const MODES = [
  { value: "equal", label: "Equal split" },
  { value: "custom", label: "Custom split" },
];

export default function AllocationPage() {
  const navigate = useNavigate();
  const basket = useBasket();
  const { stocks, totalAmount, mode } = basket;
  const summary = summarizeAllocation(stocks, totalAmount);
  const isCustom = mode === "custom";

  if (!stocks.length) return <Navigate to="/basket/select" replace />;

  return (
    <div className={styles.page}>
      <PageHeader
        backTo="/basket/select"
        backLabel="Choose stocks"
        step="Step 2 of 4"
        title="Set your allocation"
        description="Decide how much of your investment goes into each company."
      />

      <div>
        <BasketSteps current={2} />
        <Card>
          <div className={styles.controls}>
            <TextField
              label="Total investment"
              type="number"
              min={MIN_AMOUNT_PER_STOCK}
              prefix="₹"
              value={totalAmount || ""}
              onChange={(event) => basket.setTotalAmount(Math.max(0, Number(event.target.value) || 0))}
            />
            <div className={styles.chips}>
              {PRESET_AMOUNTS.map((amount) => (
                <Chip key={amount} active={totalAmount === amount} onClick={() => basket.setTotalAmount(amount)}>
                  {formatINR(amount).replace(".00", "")}
                </Chip>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <section>
        <SectionHeader
          title="Allocation"
          description={isCustom ? "Enter an amount or a percentage for each stock." : "Your amount is divided evenly."}
          action={<SegmentedControl options={MODES} value={mode} onChange={basket.setMode} label="Allocation mode" size="sm" />}
        />
        <Card padded={false}>
          <ul className={styles.list}>
            {stocks.map((stock) => (
              <li key={stock.id} className={styles.item}>
                <StockLogo symbol={stock.symbol} />
                <span className={styles.identity}>
                  <strong>{stock.name}</strong>
                  <small>{stock.symbol}</small>
                </span>
                <div className={styles.inputs}>
                  <TextField
                    aria-label={`${stock.symbol} amount`}
                    type="number"
                    min="0"
                    prefix="₹"
                    disabled={!isCustom}
                    value={stock.amount}
                    onChange={(event) => basket.setStocks(setStockAmount(stocks, stock.id, event.target.value, totalAmount))}
                  />
                  <TextField
                    aria-label={`${stock.symbol} percentage`}
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    prefix="%"
                    disabled={!isCustom}
                    value={stock.allocation}
                    onChange={(event) => basket.setStocks(setStockPercent(stocks, stock.id, event.target.value, totalAmount))}
                  />
                </div>
                <div className={styles.barRow}>
                  <AllocationBar percent={stock.allocation} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <Card>
        <div className={`${styles.summary} ${styles.three}`}>
          <StatTile label="Allocated" value={formatINR(summary.allocated)} />
          <StatTile label="Remaining" value={formatINR(summary.remaining)} tone={summary.remaining < 0 ? "negative" : undefined} />
          <StatTile
            label="Total allocation"
            value={formatPercent(summary.percent, { signed: false })}
            tone={Math.abs(summary.percent - 100) < 0.05 ? "positive" : "negative"}
          />
        </div>
      </Card>

      {!summary.isValid && (
        <p className={styles.error} role="alert">
          Allocation must add up to exactly 100% of {formatINR(totalAmount)}, with at least{" "}
          {formatINR(MIN_AMOUNT_PER_STOCK)} in each stock.
        </p>
      )}

      <div className={styles.footer}>
        <span className={styles.footerInfo}>
          <strong>{formatINR(totalAmount)}</strong> across {stocks.length} {stocks.length === 1 ? "stock" : "stocks"}
        </span>
        <div className={styles.footerActions}>
          <Button as={Link} to="/basket/select" variant="secondary">
            Edit stocks
          </Button>
          <Button disabled={!summary.isValid} onClick={() => navigate("/basket/review")}>
            Review basket
          </Button>
        </div>
      </div>
    </div>
  );
}
