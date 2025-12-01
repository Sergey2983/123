// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { API_URL } from "../config";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);      // { id, email, name, totalPoints, testsCount }
  const [token, setToken] = useState(null);    // строка = user.id (упрощённо)
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Подгружаем состояние из localStorage при старте
  useEffect(() => {
    try {
      const raw = localStorage.getItem("history-app-auth");
      if (raw) {
        const parsed = JSON.parse(raw);
        setUser(parsed.user || null);
        setToken(parsed.token || null);
      }
    } catch (e) {
      console.error("Ошибка чтения auth из localStorage", e);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveAuth = (user, token) => {
    setUser(user);
    setToken(token);
    localStorage.setItem("history-app-auth", JSON.stringify({ user, token }));
  };

  const clearAuth = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("history-app-auth");
  };

  const register = async ({ name, email, password }) => {
    setAuthError(null);
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const msg = data.message || "Ошибка регистрации";
      setAuthError(msg);
      throw new Error(msg);
    }

    saveAuth(data.user, data.token);
    return data.user;
  };

  const login = async ({ email, password }) => {
    setAuthError(null);
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const msg = data.message || "Ошибка входа";
      setAuthError(msg);
      throw new Error(msg);
    }

    saveAuth(data.user, data.token);
    return data.user;
  };

  const logout = () => {
    clearAuth();
  };

  const value = {
    user,
    token,
    loading,
    authError,
    register,
    login,
    logout,
    isAuthenticated: !!user,
    setAuthError,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
