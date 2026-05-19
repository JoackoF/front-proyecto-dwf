"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaSave, FaArrowLeft } from "react-icons/fa";
import { useAdminFlights } from "@/context/AdminFlightsContext";

/**
 * @param {{ flightId: string }} props
 */
export default function AdminEditar({ flightId }) {
  const router = useRouter();
  const { findFlight, updateFlight } = useAdminFlights();
  const vuelo = findFlight(flightId);

  const [origen, setOrigen] = useState(vuelo?.origen ?? "San Salvador");
  const [hora, setHora] = useState(vuelo?.hora ?? "");
  const [estado, setEstado] = useState(vuelo?.estado ?? "Activo");
  const [error, setError] = useState(null);

  // Si no existe el vuelo, volvemos al panel.
  useEffect(() => {
    if (!vuelo) router.replace("/admin");
  }, [vuelo, router]);

  if (!vuelo) return null;

  const onSubmit = (e) => {
    e.preventDefault();
    if (!hora) {
      setError("La hora de salida es obligatoria.");
      return;
    }
    updateFlight(vuelo.id, { origen, hora, estado });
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

        <h2 className="title-form-page">
          Modificar Vuelo: <span style={{ color: "#2563eb" }}>{vuelo.id}</span>
        </h2>
        <p className="subtitle-form-page">
          Actualice el estado operacional o los horarios del itinerario.
        </p>

        <form onSubmit={onSubmit} className="form-clean-admin">
          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Código de Vuelo (No editable)</label>
              <input
                type="text"
                value={vuelo.id}
                disabled
                style={{ backgroundColor: "#e2e8f0", color: "#64748b", cursor: "not-allowed" }}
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
              <label>Estado del Vuelo</label>
              <select value={estado} onChange={(e) => setEstado(e.target.value)}>
                <option value="Activo">Activo</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions-page">
            <button
              type="submit"
              className="btn-crear-vuelo-main"
              style={{ backgroundColor: "#10b981" }}
            >
              <FaSave style={{ marginRight: "8px" }} /> Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
