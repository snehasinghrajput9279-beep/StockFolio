import { useCallback, useMemo } from "react";
import { usePersistentState } from "../hooks/usePersistentState";
import { AuthContext } from "./contexts";

export function AuthProvider({ children }) {
  const [user, setUser] = usePersistentState("session", null);

  // Demo authentication: any name/email pair is accepted.
  const login = useCallback(
    ({ name, email }) => {
      setUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: "",
        memberSince: new Date().toISOString(),
      });
    },
    [setUser]
  );

  const logout = useCallback(() => setUser(null), [setUser]);

  const updateProfile = useCallback(
    (changes) => setUser((current) => (current ? { ...current, ...changes } : current)),
    [setUser]
  );

  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout, updateProfile }),
    [user, login, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
