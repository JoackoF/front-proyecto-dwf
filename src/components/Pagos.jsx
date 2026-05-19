"use client";

export default function Pagos({ setScreen, vuelo }) {
  return (
    <div className="page-content">
      {/* Breadcrumb */}
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Reservas</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Pagos</span>
      </nav>

      {/* Título Principal */}
      <h1 className="titulo-seccion-pagos">Pagos</h1>

      {/* Contenedor de dos columnas */}
      <div className="pagos-layout-container">
        {/* COLUMNA IZQUIERDA: Formulario de Pago */}
        <div className="pagos-card-izquierda">
          <h2 className="pagos-subtitulo">
            Pagar con Tarjeta de Crédito/Débito
          </h2>

          <div className="pagos-field">
            <label>Número de tarjeta</label>
            {/* Volvemos a tu estructura original con la imagencita */}
            <div className="input-con-icono">
              <input type="text" placeholder="1234 5678 9012 3456" />
              <img
                src="/iconosPagos.png"
                alt="tarjetas"
                className="icono-tarjeta"
              />
            </div>
          </div>

          <div className="pagos-field">
            <label>Nombre en la Tarjeta</label>
            <input type="text" placeholder="Como aparece en la tarjeta" />
          </div>

          {/* Fila de campos cortos: Vencimiento y CVV */}
          <div className="pagos-row-datos">
            <div className="pagos-field field-vencimiento">
              <label>Fecha de vencimiento (MM/AA)</label>
              <div className="vencimiento-inputs-wrapper">
                <input type="text" placeholder="MM" maxLength="2" />
                <span className="diagonal-separador">/</span>
                <input type="text" placeholder="AA" maxLength="2" />
              </div>
            </div>

            <div className="pagos-field field-cvv">
              <label>Código de seguridad (CVV)</label>
              <input type="text" placeholder="3 o 4 dígitos" maxLength="4" />
            </div>
          </div>

          <button
            className="btn-pagar-full"
            onClick={() => setScreen("ticketConfirmado")}
          >
            Pagar
          </button>

          <p
            className="link-cambiar-metodo"
            onClick={() => setScreen("asientos")}
          >
            Cambiar método de pago
          </p>
        </div>

        {/* COLUMNA DERECHA: Tarjeta Resumen */}
        <div className="pagos-card-resumen">
          <h3 className="resumen-titulo">Resumen</h3>

          <div className="resumen-fila-total">
            <span>Total:</span>
            <span className="resumen-monto">${vuelo?.precio || 248}$</span>
          </div>

          <hr className="resumen-divisor" />

          <div className="resumen-detalles-lista">
            <p>
              Vuelo: <strong>{vuelo?.id || "N0632"}</strong>
            </p>
            <p className="resumen-ruta">San Salvador &rarr; México</p>
            <p>Fecha: 20/03/2026</p>
            <p>Pasajero: Juan Pérez</p>
          </div>
        </div>
      </div>
    </div>
  );
}
