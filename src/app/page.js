"use client";

import { useState, useRef } from "react";

import Navbar from "../components/Navbar";
import Login from "../components/Login";
import Register from "../components/Register";
import Vuelos from "../components/Vuelos";
import Detalle from "../components/Detalle";
import DetalleReserva from "@/components/DetalleReserva";
import TicketConfirmado from "@/components/TicketConfirmado";
import Pasajeros from "../components/Pasajeros";
import Asientos from "../components/Asientos";
import Pagos from "../components/Pagos";
import MisReservas from "../components/MisReservas";
import Admin from "../components/Admin";
import Footer from "@/components/Footer";
import AdminCrear from "../components/AdminCrear";
import AdminEditar from "../components/AdminEditar";

import {
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCalendarAlt,
  FaUsers,
  FaExchangeAlt,
} from "react-icons/fa";

import "./globals.css";

export default function Home() {
  const [screen, setScreen] = useState("home");
  const [vueloSeleccionado, setVueloSeleccionado] = useState({
    id: "N0632",
    precio: 248,
  });
  const [asientosSeleccionados, setAsientosSeleccionados] = useState([
    "A1",
    "B2",
  ]);
  const fechaRef = useRef(null);

  // ==========================================
  // CONEXIÓN ADMINISTRATIVA: ESTADOS GLOBALES
  // ==========================================
  const [vuelosData, setVuelosData] = useState([
    { id: "NG612", origen: "San Salvador", hora: "17:57", estado: "Activo" },
    { id: "AV430", origen: "Vancouver", hora: "8:30", estado: "Activo" },
    { id: "VO251", origen: "Madrid", hora: "14:40", estado: "Activo" },
    { id: "VO251", origen: "Miami", hora: "14:40", estado: "Cancelado" },
  ]);
  const [vueloAEditar, setVueloAEditar] = useState(null);

  return (
    <div className="app-wrapper">
      {/* 1. NAVBAR FIXED */}
      {screen !== "login" && screen !== "register" && (
        <Navbar setScreen={setScreen} screen={screen} />
      )}

      {/* 2. CONTENEDOR CENTRAL DINÁMICO */}
      <main className="main-render">
        {/* LOGIN & REGISTER */}
        {screen === "login" && <Login setScreen={setScreen} />}
        {screen === "register" && <Register setScreen={setScreen} />}

        {/* BÚSQUEDA */}
        {screen === "busqueda" && <Busqueda setScreen={setScreen} />}

        {/* VUELOS */}
        {screen === "vuelos" && (
          <Vuelos
            setScreen={setScreen}
            setVueloSeleccionado={setVueloSeleccionado}
          />
        )}

        {/* DETALLE */}
        {screen === "detalle" && (
          <Detalle setScreen={setScreen} vuelo={vueloSeleccionado} />
        )}

        {/* PASAJEROS */}
        {screen === "pasajeros" && <Pasajeros setScreen={setScreen} />}

        {/* ASIENTOS */}
        {screen === "asientos" && <Asientos setScreen={setScreen} />}

        {/* PAGOS */}
        {screen === "pagos" && (
          <Pagos setScreen={setScreen} vuelo={vueloSeleccionado} />
        )}

        {/* MIS RESERVAS */}
        {screen === "misreservas" && <MisReservas setScreen={setScreen} />}

        {/* DETALLE DE RESERVA INTERNA (TABLAS DE DATOS) */}
        {screen === "detalleReserva" && (
          <DetalleReserva
            setScreen={setScreen}
            vuelo={vueloSeleccionado}
            asientosSeleccionados={asientosSeleccionados}
          />
        )}

        {/* TICKET DIGITAL CONFIRMADO (BOARDING PASS) */}
        {screen === "ticketConfirmado" && (
          <TicketConfirmado
            setScreen={setScreen}
            vuelo={vueloSeleccionado}
            asientosSeleccionados={asientosSeleccionados}
          />
        )}

        {/* ==========================================
            CONEXIÓN DE COMPONENTES ADMINISTRATIVOS
           ========================================== */}
        {screen === "admin" && (
          <Admin
            setScreen={setScreen}
            vuelos={vuelosData}
            setVueloAEditar={setVueloAEditar}
            setVuelos={setVuelosData}
          />
        )}

        {screen === "admin-crear" && (
          <AdminCrear
            setScreen={setScreen}
            vuelos={vuelosData}
            setVuelos={setVuelosData}
          />
        )}

        {screen === "admin-editar" && (
          <AdminEditar
            setScreen={setScreen}
            vuelo={vueloAEditar}
            vuelos={vuelosData}
            setVuelos={setVuelosData}
          />
        )}

        {/* PANTALLA PRINCIPAL (HOME) */}
        {screen === "home" && (
          <>
            <section
              className="hero"
              style={{
                backgroundImage: "url('/Rectangle 3.png')",
              }}
            >
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1>
                    Encuentra y Reserva
                    <br />
                    <span>tus Boletos Aéreos</span>
                  </h1>

                  <p>Rápido, seguro y al mejor precio</p>

                  <div className="search-box">
                    <div className="search-group">
                      <label>Origen</label>
                      <div className="input-icon">
                        <FaPlaneDeparture className="input-svg" />
                        <select>
                          <option>San Salvador</option>
                          <option>Guatemala</option>
                          <option>Panamá</option>
                        </select>
                      </div>
                    </div>

                    <div className="swap-icon">
                      <FaExchangeAlt />
                    </div>

                    <div className="search-group">
                      <label>Destino</label>
                      <div className="input-icon">
                        <FaPlaneArrival className="input-svg" />
                        <select>
                          <option>México</option>
                          <option>España</option>
                          <option>Colombia</option>
                        </select>
                      </div>
                    </div>

                    <div className="search-group">
                      <label>Fecha Salida</label>
                      <div className="input-icon">
                        <FaCalendarAlt
                          className="input-svg"
                          onClick={() => fechaRef.current?.showPicker()}
                        />
                        <input ref={fechaRef} type="date" />
                      </div>
                    </div>

                    <div className="search-group">
                      <label>Fecha Regreso</label>
                      <div className="input-icon">
                        <FaCalendarAlt
                          className="input-svg"
                          onClick={() => fechaRef.current?.showPicker()}
                        />
                        <input ref={fechaRef} type="date" />
                      </div>
                    </div>

                    <div className="search-group">
                      <label>Pasajeros</label>
                      <div className="input-icon">
                        <FaUsers className="input-svg" />
                        <select>
                          <option>1 Pasajero</option>
                          <option>2 Pasajeros</option>
                          <option>3 Pasajeros</option>
                        </select>
                      </div>
                    </div>

                    <button
                      className="search-btn"
                      onClick={() => setScreen("vuelos")}
                    >
                      Buscar
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="offers">
              <h2>
                <span>Ofertas</span> Destacadas
              </h2>

              <div className="offers-grid">
                {[
                  { img: "/miami.png", dest: "Miami", price: "$229" },
                  { img: "/madrid.png", dest: "Madrid", price: "$1024" },
                  { img: "/bogota.png", dest: "Bogotá", price: "$330" },
                  { img: "/cancun.png", dest: "Cancún", price: "$320" },
                ].map((o) => (
                  <div className="offer-card" key={o.dest}>
                    <img src={o.img} alt={o.dest} />
                    <div className="offer-info">
                      <h3>San Salvador → {o.dest}</h3>
                      <p>
                        Desde <span>{o.price} USD</span>
                      </p>
                      <button onClick={() => setScreen("busqueda")}>
                        Ver Vuelo →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* 3. FOOTER GLOBAL */}
      <Footer />
    </div>
  );
}
