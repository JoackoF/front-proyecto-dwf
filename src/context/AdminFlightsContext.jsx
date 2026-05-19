"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  changeFlightStatus,
  deleteFlight,
  listFlights,
} from "@/services/flightService";
import { ApiClientError } from "@/lib/apiClient";

/**
 * @typedef {import("@/types/flight").FlightResponse} FlightResponse
 * @typedef {import("@/types/flight").FlightStatus} FlightStatus
 */

const AdminFlightsContext = createContext(null);

export function AdminFlightsProvider({ children }) {
  /** @type {[FlightResponse[], Function]} */
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const data = await listFlights(signal);
      setFlights(data);
    } catch (e) {
      if (e?.name === "AbortError") return;
      setError(e instanceof ApiClientError ? e.message : "Error al cargar vuelos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    refetch(ctrl.signal);
    return () => ctrl.abort();
  }, [refetch]);

  /** @param {number} id */
  const removeFlight = useCallback(async (id) => {
    const snapshot = flights;
    setFlights((prev) => prev.filter((f) => f.id !== id));
    try {
      await deleteFlight(id);
    } catch (e) {
      setFlights(snapshot);
      throw e;
    }
  }, [flights]);

  /**
   * @param {number} id
   * @param {FlightStatus} status
   */
  const updateStatus = useCallback(async (id, status) => {
    const updated = await changeFlightStatus(id, status);
    setFlights((prev) => prev.map((f) => (f.id === id ? updated : f)));
    return updated;
  }, []);

  /** @param {number} id */
  const findFlight = useCallback(
    (id) => flights.find((f) => f.id === id),
    [flights]
  );

  const value = useMemo(
    () => ({
      flights,
      loading,
      error,
      refetch,
      removeFlight,
      updateStatus,
      findFlight,
    }),
    [flights, loading, error, refetch, removeFlight, updateStatus, findFlight]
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
