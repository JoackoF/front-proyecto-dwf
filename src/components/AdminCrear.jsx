"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaSave, FaArrowLeft } from "react-icons/fa";
import { useAdminFlights } from "@/context/AdminFlightsContext";

export default function AdminCrear() {
  const router = useRouter();
  const { addFlight } = useAdminFlights();

  const [id, setId] = useState("");
  const [origen, setOrigen] = useState("San Salvador");
  const [hora, setHora] = useState("");
  const [estado, setEstado] = useState("Activo");
  const [error, setError] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!id || !hora) {
      setError("Completa los campos obligatorios (Código de vuelo y Hora).");
      return;
    }

    addFlight({
      id: id.toUpperCase().trim(),
      origen,
      hora,
      estado,
    });
    router.push("/admin");
  };

  return (
    <div className="page-content bg-admin-dashboard">
      <div className="form-container-full">
        <button
          className="btn-regresar-admin"
          onClick={() => router.push("/admin")}
        >
          <FaArrowLeft /> Volver al Panel
        </button>

        <h2 className="title-form-page">Registrar Nuevo Vuelo</h2>
        <p className="subtitle-form-page">
          Completa los datos para habilitar una nueva ruta en la plataforma.
        </p>

        <form onSubmit={onSubmit} className="form-clean-admin">
          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Código de Vuelo *</label>
              <input
                type="text"
                placeholder="Ej: TA412"
                value={id}
                onChange={(e) => setId(e.target.value)}
                maxLength={7}
                required
              />
            </div>
            <div className="form-group-admin">
              <label>Hora de Salida *</label>
              <input
                type="time"
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Ciudad de Origen</label>
              <select value={origen} onChange={(e) => setOrigen(e.target.value)}>
                <option value="San Salvador">San Salvador</option>
                <option value="Vancouver">Vancouver</option>
                <option value="Madrid">Madrid</option>
                <option value="Miami">Miami</option>
              </select>
            </div>
            <div className="form-group-admin">
              <label>Estado Inicial</label>
              <select value={estado} onChange={(e) => setEstado(e.target.value)}>
                <option value="Activo">Activo</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions-page">
            <button type="submit" className="btn-crear-vuelo-main">
              <FaSave style={{ marginRight: "8px" }} /> Registrar Vuelo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
