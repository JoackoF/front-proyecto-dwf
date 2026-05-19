"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

/**
 * @typedef {Object} SelectedFlight
 * @property {string} id
 * @property {string} [aerolinea]
 * @property {string} [salida]
 * @property {string} [llegada]
 * @property {string} [duracion]
 * @property {number} precio
 *
 * @typedef {Object} PassengerData
 * @property {string} nombre
 * @property {string} correo
 * @property {string} pasaporte
 * @property {string} nacionalidad
 */

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  /** @type {[SelectedFlight | null, Function]} */
  const [selectedFlight, setSelectedFlight] = useState(null);
  /** @type {[PassengerData | null, Function]} */
  const [passenger, setPassenger] = useState(null);
  /** @type {[number[], Function]} */
  const [selectedSeats, setSelectedSeats] = useState([]);

  const reset = useCallback(() => {
    setSelectedFlight(null);
    setPassenger(null);
    setSelectedSeats([]);
  }, []);

  const value = useMemo(
    () => ({
      selectedFlight,
      setSelectedFlight,
      passenger,
      setPassenger,
      selectedSeats,
      setSelectedSeats,
      reset,
    }),
    [selectedFlight, passenger, selectedSeats, reset]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking debe usarse dentro de <BookingProvider>");
  }
  return ctx;
}
