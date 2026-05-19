"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaPlaneDeparture,
  FaPlaneArrival,
  FaCalendarAlt,
  FaUsers,
  FaExchangeAlt,
} from "react-icons/fa";

export default function Home() {
  const router = useRouter();
  const fechaIdaRef = useRef(null);
  const fechaVueltaRef = useRef(null);

  const [origin, setOrigin] = useState("San Salvador");
  const [destination, setDestination] = useState("Madrid");

  const onBuscar = () => {
    const q = new URLSearchParams({ origin, destination });
    router.push(`/vuelos?${q.toString()}`);
  };

  const swapEndpoints = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: "url('/Rectangle 3.png')" }}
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
                  <select
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                  >
                    <option>San Salvador</option>
                    <option>Panamá</option>
                  </select>
                </div>
              </div>

              <div
                className="swap-icon"
                onClick={swapEndpoints}
                style={{ cursor: "pointer" }}
                title="Intercambiar origen y destino"
              >
                <FaExchangeAlt />
              </div>

              <div className="search-group">
                <label>Destino</label>
                <div className="input-icon">
                  <FaPlaneArrival className="input-svg" />
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  >
                    <option>Madrid</option>
                    <option>Miami</option>
                    <option>Panamá</option>
                    <option>Bogotá</option>
                  </select>
                </div>
              </div>

              <div className="search-group">
                <label>Fecha Salida</label>
                <div className="input-icon">
                  <FaCalendarAlt
                    className="input-svg"
                    onClick={() => fechaIdaRef.current?.showPicker()}
                  />
                  <input ref={fechaIdaRef} type="date" />
                </div>
              </div>

              <div className="search-group">
                <label>Fecha Regreso</label>
                <div className="input-icon">
                  <FaCalendarAlt
                    className="input-svg"
                    onClick={() => fechaVueltaRef.current?.showPicker()}
                  />
                  <input ref={fechaVueltaRef} type="date" />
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

              <button className="search-btn" onClick={onBuscar}>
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
          {OFFERS.map((o) => (
            <div className="offer-card" key={o.dest}>
              <img src={o.img} alt={o.dest} />
              <div className="offer-info">
                <h3>San Salvador → {o.dest}</h3>
                <p>
                  Desde <span>{o.price} USD</span>
                </p>
                <button
                  onClick={() => {
                    const q = new URLSearchParams({
                      origin: "San Salvador",
                      destination: o.dest,
                    });
                    router.push(`/vuelos?${q.toString()}`);
                  }}
                >
                  Ver Vuelo →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

const OFFERS = [
  { img: "/miami.png", dest: "Miami", price: "$229" },
  { img: "/madrid.png", dest: "Madrid", price: "$1024" },
  { img: "/bogota.png", dest: "Bogotá", price: "$330" },
  { img: "/cancun.png", dest: "Cancún", price: "$320" },
];
