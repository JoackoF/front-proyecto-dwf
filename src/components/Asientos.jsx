"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

const OCUPADOS = [5, 6, 11, 12, 17, 18, 23, 24];
const LETRAS = ["A", "B", "C", "D", "E", "F"];

export default function Asientos() {
  const router = useRouter();
  const { selectedSeats, setSelectedSeats } = useBooking();

  const toggleAsiento = (num) => {
    if (OCUPADOS.includes(num)) return;
    setSelectedSeats(
      selectedSeats.includes(num)
        ? selectedSeats.filter((s) => s !== num)
        : [...selectedSeats, num]
    );
  };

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

      <div className="asientos-layout-container">
        <div className="avion-mapa-columna">
          <div className="asientos-grid">
            {Array.from({ length: 36 }, (_, i) => i + 1).map((num, i) => {
              let claseAsiento = "disponible";
              if (OCUPADOS.includes(num)) claseAsiento = "ocupado";
              else if (selectedSeats.includes(num)) claseAsiento = "seleccionado";

              const letra = LETRAS[i % 6];
              const fila = Math.ceil(num / 6);

              return (
                <div
                  key={num}
                  className={`asiento ${claseAsiento}`}
                  onClick={() => toggleAsiento(num)}
                >
                  {letra}{fila}
                </div>
              );
            })}
          </div>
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
                style={{ fontFamily: "Poppins", fontSize: "14px", marginTop: "15px", color: "#475569" }}
              >
                Asientos seleccionados: <strong>{selectedSeats.length}</strong>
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
              disabled={selectedSeats.length === 0}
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
