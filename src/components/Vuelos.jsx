"use client";

import { useState } from "react";

const vuelosData = [
  {
    id: "N0632",
    aerolinea: "Volaris",
    salida: "17:17",
    llegada: "20:33",
    duracion: "3h 16m",
    precio: 248,
  },
  {
    id: "AV430",
    aerolinea: "Avianca",
    salida: "08:30",
    llegada: "11:45",
    duracion: "3h 15m",
    precio: 267,
  },
  {
    id: "VB251",
    aerolinea: "Viva",
    salida: "13:40",
    llegada: "16:55",
    duracion: "3h 15m",
    precio: 267,
  },
];

export default function Vuelos({ setScreen, setVueloSeleccionado }) {
  // Inicializamos con el primer vuelo seleccionado por defecto como en la imagen
  const [seleccionado, setSeleccionado] = useState(vuelosData[0]);

  return (
    <div className="page-content">
      {/* 1. Breadcrumb exacto con iconos vectoriales */}
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
        <span className="breadcrumb-item activo">Vuelos</span>
      </nav>

      {/* 2. Título Principal */}
      <h1 className="titulo-vuelos-principal">Vuelos Disponibles</h1>

      {/* 3. Barra informativa de ruta y fechas */}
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

      {/* 4. Layout Principal (Tabla + Panel lateral) */}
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
            {vuelosData.map((v) => (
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
                    onClick={() => {
                      setSeleccionado(v);
                      if (setVueloSeleccionado) setVueloSeleccionado(v);
                    }}
                  >
                    Reservar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 5. Panel Resumen Derecho */}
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

            <button
              className="btn-pagar"
              onClick={() => setScreen && setScreen("detalle")}
            >
              Pagar
            </button>
          </div>
        )}
      </div>
    </div>
    
  );
}
