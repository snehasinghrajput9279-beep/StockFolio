import { formatChange, formatPercent } from "../../lib/format";
import clsx from "../../lib/clsx";

/** Signed price move, coloured by direction. Shows percent only when `price` is omitted. */
export default function PriceChange({ price, change, className }) {
  const tone = change > 0 ? "positive" : change < 0 ? "negative" : undefined;
  const text = price === undefined ? formatPercent(change) : formatChange(price, change);

  return <span className={clsx("tabular", tone, className)}>{text}</span>;
}
