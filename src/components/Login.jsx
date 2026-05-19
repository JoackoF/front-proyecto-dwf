"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, status, submitting, error, fieldErrors, resetErrors } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });

  // Si ya hay sesión, salir del login.
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(safeNext(searchParams.get("next")));
    }
  }, [status, router, searchParams]);

  useEffect(() => () => resetErrors(), [resetErrors]);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    const auth = await login(form);
    if (auth) router.replace(safeNext(searchParams.get("next")));
  };

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={onSubmit} noValidate>
        <h1 className="form-title">Iniciar Sesión</h1>

        <div className="form-group">
          <label>Correo:</label>
          <input
            type="email"
            name="email"
            placeholder="Ingrese su correo"
            value={form.email}
            onChange={onChange}
            autoComplete="email"
            required
          />
          {fieldErrors?.email && (
            <p className="form-error">{fieldErrors.email}</p>
          )}
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            name="password"
            placeholder="Ingrese su contraseña"
            value={form.password}
            onChange={onChange}
            autoComplete="current-password"
            required
          />
          <span className="form-link-small">Olvidé mi contraseña</span>
          {fieldErrors?.password && (
            <p className="form-error">{fieldErrors.password}</p>
          )}
        </div>

        {error && !fieldErrors && <p className="form-error">{error}</p>}

        <button className="form-btn" type="submit" disabled={submitting}>
          {submitting ? "Iniciando..." : "Iniciar Sesión"}
        </button>

        <p className="form-switch">
          ¿No tienes cuenta?{" "}
          <span onClick={() => router.push("/register")}>Regístrate</span>
        </p>
      </form>
    </div>
  );
}

function safeNext(next) {
  if (!next) return "/";
  // Aceptamos solo paths internos para evitar open-redirect.
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}
