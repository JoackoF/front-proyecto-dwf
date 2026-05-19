"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/BookingContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Pasajeros() {
  const router = useRouter();
  const { passenger, setPassenger } = useBooking();

  const [formData, setFormData] = useState({
    nombre: passenger?.nombre ?? "",
    correo: passenger?.correo ?? "",
    pasaporte: passenger?.pasaporte ?? "",
    nacionalidad: passenger?.nacionalidad ?? "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContinuar = () => {
    const next = {};
    if (!formData.nombre.trim()) next.nombre = "El nombre es obligatorio";
    if (!formData.correo.trim()) next.correo = "El correo es obligatorio";
    else if (!EMAIL_REGEX.test(formData.correo))
      next.correo = "Formato de correo inválido";
    if (!formData.pasaporte.trim()) next.pasaporte = "El pasaporte es obligatorio";
    if (!formData.nacionalidad.trim())
      next.nacionalidad = "La nacionalidad es obligatoria";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPassenger(formData);
    router.push("/reserva/asientos");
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
          {errors.nombre && <small className="form-error">{errors.nombre}</small>}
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
          {errors.correo && <small className="form-error">{errors.correo}</small>}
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
          {errors.pasaporte && <small className="form-error">{errors.pasaporte}</small>}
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
          {errors.nacionalidad && <small className="form-error">{errors.nacionalidad}</small>}
        </div>

        <div className="pasajeros-btns">
          <button className="btn-volver" onClick={() => router.push("/reserva/detalle")}>
            Volver
          </button>
          <button className="btn-continuar" onClick={handleContinuar}>
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
