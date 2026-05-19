"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSave, FaArrowLeft } from "react-icons/fa";
import { createFlight } from "@/services/flightService";
import {
  listAircraft,
  listAirlines,
  listRoutes,
} from "@/services/catalogService";
import { useAdminFlights } from "@/context/AdminFlightsContext";
import { ApiClientError } from "@/lib/apiClient";

export default function AdminCrear() {
  const router = useRouter();
  const { refetch } = useAdminFlights();

  const [airlines, setAirlines] = useState([]);
  const [aircraft, setAircraft] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [catalogError, setCatalogError] = useState(null);
  const [catalogLoading, setCatalogLoading] = useState(true);

  const [airlineId, setAirlineId] = useState("");
  const [aircraftId, setAircraftId] = useState("");
  const [routeId, setRouteId] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [price, setPrice] = useState("");
  const [availableSeats, setAvailableSeats] = useState("");
  const [status, setStatus] = useState("SCHEDULED");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setCatalogLoading(true);
    Promise.all([
      listAirlines(ctrl.signal),
      listAircraft(ctrl.signal),
      listRoutes(ctrl.signal),
    ])
      .then(([a, ac, r]) => {
        setAirlines(a);
        setAircraft(ac);
        setRoutes(r);
      })
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setCatalogError(
          e instanceof ApiClientError ? e.message : "Error al cargar catálogos"
        );
      })
      .finally(() => setCatalogLoading(false));
    return () => ctrl.abort();
  }, []);

  // Filtra aeronaves a las de la aerolínea seleccionada (constraint del backend).
  const aircraftFiltered = useMemo(() => {
    if (!airlineId) return [];
    return aircraft.filter((a) => String(a.airlineId) === String(airlineId));
  }, [aircraft, airlineId]);

  // Si cambia la aerolínea, reseteamos la aeronave seleccionada.
  useEffect(() => {
    setAircraftId("");
  }, [airlineId]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setFieldErrors(null);

    if (!airlineId || !aircraftId || !routeId || !departureDate || !departureTime || !price) {
      setError("Completa todos los campos obligatorios.");
      return;
    }

    setSubmitting(true);
    try {
      await createFlight({
        airlineId: Number(airlineId),
        aircraftId: Number(aircraftId),
        routeId: Number(routeId),
        departureDate,
        departureTime: `${departureTime}:00`,
        price: Number(price),
        availableSeats: availableSeats === "" ? undefined : Number(availableSeats),
        status,
      });
      await refetch();
      router.push("/admin");
    } catch (e) {
      if (e instanceof ApiClientError) {
        setError(e.message);
        setFieldErrors(e.fieldErrors ?? null);
      } else {
        setError("No se pudo crear el vuelo");
      }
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

        <h2 className="title-form-page">Registrar Nuevo Vuelo</h2>
        <p className="subtitle-form-page">
          Completa los datos para habilitar una nueva ruta en la plataforma.
        </p>

        {catalogLoading && <p className="vuelos-info-state">Cargando catálogos...</p>}
        {catalogError && <p className="vuelos-error-state">{catalogError}</p>}

        {!catalogLoading && !catalogError && (
          <form onSubmit={onSubmit} className="form-clean-admin">
            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Aerolínea *</label>
                <select
                  value={airlineId}
                  onChange={(e) => setAirlineId(e.target.value)}
                  required
                >
                  <option value="">Seleccionar...</option>
                  {airlines.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.code} — {a.name}
                    </option>
                  ))}
                </select>
                {fieldErrors?.airlineId && (
                  <small className="form-error">{fieldErrors.airlineId}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>Aeronave *</label>
                <select
                  value={aircraftId}
                  onChange={(e) => setAircraftId(e.target.value)}
                  disabled={!airlineId}
                  required
                >
                  <option value="">
                    {airlineId ? "Seleccionar..." : "Elige aerolínea primero"}
                  </option>
                  {aircraftFiltered.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.model} (cap. {a.capacity})
                    </option>
                  ))}
                </select>
                {fieldErrors?.aircraftId && (
                  <small className="form-error">{fieldErrors.aircraftId}</small>
                )}
              </div>
            </div>

            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Ruta *</label>
                <select
                  value={routeId}
                  onChange={(e) => setRouteId(e.target.value)}
                  required
                >
                  <option value="">Seleccionar...</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.origin} → {r.destination} ({r.durationMinutes} min)
                    </option>
                  ))}
                </select>
                {fieldErrors?.routeId && (
                  <small className="form-error">{fieldErrors.routeId}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>Estado Inicial</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="SCHEDULED">SCHEDULED</option>
                  <option value="DELAYED">DELAYED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>
            </div>

            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Fecha de Salida *</label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  required
                />
                {fieldErrors?.departureDate && (
                  <small className="form-error">{fieldErrors.departureDate}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>Hora de Salida *</label>
                <input
                  type="time"
                  value={departureTime}
                  onChange={(e) => setDepartureTime(e.target.value)}
                  required
                />
                {fieldErrors?.departureTime && (
                  <small className="form-error">{fieldErrors.departureTime}</small>
                )}
              </div>
            </div>

            <div className="form-row-grid">
              <div className="form-group-admin">
                <label>Precio (USD) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  max="99999.99"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
                {fieldErrors?.price && (
                  <small className="form-error">{fieldErrors.price}</small>
                )}
              </div>
              <div className="form-group-admin">
                <label>Asientos disponibles</label>
                <input
                  type="number"
                  min="0"
                  max="1000"
                  value={availableSeats}
                  onChange={(e) => setAvailableSeats(e.target.value)}
                  placeholder="Capacidad de la aeronave si se deja vacío"
                />
                {fieldErrors?.availableSeats && (
                  <small className="form-error">{fieldErrors.availableSeats}</small>
                )}
              </div>
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form-actions-page">
              <button
                type="submit"
                className="btn-crear-vuelo-main"
                disabled={submitting}
              >
                <FaSave style={{ marginRight: "8px" }} />
                {submitting ? "Registrando..." : "Registrar Vuelo"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
