"use client";

import { useRouter } from "next/navigation";

// TODO: GET /api/reservations/me cuando integremos.
const RESERVAS_MOCK = [
  {
    id: "N0632",
    origen: "san salvador",
    destino: "mexicó",
    fecha: "20/03/2026",
    estado: "confirmado",
  },
];

export default function MisReservas() {
  const router = useRouter();

  return (
    <div className="page-content">
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Reservas</span>
      </nav>

      <h1 className="titulo-mis-reservas">Mis reservas</h1>

      <div className="tabla-reservas-wrapper">
        <table className="tabla-reservas">
          <thead>
            <tr>
              <th>Vuelo</th>
              <th>Origen</th>
              <th>Destino</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {RESERVAS_MOCK.map((r) => (
              <tr key={r.id}>
                <td className="txt-bold">{r.id}</td>
                <td className="txt-bold text-lowercase-capitalize">{r.origen}</td>
                <td className="txt-bold text-lowercase-capitalize">{r.destino}</td>
                <td className="txt-bold">{r.fecha}</td>
                <td>
                  <span className="badge-estado-confirmado">{r.estado}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="reservas-panel-btns">
        <button
          className="btn-reserva-detalles"
          onClick={() => router.push(`/mis-reservas/${RESERVAS_MOCK[0].id}`)}
        >
          Ver detalles
        </button>
        <button
          className="btn-reserva-cancelar"
          onClick={() => alert("Proceso de cancelación iniciado")}
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
