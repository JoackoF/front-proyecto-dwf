"use client";

import { FaCheckCircle, FaPrint, FaHome, FaPlane, FaMicrochip } from "react-icons/fa";

export default function TicketConfirmado({ setScreen, vuelo, asientosSeleccionados }) {
  const listaAsientos = asientosSeleccionados?.length > 0 
    ? asientosSeleccionados.join(", ") 
    : "A1, B2";

  return (
    <div className="page-content bg-airport-texture">
      {/* Mensaje de Éxito Superior */}
      <div className="pago-exitoso-alerta">
        <FaCheckCircle className="icono-check-pago" />
        <h2>¡Pago Realizado con Éxito!</h2>
        <p>Tu boleto electrónico realista ha sido confirmado.</p>
      </div>

      {/* CONTENEDOR FOTORREALISTA DEL BOARDING PASS */}
      <div className="boarding-pass-realistic">
        <div className="security-microprint">AIRLINE AIRWAYS SECURITYMICROPRINT</div>

        {/* LADO IZQUIERDO: DETALLES PRINCIPALES */}
        <div className="pass-section left-main">
          <div className="ticket-header-real">
            <div className="airline-brand">
              <img 
                src="/logo-vuelo.png" 
                alt="Airline Logo" 
                className="ticket-logo-detailed" 
              />
              <h3>Airline Airways</h3>
            </div>
            <div className="boarding-badge">BOARDING PASS</div>
          </div>

          <div className="pass-body-real">
            <div className="route-main">
              <div className="iata-block">SAL<span className="city-real">San Salvador</span></div>
              <div className="route-visual-real">
                <div className="plane-icon-wrapper"><FaPlane /></div>
                <div className="flight-line-real"></div>
                <div className="flight-info-real">
                    <span className="vuelo-n">Nº {vuelo?.id || "N0632"}</span>
                    <span className="direct-txt">Directo</span>
                </div>
              </div>
              <div className="iata-block text-right">MEX<span className="city-real">Ciudad de México</span></div>
            </div>

            <div className="passenger-info-grid">
              <div className="info-cell">
                <label>PASAJERO / PASSENGER</label>
                <strong>JUAN PEREZ</strong>
              </div>
              <div className="info-cell text-right">
                <label>CLASE / CLASS</label>
                <strong>PREMIUM</strong>
              </div>
              <div className="info-cell">
                <label>FECHA / DATE</label>
                <strong>20 MAR 2026</strong>
              </div>
              <div className="info-cell text-right">
                <label>HORA SALIDA / TIME</label>
                <strong>08:00 AM</strong>
              </div>
            </div>
          </div>

          <div className="pass-security-foil">
            <div className="hologram-strip"></div>
            <span className="security-text">VALID 2026</span>
          </div>
        </div>

        {/* LADO DERECHO: CUPÓN DE EMBARQUE (TEAR-OFF) */}
        <div className="pass-section right-stub">
            <div className="stub-header">CUPÓN DE EMBARQUE / STUB</div>
            <div className="stub-passenger-summary">
                <label>VUELO/FLIGHT</label>
                <strong className="stub-fno">N0632</strong>
            </div>
            <div className="stub-route-summary">
                <label>SAL - MEX</label>
                <span>MAR 20</span>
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
                <div className="stub-serial">123-4567890</div>
            </div>
            <div className="microchip-security"><FaMicrochip /> SECURE RFID</div>
        </div>

      </div>

      {/* BOTONES DE ACCIÓN */}
      <div className="reservas-panel-btns" style={{ marginTop: '40px' }}>
        <button className="btn-reserva-cancelar" onClick={() => window.print()}>
          <FaPrint style={{ marginRight: '8px' }} /> Imprimir Boleto
        </button>
        <button className="btn-reserva-detalles" onClick={() => setScreen("home")}>
          <FaHome style={{ marginRight: '8px' }} /> Ir al Inicio
        </button>
      </div>
    </div>
  );
}