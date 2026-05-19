"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiClientError } from "@/lib/apiClient";
import { formatDate } from "@/lib/flightFormat";
import {
  cancelReservation,
  listMyReservations,
} from "@/services/reservationService";

export default function MisReservas() {
  const router = useRouter();

  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const load = useCallback((signal) => {
    setLoading(true);
    setError(null);
    return listMyReservations(signal)
      .then(setReservas)
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(
          e instanceof ApiClientError ? e.message : "Error al cargar reservas"
        );
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    load(ctrl.signal);
    return () => ctrl.abort();
  }, [load]);

  const onCancelar = async (r) => {
    const ok = window.confirm(
      `¿Cancelar la reserva ${r.id} del vuelo ${r.flightAirlineName}?`
    );
    if (!ok) return;
    setActionError(null);
    setCancellingId(r.id);
    try {
      const updated = await cancelReservation(r.id);
      setReservas((prev) => prev.map((x) => (x.id === updated.id ? updated : x)));
    } catch (e) {
      setActionError(
        e instanceof ApiClientError ? e.message : "No se pudo cancelar la reserva"
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Reservas</span>
      </nav>

      <h1 className="titulo-mis-reservas">Mis reservas</h1>

      {loading && <p className="vuelos-info-state">Cargando reservas...</p>}
      {error && <p className="vuelos-error-state">{error}</p>}
      {actionError && <p className="vuelos-error-state">{actionError}</p>}

      {!loading && !error && reservas.length === 0 && (
        <p className="vuelos-info-state">
          Aún no tienes reservas. Busca un vuelo para empezar.
        </p>
      )}

      {!loading && !error && reservas.length > 0 && (
        <div className="tabla-reservas-wrapper">
          <table className="tabla-reservas">
            <thead>
              <tr>
                <th>Reserva</th>
                <th>Aerolínea</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Fecha</th>
                <th>Asiento</th>
                <th>Estado</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {reservas.map((r) => (
                <tr key={r.id}>
                  <td className="txt-bold">#{r.id}</td>
                  <td className="txt-bold">{r.flightAirlineName}</td>
                  <td className="txt-bold text-lowercase-capitalize">
                    {r.flightRouteOrigin}
                  </td>
                  <td className="txt-bold text-lowercase-capitalize">
                    {r.flightRouteDestination}
                  </td>
                  <td className="txt-bold">{formatDate(r.flightDepartureDate)}</td>
                  <td className="txt-bold">{r.seatNumber}</td>
                  <td>
                    <span className={statusBadgeClass(r.status)}>
                      {statusLabel(r.status)}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
                      <button
                        className="btn-reserva-detalles"
                        onClick={() => router.push(`/mis-reservas/${r.id}`)}
                      >
                        Ver detalles
                      </button>
                      <button
                        className="btn-reserva-cancelar"
                        onClick={() => onCancelar(r)}
                        disabled={r.status === "CANCELLED" || cancellingId === r.id}
                      >
                        {cancellingId === r.id ? "Cancelando..." : "Cancelar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function statusBadgeClass(status) {
  if (status === "CONFIRMED") return "badge-estado-confirmado";
  if (status === "CANCELLED") return "badge-estado";
  return "badge-estado";
}

function statusLabel(status) {
  if (status === "PENDING") return "pendiente";
  if (status === "CONFIRMED") return "confirmado";
  if (status === "CANCELLED") return "cancelado";
  return status;
}
