import type { FlightResponse } from "@/types/flight";

export function formatPrice(value: number | undefined | null): string {
  if (value === undefined || value === null) return "—";
  return `$${value.toFixed(2)}`;
}

export function formatDurationMinutes(minutes: number | undefined | null): string {
  if (!minutes || minutes < 0) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** Toma "HH:mm:ss" o "HH:mm" y devuelve "HH:mm". */
export function formatTime(time: string | undefined | null): string {
  if (!time) return "—";
  return time.slice(0, 5);
}

/** Suma duración a la hora de salida y retorna "HH:mm" del arribo estimado. */
export function computeArrivalTime(flight: FlightResponse): string {
  if (!flight.departureTime || !flight.routeDurationMinutes) return "—";
  const [h, m] = flight.departureTime.split(":").map(Number);
  const total = h * 60 + m + flight.routeDurationMinutes;
  const ah = Math.floor((total / 60) % 24);
  const am = total % 60;
  return `${String(ah).padStart(2, "0")}:${String(am).padStart(2, "0")}`;
}

export function formatDate(date: string | undefined | null): string {
  if (!date) return "—";
  // "YYYY-MM-DD" → "DD/MM/YYYY"
  const [y, m, d] = date.split("-");
  if (!y || !m || !d) return date;
  return `${d}/${m}/${y}`;
}

export function flightCode(flight: FlightResponse): string {
  // "AV" + id => código de vuelo legible para UI
  return `${flight.airlineCode ?? "XX"}${String(flight.id).padStart(3, "0")}`;
}
