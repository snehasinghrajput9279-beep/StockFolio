import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Star, Briefcase } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import EmptyState from "../../components/ui/EmptyState";
import PageHeader from "../../components/ui/PageHeader";
import SectionHeader from "../../components/ui/SectionHeader";
import SegmentedControl from "../../components/ui/SegmentedControl";
import IndexStrip from "../../components/stock/IndexStrip";
import PriceChange from "../../components/stock/PriceChange";
import StockChart from "../../components/stock/StockChart";
import StockRow from "../../components/stock/StockRow";
import { stockPath } from "../../lib/routes";
import { useAccount } from "../../hooks/useAccount";
import { useBasket } from "../../hooks/useBasket";
import { STOCKS, getStockBySymbol } from "../../data/stocks";
import { formatINR } from "../../lib/format";
import styles from "./StocksPage.module.css";

const PAGE_SIZE = 8;
const FEATURED = STOCKS[0];

const TABS = [
  { value: "market", label: "Market" },
  { value: "watchlist", label: "Watchlist" },
  { value: "basket", label: "In my basket" },
];

const SORTS = [
  { value: "gainers", label: "Top gainers" },
  { value: "losers", label: "Top losers" },
  { value: "name", label: "A–Z" },
];

const SORTERS = {
  gainers: (a, b) => b.change - a.change,
  losers: (a, b) => a.change - b.change,
  name: (a, b) => a.name.localeCompare(b.name),
};

function MarketTab() {
  const [sort, setSort] = useState("gainers");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const sorted = useMemo(() => [...STOCKS].sort(SORTERS[sort]), [sort]);
  const canShowMore = visible < sorted.length;

  return (
    <>
      <IndexStrip />

      <Card>
        <div className={styles.featuredHeader}>
          <div>
            <span className={styles.muted}>
              {FEATURED.symbol} · {FEATURED.exchange}
            </span>
            <h2>{FEATURED.name}</h2>
          </div>
          <div className={styles.featuredPrice}>
            <strong className="tabular">{formatINR(FEATURED.price)}</strong>
            <PriceChange price={FEATURED.price} change={FEATURED.change} />
          </div>
        </div>
        <StockChart stock={FEATURED} />
        <Link to={stockPath(FEATURED)} className={styles.textLink}>
          View {FEATURED.symbol} details
        </Link>
      </Card>

      <section>
        <SectionHeader
          title="All companies"
          description={`Showing ${Math.min(visible, sorted.length)} of ${sorted.length}`}
          action={
            <SegmentedControl
              options={SORTS}
              value={sort}
              onChange={(value) => {
                setSort(value);
                setVisible(PAGE_SIZE);
              }}
              label="Sort companies"
              size="sm"
            />
          }
        />
        <Card padded={false}>
          {sorted.slice(0, visible).map((stock) => (
            <StockRow key={stock.id} stock={stock} />
          ))}
          <div className={styles.more}>
            {canShowMore ? (
              <Button variant="ghost" size="sm" iconRight={<ChevronDown size={16} />} onClick={() => setVisible((count) => count + PAGE_SIZE)}>
                Show more
              </Button>
            ) : (
              <Button variant="ghost" size="sm" iconRight={<ChevronUp size={16} />} onClick={() => setVisible(PAGE_SIZE)}>
                Show less
              </Button>
            )}
          </div>
        </Card>
      </section>
    </>
  );
}

function StockList({ stocks, empty }) {
  return <Card padded={false}>{stocks.length ? stocks.map((stock) => <StockRow key={stock.id} stock={stock} />) : empty}</Card>;
}

export default function StocksPage() {
  const [tab, setTab] = useState("market");
  const { watchlist } = useAccount();
  const basket = useBasket();

  const watchlistStocks = watchlist.map(getStockBySymbol).filter(Boolean);

  return (
    <div className={styles.page}>
      <PageHeader
        title="Stocks"
        description="Follow the market and the companies you care about."
        actions={<SegmentedControl options={TABS} value={tab} onChange={setTab} label="Stock views" tone="dark" />}
      />

      {tab === "market" && <MarketTab />}

      {tab === "watchlist" && (
        <StockList
          stocks={watchlistStocks}
          empty={
            <EmptyState
              icon={Star}
              title="Your watchlist is empty"
              description="Open any company and tap the star to follow it here."
              action={
                <Button variant="secondary" onClick={() => setTab("market")}>
                  Browse companies
                </Button>
              }
            />
          }
        />
      )}

      {tab === "basket" && (
        <StockList
          stocks={basket.stocks}
          empty={
            <EmptyState
              icon={Briefcase}
              title="No stocks in your basket"
              description="Add companies to your basket to see them here."
              action={
                <Button as={Link} to="/basket/select">
                  Choose stocks
                </Button>
              }
            />
          }
        />
      )}
    </div>
  );
}
