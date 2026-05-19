"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

/**
 * @typedef {Object} AdminFlight
 * @property {string} id
 * @property {string} origen
 * @property {string} hora
 * @property {string} estado
 */

const INITIAL_FLIGHTS = [
  { id: "NG612", origen: "San Salvador", hora: "17:57", estado: "Activo" },
  { id: "AV430", origen: "Vancouver", hora: "8:30", estado: "Activo" },
  { id: "VO251", origen: "Madrid", hora: "14:40", estado: "Activo" },
  { id: "VO251B", origen: "Miami", hora: "14:40", estado: "Cancelado" },
];

const AdminFlightsContext = createContext(null);

export function AdminFlightsProvider({ children }) {
  /** @type {[AdminFlight[], Function]} */
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);

  const addFlight = useCallback((flight) => {
    setFlights((prev) => [flight, ...prev]);
  }, []);

  const updateFlight = useCallback((id, patch) => {
    setFlights((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...patch } : f))
    );
  }, []);

  const removeFlight = useCallback((id) => {
    setFlights((prev) => prev.filter((f) => f.id !== id));
  }, []);

  /**
   * @param {string} id
   * @returns {AdminFlight | undefined}
   */
  const findFlight = useCallback(
    (id) => flights.find((f) => f.id === id),
    [flights]
  );

  const value = useMemo(
    () => ({ flights, addFlight, updateFlight, removeFlight, findFlight }),
    [flights, addFlight, updateFlight, removeFlight, findFlight]
  );

  return (
    <AdminFlightsContext.Provider value={value}>
      {children}
    </AdminFlightsContext.Provider>
  );
}

export function useAdminFlights() {
  const ctx = useContext(AdminFlightsContext);
  if (!ctx) {
    throw new Error(
      "useAdminFlights debe usarse dentro de <AdminFlightsProvider>"
    );
  }
  return ctx;
}
