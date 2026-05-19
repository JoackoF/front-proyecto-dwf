"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSPORT_REGEX = /^[A-Z0-9-]+$/;
const NAME_REGEX = /^[\p{L} .'-]+$/u;

export default function Pasajeros() {
  const router = useRouter();
  const { session } = useAuth();
  const { passenger, setPassenger } = useBooking();

  const [formData, setFormData] = useState({
    fullName: passenger?.fullName ?? session?.fullName ?? "",
    email: passenger?.email ?? session?.email ?? "",
    passportNumber: passenger?.passportNumber ?? "",
    birthDate: passenger?.birthDate ?? "",
    nationality: passenger?.nationality ?? "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Pasaporte siempre en mayúsculas en UI.
    const next = name === "passportNumber" ? value.toUpperCase() : value;
    setFormData((prev) => ({ ...prev, [name]: next }));
  };

  const handleContinuar = () => {
    const next = {};
    if (!formData.fullName.trim()) next.fullName = "El nombre es obligatorio";
    else if (!NAME_REGEX.test(formData.fullName))
      next.fullName = "Solo letras, espacios y . ' -";
    else if (formData.fullName.length < 2 || formData.fullName.length > 150)
      next.fullName = "Entre 2 y 150 caracteres";

    if (!formData.email.trim()) next.email = "El correo es obligatorio";
    else if (!EMAIL_REGEX.test(formData.email)) next.email = "Formato de correo inválido";

    if (!formData.passportNumber.trim())
      next.passportNumber = "El pasaporte es obligatorio";
    else if (!PASSPORT_REGEX.test(formData.passportNumber))
      next.passportNumber = "Solo letras mayúsculas, números y guiones";
    else if (formData.passportNumber.length < 5 || formData.passportNumber.length > 50)
      next.passportNumber = "Entre 5 y 50 caracteres";

    if (!formData.birthDate) next.birthDate = "La fecha de nacimiento es obligatoria";
    else if (formData.birthDate >= new Date().toISOString().slice(0, 10))
      next.birthDate = "La fecha debe estar en el pasado";

    if (!formData.nationality.trim())
      next.nationality = "La nacionalidad es obligatoria";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setPassenger(formData);
    router.push("/reserva/asientos");
  };

  return (
    <div className="page-content">
      <p className="breadcrumb">
        Inicio &gt; Búsqueda &gt; Vuelos &gt; Datos del Pasajero
      </p>
      <h1>Datos del Pasajero</h1>

      <div className="pasajeros-card">
        <div className="pasajero-field">
          <label>Nombre completo:</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Como aparece en el pasaporte"
          />
          {errors.fullName && <small className="form-error">{errors.fullName}</small>}
        </div>

        <div className="pasajero-field">
          <label>Correo:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Correo electrónico"
          />
          {errors.email && <small className="form-error">{errors.email}</small>}
        </div>

        <div className="pasajero-field">
          <label>Nº de Pasaporte:</label>
          <input
            type="text"
            name="passportNumber"
            value={formData.passportNumber}
            onChange={handleChange}
            placeholder="Ej: AB123456"
          />
          {errors.passportNumber && (
            <small className="form-error">{errors.passportNumber}</small>
          )}
        </div>

        <div className="pasajero-field">
          <label>Fecha de nacimiento:</label>
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleChange}
            max={new Date().toISOString().slice(0, 10)}
          />
          {errors.birthDate && <small className="form-error">{errors.birthDate}</small>}
        </div>

        <div className="pasajero-field">
          <label>Nacionalidad:</label>
          <input
            type="text"
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            placeholder="Nacionalidad"
          />
          {errors.nationality && (
            <small className="form-error">{errors.nationality}</small>
          )}
        </div>

        <div className="pasajeros-btns">
          <button
            className="btn-volver"
            onClick={() => router.push("/reserva/detalle")}
          >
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
