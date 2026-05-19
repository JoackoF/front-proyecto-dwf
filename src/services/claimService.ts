import { apiRequest } from "@/lib/apiClient";
import type {
  ClaimCreateRequest,
  ClaimResponse,
} from "@/types/claim";

const BASE = "/api/claims";

export function createClaim(payload: ClaimCreateRequest): Promise<ClaimResponse> {
  return apiRequest<ClaimResponse>(BASE, { method: "POST", body: payload });
}

// Solo ADMIN/EMPLOYEE en backend.
export function listClaims(signal?: AbortSignal): Promise<ClaimResponse[]> {
  return apiRequest<ClaimResponse[]>(BASE, { signal });
}

// Solo ADMIN/EMPLOYEE en backend.
export function listClaimsByReservation(
  reservationId: number,
  signal?: AbortSignal
): Promise<ClaimResponse[]> {
  return apiRequest<ClaimResponse[]>(`${BASE}/by-reservation/${reservationId}`, { signal });
}

// Solo ADMIN/EMPLOYEE en backend.
export function resolveClaim(id: number): Promise<ClaimResponse> {
  return apiRequest<ClaimResponse>(`${BASE}/${id}/resolve`, { method: "PATCH" });
}
