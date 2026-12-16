import { Link } from "react-router-dom";
import { ArrowRight, Wallet } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeader from "../../components/ui/SectionHeader";
import StatTile from "../../components/ui/StatTile";
import IndexStrip from "../../components/stock/IndexStrip";
import StockRow from "../../components/stock/StockRow";
import { useAccount } from "../../hooks/useAccount";
import { useAuth } from "../../hooks/useAuth";
import { useBasket } from "../../hooks/useBasket";
import { STOCKS } from "../../data/stocks";
import { formatINR } from "../../lib/format";
import styles from "./HomePage.module.css";

const TOP_MOVERS = [...STOCKS].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 5);
const POPULAR = STOCKS.slice(0, 5);

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function HomePage() {
  const { user } = useAuth();
  const { balances } = useAccount();
  const basket = useBasket();
  const hasBasket = basket.stocks.length > 0;

  const basketStatus = !hasBasket ? "Not started" : basket.isConfirmed ? "Confirmed" : "Draft";

  return (
    <div className={styles.page}>
      <PageHeader
        title={`${greeting()}, ${user.name.split(" ")[0]}`}
        description="Here is an overview of your basket and today’s market."
        actions={
          <Button as={Link} to="/explore" variant="outlineLight">
            Explore stocks
          </Button>
        }
      />

      <div className={styles.overview}>
        <Card className={styles.basketCard}>
          <div className={styles.cardTop}>
            <div>
              <span className={styles.label}>My basket</span>
              <strong className={`${styles.value} tabular`}>{formatINR(hasBasket ? basket.totalAmount : 0)}</strong>
            </div>
            <span className={styles.status} data-status={basketStatus}>
              {basketStatus}
            </span>
          </div>
          <div className={styles.stats}>
            <StatTile label="Stocks" value={basket.stocks.length} />
            <StatTile label="Split" value={basket.mode === "equal" ? "Equal" : "Custom"} />
          </div>
          <Button
            as={Link}
            to={hasBasket ? "/basket" : "/basket/select"}
            iconRight={<ArrowRight size={16} />}
          >
            {hasBasket ? "View basket" : "Build a basket"}
          </Button>
        </Card>

        <Card className={styles.walletCard}>
          <span className={styles.walletIcon}>
            <Wallet size={18} />
          </span>
          <span className={styles.label}>Available balance</span>
          <strong className={`${styles.value} tabular`}>{formatINR(balances.inr)}</strong>
          <Link to="/profile" className={styles.textLink}>
            Add money
          </Link>
        </Card>
      </div>

      <section>
        <SectionHeader title="Market snapshot" description="Major Indian indices" />
        <IndexStrip />
      </section>

      <div className={styles.columns}>
        <section>
          <SectionHeader
            title="Top movers"
            action={
              <Link to="/stocks" className={styles.textLink}>
                View all
              </Link>
            }
          />
          <Card padded={false}>
            {TOP_MOVERS.map((stock) => (
              <StockRow key={stock.id} stock={stock} />
            ))}
          </Card>
        </section>

        <section>
          <SectionHeader
            title="Popular companies"
            action={
              <Link to="/explore" className={styles.textLink}>
                Explore
              </Link>
            }
          />
          <Card padded={false}>
            {POPULAR.map((stock) => (
              <StockRow key={stock.id} stock={stock} />
            ))}
          </Card>
        </section>
      </div>
    </div>
  );
}
