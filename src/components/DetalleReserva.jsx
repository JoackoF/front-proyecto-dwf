"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

/**
 * @param {{ reservaId: string }} props
 */
export default function DetalleReserva({ reservaId }) {
  const router = useRouter();
  const { selectedFlight, selectedSeats } = useBooking();

  // Si todavía no hay datos en contexto, mostramos lo del id de la URL.
  const vueloId = selectedFlight?.id ?? reservaId;
  const precio = selectedFlight?.precio ?? 248;

  return (
    <div className="page-content">
      <nav className="breadcrumb-container">
        <span className="breadcrumb-item" onClick={() => router.push("/")}>Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item" onClick={() => router.push("/mis-reservas")}>Reservas</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Detalle Completo</span>
      </nav>

      <h1 className="titulo-seccion-pagos">Información Detallada de la Reserva</h1>

      <div className="tablas-container">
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
                <td className="txt-destacado">{vueloId}</td>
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
                    {selectedSeats.length > 0 ? selectedSeats.join(", ") : "A1"}
                  </span>
                </td>
                <td>Turista Premium</td>
              </tr>
            </tbody>
          </table>
        </div>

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
                <td className="txt-total-tabla">${precio}.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="reservas-btns" style={{ marginTop: "30px" }}>
        <button
          className="btn-reserva-detalles"
          onClick={() => router.push("/mis-reservas")}
        >
          Volver a Reservas
        </button>
        <button className="btn-reserva-cancelar" onClick={() => window.print()}>
          Imprimir Detalles
        </button>
      </div>
    </div>
  );
}
