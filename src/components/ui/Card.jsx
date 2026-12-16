import clsx from "../../lib/clsx";
import styles from "./Card.module.css";

export default function Card({ as: Component = "section", padded = true, className, children, ...props }) {
  return (
    <Component className={clsx(styles.card, padded && styles.padded, className)} {...props}>
      {children}
    </Component>
  );
}
