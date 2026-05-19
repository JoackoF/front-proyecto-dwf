"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaInbox } from "react-icons/fa";
import { ApiClientError } from "@/lib/apiClient";
import { listClaims, resolveClaim } from "@/services/claimService";
import { formatDate } from "@/lib/flightFormat";

export default function AdminReclamos() {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [resolvingId, setResolvingId] = useState(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    listClaims(ctrl.signal)
      .then(setClaims)
      .catch((e) => {
        if (e?.name === "AbortError") return;
        setError(
          e instanceof ApiClientError ? e.message : "Error al cargar reclamos"
        );
      })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
  }, []);

  const onResolver = async (claim) => {
    const ok = window.confirm(`¿Marcar el reclamo #${claim.id} como resuelto?`);
    if (!ok) return;
    setResolvingId(claim.id);
    try {
      const updated = await resolveClaim(claim.id);
      setClaims((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    } catch (e) {
      alert(
        e instanceof ApiClientError ? e.message : "No se pudo resolver el reclamo"
      );
    } finally {
      setResolvingId(null);
    }
  };

  const pendientes = claims.filter((c) => c.status === "PENDING").length;

  return (
    <>
      <div
        className="page-hero-admin"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 42, 70, 0.45), rgba(17, 42, 70, 0.55)), url('/Rectangle 3.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
        }}
      >
        <div className="hero-admin-content">
          <h1>Reclamos de clientes</h1>
        </div>
      </div>

      <div className="page-content bg-admin-dashboard">
        <p className="breadcrumb-admin">Inicio &gt; Administración &gt; Reclamos</p>

        <div className="admin-control-header">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon-box blue-icon"><FaInbox /></div>
              <div>
                <p className="stat-label">Total</p>
                <strong className="stat-number">{claims.length}</strong>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon-box green-icon"><FaCheck /></div>
              <div>
                <p className="stat-label">Pendientes</p>
                <strong className="stat-number">{pendientes}</strong>
              </div>
            </div>
          </div>
        </div>

        {loading && <p className="vuelos-info-state">Cargando reclamos...</p>}
        {error && <p className="vuelos-error-state">{error}</p>}

        {!loading && !error && (
          <div className="tabla-admin-contenedor">
            <table className="detalle-tabla-admin">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Reserva</th>
                  <th>Descripción</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th className="text-center">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((c) => (
                  <tr key={c.id} className="row-hover-effect">
                    <td className="flight-id-cell">#{c.id}</td>
                    <td>#{c.reservationId}</td>
                    <td className="claim-desc-cell">{c.description}</td>
                    <td>
                      <span
                        className={`badge-estado ${
                          c.status === "RESOLVED" ? "status-activo" : "status-cancelado"
                        }`}
                      >
                        {c.status === "RESOLVED" ? "Resuelto" : "Pendiente"}
                      </span>
                    </td>
                    <td>{formatDate(c.createdAt?.split("T")[0])}</td>
                    <td className="text-center">
                      <button
                        className="btn-editar-admin"
                        onClick={() => onResolver(c)}
                        disabled={c.status === "RESOLVED" || resolvingId === c.id}
                      >
                        <FaCheck style={{ marginRight: "5px" }} />
                        {resolvingId === c.id ? "Resolviendo..." : "Resolver"}
                      </button>
                    </td>
                  </tr>
                ))}
                {claims.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center", padding: 24, color: "#64748b" }}>
                      No hay reclamos registrados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
