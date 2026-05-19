import { apiRequest } from "@/lib/apiClient";
import type {
  ReservationCreateRequest,
  ReservationResponse,
} from "@/types/reservation";

const BASE = "/api/reservations";

export function listMyReservations(signal?: AbortSignal): Promise<ReservationResponse[]> {
  return apiRequest<ReservationResponse[]>(`${BASE}/me`, { signal });
}

export function getReservation(id: number, signal?: AbortSignal): Promise<ReservationResponse> {
  return apiRequest<ReservationResponse>(`${BASE}/${id}`, { signal });
}

export function createReservation(payload: ReservationCreateRequest): Promise<ReservationResponse> {
  return apiRequest<ReservationResponse>(BASE, { method: "POST", body: payload });
}

export function cancelReservation(id: number): Promise<ReservationResponse> {
  return apiRequest<ReservationResponse>(`${BASE}/${id}/cancel`, { method: "PATCH" });
}
