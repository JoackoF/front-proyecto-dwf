"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

export default function Detalle() {
  const router = useRouter();
  const { selectedFlight } = useBooking();

  // Si entra directo a esta URL sin haber elegido vuelo, lo regresamos a la lista.
  useEffect(() => {
    if (!selectedFlight) router.replace("/vuelos");
  }, [selectedFlight, router]);

  const vuelo = selectedFlight;

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator"><ChevronIcon /></span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator"><ChevronIcon /></span>
        <span className="breadcrumb-item">Vuelos</span>
        <span className="breadcrumb-separator"><ChevronIcon /></span>
        <span className="breadcrumb-item activo">Detalles del vuelo</span>
      </nav>

      <h1 className="titulo-seccion-detalle">Detalle del vuelo</h1>

      <div className="contenedor-tabla-detalle">
        <table className="detalle-tabla">
          <thead>
            <tr>
              <th>Vuelo</th>
              <th>Aerolínea</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Salida</th>
              <th>Llegada</th>
              <th>Duración</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{vuelo?.id}</td>
              <td>{vuelo?.aerolinea}</td>
              <td>San Salvador</td>
              <td>México</td>
              <td>{vuelo?.salida}</td>
              <td>{vuelo?.llegada}</td>
              <td>{vuelo?.duracion}</td>
              <td>${vuelo?.precio}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="contenedor-boton-detalle">
        <button
          className="btn-continuar"
          onClick={() => router.push("/reserva/pasajeros")}
        >
          Continuar Reserva
        </button>
      </div>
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
