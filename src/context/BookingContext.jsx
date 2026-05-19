"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

/**
 * @typedef {import("@/types/flight").FlightResponse} FlightResponse
 *
 * @typedef {Object} PassengerData
 * @property {string} fullName
 * @property {string} email
 * @property {string} passportNumber
 * @property {string} birthDate    "YYYY-MM-DD"
 * @property {string} nationality
 *
 * BookingState.selectedSeats almacena los asientos en formato del backend ("1A", "2C", ...).
 */

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  /** @type {[FlightResponse | null, Function]} */
  const [selectedFlight, setSelectedFlight] = useState(null);
  /** @type {[PassengerData | null, Function]} */
  const [passenger, setPassenger] = useState(null);
  /** @type {[string[], Function]} */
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
