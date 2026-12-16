import { useState } from "react";
import Button from "../../../components/ui/Button";
import TextField from "../../../components/ui/TextField";
import { useAuth } from "../../../hooks/useAuth";
import { useToast } from "../../../hooks/useToast";
import styles from "./Panel.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[6-9]\d{9}$/;

export default function EditProfilePanel({ onDone }) {
  const { user, updateProfile } = useAuth();
  const { notify } = useToast();
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone ?? "" });
  const [errors, setErrors] = useState({});

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Enter your name.";
    if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (form.phone && !PHONE_PATTERN.test(form.phone)) nextErrors.phone = "Enter a 10-digit mobile number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    updateProfile({ name: form.name.trim(), email: form.email.trim().toLowerCase(), phone: form.phone });
    notify("Profile updated");
    onDone();
  };

  return (
    <form className={styles.stack} onSubmit={submit} noValidate>
      <TextField label="Full name" value={form.name} error={errors.name} onChange={update("name")} />
      <TextField label="Email" type="email" value={form.email} error={errors.email} onChange={update("email")} />
      <TextField
        label="Mobile number"
        inputMode="numeric"
        maxLength={10}
        prefix="+91"
        placeholder="Optional"
        value={form.phone}
        error={errors.phone}
        onChange={update("phone")}
      />
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit">Save changes</Button>
      </div>
    </form>
  );
}
