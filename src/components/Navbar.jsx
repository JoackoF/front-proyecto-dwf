"use client";
import logo from "../img/logo.png";

export default function Navbar({ setScreen, screen }) {

  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <img src={logo.src} alt="logo" className="logo-img" />

        <div className="logo-text">
          <h1>AIRLINE</h1>
          <p>Reservation System</p>
        </div>
      </div>

      <div className="navbar-links">

        <button
          className={screen === "home" ? "active" : ""}
          onClick={() => setScreen("home")}
        >
          Inicio
        </button>

        <button
          className={screen === "vuelos" ? "active" : ""}
          onClick={() => setScreen("vuelos")}
        >
          Vuelos
        </button>

        <button
          className={screen === "misreservas" ? "active" : ""}
          onClick={() => setScreen("misreservas")}
        >
          Mis Reservas
        </button>

        <button
          className={screen === "pagos" ? "active" : ""}
          onClick={() => setScreen("pagos")}
        >
          Pagos
        </button>

        <button
          className={screen === "admin" ? "active" : ""}
          onClick={() => setScreen("admin")}
        >
          Administración
        </button>

      </div>

      <div className="navbar-buttons">

        <button
          className="btn-login"
          onClick={() => setScreen("login")}
        >
          Iniciar Sesión
        </button>

        <button
          className="btn-register"
          onClick={() => setScreen("register")}
        >
          Registrarse
        </button>

      </div>

    </nav>
  );
}