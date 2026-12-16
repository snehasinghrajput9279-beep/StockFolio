import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Logo from "../../../components/brand/Logo";
import BasketJourney from "../components/BasketJourney";
import RibbonBackdrop from "../components/RibbonBackdrop";
import { NAV_LINKS } from "../content";
import styles from "./HeroSection.module.css";

export default function HeroSection({ isAuthenticated }) {
  const startPath = isAuthenticated ? "/home" : "/login";

  return (
    <section className={styles.hero}>
      <RibbonBackdrop />

      <header className={styles.nav}>
        <Link to="/" aria-label="InvestorAi home">
          <Logo onDark />
        </Link>
        <nav className={styles.navLinks} aria-label="Sections">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.navActions}>
          <Link to={startPath} className={styles.navLink}>
            {isAuthenticated ? "Dashboard" : "Log in"}
          </Link>
          <Link to={startPath} className={styles.navButton}>
            {isAuthenticated ? "Open app" : "Sign up"}
          </Link>
        </div>
      </header>

      <div className={styles.journey}>
        <BasketJourney />
      </div>

      <div className={styles.bottom}>
        <h1 className={styles.title}>Stock baskets for every investing plan</h1>
        <div className={styles.side}>
          <p>
            Pick Indian companies, decide how much goes into each and confirm the whole basket in four steps. Track it
            alongside the market from one place.
          </p>
          <div className={styles.ctas}>
            <Link to={startPath} className={styles.primaryCta}>
              Get started
              <ArrowRight size={16} />
            </Link>
            <Link to={isAuthenticated ? "/explore" : "/login"} className={styles.secondaryCta}>
              Explore the market
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
