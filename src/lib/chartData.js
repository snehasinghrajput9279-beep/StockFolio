export const CHART_PERIODS = ["1D", "1W", "1M", "6M", "1Y", "5Y"];

const PERIOD_CONFIG = {
  "1D": { points: 48, volatility: 0.0009, labels: ["09:15", "11:00", "13:00", "15:30"] },
  "1W": { points: 50, volatility: 0.0015, labels: ["Mon", "Tue", "Wed", "Thu", "Fri"] },
  "1M": { points: 60, volatility: 0.002, labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"] },
  "6M": { points: 60, volatility: 0.0028, labels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
  "1Y": { points: 60, volatility: 0.003, labels: ["Q1", "Q2", "Q3", "Q4"] },
  "5Y": { points: 60, volatility: 0.0036, labels: ["2022", "2023", "2024", "2025", "2026"] },
};

/** FNV-1a string hash, used to seed the generator per stock and period. */
function hash(value) {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

/** Mulberry32 PRNG: deterministic so a stock's chart is stable between renders. */
function seededRandom(seed) {
  let state = seed || 1;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds illustrative OHLC candles that walk towards the stock's current
 * price, so the last candle always closes at the displayed price.
 */
export function generateCandles(stock, period) {
  const { points, volatility, labels } = PERIOD_CONFIG[period];
  const random = seededRandom(hash(`${stock.symbol}-${period}`));
  const direction = stock.change >= 0 ? 1 : -1;

  let previousClose = stock.price / (1 + stock.change / 100);

  return Array.from({ length: points }, (_, index) => {
    const open = previousClose;
    const drift = direction * volatility * 0.05;
    const noise = (random() - 0.5) * 2 * volatility;
    const close = index === points - 1 ? stock.price : open * (1 + noise + drift);
    const wick = stock.price * volatility * (0.25 + random() * 0.7);

    previousClose = close;

    return {
      index,
      open,
      close,
      high: Math.max(open, close) + wick * random(),
      low: Math.max(0.01, Math.min(open, close) - wick * random()),
      label: labels[Math.min(labels.length - 1, Math.floor((index / points) * labels.length))],
    };
  });
}
