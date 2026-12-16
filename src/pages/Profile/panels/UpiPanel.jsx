import { useState } from "react";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { useAccount } from "../../../hooks/useAccount";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

const UPI_PATTERN = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/;

export default function UpiPanel({ onDone }) {
  const { upiId, setUpiId } = useAccount();
  const { notify } = useToast();
  const [value, setValue] = useState(upiId);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!UPI_PATTERN.test(value.trim())) {
      setError("Enter a valid UPI ID, e.g. name@okbank.");
      return;
    }
    setUpiId(value.trim().toLowerCase());
    notify("UPI ID saved");
    onDone();
  };

  const remove = () => {
    setUpiId("");
    notify("UPI ID removed", "info");
    onDone();
  };

  return (
    <form className={styles.stack} onSubmit={submit} noValidate>
      <TextField
        label="UPI ID"
        placeholder="name@okbank"
        value={value}
        error={error}
        hint="Used to add money to your account."
        autoFocus
        onChange={(event) => {
          setValue(event.target.value);
          setError("");
        }}
      />
      <div className={styles.actions}>
        {upiId && (
          <Button variant="danger" onClick={remove}>
            Remove
          </Button>
        )}
        <Button type="submit">Save UPI ID</Button>
      </div>
    </form>
  );
}
