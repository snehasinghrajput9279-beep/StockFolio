export const MIN_AMOUNT_PER_STOCK = 100;

const round2 = (value) => Math.round(value * 100) / 100;

/**
 * Splits the total evenly across stocks. Any rounding remainder is
 * assigned to the first stock so the amounts always sum to the total.
 */
export function splitEqually(stocks, total) {
  if (!stocks.length) return [];

  const share = round2(total / stocks.length);
  const percent = round2(100 / stocks.length);

  const result = stocks.map((stock) => ({ ...stock, amount: share, allocation: percent }));
  const amountDiff = round2(total - share * stocks.length);
  const percentDiff = round2(100 - percent * stocks.length);

  result[0].amount = round2(result[0].amount + amountDiff);
  result[0].allocation = round2(result[0].allocation + percentDiff);

  return result;
}

export function setStockAmount(stocks, stockId, amount, total) {
  const safeAmount = Math.max(0, Number(amount) || 0);

  return stocks.map((stock) =>
    stock.id === stockId
      ? {
          ...stock,
          amount: safeAmount,
          allocation: total > 0 ? round2((safeAmount / total) * 100) : 0,
        }
      : stock
  );
}

export function setStockPercent(stocks, stockId, percent, total) {
  const safePercent = Math.min(100, Math.max(0, Number(percent) || 0));

  return stocks.map((stock) =>
    stock.id === stockId
      ? { ...stock, allocation: safePercent, amount: round2((total * safePercent) / 100) }
      : stock
  );
}

export function summarizeAllocation(stocks, total) {
  const allocated = stocks.reduce((sum, stock) => sum + (Number(stock.amount) || 0), 0);
  const percent = stocks.reduce((sum, stock) => sum + (Number(stock.allocation) || 0), 0);
  const belowMinimum = stocks.some((stock) => (Number(stock.amount) || 0) < MIN_AMOUNT_PER_STOCK);

  const isValid =
    stocks.length > 0 &&
    total > 0 &&
    Math.abs(allocated - total) < 0.01 &&
    Math.abs(percent - 100) < 0.05 &&
    !belowMinimum;

  return {
    allocated: round2(allocated),
    remaining: round2(total - allocated),
    percent: round2(percent),
    belowMinimum,
    isValid,
  };
}
