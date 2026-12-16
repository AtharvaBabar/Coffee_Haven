import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

// Access authentication context from other components
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("coffee-haven-user")) || null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(
    () => localStorage.getItem("coffee-haven-token") || "",
  );

  // Keep authentication data synchronized with localStorage
  useEffect(() => {
    if (user && token) {
      localStorage.setItem("coffee-haven-user", JSON.stringify(user));
      localStorage.setItem("coffee-haven-token", token);
    } else {
      localStorage.removeItem("coffee-haven-user");
      localStorage.removeItem("coffee-haven-token");
    }
  }, [user, token]);

  // Save user details after successful login or registration
  const login = (userData, authToken) => {
    setUser(userData);
    setToken(authToken);
  };

  // Clear authentication details during logout
  const logout = () => {
    setUser(null);
    setToken("");
  };

  const value = {
    user,
    token,
    isAuthenticated: Boolean(user && token),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
