"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useBooking } from "@/context/BookingContext";
import { listFlights, searchFlights } from "@/services/flightService";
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
  const searchParams = useSearchParams();
  const { setSelectedFlight } = useBooking();

  const origin = searchParams.get("origin");
  const destination = searchParams.get("destination");
  const hasSearch = Boolean(origin && destination);

  const [flights, setFlights] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    setSeleccionado(null);

    const fetcher = hasSearch
      ? searchFlights(origin, destination, ctrl.signal)
      : listFlights(ctrl.signal);

    fetcher
      .then((data) => {
        const reservables = data.filter(
          (f) => f.status === "SCHEDULED" || f.status === "DELAYED"
        );
        setFlights(reservables);
        if (reservables.length > 0) setSeleccionado(reservables[0]);
      })
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(
          e instanceof ApiClientError ? e.message : "Error al cargar vuelos"
        );
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, [origin, destination, hasSearch]);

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

      {hasSearch && (
        <div className="info-viaje-bar">
          <div className="info-item">
            <span className="info-label">Origen:</span>
            <span className="info-valor">{origin}</span>
          </div>
          <span className="flecha-larga">──→</span>
          <div className="info-item">
            <span className="info-valor">{destination}</span>
          </div>
          <button
            className="btn-reservar"
            onClick={() => router.push("/vuelos")}
            style={{ marginLeft: "auto" }}
          >
            Limpiar filtro
          </button>
        </div>
      )}

      {loading && <p className="vuelos-info-state">Cargando vuelos...</p>}
      {error && !loading && <p className="vuelos-error-state">{error}</p>}

      {!loading && !error && flights.length === 0 && (
        <p className="vuelos-info-state">
          {hasSearch
            ? `No hay vuelos disponibles entre ${origin} y ${destination}.`
            : "No hay vuelos disponibles en este momento."}
        </p>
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
