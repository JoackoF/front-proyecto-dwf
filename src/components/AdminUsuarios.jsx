"use client";

import { useEffect, useState } from "react";
import { FaUsers, FaUserPlus, FaEdit, FaTrash } from "react-icons/fa";
import { ApiClientError } from "@/lib/apiClient";
import {
  createUser,
  deleteUser,
  listUsers,
  updateUser,
} from "@/services/userService";
import { useAuth } from "@/context/AuthContext";
import { formatDate } from "@/lib/flightFormat";

const EMPTY_FORM = {
  id: null,
  fullName: "",
  email: "",
  role: "CUSTOMER",
  password: "",
};

export default function AdminUsuarios() {
  const { session } = useAuth();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState(null);

  const isEditing = form.id !== null;

  const refetch = async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const data = await listUsers(signal);
      setUsers(data);
    } catch (e) {
      if (e?.name === "AbortError") return;
      setError(e instanceof ApiClientError ? e.message : "Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const ctrl = new AbortController();
    refetch(ctrl.signal);
    return () => ctrl.abort();
  }, []);

  const onEdit = (user) => {
    setForm({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      password: "",
    });
    setFormError(null);
    setFieldErrors(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onCancel = () => {
    setForm(EMPTY_FORM);
    setFormError(null);
    setFieldErrors(null);
  };

  const onDelete = async (user) => {
    if (user.id === session?.userId) {
      alert("No puedes eliminar tu propio usuario.");
      return;
    }
    const ok = window.confirm(`¿Eliminar al usuario ${user.email}?`);
    if (!ok) return;
    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
    } catch (e) {
      alert(
        e instanceof ApiClientError ? e.message : "No se pudo eliminar el usuario"
      );
    }
  };

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFieldErrors(null);

    try {
      if (isEditing) {
        const updated = await updateUser(form.id, {
          fullName: form.fullName,
          email: form.email,
          role: form.role,
          password: form.password, // vacío = no cambiar
        });
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      } else {
        const created = await createUser({
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          role: form.role,
        });
        setUsers((prev) => [created, ...prev]);
      }
      setForm(EMPTY_FORM);
    } catch (e) {
      if (e instanceof ApiClientError) {
        setFormError(e.message);
        setFieldErrors(e.fieldErrors ?? null);
      } else {
        setFormError("Error inesperado");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        className="page-hero-admin"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 42, 70, 0.45), rgba(17, 42, 70, 0.55)), url('/Rectangle 3.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
        }}
      >
        <div className="hero-admin-content">
          <h1>Gestión de Usuarios</h1>
        </div>
      </div>

      <div className="page-content bg-admin-dashboard">
        <p className="breadcrumb-admin">Inicio &gt; Administración &gt; Usuarios</p>

        <div className="admin-control-header">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon-box blue-icon"><FaUsers /></div>
              <div>
                <p className="stat-label">Total Usuarios</p>
                <strong className="stat-number">{users.length}</strong>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon-box green-icon"><FaUserPlus /></div>
              <div>
                <p className="stat-label">Admins</p>
                <strong className="stat-number">
                  {users.filter((u) => u.role === "ADMIN").length}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Formulario de creación/edición */}
        <div className="form-container-full" style={{ marginTop: 16 }}>
          <h2 className="title-form-page">
            {isEditing ? `Editar usuario #${form.id}` : "Nuevo usuario"}
          </h2>
          <form onSubmit={onSubmit} className="form-clean-admin">
            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Nombre completo *</label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={onChange}
                  required
                />
                {fieldErrors?.fullName && (
                  <small className="form-error">{fieldErrors.fullName}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  required
                />
                {fieldErrors?.email && (
                  <small className="form-error">{fieldErrors.email}</small>
                )}
              </div>
            </div>

            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Rol *</label>
                <select name="role" value={form.role} onChange={onChange}>
                  <option value="CUSTOMER">CUSTOMER</option>
                  <option value="EMPLOYEE">EMPLOYEE</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
                {fieldErrors?.role && (
                  <small className="form-error">{fieldErrors.role}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>
                  Contraseña {isEditing ? "(opcional)" : "*"}
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={onChange}
                  required={!isEditing}
                  placeholder={
                    isEditing ? "Dejar vacío para no cambiarla" : "Mínimo 8 caracteres"
                  }
                  autoComplete="new-password"
                />
                {fieldErrors?.password && (
                  <small className="form-error">{fieldErrors.password}</small>
                )}
              </div>
            </div>

            {formError && <p className="form-error">{formError}</p>}

            <div className="form-actions-page" style={{ display: "flex", gap: 8 }}>
              {isEditing && (
                <button
                  type="button"
                  className="btn-regresar-admin"
                  onClick={onCancel}
                >
                  Cancelar
                </button>
              )}
              <button
                type="submit"
                className="btn-crear-vuelo-main"
                disabled={submitting}
              >
                {submitting ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear usuario"}
              </button>
            </div>
          </form>
        </div>

        {/* Tabla */}
        {loading && <p className="vuelos-info-state">Cargando usuarios...</p>}
        {error && <p className="vuelos-error-state">{error}</p>}

        {!loading && !error && (
          <div className="tabla-admin-contenedor" style={{ marginTop: 24 }}>
            <table className="detalle-tabla-admin">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Creado</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} className="row-hover-effect">
                    <td className="flight-id-cell">#{u.id}</td>
                    <td>{u.fullName}</td>
                    <td>{u.email}</td>
                    <td>
                      <span
                        className={`badge-estado ${
                          u.role === "ADMIN" ? "status-cancelado" : "status-activo"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td>{formatDate(u.createdAt?.split("T")[0])}</td>
                    <td className="text-center">
                      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
                        <button className="btn-editar-admin" onClick={() => onEdit(u)}>
                          <FaEdit style={{ marginRight: 5 }} /> Editar
                        </button>
                        <button
                          className="btn-eliminar-admin"
                          onClick={() => onDelete(u)}
                          disabled={u.id === session?.userId}
                          title={
                            u.id === session?.userId
                              ? "No puedes eliminar tu propio usuario"
                              : ""
                          }
                        >
                          <FaTrash style={{ marginRight: 5 }} /> Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: 24, color: "#64748b" }}>
                      No hay usuarios registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
