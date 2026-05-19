"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import { ApiClientError } from "@/lib/apiClient";
import { createPassenger } from "@/services/passengerService";
import { createReservation } from "@/services/reservationService";
import { backendSeatToDisplay } from "@/lib/seatFormat";
import {
  flightCode,
  formatDate,
  formatPrice,
} from "@/lib/flightFormat";

export default function Pagos() {
  const router = useRouter();
  const { session } = useAuth();
  const { selectedFlight, passenger, selectedSeats } = useBooking();

  const [card, setCard] = useState({
    number: "",
    name: "",
    mm: "",
    aa: "",
    cvv: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [stepMessage, setStepMessage] = useState(null);

  // Si entraron sin vuelo, pasajero o asientos, devolvemos al paso correcto.
  useEffect(() => {
    if (!selectedFlight) router.replace("/vuelos");
    else if (!passenger) router.replace("/reserva/pasajeros");
    else if (selectedSeats.length === 0) router.replace("/reserva/asientos");
  }, [selectedFlight, passenger, selectedSeats, router]);

  const onChange = (e) => {
    setCard((c) => ({ ...c, [e.target.name]: e.target.value }));
  };

  const total = selectedFlight && selectedSeats.length > 0
    ? selectedFlight.price * selectedSeats.length
    : selectedFlight?.price ?? 0;

  const onPagar = async (e) => {
    e.preventDefault();
    if (!selectedFlight || !passenger || selectedSeats.length === 0) return;

    setSubmitting(true);
    setError(null);

    try {
      setStepMessage("Registrando pasajero...");
      const passengerRes = await createPassenger({
        fullName: passenger.fullName,
        birthDate: passenger.birthDate,
        passportNumber: passenger.passportNumber,
      });

      setStepMessage("Creando reserva(s)...");
      for (const seat of selectedSeats) {
        await createReservation({
          flightId: selectedFlight.id,
          passengerId: passengerRes.id,
          seatNumber: seat,
        });
      }

      setStepMessage(null);
      router.push("/reserva/ticket");
    } catch (e) {
      if (e instanceof ApiClientError) {
        // Caso típico: pasaporte ya registrado (409) o asiento ocupado.
        const detail = e.fieldErrors
          ? Object.values(e.fieldErrors).join(" ")
          : "";
        setError(detail ? `${e.message} — ${detail}` : e.message);
      } else {
        setError("Error inesperado al procesar el pago");
      }
      setStepMessage(null);
    } finally {
      setSubmitting(false);
    }
  };

  if (!selectedFlight || !passenger || selectedSeats.length === 0) return null;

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
              <input
                type="text"
                name="number"
                value={card.number}
                onChange={onChange}
                placeholder="1234 5678 9012 3456"
                required
              />
              <img src="/iconosPagos.png" alt="tarjetas" className="icono-tarjeta" />
            </div>
          </div>

          <div className="pagos-field">
            <label>Nombre en la Tarjeta</label>
            <input
              type="text"
              name="name"
              value={card.name}
              onChange={onChange}
              placeholder="Como aparece en la tarjeta"
              required
            />
          </div>

          <div className="pagos-row-datos">
            <div className="pagos-field field-vencimiento">
              <label>Fecha de vencimiento (MM/AA)</label>
              <div className="vencimiento-inputs-wrapper">
                <input
                  type="text"
                  name="mm"
                  value={card.mm}
                  onChange={onChange}
                  placeholder="MM"
                  maxLength="2"
                  required
                />
                <span className="diagonal-separador">/</span>
                <input
                  type="text"
                  name="aa"
                  value={card.aa}
                  onChange={onChange}
                  placeholder="AA"
                  maxLength="2"
                  required
                />
              </div>
            </div>

            <div className="pagos-field field-cvv">
              <label>Código de seguridad (CVV)</label>
              <input
                type="text"
                name="cvv"
                value={card.cvv}
                onChange={onChange}
                placeholder="3 o 4 dígitos"
                maxLength="4"
                required
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}
          {stepMessage && (
            <p className="vuelos-info-state" style={{ padding: 8 }}>
              {stepMessage}
            </p>
          )}

          <button type="submit" className="btn-pagar-full" disabled={submitting}>
            {submitting ? "Procesando..." : `Pagar ${formatPrice(total)}`}
          </button>

          <p
            className="link-cambiar-metodo"
            onClick={() => router.push("/reserva/asientos")}
          >
            Cambiar asientos
          </p>
        </div>

        <div className="pagos-card-resumen">
          <h3 className="resumen-titulo">Resumen</h3>

          <div className="resumen-fila-total">
            <span>Total:</span>
            <span className="resumen-monto">{formatPrice(total)}</span>
          </div>

          <hr className="resumen-divisor" />

          <div className="resumen-detalles-lista">
            <p>Vuelo: <strong>{flightCode(selectedFlight)}</strong></p>
            <p className="resumen-ruta">
              {selectedFlight.routeOrigin} → {selectedFlight.routeDestination}
            </p>
            <p>Aerolínea: {selectedFlight.airlineName}</p>
            <p>Fecha: {formatDate(selectedFlight.departureDate)}</p>
            <p>
              Asientos:{" "}
              <strong>{selectedSeats.map(backendSeatToDisplay).join(", ")}</strong>
            </p>
            <p>Pasajero: {passenger.fullName || session?.fullName}</p>
          </div>
        </div>
      </form>
    </div>
  );
}
