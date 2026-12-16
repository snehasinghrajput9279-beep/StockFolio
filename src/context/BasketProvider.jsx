import { useCallback, useMemo } from "react";
import { usePersistentState } from "../hooks/usePersistentState";
import { splitEqually } from "../lib/allocation";
import { BasketContext } from "./contexts";

const DEFAULT_INVESTMENT = 10000;

const EMPTY_BASKET = {
  stocks: [],
  totalAmount: DEFAULT_INVESTMENT,
  mode: "equal",
  confirmedAt: null,
};

export function BasketProvider({ children }) {
  const [basket, setBasket] = usePersistentState("basket", EMPTY_BASKET);

  // Any edit to a confirmed basket returns it to draft.
  const update = useCallback(
    (changes) => setBasket((current) => ({ ...current, ...changes, confirmedAt: null })),
    [setBasket]
  );

  const toggleStock = useCallback(
    (stock) =>
      setBasket((current) => {
        const exists = current.stocks.some((item) => item.id === stock.id);
        const stocks = exists
          ? current.stocks.filter((item) => item.id !== stock.id)
          : [...current.stocks, { ...stock, amount: 0, allocation: 0 }];
        return { ...current, stocks, confirmedAt: null };
      }),
    [setBasket]
  );

  const addStock = useCallback(
    (stock) =>
      setBasket((current) => {
        if (current.stocks.some((item) => item.id === stock.id)) return current;
        return {
          ...current,
          stocks: [...current.stocks, { ...stock, amount: 0, allocation: 0 }],
          confirmedAt: null,
        };
      }),
    [setBasket]
  );

  const removeStock = useCallback(
    (stockId) =>
      setBasket((current) => ({
        ...current,
        stocks: current.stocks.filter((item) => item.id !== stockId),
        confirmedAt: null,
      })),
    [setBasket]
  );

  const clearStocks = useCallback(() => update({ stocks: [] }), [update]);

  const setStocks = useCallback((stocks) => update({ stocks }), [update]);

  const setTotalAmount = useCallback(
    (totalAmount) =>
      setBasket((current) => ({
        ...current,
        totalAmount,
        stocks: current.mode === "equal" ? splitEqually(current.stocks, totalAmount) : current.stocks,
        confirmedAt: null,
      })),
    [setBasket]
  );

  const setMode = useCallback(
    (mode) =>
      setBasket((current) => ({
        ...current,
        mode,
        stocks: mode === "equal" ? splitEqually(current.stocks, current.totalAmount) : current.stocks,
        confirmedAt: null,
      })),
    [setBasket]
  );

  const confirm = useCallback(
    () => setBasket((current) => ({ ...current, confirmedAt: new Date().toISOString() })),
    [setBasket]
  );

  const reset = useCallback(() => setBasket(EMPTY_BASKET), [setBasket]);

  const value = useMemo(
    () => ({
      ...basket,
      isConfirmed: Boolean(basket.confirmedAt),
      hasStock: (stockId) => basket.stocks.some((item) => item.id === stockId),
      toggleStock,
      addStock,
      removeStock,
      clearStocks,
      setStocks,
      setTotalAmount,
      setMode,
      confirm,
      reset,
    }),
    [basket, toggleStock, addStock, removeStock, clearStocks, setStocks, setTotalAmount, setMode, confirm, reset]
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}
