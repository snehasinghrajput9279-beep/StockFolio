const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatINR(value) {
  return inrFormatter.format(Number(value) || 0);
}

export function formatUSD(value) {
  return usdFormatter.format(Number(value) || 0);
}

export function formatNumber(value) {
  return numberFormatter.format(Number(value) || 0);
}

export function formatPercent(value, { signed = true } = {}) {
  const number = Number(value) || 0;
  const sign = signed && number > 0 ? "+" : "";
  return `${sign}${number.toFixed(2)}%`;
}

/** Absolute rupee move implied by a percentage change on the current price. */
export function getChangeAmount(price, changePercent) {
  return (Number(price) * Number(changePercent)) / 100;
}

export function formatChange(price, changePercent) {
  const amount = getChangeAmount(price, changePercent);
  const sign = amount > 0 ? "+" : amount < 0 ? "−" : "";
  return `${sign}${formatNumber(Math.abs(amount))} (${formatPercent(changePercent)})`;
}

export function formatDateTime(isoString) {
  return new Date(isoString).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
