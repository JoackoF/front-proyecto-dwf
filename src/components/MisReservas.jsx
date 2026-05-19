"use client";

export default function MisReservas({ setScreen }) {
  return (
    <div className="page-content">
      {/* Breadcrumb superior */}
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Reservas</span>
      </nav>

      {/* Título de la sección centrado según el diseño */}
      <h1 className="titulo-mis-reservas">Mis reservas</h1>

      {/* Tabla de vuelos contratados */}
      <div className="tabla-reservas-wrapper">
        <table className="tabla-reservas">
          <thead>
            <tr>
              <th>Vuelo</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="txt-bold">N0632</td>
              <td className="txt-bold text-lowercase-capitalize">san salvador</td>
              <td className="txt-bold text-lowercase-capitalize">mexicó</td>
              <td className="txt-bold">20/03/2026</td>
              <td>
                <span className="badge-estado-confirmado">confirmado</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Botones inferiores de acción alineados en fila */}
      <div className="reservas-panel-btns">
        <button 
          className="btn-reserva-detalles" 
          onClick={() => setScreen("detalleReserva")}
        >
          Ver detalles
        </button>
        <button 
          className="btn-reserva-cancelar"
          onClick={() => alert("Proceso de cancelación iniciado")}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}