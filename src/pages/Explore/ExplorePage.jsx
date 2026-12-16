import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Chip from "../../components/ui/Chip";
import EmptyState from "../../components/ui/EmptyState";
import PageHeader from "../../components/ui/PageHeader";
import SearchInput from "../../components/ui/SearchInput";
import SectionHeader from "../../components/ui/SectionHeader";
import StockRow from "../../components/stock/StockRow";
import { SECTORS, STOCKS } from "../../data/stocks";
import { Search } from "lucide-react";
import styles from "./ExplorePage.module.css";

const COLLECTIONS = [
  { title: "Banking", description: "Private and public sector banks", sector: "Banking" },
  { title: "Information Technology", description: "IT services and consulting", sector: "IT" },
  { title: "Automobile", description: "Cars, two-wheelers and EVs", sector: "Automobile" },
  { title: "Energy", description: "Oil, gas and coal", sector: "Energy" },
];

const SUGGESTIONS = ["Reliance", "TCS", "HDFC", "Tata", "Infosys"];

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("All");

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return STOCKS.filter((stock) => {
      const matchesSector = sector === "All" || stock.sector === sector;
      const matchesQuery = !term || `${stock.name} ${stock.symbol} ${stock.sector}`.toLowerCase().includes(term);
      return matchesSector && matchesQuery;
    });
  }, [query, sector]);

  const isFiltering = query.trim() !== "" || sector !== "All";
  const countFor = (sectorName) => STOCKS.filter((stock) => stock.sector === sectorName).length;

  return (
    <div className={styles.page}>
      <PageHeader title="Explore" description="Search companies by name, symbol or sector.">
        <div className={styles.search}>
          <SearchInput value={query} onChange={setQuery} placeholder="Search stocks, e.g. Infosys or TCS" label="Search stocks" />
        </div>
      </PageHeader>

      <div className={styles.controls}>
        <div className={styles.chips}>
          {SECTORS.map((item) => (
            <Chip key={item} active={sector === item} onClick={() => setSector(item)}>
              {item}
            </Chip>
          ))}
        </div>
      </div>

      {!isFiltering && (
        <>
          <section>
            <SectionHeader title="Popular searches" />
            <div className={styles.chips}>
              {SUGGESTIONS.map((item) => (
                <Chip key={item} onClick={() => setQuery(item)}>
                  <Search size={12} />
                  {item}
                </Chip>
              ))}
            </div>
          </section>

          <section>
            <SectionHeader title="Collections" description="Browse companies by sector" />
            <div className={styles.collections}>
              {COLLECTIONS.map((collection) => (
                <button key={collection.title} type="button" className={styles.collection} onClick={() => setSector(collection.sector)}>
                  <strong>{collection.title}</strong>
                  <span>{collection.description}</span>
                  <small>{countFor(collection.sector)} companies</small>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      <section>
        <SectionHeader
          title={isFiltering ? "Results" : "All companies"}
          description={`${results.length} ${results.length === 1 ? "company" : "companies"}`}
          action={
            isFiltering ? (
              <button
                type="button"
                className={styles.textButton}
                onClick={() => {
                  setQuery("");
                  setSector("All");
                }}
              >
                Clear filters
              </button>
            ) : (
              <Link to="/stocks" className={styles.textButton}>
                Market view
              </Link>
            )
          }
        />
        <Card padded={false}>
          {results.length ? (
            (isFiltering ? results : results.slice(0, 8)).map((stock) => <StockRow key={stock.id} stock={stock} />)
          ) : (
            <EmptyState icon={Search} title="No matching companies" description="Try a different name, symbol or sector." />
          )}
        </Card>
      </section>
    </div>
  );
}
