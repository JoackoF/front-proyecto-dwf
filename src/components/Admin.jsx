"use client";

import { useRouter } from "next/navigation";
import { FaPlus, FaPlane, FaUsers, FaEdit, FaTrash } from "react-icons/fa";
import { useAdminFlights } from "@/context/AdminFlightsContext";

export default function Admin() {
  const router = useRouter();
  const { flights, removeFlight } = useAdminFlights();

  const onEliminar = (id) => {
    const ok = window.confirm(`¿Estás seguro de que deseas eliminar el vuelo ${id}?`);
    if (ok) removeFlight(id);
  };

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
          <h1>Panel Administrativo</h1>
        </div>
      </div>

      <div className="page-content bg-admin-dashboard">
        <p className="breadcrumb-admin">Inicio &gt; Búsqueda &gt; Administración</p>

        <div className="admin-control-header">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon-box blue-icon"><FaPlane /></div>
              <div>
                <p className="stat-label">Total Vuelos</p>
                <strong className="stat-number">{flights.length}</strong>
              </div>
            </div>
            <div className="admin-stat-card">
              <div className="stat-icon-box green-icon"><FaUsers /></div>
              <div>
                <p className="stat-label">Reservas Hoy</p>
                <strong className="stat-number">40</strong>
              </div>
            </div>
          </div>

          <button
            className="btn-crear-vuelo-main"
            onClick={() => router.push("/admin/crear")}
          >
            <FaPlus style={{ marginRight: "8px" }} /> Crear vuelo
          </button>
        </div>

        <div className="tabla-admin-contenedor">
          <table className="detalle-tabla-admin">
            <thead>
              <tr>
                <th>Vuelo</th>
                <th>Origen</th>
                <th>Hora</th>
                <th>Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((v) => (
                <tr key={v.id} className="row-hover-effect">
                  <td className="flight-id-cell">{v.id}</td>
                  <td className="flight-origin-cell">{v.origen}</td>
                  <td className="flight-time-cell">{v.hora}</td>
                  <td>
                    <span
                      className={`badge-estado ${
                        v.estado === "Activo" ? "status-activo" : "status-cancelado"
                      }`}
                    >
                      {v.estado}
                    </span>
                  </td>
                  <td className="text-center">
                    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                      <button
                        className="btn-editar-admin"
                        onClick={() => router.push(`/admin/editar/${encodeURIComponent(v.id)}`)}
                      >
                        <FaEdit style={{ marginRight: "5px" }} /> Editar
                      </button>
                      <button
                        className="btn-eliminar-admin"
                        onClick={() => onEliminar(v.id)}
                      >
                        <FaTrash style={{ marginRight: "5px" }} /> Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
