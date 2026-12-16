import { useState } from "react";
import { Trash2 } from "lucide-react";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { useAccount } from "../../../hooks/useAccount";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const EMPTY_FORM = { bankName: "", lastFour: "", ifsc: "" };

function validate(form) {
  const errors = {};
  if (!form.bankName.trim()) errors.bankName = "Enter the bank name.";
  if (!/^\d{4}$/.test(form.lastFour)) errors.lastFour = "Enter the last 4 digits.";
  if (!IFSC_PATTERN.test(form.ifsc.toUpperCase())) errors.ifsc = "Enter a valid 11-character IFSC.";
  return errors;
}

export default function BankAccountsPanel() {
  const { bankAccounts, addBankAccount, removeBankAccount, autoPay, setAutoPay } = useAccount();
  const { notify } = useToast();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    addBankAccount({ bankName: form.bankName.trim(), lastFour: form.lastFour, ifsc: form.ifsc.toUpperCase() });
    setForm(EMPTY_FORM);
    notify("Bank account linked");
  };

  return (
    <div className={styles.stack}>
      {bankAccounts.length > 0 ? (
        <ul className={styles.rows}>
          {bankAccounts.map((bank) => (
            <li key={bank.id} className={styles.row}>
              <span className={styles.rowMain}>
                <strong>
                  {bank.bankName} ···· {bank.lastFour}
                </strong>
                <small>{bank.ifsc}</small>
              </span>
              <span className={styles.rowEnd}>
                {bank.primary && <span className={styles.tag}>Primary</span>}
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => removeBankAccount(bank.id)}
                  aria-label={`Remove ${bank.bankName} account`}
                >
                  <Trash2 size={15} />
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.text}>No bank accounts linked yet.</p>
      )}

      <div className={styles.switchRow}>
        <span className={styles.rowMain}>
          <strong>AutoPay for SIPs</strong>
          <small>Debit SIP instalments automatically from your primary account.</small>
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={autoPay}
          aria-label="AutoPay for SIPs"
          className={styles.switch}
          disabled={!bankAccounts.length}
          onClick={() => {
            setAutoPay(!autoPay);
            notify(autoPay ? "AutoPay turned off" : "AutoPay turned on", "info");
          }}
        />
      </div>

      <form className={styles.form} onSubmit={submit} noValidate>
        <h3 className={styles.formTitle}>Link a bank account</h3>
        <TextField label="Bank name" placeholder="e.g. HDFC Bank" value={form.bankName} error={errors.bankName} onChange={update("bankName")} />
        <div className={styles.grid2}>
          <TextField
            label="Account ending"
            inputMode="numeric"
            maxLength={4}
            placeholder="1234"
            value={form.lastFour}
            error={errors.lastFour}
            onChange={update("lastFour")}
          />
          <TextField label="IFSC" maxLength={11} placeholder="HDFC0001234" value={form.ifsc} error={errors.ifsc} onChange={update("ifsc")} />
        </div>
        <div className={styles.actions}>
          <Button type="submit">Link account</Button>
        </div>
      </form>
    </div>
  );
}
