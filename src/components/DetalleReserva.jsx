"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiClientError } from "@/lib/apiClient";
import { formatDate, formatPrice, formatTime } from "@/lib/flightFormat";
import { getReservation } from "@/services/reservationService";
import ClaimForm from "@/components/ClaimForm";

/**
 * @param {{ reservaId: string }} props
 */
export default function DetalleReserva({ reservaId }) {
  const router = useRouter();
  const [reserva, setReserva] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const numericId = Number(reservaId);

  useEffect(() => {
    if (!Number.isFinite(numericId)) {
      setError("ID de reserva inválido");
      setLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    getReservation(numericId, ctrl.signal)
      .then(setReserva)
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(
          e instanceof ApiClientError ? e.message : "Error al cargar la reserva"
        );
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [numericId]);

  return (
    <div className="page-content">
      <nav className="breadcrumb-container">
        <span className="breadcrumb-item" onClick={() => router.push("/")}>Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item" onClick={() => router.push("/mis-reservas")}>
          Reservas
        </span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Detalle Completo</span>
      </nav>

      <h1 className="titulo-seccion-pagos">Información Detallada de la Reserva</h1>

      {loading && <p className="vuelos-info-state">Cargando reserva...</p>}
      {error && <p className="vuelos-error-state">{error}</p>}

      {reserva && (
        <div className="tablas-container">
          <div className="seccion-detalle">
            <h2 className="subtitulo-detalle">Detalles del Itinerario</h2>
            <table className="tabla-detalle-completo">
              <thead>
                <tr>
                  <th>Aerolínea</th>
                  <th>Nº Vuelo</th>
                  <th>Origen / Salida</th>
                  <th>Destino</th>
                  <th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{reserva.flightAirlineName}</td>
                  <td className="txt-destacado">{reserva.flightId}</td>
                  <td>
                    <strong>{reserva.flightRouteOrigin}</strong>
                    <br />
                    <span className="txt-hora">
                      {formatTime(reserva.flightDepartureTime)}
                    </span>
                  </td>
                  <td>
                    <strong>{reserva.flightRouteDestination}</strong>
                  </td>
                  <td>{formatDate(reserva.flightDepartureDate)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="seccion-detalle">
            <h2 className="subtitulo-detalle">Información de Pasajeros</h2>
            <table className="tabla-detalle-completo">
              <thead>
                <tr>
                  <th>Nombre del Pasajero</th>
                  <th>Documento</th>
                  <th>Asiento Asignado</th>
                  <th>Email del Titular</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="txt-destacado">{reserva.passengerFullName}</td>
                  <td>{reserva.passengerPassportNumber}</td>
                  <td>
                    <span className="badge-asiento">{reserva.seatNumber}</span>
                  </td>
                  <td>{reserva.userEmail}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="seccion-detalle">
            <h2 className="subtitulo-detalle">Resumen de Transacción</h2>
            <table className="tabla-detalle-completo">
              <thead>
                <tr>
                  <th>Reserva</th>
                  <th>Estado</th>
                  <th>Fecha de creación</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#{reserva.id}</td>
                  <td>{reserva.status}</td>
                  <td>{formatDate(reserva.reservationDate?.split("T")[0])}</td>
                  <td className="txt-total-tabla">{formatPrice(reserva.flightPrice)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ClaimForm reservationId={reserva.id} />
        </div>
      )}

      <div className="reservas-btns" style={{ marginTop: "30px" }}>
        <button
          className="btn-reserva-detalles"
          onClick={() => router.push("/mis-reservas")}
        >
          Volver a Reservas
        </button>
        <button className="btn-reserva-cancelar" onClick={() => window.print()}>
          Imprimir Detalles
        </button>
      </div>
    </div>
  );
}
