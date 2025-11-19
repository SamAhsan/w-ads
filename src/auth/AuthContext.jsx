import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wa_auth")) || null; }
    catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem("wa_auth", JSON.stringify(user));
    else localStorage.removeItem("wa_auth");
  }, [user]);

  function login(email, password) {
    if (!email || !password) throw new Error("Email & password required");
    // Demo only â€” replace with real API later:
    setUser({ email, token: "demo-token" });
  }

  function signup(name, email, password) {
    if (!name || !email || !password) throw new Error("All fields required");
    setUser({ email, name, token: "demo-token" });
  }

  function logout() {
    setUser(null);
  }

  const value = useMemo(() => ({
    user, isAuthed: !!user, login, signup, logout
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

