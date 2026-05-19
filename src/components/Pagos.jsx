"use client";

import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

export default function Pagos() {
  const router = useRouter();
  const { selectedFlight } = useBooking();

  const onPagar = (e) => {
    e.preventDefault();
    // TODO: POST /api/payments cuando integremos pagos reales.
    router.push("/reserva/ticket");
  };

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Reservas</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Pagos</span>
      </nav>

      <h1 className="titulo-seccion-pagos">Pagos</h1>

      <form className="pagos-layout-container" onSubmit={onPagar}>
        <div className="pagos-card-izquierda">
          <h2 className="pagos-subtitulo">Pagar con Tarjeta de Crédito/Débito</h2>

          <div className="pagos-field">
            <label>Número de tarjeta</label>
            <div className="input-con-icono">
              <input type="text" placeholder="1234 5678 9012 3456" required />
              <img src="/iconosPagos.png" alt="tarjetas" className="icono-tarjeta" />
            </div>
          </div>

          <div className="pagos-field">
            <label>Nombre en la Tarjeta</label>
            <input type="text" placeholder="Como aparece en la tarjeta" required />
          </div>

          <div className="pagos-row-datos">
            <div className="pagos-field field-vencimiento">
              <label>Fecha de vencimiento (MM/AA)</label>
              <div className="vencimiento-inputs-wrapper">
                <input type="text" placeholder="MM" maxLength="2" required />
                <span className="diagonal-separador">/</span>
                <input type="text" placeholder="AA" maxLength="2" required />
              </div>
            </div>

            <div className="pagos-field field-cvv">
              <label>Código de seguridad (CVV)</label>
              <input type="text" placeholder="3 o 4 dígitos" maxLength="4" required />
            </div>
          </div>

          <button type="submit" className="btn-pagar-full">Pagar</button>

          <p
            className="link-cambiar-metodo"
            onClick={() => router.push("/reserva/asientos")}
          >
            Cambiar método de pago
          </p>
        </div>

        <div className="pagos-card-resumen">
          <h3 className="resumen-titulo">Resumen</h3>

          <div className="resumen-fila-total">
            <span>Total:</span>
            <span className="resumen-monto">${selectedFlight?.precio ?? 248}$</span>
          </div>

          <hr className="resumen-divisor" />

          <div className="resumen-detalles-lista">
            <p>Vuelo: <strong>{selectedFlight?.id ?? "—"}</strong></p>
            <p className="resumen-ruta">San Salvador → México</p>
            <p>Fecha: 20/03/2026</p>
            <p>Pasajero: Juan Pérez</p>
          </div>
        </div>
      </form>
    </div>
  );
}
