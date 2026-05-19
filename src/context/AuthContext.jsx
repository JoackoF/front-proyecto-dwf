"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import * as authService from "@/services/authService";
import { ApiClientError } from "@/lib/apiClient";

/**
 * @typedef {import("@/types/auth").AuthResponse} AuthSession
 * @typedef {import("@/types/auth").LoginRequest} LoginRequest
 * @typedef {import("@/types/auth").RegisterRequest} RegisterRequest
 * @typedef {import("@/types/auth").UserRole} UserRole
 *
 * @typedef {"loading" | "authenticated" | "unauthenticated"} AuthStatus
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  /** @type {[AuthSession | null, Function]} */
  const [session, setSession] = useState(null);
  /** @type {[AuthStatus, Function]} */
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Hidratación: solo después de montar leemos localStorage.
  useEffect(() => {
    const stored = authService.currentUser();
    if (stored) {
      setSession(stored);
      setStatus("authenticated");
    } else {
      setStatus("unauthenticated");
    }
  }, []);

  const resetErrors = useCallback(() => {
    setError(null);
    setFieldErrors(null);
  }, []);

  /** @param {LoginRequest} payload */
  const login = useCallback(async (payload) => {
    setSubmitting(true);
    resetErrors();
    try {
      const auth = await authService.login(payload);
      setSession(auth);
      setStatus("authenticated");
      return auth;
    } catch (e) {
      handleError(e, setError, setFieldErrors);
      return null;
    } finally {
      setSubmitting(false);
    }
  }, [resetErrors]);

  /** @param {RegisterRequest} payload */
  const register = useCallback(async (payload) => {
    setSubmitting(true);
    resetErrors();
    try {
      const auth = await authService.register(payload);
      setSession(auth);
      setStatus("authenticated");
      return auth;
    } catch (e) {
      handleError(e, setError, setFieldErrors);
      return null;
    } finally {
      setSubmitting(false);
    }
  }, [resetErrors]);

  const logout = useCallback(() => {
    authService.logout();
    setSession(null);
    setStatus("unauthenticated");
    resetErrors();
  }, [resetErrors]);

  /** @param {UserRole} role */
  const hasRole = useCallback(
    (role) => session?.role === role,
    [session]
  );

  const value = useMemo(
    () => ({
      session,
      status,
      submitting,
      error,
      fieldErrors,
      resetErrors,
      login,
      register,
      logout,
      hasRole,
    }),
    [session, status, submitting, error, fieldErrors, resetErrors, login, register, logout, hasRole]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  }
  return ctx;
}

function handleError(e, setError, setFieldErrors) {
  if (e instanceof ApiClientError) {
    setError(e.message);
    setFieldErrors(e.fieldErrors ?? null);
  } else {
    setError(e instanceof Error ? e.message : "Error inesperado");
  }
}
