"use client";

export default function Detalle({ setScreen, vuelo }) {
  return (
    <div className="page-content">
      {/* 1. Breadcrumb con "Detalles del vuelo" integrado */}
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
        <span className="breadcrumb-item">Vuelos</span>
        <span className="breadcrumb-separator">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </span>
        <span className="breadcrumb-item activo">Detalles del vuelo</span>
      </nav>

      {/* 2. Título Principal Centrado */}
      <h1 className="titulo-seccion-detalle">Detalle del vuelo</h1>

      {/* 3. Tabla Estilo "Grid" */}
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
              <td>{vuelo?.id || "N0632"}</td>
              <td>{vuelo?.aerolinea || "Volaris"}</td>
              <td>San Salvador</td>
              <td>México</td>
              <td>{vuelo?.salida || "17:17"}</td>
              <td>{vuelo?.llegada || "20:33"}</td>
              <td>{vuelo?.duracion || "3h 16m"}</td>
              <td>${vuelo?.precio || 248}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 4. Botón de Acción Inferior */}
      <div className="contenedor-boton-detalle">
        <button className="btn-continuar" onClick={() => setScreen("pasajeros")}>
          Continuar Reserva
        </button>
      </div>
    </div>
  );
}