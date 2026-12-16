import { useCallback, useMemo } from "react";
import { usePersistentState } from "../hooks/usePersistentState";
import { AccountContext } from "./contexts";

const INITIAL_ACCOUNT = {
  balances: { inr: 0, usd: 0 },
  transactions: [],
  upiId: "",
  bankAccounts: [],
  autoPay: false,
  familyMembers: [],
  sipPlans: [],
  watchlist: [],
};

const createId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function AccountProvider({ children }) {
  const [account, setAccount] = usePersistentState("account", INITIAL_ACCOUNT);

  const record = (current, entry) => [
    { id: createId(), createdAt: new Date().toISOString(), ...entry },
    ...current.transactions,
  ];

  const addFunds = useCallback(
    (currency, amount) =>
      setAccount((current) => ({
        ...current,
        balances: { ...current.balances, [currency]: current.balances[currency] + amount },
        transactions: record(current, {
          type: "deposit",
          label: currency === "usd" ? "Added US stock funds" : "Added money",
          currency,
          amount,
        }),
      })),
    [setAccount]
  );

  const logActivity = useCallback(
    (entry) => setAccount((current) => ({ ...current, transactions: record(current, entry) })),
    [setAccount]
  );

  const setUpiId = useCallback(
    (upiId) => setAccount((current) => ({ ...current, upiId })),
    [setAccount]
  );

  const addBankAccount = useCallback(
    (bank) =>
      setAccount((current) => ({
        ...current,
        bankAccounts: [
          ...current.bankAccounts,
          { id: createId(), primary: current.bankAccounts.length === 0, ...bank },
        ],
      })),
    [setAccount]
  );

  const removeBankAccount = useCallback(
    (id) =>
      setAccount((current) => {
        const remaining = current.bankAccounts.filter((bank) => bank.id !== id);
        if (remaining.length && !remaining.some((bank) => bank.primary)) {
          remaining[0] = { ...remaining[0], primary: true };
        }
        return { ...current, bankAccounts: remaining };
      }),
    [setAccount]
  );

  const setAutoPay = useCallback(
    (autoPay) => setAccount((current) => ({ ...current, autoPay })),
    [setAccount]
  );

  const addFamilyMember = useCallback(
    (member) =>
      setAccount((current) => ({
        ...current,
        familyMembers: [...current.familyMembers, { id: createId(), ...member }],
      })),
    [setAccount]
  );

  const removeFamilyMember = useCallback(
    (id) =>
      setAccount((current) => ({
        ...current,
        familyMembers: current.familyMembers.filter((member) => member.id !== id),
      })),
    [setAccount]
  );

  const addSipPlan = useCallback(
    (plan) =>
      setAccount((current) => ({
        ...current,
        sipPlans: [...current.sipPlans, { id: createId(), ...plan }],
        transactions: record(current, {
          type: "sip",
          label: `SIP started · ${plan.symbol}`,
          currency: "inr",
          amount: plan.amount,
        }),
      })),
    [setAccount]
  );

  const toggleWatchlist = useCallback(
    (symbol) =>
      setAccount((current) => ({
        ...current,
        watchlist: current.watchlist.includes(symbol)
          ? current.watchlist.filter((item) => item !== symbol)
          : [...current.watchlist, symbol],
      })),
    [setAccount]
  );

  const value = useMemo(
    () => ({
      ...account,
      addFunds,
      logActivity,
      setUpiId,
      addBankAccount,
      removeBankAccount,
      setAutoPay,
      addFamilyMember,
      removeFamilyMember,
      addSipPlan,
      toggleWatchlist,
    }),
    [
      account,
      addFunds,
      logActivity,
      setUpiId,
      addBankAccount,
      removeBankAccount,
      setAutoPay,
      addFamilyMember,
      removeFamilyMember,
      addSipPlan,
      toggleWatchlist,
    ]
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
}
