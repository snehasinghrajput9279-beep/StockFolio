import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Plus, Search } from "lucide-react";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Chip from "../../components/ui/Chip";
import EmptyState from "../../components/ui/EmptyState";
import PageHeader from "../../components/ui/PageHeader";
import SearchInput from "../../components/ui/SearchInput";
import SectionHeader from "../../components/ui/SectionHeader";
import StockRow from "../../components/stock/StockRow";
import { useBasket } from "../../hooks/useBasket";
import { SECTORS, STOCKS } from "../../data/stocks";
import { splitEqually } from "../../lib/allocation";
import BasketSteps from "./components/BasketSteps";
import styles from "./Basket.module.css";

export default function SelectStocksPage() {
  const navigate = useNavigate();
  const basket = useBasket();
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All");

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return STOCKS.filter(
      (stock) =>
        (sector === "All" || stock.sector === sector) &&
        (!term || `${stock.name} ${stock.symbol}`.toLowerCase().includes(term))
    );
  }, [query, sector]);

  const count = basket.stocks.length;

  const continueToAllocation = () => {
    if (basket.mode === "equal") basket.setStocks(splitEqually(basket.stocks, basket.totalAmount));
    navigate("/basket/allocate");
  };

  return (
    <div className={styles.page}>
      <PageHeader
        backTo="/basket"
        backLabel="My basket"
        step="Step 1 of 4"
        title="Choose your stocks"
        description="Add the companies you want in your basket. You can change this later."
      />

      <div>
        <BasketSteps current={1} />
        <div className={styles.controls}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search by company or symbol" label="Search companies" />
          <div className={styles.chips}>
            {SECTORS.map((item) => (
              <Chip key={item} active={sector === item} onClick={() => setSector(item)}>
                {item}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <section>
        <SectionHeader
          title="Companies"
          description={`${results.length} available`}
          action={
            <button type="button" className={styles.textButton} disabled={!count} onClick={basket.clearStocks}>
              Clear selection
            </button>
          }
        />
        <Card padded={false}>
          {results.length ? (
            results.map((stock) => {
              const selected = basket.hasStock(stock.id);
              return (
                <StockRow
                  key={stock.id}
                  stock={stock}
                  action={
                    <Button
                      size="sm"
                      variant={selected ? "primary" : "secondary"}
                      icon={selected ? <Check size={14} /> : <Plus size={14} />}
                      onClick={() => basket.toggleStock(stock)}
                      aria-pressed={selected}
                      aria-label={`${selected ? "Remove" : "Add"} ${stock.name}`}
                    >
                      {selected ? "Added" : "Add"}
                    </Button>
                  }
                />
              );
            })
          ) : (
            <EmptyState icon={Search} title="No companies found" description="Try another name, symbol or sector." />
          )}
        </Card>
      </section>

      <div className={styles.footer}>
        <span className={styles.footerInfo}>
          <strong>{count}</strong> {count === 1 ? "stock" : "stocks"} selected
        </span>
        <div className={styles.footerActions}>
          <Button disabled={!count} onClick={continueToAllocation}>
            Continue to allocation
          </Button>
        </div>
      </div>
    </div>
  );
}
