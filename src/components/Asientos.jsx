"use client";

import { useState } from "react";

export default function Asientos({ setScreen }) {
  // Simulación de asientos ocupados (Rojo)
  const ocupados = [5, 6, 11, 12, 17, 18, 23, 24]; 
  
  // Estado que almacena múltiples asientos seleccionados en la lista
  const [asientosSeleccionados, setAsientosSeleccionados] = useState([]);

  // Configuración del orden de letras por fila para igualar tu Mockup
  // Izquierda del pasillo: B, C | Derecha del pasillo: D, E (ajustable según el ancho de columna)
  const letrasAvion = ["A", "B", "C", "D", "E", "F"];

  // Función encargada de añadir o remover asientos al hacer clic
  const toggleAsiento = (num) => {
    if (ocupados.includes(num)) return; // Si el asiento está ocupado, la acción se bloquea

    if (asientosSeleccionados.includes(num)) {
      // Si el ID ya existe en el arreglo, lo filtramos para removerlo (Deseleccionar)
      setAsientosSeleccionados(asientosSeleccionados.filter((asiento) => asiento !== num));
    } else {
      // Si el ID no existe, lo agregamos expandiendo el arreglo previo
      setAsientosSeleccionados([...asientosSeleccionados, num]);
    }
  };

  return (
    <div className="page-content">
      {/* Breadcrumb idéntico al mockup */}
      <nav className="breadcrumb-container" aria-label="Breadcrumb">
        <span className="breadcrumb-item">Inicio</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Búsqueda</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item">Vuelos</span>
        <span className="breadcrumb-separator">&gt;</span>
        <span className="breadcrumb-item activo">Selección de Asiento</span>
      </nav>

      {/* Contenedor estructural maestro de dos columnas */}
      <div className="asientos-layout-container">
        
        {/* COLUMNA IZQUIERDA: Distribución del Avión */}
        <div className="avion-mapa-columna">
          <div className="asientos-grid">
            {Array.from({ length: 36 }, (_, i) => i + 1).map((num, i) => {
              let claseAsiento = "disponible"; // Estado inicial: Azul

              if (ocupados.includes(num)) {
                claseAsiento = "ocupado"; // Estado: Rojo
              } else if (asientosSeleccionados.includes(num)) {
                claseAsiento = "seleccionado"; // Estado activo: Verde
              }

              // Mapeo preciso de letras usando el residuo del índice de la rejilla
              const letraPasillo = letrasAvion[i % 6];
              const numeroFila = Math.ceil(num / 6);

              return (
                <div
                  key={num}
                  className={`asiento ${claseAsiento}`}
                  onClick={() => toggleAsiento(num)}
                >
                  {letraPasillo}{numeroFila}
                </div>
              );
            })}
          </div>
        </div>

        {/* COLUMNA DERECHA: Panel de Información y Leyendas */}
        <div className="panel-lateral-asientos">
          <div className="asientos-leyenda">
            <div className="leyenda-item">
              <div className="leyenda-color disponible"></div>
              <span>Disponible</span>
            </div>

            <div className="leyenda-item">
              <div className="leyenda-color ocupado"></div>
              <span>Ocupado</span>
            </div>

            <div className="leyenda-item">
              <div className="leyenda-color seleccionado"></div>
              <span>Seleccionado</span>
            </div>
            
            {/* Monitor activo de contadores de asientos elegidos */}
            {asientosSeleccionados.length > 0 && (
              <div className="asientos-contador" style={{ fontFamily: 'Poppins', fontSize: '14px', marginTop: '15px', color: '#475569' }}>
                Asientos seleccionados: <strong>{asientosSeleccionados.length}</strong>
              </div>
            )}
          </div>

          {/* Botonera inferior derecha integrada al panel gris */}
          <div className="asientos-panel-btns">
            <button
              className="btn-asiento-volver"
              onClick={() => setScreen("pasajeros")}
            >
              Volver
            </button>

            <button
              className="btn-asiento-continuar"
              disabled={asientosSeleccionados.length === 0} // Deshabilitado hasta que marques mínimo un asiento
              onClick={() => setScreen("pagos")}
            >
              Continuar
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}