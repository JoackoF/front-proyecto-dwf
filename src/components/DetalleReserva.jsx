"use client";

export default function DetalleReserva({ setScreen, vuelo, asientosSeleccionados }) {
  return (
    <div className="page-content">
      {/* Breadcrumb */}
      <nav className="breadcrumb-container">
        <span className="breadcrumb-item" onClick={() => setScreen("home")}>Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item" onClick={() => setScreen("misreservas")}>Reservas</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Detalle Completo</span>
      </nav>

      <h1 className="titulo-seccion-pagos">Información Detallada de la Reserva</h1>

      <div className="tablas-container">
        
        {/* TABLA 1: DATOS DEL VUELO Y AEROLÍNEA */}
        <div className="seccion-detalle">
          <h2 className="subtitulo-detalle">Detalles del Itinerario</h2>
          <table className="tabla-detalle-completo">
            <thead>
              <tr>
                <th>Aerolínea</th>
                <th>Nº Vuelo</th>
                <th>Origen / Salida</th>
                <th>Destino / Llegada</th>
                <th>Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div className="logo-texto-aerolinea">
                    <img src="/logo-vuelo.png" alt="Airline" className="mini-logo" />
                    <span>Airline Airways</span>
                  </div>
                </td>
                <td className="txt-destacado">{vuelo?.id || "N0632"}</td>
                <td>
                  <strong>San Salvador (SAL)</strong><br />
                  <span className="txt-hora">08:00 AM - 20/03/2026</span>
                </td>
                <td>
                  <strong>México (MEX)</strong><br />
                  <span className="txt-hora">10:30 AM - 20/03/2026</span>
                </td>
                <td>2h 30m (Directo)</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* TABLA 2: PASAJEROS Y ASIENTOS */}
        <div className="seccion-detalle">
          <h2 className="subtitulo-detalle">Información de Pasajeros</h2>
          <table className="tabla-detalle-completo">
            <thead>
              <tr>
                <th>Nombre del Pasajero</th>
                <th>Documento</th>
                <th>Asiento Asignado</th>
                <th>Clase</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="txt-destacado">Juan Pérez</td>
                <td>P-12345678</td>
                <td>
                  <span className="badge-asiento">
                    {asientosSeleccionados?.length > 0 ? asientosSeleccionados.join(", ") : "A1"}
                  </span>
                </td>
                <td>Turista Premium</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* TABLA 3: RESUMEN DE PAGO */}
        <div className="seccion-detalle">
          <h2 className="subtitulo-detalle">Resumen de Transacción</h2>
          <table className="tabla-detalle-completo">
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Tarifa Base</th>
                <th>Impuestos</th>
                <th>Total Pagado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Reserva de Vuelo Internacional</td>
                <td>$210.00</td>
                <td>$38.00</td>
                <td className="txt-total-tabla">${vuelo?.precio || 248}.00</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <div className="reservas-btns" style={{marginTop: '30px'}}>
        <button className="btn-reserva-detalles" onClick={() => setScreen("misreservas")}>
          Volver a Reservas
        </button>
        <button className="btn-reserva-cancelar" onClick={() => window.print()}>
          Imprimir Detalles
        </button>
      </div>
    </div>
  );
}