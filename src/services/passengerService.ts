import { apiRequest } from "@/lib/apiClient";
import type {
  PassengerCreateRequest,
  PassengerResponse,
} from "@/types/passenger";

export function createPassenger(
  payload: PassengerCreateRequest
): Promise<PassengerResponse> {
  return apiRequest<PassengerResponse>("/api/passengers", {
    method: "POST",
    body: payload,
  });
}
