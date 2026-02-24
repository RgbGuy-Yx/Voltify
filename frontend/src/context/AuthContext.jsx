import { createContext, useCallback, useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstance";

export const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
  checkAuth: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const response = await axiosInstance.get("/auth/me");
      if (response.status === 200) {
        const userData = response.data?.user ?? null;
        setUser(userData);
        return userData;
      }
      setUser(null);
      return null;
    } catch (error) {
      if (error?.response?.status === 401) {
        setUser(null);
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    await axiosInstance.post("/auth/login", credentials);
    await checkAuth();
  }, [checkAuth]);

  const logout = useCallback(async () => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (error) {
      console.error("[AuthContext] Logout error:", error);
    }
    setUser(null);
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
