import { apiRequest } from "@/lib/apiClient";
import type {
  AircraftResponse,
  AirlineResponse,
  RouteResponse,
} from "@/types/catalog";

export function listAirlines(signal?: AbortSignal): Promise<AirlineResponse[]> {
  return apiRequest<AirlineResponse[]>("/api/airlines", { signal });
}

export function listAircraft(signal?: AbortSignal): Promise<AircraftResponse[]> {
  return apiRequest<AircraftResponse[]>("/api/aircraft", { signal });
}

export function listRoutes(signal?: AbortSignal): Promise<RouteResponse[]> {
  return apiRequest<RouteResponse[]>("/api/routes", { signal });
}
