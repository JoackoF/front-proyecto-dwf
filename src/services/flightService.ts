import { apiRequest } from "@/lib/apiClient";
import type {
  FlightCreateRequest,
  FlightResponse,
  FlightStatus,
} from "@/types/flight";

const BASE = "/api/flights";

export function listFlights(signal?: AbortSignal): Promise<FlightResponse[]> {
  return apiRequest<FlightResponse[]>(BASE, { signal });
}

export function getFlight(id: number, signal?: AbortSignal): Promise<FlightResponse> {
  return apiRequest<FlightResponse>(`${BASE}/${id}`, { signal });
}

export function searchFlights(
  origin: string,
  destination: string,
  signal?: AbortSignal
): Promise<FlightResponse[]> {
  const q = new URLSearchParams({ origin, destination });
  return apiRequest<FlightResponse[]>(`${BASE}/search?${q.toString()}`, { signal });
}

export function getTakenSeats(flightId: number, signal?: AbortSignal): Promise<string[]> {
  return apiRequest<string[]>(`${BASE}/${flightId}/taken-seats`, { signal });
}

export function createFlight(payload: FlightCreateRequest): Promise<FlightResponse> {
  return apiRequest<FlightResponse>(BASE, { method: "POST", body: payload });
}

export function updateFlight(id: number, payload: FlightCreateRequest): Promise<FlightResponse> {
  return apiRequest<FlightResponse>(`${BASE}/${id}`, { method: "PUT", body: payload });
}

export function changeFlightStatus(id: number, status: FlightStatus): Promise<FlightResponse> {
  return apiRequest<FlightResponse>(`${BASE}/${id}/status`, {
    method: "PATCH",
    body: { status },
  });
}

export function deleteFlight(id: number): Promise<null> {
  return apiRequest<null>(`${BASE}/${id}`, { method: "DELETE" });
}
