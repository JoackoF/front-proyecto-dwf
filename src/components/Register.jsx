"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Register() {
  const router = useRouter();
  const { register, status, submitting, error, fieldErrors, resetErrors } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [localError, setLocalError] = useState(null);

  useEffect(() => {
    if (status === "authenticated") router.replace("/");
  }, [status, router]);

  useEffect(() => () => resetErrors(), [resetErrors]);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);

    if (form.password !== form.confirmPassword) {
      setLocalError("Las contraseñas no coinciden");
      return;
    }

    const auth = await register({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    });
    if (auth) router.replace("/");
  };

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={onSubmit} noValidate>
        <h1 className="form-title">Crear una Cuenta</h1>

        <div className="form-group">
          <label>Nombre:</label>
          <input
            type="text"
            name="fullName"
            placeholder="Ingrese su nombre"
            value={form.fullName}
            onChange={onChange}
            autoComplete="name"
            required
          />
          {fieldErrors?.fullName && (
            <p className="form-error">{fieldErrors.fullName}</p>
          )}
        </div>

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
            autoComplete="new-password"
            required
          />
          {fieldErrors?.password && (
            <p className="form-error">{fieldErrors.password}</p>
          )}
        </div>

        <div className="form-group">
          <label>Confirma Contraseña:</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirme su contraseña"
            value={form.confirmPassword}
            onChange={onChange}
            autoComplete="new-password"
            required
          />
        </div>

        {(localError || (error && !fieldErrors)) && (
          <p className="form-error">{localError ?? error}</p>
        )}

        <button className="form-btn" type="submit" disabled={submitting}>
          {submitting ? "Registrando..." : "Registrarse"}
        </button>

        <p className="form-switch">
          ¿Ya tienes cuenta?{" "}
          <span onClick={() => router.push("/login")}>Iniciar Sesión</span>
        </p>
      </form>
    </div>
  );
}
