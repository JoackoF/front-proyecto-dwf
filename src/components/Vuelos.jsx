"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

// TODO: reemplazar por GET /api/flights cuando integremos el flujo.
const VUELOS_MOCK = [
  { id: "N0632", aerolinea: "Volaris", salida: "17:17", llegada: "20:33", duracion: "3h 16m", precio: 248 },
  { id: "AV430", aerolinea: "Avianca", salida: "08:30", llegada: "11:45", duracion: "3h 15m", precio: 267 },
  { id: "VB251", aerolinea: "Viva",    salida: "13:40", llegada: "16:55", duracion: "3h 15m", precio: 267 },
];

export default function Vuelos() {
  const router = useRouter();
  const { setSelectedFlight } = useBooking();
  const [seleccionado, setSeleccionado] = useState(VUELOS_MOCK[0]);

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
        <span className="breadcrumb-separator">
          <ChevronIcon />
        </span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">
          <ChevronIcon />
        </span>
        <span className="breadcrumb-item activo">Vuelos</span>
      </nav>

      <h1 className="titulo-vuelos-principal">Vuelos Disponibles</h1>

      <div className="info-viaje-bar">
        <div className="info-item">
          <span className="info-label">Origen:</span>
          <span className="info-valor">San Salvador</span>
        </div>
        <span className="flecha-larga">──→</span>
        <div className="info-item">
          <span className="info-valor">México</span>
        </div>
        <div className="info-item item-fecha">
          <span className="info-label">Ida:</span>
          <span className="info-valor">20/03/2026</span>
        </div>
        <div className="info-item item-fecha">
          <span className="info-label">Vuelta:</span>
          <span className="info-valor">25/04/2026</span>
        </div>
      </div>

      <div className="vuelos-layout">
        <table className="vuelos-tabla">
          <thead>
            <tr>
              <th>Vuelo</th>
              <th>Aerolínea</th>
              <th>Salida</th>
              <th>Llegada</th>
              <th>Duración</th>
              <th>Precio</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {VUELOS_MOCK.map((v) => (
              <tr key={v.id}>
                <td className="vuelo-id">{v.id}</td>
                <td>{v.aerolinea}</td>
                <td className="hora">{v.salida}</td>
                <td className="hora">{v.llegada}</td>
                <td>{v.duracion}</td>
                <td className="precio-celda">${v.precio}</td>
                <td>
                  <button
                    className={
                      seleccionado?.id === v.id
                        ? "btn-reservar activo"
                        : "btn-reservar"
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
              <span className="total-monto">${seleccionado.precio} USD</span>
            </div>
            <hr className="separador-resumen" />
            <div className="resumen-detalles">
              <p><strong>Vuelo:</strong> <span className="vuelo-codigo">{seleccionado.id}</span></p>
              <p><strong>Ruta:</strong> San Salvador → México</p>
              <p><strong>Fecha:</strong> 20/03/2026 → 20/08/2026</p>
              <p><strong>Pasajero:</strong> Juan Martínez</p>
            </div>
            <button className="btn-pagar" onClick={onPagar}>
              Pagar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="9 18 15 12 9 6"></polyline>
    </svg>
  );
}
