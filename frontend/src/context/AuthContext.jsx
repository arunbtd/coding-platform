import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import { AuthContext } from "./AuthContext.js";

export const AuthProvider = ({ children }) => {
  const token = localStorage.getItem("auth_token");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  const loadUser = useCallback(async () => {
    if (!localStorage.getItem("auth_token")) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const profile = await api.getUser();
      setUser(profile);
    } catch {
      localStorage.removeItem("auth_token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) {
      return;
    }

    let isMounted = true;

    api
      .getUser()
      .then((profile) => {
        if (isMounted) {
          setUser(profile);
        }
      })
      .catch(() => {
        localStorage.removeItem("auth_token");
        if (isMounted) {
          setUser(null);
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  const login = useCallback(async (email, password) => {
    const response = await api.login(email, password);
    localStorage.setItem("auth_token", response.token);
    await loadUser();
  }, [loadUser]);

  const signup = useCallback(async (name, email, password) => {
    await api.signup(name, email, password);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("auth_token");
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(token && user),
      isAdmin: user?.role === "admin",
      login,
      signup,
      logout,
      refreshUser: loadUser,
    }),
    [loadUser, loading, login, logout, signup, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
