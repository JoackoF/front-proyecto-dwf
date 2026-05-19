"use client";

import { useState } from "react";
import { FaSave, FaArrowLeft } from "react-icons/fa";

export default function AdminEditar({ setScreen, vuelo, vuelos, setVuelos }) {
  // Inicializamos los estados con los datos del vuelo que seleccionaste
  const [origen, setOrigen] = useState(vuelo?.origen || "San Salvador");
  const [hora, setHora] = useState(vuelo?.hora || "");
  const [estado, setEstado] = useState(vuelo?.estado || "Activo");

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!hora) {
      alert("La hora de salida es obligatoria.");
      return;
    }
    
    // Recorremos la lista y actualizamos solo el vuelo que coincide con el ID
    const listaModificada = vuelos.map((item) => {
      if (item.id === vuelo.id) {
        return { ...item, origen, hora, estado };
      }
      return item;
    });

    setVuelos(listaModificada);
    setScreen("admin"); // Regresa al panel principal con los datos cambiados
  };

  return (
    <div className="page-content bg-admin-dashboard">
      <div className="form-container-full">
        {/* Botón para cancelar y regresar */}
        <button className="btn-regresar-admin" onClick={() => setScreen("admin")}>
          <FaArrowLeft /> Volver al Panel
        </button>

        <h2 className="title-form-page">
          Modificar Vuelo: <span style={{ color: '#2563eb' }}>{vuelo?.id}</span>
        </h2>
        <p className="subtitle-form-page">Actualice el estado operacional o los horarios del itinerario.</p>

        <form onSubmit={handleUpdate} className="form-clean-admin">
          <div className="form-row-grid">
            <div className="form-group-admin">
              <label>Código de Vuelo (No editable)</label>
              <input 
                type="text" 
                value={vuelo?.id || ""} 
                disabled={true} 
                style={{ backgroundColor: '#e2e8f0', color: '#64748b', cursor: 'not-allowed' }}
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

          <div className="form-actions-page">
            <button type="submit" className="btn-crear-vuelo-main" style={{ backgroundColor: '#10b981' }}>
              <FaSave style={{ marginRight: '8px' }} /> Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}