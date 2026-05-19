"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FaCheckCircle, FaPrint, FaHome, FaPlane, FaMicrochip } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import {
  flightCode,
  formatDate,
  formatTime,
} from "@/lib/flightFormat";
import { backendSeatToDisplay } from "@/lib/seatFormat";

export default function TicketConfirmado() {
  const router = useRouter();
  const { session } = useAuth();
  const { selectedFlight, selectedSeats, passenger, reset } = useBooking();

  useEffect(() => () => reset(), [reset]);

  const vuelo = selectedFlight;
  const listaAsientos =
    selectedSeats.length > 0
      ? selectedSeats.map(backendSeatToDisplay).join(", ")
      : "A1";
  const pasajeroNombre = (passenger?.fullName ?? session?.fullName ?? "Pasajero").toUpperCase();
  const origenCode = (vuelo?.routeOrigin ?? "SAL").slice(0, 3).toUpperCase();
  const destinoCode = (vuelo?.routeDestination ?? "MEX").slice(0, 3).toUpperCase();

  return (
    <div className="page-content bg-airport-texture">
      <div className="pago-exitoso-alerta">
        <FaCheckCircle className="icono-check-pago" />
        <h2>¡Pago Realizado con Éxito!</h2>
        <p>Tu boleto electrónico ha sido confirmado.</p>
      </div>

      <div className="boarding-pass-realistic">
        <div className="security-microprint">AIRLINE AIRWAYS SECURITYMICROPRINT</div>

        <div className="pass-section left-main">
          <div className="ticket-header-real">
            <div className="airline-brand">
              <img src="/logo-vuelo.png" alt="Airline Logo" className="ticket-logo-detailed" />
              <h3>{vuelo?.airlineName ?? "Airline Airways"}</h3>
            </div>
            <div className="boarding-badge">BOARDING PASS</div>
          </div>

          <div className="pass-body-real">
            <div className="route-main">
              <div className="iata-block">
                {origenCode}
                <span className="city-real">{vuelo?.routeOrigin ?? "San Salvador"}</span>
              </div>
              <div className="route-visual-real">
                <div className="plane-icon-wrapper"><FaPlane /></div>
                <div className="flight-line-real"></div>
                <div className="flight-info-real">
                  <span className="vuelo-n">Nº {vuelo ? flightCode(vuelo) : "—"}</span>
                  <span className="direct-txt">Directo</span>
                </div>
              </div>
              <div className="iata-block text-right">
                {destinoCode}
                <span className="city-real">{vuelo?.routeDestination ?? "Ciudad de México"}</span>
              </div>
            </div>

            <div className="passenger-info-grid">
              <div className="info-cell">
                <label>PASAJERO / PASSENGER</label>
                <strong>{pasajeroNombre}</strong>
              </div>
              <div className="info-cell text-right">
                <label>CLASE / CLASS</label>
                <strong>PREMIUM</strong>
              </div>
              <div className="info-cell">
                <label>FECHA / DATE</label>
                <strong>{formatDate(vuelo?.departureDate)}</strong>
              </div>
              <div className="info-cell text-right">
                <label>HORA SALIDA / TIME</label>
                <strong>{formatTime(vuelo?.departureTime)}</strong>
              </div>
            </div>
          </div>

          <div className="pass-security-foil">
            <div className="hologram-strip"></div>
            <span className="security-text">VALID 2026</span>
          </div>
        </div>

        <div className="pass-section right-stub">
          <div className="stub-header">CUPÓN DE EMBARQUE / STUB</div>
          <div className="stub-passenger-summary">
            <label>VUELO/FLIGHT</label>
            <strong className="stub-fno">{vuelo ? flightCode(vuelo) : "—"}</strong>
          </div>
          <div className="stub-route-summary">
            <label>{origenCode} - {destinoCode}</label>
            <span>{formatDate(vuelo?.departureDate)}</span>
          </div>
          <div className="stub-boarding-details">
            <div className="gate-seat-cell">
              <label>GATE</label>
              <strong className="gate-number">B24</strong>
            </div>
            <div className="gate-seat-cell">
              <label>SEAT</label>
              <strong className="seat-number-stub">{listaAsientos}</strong>
            </div>
          </div>
          <div className="complex-barcode-stub">
            <div className="barcode-bars-detailed"></div>
            <div className="stub-serial">{vuelo?.id ? `123-${vuelo.id}` : "123-4567890"}</div>
          </div>
          <div className="microchip-security"><FaMicrochip /> SECURE RFID</div>
        </div>
      </div>

      <div className="reservas-panel-btns" style={{ marginTop: "40px" }}>
        <button className="btn-reserva-cancelar" onClick={() => window.print()}>
          <FaPrint style={{ marginRight: "8px" }} /> Imprimir Boleto
        </button>
        <button className="btn-reserva-detalles" onClick={() => router.push("/")}>
          <FaHome style={{ marginRight: "8px" }} /> Ir al Inicio
        </button>
      </div>
    </div>
  );
}
