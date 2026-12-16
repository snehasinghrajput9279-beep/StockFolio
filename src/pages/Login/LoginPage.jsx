import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Logo from "../../components/brand/Logo";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import TextField from "../../components/ui/TextField";
import { DEMO_USER } from "../../data/demoUser";
import { useAuth } from "../../hooks/useAuth";
import styles from "./LoginPage.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 4;

function validate({ name, email, password }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = "Enter a valid email address.";
  if (password.length < MIN_PASSWORD_LENGTH) errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  return errors;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  if (isAuthenticated) return <Navigate to="/profile" replace />;

  const handleChange = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    login(values);
    navigate("/profile", { replace: true });
  };

  const useDemoAccount = () => {
    login(DEMO_USER);
    navigate("/profile", { replace: true });
  };

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.logo} aria-label="InvestorAi home">
        <Logo onDark />
      </Link>

      <main className={styles.card}>
        <div className={styles.intro}>
          <Avatar size={72} alt="Profile" />
          <h1>Sign in to InvestorAi</h1>
          <p>This is a demo. Any name, email and password will work.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full name"
            autoComplete="name"
            placeholder="e.g. Sneha Singh"
            value={values.name}
            onChange={handleChange("name")}
            error={errors.name}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange("email")}
            error={errors.email}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Any password"
            value={values.password}
            onChange={handleChange("password")}
            error={errors.password}
          />
          <Button type="submit" size="lg" block>
            Sign in
          </Button>
        </form>

        <div className={styles.divider}>
          <span>or</span>
        </div>

        <Button variant="secondary" size="lg" block onClick={useDemoAccount}>
          Continue with demo account
        </Button>
      </main>

      <p className={styles.note}>No real account, money or broker connection is involved.</p>
      <div className={styles.horizon} aria-hidden="true" />
    </div>
  );
}
