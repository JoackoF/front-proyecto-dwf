import { apiRequest } from "@/lib/apiClient";
import type { BookingRequest } from "@/types/booking";

/**
 * Endpoint atómico: crea pasajero (o reutiliza por pasaporte),
 * reserva y pago en una sola transacción. Backend devuelve 201
 * con cuerpo vacío (ApiResponse<Void>).
 */
export function bookFlight(payload: BookingRequest): Promise<null> {
  return apiRequest<null>("/api/booking", {
    method: "POST",
    body: payload,
  });
}
