"use client";

import { useState } from "react";

export default function Pasajeros({ setScreen }) {
  // 1. Estado único para controlar todos los datos del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    pasaporte: "",
    nacionalidad: "",
  });

  // Función para capturar lo que el usuario escribe
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 2. Función de validación al dar clic en Continuar
  const handleContinuar = () => {
    const { nombre, correo, pasaporte, nacionalidad } = formData;

    // Validación: Que ningún campo esté vacío
    if (!nombre.trim() || !correo.trim() || !pasaporte.trim() || !nacionalidad.trim()) {
      alert("Por favor, completa todos los campos obligatorios.");
      return;
    }

    // Validación: Formato de correo electrónico válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
      alert("Por favor, introduce un correo electrónico válido.");
      return;
    }

    // Si todo está correcto, avanza a la siguiente pantalla
    setScreen("asientos");
  };

  return (
    <div className="page-content">
      <p className="breadcrumb">Inicio &gt; Búsqueda &gt; Vuelos &gt; Datos del Pasajeros</p>
      <h1>Datos del Pasajeros</h1>

      <div className="pasajeros-card">
        <div className="pasajero-field">
          <label>Nombre:</label>
          <input 
            type="text" 
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Nombre completo" 
          />
        </div>
        <div className="pasajero-field">
          <label>Correo:</label>
          <input 
            type="email" 
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            placeholder="Correo electrónico" 
          />
        </div>
        <div className="pasajero-field">
          <label>Nº de Pasaporte:</label>
          <input 
            type="text" 
            name="pasaporte"
            value={formData.pasaporte}
            onChange={handleChange}
            placeholder="Número de pasaporte" 
          />
        </div>
        <div className="pasajero-field">
          <label>Nacionalidad:</label>
          <input 
            type="text" 
            name="nacionalidad"
            value={formData.nacionalidad}
            onChange={handleChange}
            placeholder="Nacionalidad" 
          />
        </div>

        {/* Botones */}
        <div className="pasajeros-btns">
          <button className="btn-volver" onClick={() => setScreen("detalle")}>
            Volver
          </button>
          {/* Cambiamos el onClick directo por nuestra función de validación */}
          <button className="btn-continuar" onClick={handleContinuar}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}