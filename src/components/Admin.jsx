"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaPlus, FaPlane, FaUsers, FaEdit, FaTrash } from "react-icons/fa";
import { useAdminFlights } from "@/context/AdminFlightsContext";
import { ApiClientError } from "@/lib/apiClient";
import {
  flightCode,
  formatDate,
  formatPrice,
  formatTime,
} from "@/lib/flightFormat";

export default function Admin() {
  const router = useRouter();
  const { flights, loading, error, removeFlight } = useAdminFlights();
  const [actionError, setActionError] = useState(null);

  const onEliminar = async (vuelo) => {
    const codigo = flightCode(vuelo);
    const ok = window.confirm(`¿Eliminar el vuelo ${codigo}?`);
    if (!ok) return;
    setActionError(null);
    try {
      await removeFlight(vuelo.id);
    } catch (e) {
      setActionError(
        e instanceof ApiClientError ? e.message : "No se pudo eliminar el vuelo"
      );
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
          <h1>Panel Administrativo</h1>
        </div>
      </div>

      <div className="page-content bg-admin-dashboard">
        <p className="breadcrumb-admin">Inicio &gt; Búsqueda &gt; Administración</p>

        <div className="admin-control-header">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon-box blue-icon"><FaPlane /></div>
              <div>
                <p className="stat-label">Total Vuelos</p>
                <strong className="stat-number">{flights.length}</strong>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon-box green-icon"><FaUsers /></div>
              <div>
                <p className="stat-label">Activos</p>
                <strong className="stat-number">
                  {flights.filter((f) => f.status === "SCHEDULED").length}
                </strong>
              </div>
            </div>
          </div>

          <button
            className="btn-crear-vuelo-main"
            onClick={() => router.push("/admin/crear")}
          >
            <FaPlus style={{ marginRight: "8px" }} /> Crear vuelo
          </button>
        </div>

        {loading && <p className="vuelos-info-state">Cargando vuelos...</p>}
        {error && <p className="vuelos-error-state">{error}</p>}
        {actionError && <p className="vuelos-error-state">{actionError}</p>}

        {!loading && !error && (
          <div className="tabla-admin-contenedor">
            <table className="detalle-tabla-admin">
              <thead>
                <tr>
                  <th>Vuelo</th>
                  <th>Aerolínea</th>
                  <th>Ruta</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Precio</th>
                  <th>Estado</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {flights.map((v) => (
                  <tr key={v.id} className="row-hover-effect">
                    <td className="flight-id-cell">{flightCode(v)}</td>
                    <td>{v.airlineName}</td>
                    <td className="flight-origin-cell">
                      {v.routeOrigin} → {v.routeDestination}
                    </td>
                    <td>{formatDate(v.departureDate)}</td>
                    <td className="flight-time-cell">{formatTime(v.departureTime)}</td>
                    <td>{formatPrice(v.price)}</td>
                    <td>
                      <span className={`badge-estado ${statusClass(v.status)}`}>
                        {v.status}
                      </span>
                    </td>
                    <td className="text-center">
                      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                        <button
                          className="btn-editar-admin"
                          onClick={() => router.push(`/admin/editar/${v.id}`)}
                        >
                          <FaEdit style={{ marginRight: "5px" }} /> Editar
                        </button>
                        <button
                          className="btn-eliminar-admin"
                          onClick={() => onEliminar(v)}
                        >
                          <FaTrash style={{ marginRight: "5px" }} /> Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {flights.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ textAlign: "center", padding: 24, color: "#64748b" }}>
                      No hay vuelos registrados.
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

function statusClass(status) {
  // Mapeo a las clases existentes en globals.css.
  if (status === "CANCELLED") return "status-cancelado";
  if (status === "SCHEDULED" || status === "BOARDING") return "status-activo";
  return "status-activo";
}
