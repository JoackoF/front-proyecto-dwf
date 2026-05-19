"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSave, FaArrowLeft } from "react-icons/fa";
import { useAdminFlights } from "@/context/AdminFlightsContext";
import { ApiClientError } from "@/lib/apiClient";
import { flightCode, formatDate, formatTime } from "@/lib/flightFormat";

/**
 * @param {{ flightId: string }} props
 */
export default function AdminEditar({ flightId }) {
  const router = useRouter();
  const { findFlight, updateStatus, loading } = useAdminFlights();

  const numericId = Number(flightId);
  const vuelo = Number.isFinite(numericId) ? findFlight(numericId) : undefined;

  const [status, setStatus] = useState(vuelo?.status ?? "SCHEDULED");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Si el contexto ya cargó y no encontramos el vuelo, volvemos.
  useEffect(() => {
    if (!loading && !vuelo) router.replace("/admin");
  }, [loading, vuelo, router]);

  useEffect(() => {
    if (vuelo) setStatus(vuelo.status);
  }, [vuelo]);

  if (loading) {
    return <p className="vuelos-info-state">Cargando vuelo...</p>;
  }
  if (!vuelo) return null;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await updateStatus(vuelo.id, status);
      router.push("/admin");
    } catch (e) {
      setError(
        e instanceof ApiClientError ? e.message : "No se pudo actualizar el vuelo"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-content bg-admin-dashboard">
      <div className="form-container-full">
        <button
          className="btn-regresar-admin"
          onClick={() => router.push("/admin")}
        >
          <FaArrowLeft /> Volver al Panel
        </button>

        <h2 className="title-form-page">
          Modificar Vuelo:{" "}
          <span style={{ color: "#2563eb" }}>{flightCode(vuelo)}</span>
        </h2>
        <p className="subtitle-form-page">
          Actualice el estado operacional del vuelo. Para cambios de fecha, ruta o
          aerolínea es necesario crear un nuevo vuelo.
        </p>

        <form onSubmit={onSubmit} className="form-clean-admin">
          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Aerolínea</label>
              <input type="text" value={vuelo.airlineName} disabled />
            </div>
            <div className="form-group-admin">
              <label>Ruta</label>
              <input
                type="text"
                value={`${vuelo.routeOrigin} → ${vuelo.routeDestination}`}
                disabled
              />
            </div>
          </div>

          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Fecha</label>
              <input type="text" value={formatDate(vuelo.departureDate)} disabled />
            </div>
            <div className="form-group-admin">
              <label>Hora</label>
              <input type="text" value={formatTime(vuelo.departureTime)} disabled />
            </div>
          </div>

          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Estado del Vuelo *</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="SCHEDULED">SCHEDULED — Programado</option>
                <option value="BOARDING">BOARDING — Abordando</option>
                <option value="DEPARTED">DEPARTED — En vuelo</option>
                <option value="ARRIVED">ARRIVED — Llegado</option>
                <option value="DELAYED">DELAYED — Retrasado</option>
                <option value="CANCELLED">CANCELLED — Cancelado</option>
              </select>
            </div>
            <div className="form-group-admin">
              <label>Asientos disponibles</label>
              <input type="text" value={vuelo.availableSeats} disabled />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions-page">
            <button
              type="submit"
              className="btn-crear-vuelo-main"
              style={{ backgroundColor: "#10b981" }}
              disabled={submitting}
            >
              <FaSave style={{ marginRight: "8px" }} />
              {submitting ? "Guardando..." : "Guardar Cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
