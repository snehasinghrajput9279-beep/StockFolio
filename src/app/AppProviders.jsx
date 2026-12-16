import { AccountProvider } from "../context/AccountProvider";
import { AuthProvider } from "../context/AuthProvider";
import { BasketProvider } from "../context/BasketProvider";
import { ToastProvider } from "../context/ToastProvider";

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <AccountProvider>
          <BasketProvider>{children}</BasketProvider>
        </AccountProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
