import { useState } from "react";
import Button from "../../../components/ui/Button";
import Chip from "../../../components/ui/Chip";
import TextField from "../../../components/ui/TextField";
import { useAccount } from "../../../hooks/useAccount";
import { useToast } from "../../../hooks/useToast";
import { formatINR, formatUSD } from "../../../lib/format";
import styles from "./Panel.module.css";

const CONFIG = {
  inr: { format: formatINR, prefix: "₹", presets: [1000, 5000, 10000, 25000], min: 100, label: "Available balance" },
  usd: { format: formatUSD, prefix: "$", presets: [50, 100, 250, 500], min: 10, label: "US stock balance" },
};

export default function AddMoneyPanel({ currency = "inr", onDone }) {
  const config = CONFIG[currency];
  const { balances, addFunds } = useAccount();
  const { notify } = useToast();
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    const value = Number(amount);
    if (!value || value < config.min) {
      setError(`Enter at least ${config.format(config.min)}.`);
      return;
    }
    addFunds(currency, value);
    notify(`${config.format(value)} added to your account`);
    onDone();
  };

  return (
    <form className={styles.stack} onSubmit={submit} noValidate>
      <div className={styles.balance}>
        <span>{config.label}</span>
        <strong className="tabular">{config.format(balances[currency])}</strong>
      </div>
      <TextField
        label="Amount"
        type="number"
        prefix={config.prefix}
        placeholder="0"
        value={amount}
        error={error}
        autoFocus
        onChange={(event) => {
          setAmount(event.target.value);
          setError("");
        }}
      />
      <div className={styles.chips}>
        {config.presets.map((preset) => (
          <Chip key={preset} active={Number(amount) === preset} onClick={() => setAmount(String(preset))}>
            +{config.format(preset).replace(".00", "")}
          </Chip>
        ))}
      </div>
      <p className={styles.muted}>Demo funds only. No payment is processed.</p>
      <div className={styles.actions}>
        <Button type="submit">Add {amount ? config.format(Number(amount) || 0) : "money"}</Button>
      </div>
    </form>
  );
}
