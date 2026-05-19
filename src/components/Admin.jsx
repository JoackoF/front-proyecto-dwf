"use client";

import { FaPlus, FaPlane, FaUsers, FaEdit, FaTrash } from "react-icons/fa";

// Agregamos setVuelos en las propiedades recibidas
export default function Admin({ setScreen, vuelos, setVueloAEditar, setVuelos }) {
  
  const handleEditarClick = (vuelo) => {
    setVueloAEditar(vuelo);
    setScreen("admin-editar");
  };

  // Función para eliminar el vuelo usando su ID único
  const handleEliminarClick = (id) => {
    const confirmar = window.confirm(`¿Estás seguro de que deseas eliminar el vuelo ${id}?`);
    if (confirmar) {
      // Filtramos la lista para dejar solo los que NO tengan ese ID
      const listaFiltrada = vuelos.filter((vuelo) => vuelo.id !== id);
      setVuelos(listaFiltrada);
    }
  };

  return (
    <>
      {/* SECCIÓN DE CABECERA CON IMAGEN DE FONDO */}
      <div 
        className="page-hero-admin"
        style={{
          backgroundImage: "linear-gradient(rgba(17, 42, 70, 0.45), rgba(17, 42, 70, 0.55)), url('/Rectangle 3.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center 60%'
        }}
      >
        <div className="hero-admin-content">
          <h1>Panel Administrativo</h1>
        </div>
      </div>

      {/* CONTENEDOR PRINCIPAL DEL PANEL */}
      <div className="page-content bg-admin-dashboard">
        
        <p className="breadcrumb-admin">Inicio &gt; Búsqueda &gt; Administración</p>

        {/* CONTROL DE TARJETAS Y BOTÓN CREAR */}
        <div className="admin-control-header">
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <div className="stat-icon-box blue-icon"><FaPlane /></div>
              <div>
                <p className="stat-label">Total Vuelos</p>
                <strong className="stat-number">{vuelos.length}</strong>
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

          <button className="btn-crear-vuelo-main" onClick={() => setScreen("admin-crear")}>
            <FaPlus style={{ marginRight: '8px' }} /> Crear vuelo
          </button>
        </div>

        {/* TABLA DE ADMINISTRACIÓN */}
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
              {vuelos.map((v, i) => (
                <tr key={i} className="row-hover-effect">
                  <td className="flight-id-cell">{v.id}</td>
                  <td className="flight-origin-cell">{v.origen}</td>
                  <td className="flight-time-cell">{v.hora}</td>
                  <td>
                    <span className={`badge-estado ${v.estado === "Activo" ? "status-activo" : "status-cancelado"}`}>
                      {v.estado}
                    </span>
                  </td>
                  <td className="text-center">
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                      <button className="btn-editar-admin" onClick={() => handleEditarClick(v)}>
                        <FaEdit style={{ marginRight: '5px' }} /> Editar
                      </button>
                      
                      {/* 3. El botón llama a la función pasándole el ID único del vuelo */}
                      <button className="btn-eliminar-admin" onClick={() => handleEliminarClick(v.id)}>
                        <FaTrash style={{ marginRight: '5px' }} /> Eliminar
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