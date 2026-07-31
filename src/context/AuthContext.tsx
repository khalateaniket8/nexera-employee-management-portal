import { createContext, useContext, useState } from "react";
import { store } from "../services/mockStore";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("pf_user")) || null;
  });

  const login = (email, password) => {
    if (password.length < 3) {
      throw new Error("Password must have at least 3 characters.");
    }

    const selectedUser = store
      .employees()
      .find((item) => item.email.toLowerCase() === email.toLowerCase());

    if (!selectedUser) {
      throw new Error("User not found. Use demo email.");
    }

    localStorage.setItem("pf_user", JSON.stringify(selectedUser));
    localStorage.setItem("pf_access_token", crypto.randomUUID());

    setUser(selectedUser);
  };

  const logout = () => {
    localStorage.removeItem("pf_user");
    localStorage.removeItem("pf_access_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}