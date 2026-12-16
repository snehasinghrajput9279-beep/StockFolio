import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, Minus, Plus, SearchX, Star } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/ui/PageHeader";
import TextField from "../../components/ui/TextField";
import PriceChange from "../../components/stock/PriceChange";
import StockChart from "../../components/stock/StockChart";
import StockLogo from "../../components/stock/StockLogo";
import { useAccount } from "../../hooks/useAccount";
import { useBasket } from "../../hooks/useBasket";
import { useToast } from "../../hooks/useToast";
import { getStockBySymbol } from "../../data/stocks";
import { formatINR, formatPercent, getChangeAmount } from "../../lib/format";
import styles from "./StockDetailsPage.module.css";

const MIN_SIP_AMOUNT = 100;

function BuyDialog({ stock, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const { addStock } = useBasket();
  const { logActivity } = useAccount();
  const { notify } = useToast();

  const submit = () => {
    addStock(stock);
    logActivity({
      type: "order",
      label: `Buy order · ${stock.symbol} × ${quantity}`,
      currency: "inr",
      amount: stock.price * quantity,
    });
    notify(`${stock.symbol} added to your basket`);
    onClose();
  };

  return (
    <Modal
      open
      title={`Buy ${stock.name}`}
      description="Demo order. The stock is added to your basket; no real order is placed."
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit}>Add to basket</Button>
        </>
      }
    >
      <div className={styles.quantityRow}>
        <span>Quantity</span>
        <div className={styles.stepper}>
          <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity">
            <Minus size={16} />
          </button>
          <input
            type="number"
            min="1"
            value={quantity}
            aria-label="Quantity"
            onChange={(event) => setQuantity(Math.max(1, Math.floor(Number(event.target.value)) || 1))}
          />
          <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity">
            <Plus size={16} />
          </button>
        </div>
      </div>
      <div className={styles.summaryRow}>
        <span>Estimated amount</span>
        <strong className="tabular">{formatINR(stock.price * quantity)}</strong>
      </div>
    </Modal>
  );
}

function SipDialog({ stock, onClose }) {
  const [amount, setAmount] = useState("500");
  const [error, setError] = useState("");
  const { addSipPlan } = useAccount();
  const { notify } = useToast();

  const submit = () => {
    const value = Number(amount);
    if (!value || value < MIN_SIP_AMOUNT) {
      setError(`Minimum monthly amount is ${formatINR(MIN_SIP_AMOUNT)}.`);
      return;
    }
    addSipPlan({ symbol: stock.symbol, name: stock.name, amount: value, frequency: "Monthly", createdAt: new Date().toISOString() });
    notify(`Monthly SIP for ${stock.symbol} saved`);
    onClose();
  };

  return (
    <Modal
      open
      title="Start a monthly SIP"
      description={`Invest a fixed amount in ${stock.name} every month. Demo only, nothing is debited.`}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={submit}>Save SIP</Button>
        </>
      }
    >
      <TextField
        label="Monthly amount"
        type="number"
        min={MIN_SIP_AMOUNT}
        prefix="₹"
        value={amount}
        error={error}
        hint={`Minimum ${formatINR(MIN_SIP_AMOUNT)}`}
        onChange={(event) => {
          setAmount(event.target.value);
          setError("");
        }}
      />
    </Modal>
  );
}

function SellDialog({ stock, onClose }) {
  return (
    <Modal
      open
      title={`Sell ${stock.name}`}
      onClose={onClose}
      footer={<Button onClick={onClose}>Got it</Button>}
    >
      <p className={styles.dialogText}>
        Selling needs a connected broker account with holdings in {stock.symbol}. Broker accounts are not part of this
        demo, so sell orders are unavailable.
      </p>
    </Modal>
  );
}

const DIALOGS = { buy: BuyDialog, sip: SipDialog, sell: SellDialog };

export default function StockDetailsPage() {
  const { symbol } = useParams();
  const stock = getStockBySymbol(decodeURIComponent(symbol));
  const [dialog, setDialog] = useState(null);
  const basket = useBasket();
  const { watchlist, toggleWatchlist } = useAccount();
  const { notify } = useToast();

  if (!stock) {
    return (
      <Card>
        <EmptyState
          icon={SearchX}
          title="Company not found"
          description="We couldn’t find a listed company with that symbol."
          action={
            <Button as={Link} to="/stocks">
              Back to stocks
            </Button>
          }
        />
      </Card>
    );
  }

  const inBasket = basket.hasStock(stock.id);
  const isWatched = watchlist.includes(stock.symbol);
  const Dialog = dialog && DIALOGS[dialog];

  const toggleBasket = () => {
    basket.toggleStock(stock);
    notify(inBasket ? `${stock.symbol} removed from basket` : `${stock.symbol} added to basket`);
  };

  const toggleWatch = () => {
    toggleWatchlist(stock.symbol);
    notify(isWatched ? `${stock.symbol} removed from watchlist` : `${stock.symbol} added to watchlist`);
  };

  const facts = [
    ["Symbol", stock.symbol],
    ["Exchange", stock.exchange],
    ["Sector", stock.sector],
    ["Day change", formatINR(getChangeAmount(stock.price, stock.change))],
    ["Day change %", formatPercent(stock.change)],
    ["In my basket", inBasket ? "Yes" : "No"],
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        backTo="/stocks"
        backLabel="Stocks"
        leading={<StockLogo symbol={stock.symbol} size="lg" />}
        title={stock.name}
        description={`${stock.symbol} · ${stock.exchange} · ${stock.sector}`}
        actions={
          <Button
            variant={isWatched ? "light" : "outlineLight"}
            icon={<Star size={16} fill={isWatched ? "currentColor" : "none"} />}
            onClick={toggleWatch}
            aria-pressed={isWatched}
          >
            {isWatched ? "Watching" : "Watch"}
          </Button>
        }
      >
        <div className={styles.price}>
          <strong className="tabular">{formatINR(stock.price)}</strong>
          <PriceChange price={stock.price} change={stock.change} className={styles.change} />
          <span className={styles.muted}>Today</span>
        </div>
      </PageHeader>

      <div className={styles.layout}>
        <Card>
          <StockChart stock={stock} />
        </Card>

        <aside className={styles.side}>
          <Card>
            <h2 className={styles.sideTitle}>Trade</h2>
            <div className={styles.actions}>
              <Button block onClick={() => setDialog("buy")}>
                Buy
              </Button>
              <Button block variant="secondary" onClick={() => setDialog("sell")}>
                Sell
              </Button>
            </div>
            <Button block variant="secondary" className={styles.sipButton} onClick={() => setDialog("sip")}>
              Start monthly SIP
            </Button>
            <Button
              block
              variant={inBasket ? "danger" : "ghost"}
              icon={inBasket ? null : <Check size={16} />}
              onClick={toggleBasket}
            >
              {inBasket ? "Remove from basket" : "Add to basket"}
            </Button>
          </Card>

          <Card>
            <h2 className={styles.sideTitle}>Key information</h2>
            <dl className={styles.facts}>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="tabular">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </aside>
      </div>

      {Dialog && <Dialog stock={stock} onClose={() => setDialog(null)} />}
    </div>
  );
}
