"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";
import { getTakenSeats } from "@/services/flightService";
import { ApiClientError } from "@/lib/apiClient";
import {
  backendSeatToDisplay,
  gridIdToBackendSeat,
  gridIdToDisplay,
} from "@/lib/seatFormat";

const TOTAL_SEATS = 36;

export default function Asientos() {
  const router = useRouter();
  const { selectedFlight, selectedSeats, setSelectedSeats } = useBooking();

  const [takenSeats, setTakenSeats] = useState([]);
  const [loadingSeats, setLoadingSeats] = useState(true);
  const [seatsError, setSeatsError] = useState(null);

  // Si entraron directo sin vuelo, devolvemos al listado.
  useEffect(() => {
    if (!selectedFlight) router.replace("/vuelos");
  }, [selectedFlight, router]);

  // Pedimos los asientos ya reservados del backend.
  useEffect(() => {
    if (!selectedFlight) return;
    const ctrl = new AbortController();
    setLoadingSeats(true);
    setSeatsError(null);
    getTakenSeats(selectedFlight.id, ctrl.signal)
      .then(setTakenSeats)
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setSeatsError(
          e instanceof ApiClientError
            ? e.message
            : "No se pudieron cargar los asientos ocupados"
        );
      })
      .finally(() => setLoadingSeats(false));
    return () => ctrl.abort();
  }, [selectedFlight]);

  const toggleAsiento = (num) => {
    const backendSeat = gridIdToBackendSeat(num);
    if (takenSeats.includes(backendSeat)) return;

    setSelectedSeats(
      selectedSeats.includes(backendSeat)
        ? selectedSeats.filter((s) => s !== backendSeat)
        : [...selectedSeats, backendSeat]
    );
  };

  if (!selectedFlight) return null;

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Vuelos</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Selección de Asiento</span>
      </nav>

      {seatsError && <p className="vuelos-error-state">{seatsError}</p>}

      <div className="asientos-layout-container">
        <div className="avion-mapa-columna">
          <div className="asientos-grid">
            {Array.from({ length: TOTAL_SEATS }, (_, i) => i + 1).map((num) => {
              const backendSeat = gridIdToBackendSeat(num);
              const isTaken = takenSeats.includes(backendSeat);
              const isSelected = selectedSeats.includes(backendSeat);

              let claseAsiento = "disponible";
              if (isTaken) claseAsiento = "ocupado";
              else if (isSelected) claseAsiento = "seleccionado";

              return (
                <div
                  key={num}
                  className={`asiento ${claseAsiento}`}
                  onClick={() => toggleAsiento(num)}
                >
                  {gridIdToDisplay(num)}
                </div>
              );
            })}
          </div>
          {loadingSeats && (
            <p className="vuelos-info-state" style={{ padding: 12 }}>
              Cargando asientos...
            </p>
          )}
        </div>

        <div className="panel-lateral-asientos">
          <div className="asientos-leyenda">
            <div className="leyenda-item">
              <div className="leyenda-color disponible"></div>
              <span>Disponible</span>
            </div>
            <div className="leyenda-item">
              <div className="leyenda-color ocupado"></div>
              <span>Ocupado</span>
            </div>
            <div className="leyenda-item">
              <div className="leyenda-color seleccionado"></div>
              <span>Seleccionado</span>
            </div>
            {selectedSeats.length > 0 && (
              <div
                className="asientos-contador"
                style={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  marginTop: "15px",
                  color: "#475569",
                }}
              >
                Seleccionados:{" "}
                <strong>{selectedSeats.map(backendSeatToDisplay).join(", ")}</strong>
              </div>
            )}
          </div>

          <div className="asientos-panel-btns">
            <button
              className="btn-asiento-volver"
              onClick={() => router.push("/reserva/pasajeros")}
            >
              Volver
            </button>
            <button
              className="btn-asiento-continuar"
              disabled={selectedSeats.length === 0 || loadingSeats}
              onClick={() => router.push("/reserva/pagos")}
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
