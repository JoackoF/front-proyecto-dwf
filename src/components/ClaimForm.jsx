"use client";

import { useState } from "react";
import { ApiClientError } from "@/lib/apiClient";
import { createClaim } from "@/services/claimService";

/**
 * @param {{ reservationId: number, onCreated?: () => void }} props
 */
export default function ClaimForm({ reservationId, onCreated }) {
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (description.trim().length < 10) {
      setError("La descripción debe tener al menos 10 caracteres");
      return;
    }
    if (description.length > 2000) {
      setError("La descripción no puede superar 2000 caracteres");
      return;
    }

    setSubmitting(true);
    try {
      await createClaim({ reservationId, description: description.trim() });
      setDescription("");
      setSuccess(true);
      onCreated?.();
    } catch (e) {
      setError(
        e instanceof ApiClientError ? e.message : "No se pudo registrar el reclamo"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="seccion-detalle">
      <h2 className="subtitulo-detalle">Registrar un reclamo</h2>

      <form onSubmit={onSubmit} className="claim-form">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe el problema con esta reserva (mínimo 10 caracteres)..."
          rows={4}
          maxLength={2000}
        />
        <div className="claim-form-footer">
          <small className="claim-form-counter">
            {description.length}/2000
          </small>
          <button
            type="submit"
            className="btn-reserva-detalles"
            disabled={submitting}
          >
            {submitting ? "Enviando..." : "Enviar reclamo"}
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}
        {success && (
          <p className="claim-success">
            Reclamo registrado. Nuestro equipo lo revisará pronto.
          </p>
        )}
      </form>
    </div>
  );
}
