import { Link, NavLink } from "react-router-dom";
import { Search } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useBasket } from "../../hooks/useBasket";
import clsx from "../../lib/clsx";
import Logo from "../brand/Logo";
import Avatar from "../ui/Avatar";
import { NAV_ITEMS } from "./navigation";
import styles from "./Header.module.css";

export default function Header() {
  const { user } = useAuth();
  const { stocks } = useBasket();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/home" aria-label="InvestorAi home">
          <Logo onDark />
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => clsx(styles.link, isActive && styles.active)}>
              {item.label}
              {item.to === "/basket" && stocks.length > 0 && <span className={styles.count}>{stocks.length}</span>}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/explore" className={styles.iconButton} aria-label="Search stocks">
            <Search size={18} />
          </Link>
          <Link to="/profile" className={styles.profile} aria-label="Open profile">
            <Avatar size={32} />
            <span className={styles.userName}>{user?.name.split(" ")[0]}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
