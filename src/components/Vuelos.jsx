"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";
import { listFlights } from "@/services/flightService";
import { ApiClientError } from "@/lib/apiClient";
import {
  computeArrivalTime,
  flightCode,
  formatDate,
  formatDurationMinutes,
  formatPrice,
  formatTime,
} from "@/lib/flightFormat";

export default function Vuelos() {
  const router = useRouter();
  const { setSelectedFlight } = useBooking();

  const [flights, setFlights] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    listFlights(ctrl.signal)
      .then((data) => {
        const reservables = data.filter(
          (f) => f.status === "SCHEDULED" || f.status === "DELAYED"
        );
        setFlights(reservables);
        if (reservables.length > 0) setSeleccionado(reservables[0]);
      })
      .catch((e) => {
        if (e instanceof ApiClientError) setError(e.message);
        else if (e?.name !== "AbortError") setError("Error al cargar vuelos");
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, []);

  const onReservar = (vuelo) => {
    setSeleccionado(vuelo);
    setSelectedFlight(vuelo);
  };

  const onPagar = () => {
    if (!seleccionado) return;
    setSelectedFlight(seleccionado);
    router.push("/reserva/detalle");
  };

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator"><ChevronIcon /></span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator"><ChevronIcon /></span>
        <span className="breadcrumb-item activo">Vuelos</span>
      </nav>

      <h1 className="titulo-vuelos-principal">Vuelos Disponibles</h1>

      {loading && <p className="vuelos-info-state">Cargando vuelos...</p>}
      {error && !loading && <p className="vuelos-error-state">{error}</p>}

      {!loading && !error && flights.length === 0 && (
        <p className="vuelos-info-state">No hay vuelos disponibles en este momento.</p>
      )}

      {!loading && !error && flights.length > 0 && (
        <div className="vuelos-layout">
          <table className="vuelos-tabla">
            <thead>
              <tr>
                <th>Vuelo</th>
                <th>Aerolínea</th>
                <th>Ruta</th>
                <th>Fecha</th>
                <th>Salida</th>
                <th>Llegada</th>
                <th>Duración</th>
                <th>Precio</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((v) => (
                <tr key={v.id}>
                  <td className="vuelo-id">{flightCode(v)}</td>
                  <td>{v.airlineName}</td>
                  <td>{v.routeOrigin} → {v.routeDestination}</td>
                  <td>{formatDate(v.departureDate)}</td>
                  <td className="hora">{formatTime(v.departureTime)}</td>
                  <td className="hora">{computeArrivalTime(v)}</td>
                  <td>{formatDurationMinutes(v.routeDurationMinutes)}</td>
                  <td className="precio-celda">{formatPrice(v.price)}</td>
                  <td>
                    <button
                      className={
                        seleccionado?.id === v.id ? "btn-reservar activo" : "btn-reservar"
                      }
                      onClick={() => onReservar(v)}
                    >
                      Reservar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {seleccionado && (
            <div className="vuelos-resumen">
              <div className="resumen-total">
                <span>Total:</span>
                <span className="total-monto">{formatPrice(seleccionado.price)} USD</span>
              </div>
              <hr className="separador-resumen" />
              <div className="resumen-detalles">
                <p><strong>Vuelo:</strong> <span className="vuelo-codigo">{flightCode(seleccionado)}</span></p>
                <p><strong>Ruta:</strong> {seleccionado.routeOrigin} → {seleccionado.routeDestination}</p>
                <p><strong>Aerolínea:</strong> {seleccionado.airlineName}</p>
                <p><strong>Fecha:</strong> {formatDate(seleccionado.departureDate)}</p>
                <p><strong>Asientos libres:</strong> {seleccionado.availableSeats}</p>
              </div>
              <button className="btn-pagar" onClick={onPagar}>
                Continuar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );
}
