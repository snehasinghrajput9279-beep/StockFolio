import clsx from "../../lib/clsx";
import styles from "./Button.module.css";

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  block = false,
  icon,
  iconRight,
  className,
  children,
  ...props
}) {
  return (
    <Component
      type={Component === "button" ? "button" : undefined}
      className={clsx(styles.button, styles[variant], styles[size], block && styles.block, className)}
      {...props}
    >
      {icon}
      {children}
      {iconRight}
    </Component>
  );
}
