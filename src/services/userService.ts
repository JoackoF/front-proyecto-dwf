import { apiRequest } from "@/lib/apiClient";
import type {
  UserCreateRequest,
  UserResponse,
  UserUpdateRequest,
} from "@/types/user";

const BASE = "/api/users";

export function listUsers(signal?: AbortSignal): Promise<UserResponse[]> {
  return apiRequest<UserResponse[]>(BASE, { signal });
}

export function getUser(id: number, signal?: AbortSignal): Promise<UserResponse> {
  return apiRequest<UserResponse>(`${BASE}/${id}`, { signal });
}

export function createUser(payload: UserCreateRequest): Promise<UserResponse> {
  return apiRequest<UserResponse>(BASE, { method: "POST", body: payload });
}

export function updateUser(id: number, payload: UserUpdateRequest): Promise<UserResponse> {
  // El backend acepta password vacío como "no cambiar"; lo enviamos siempre.
  return apiRequest<UserResponse>(`${BASE}/${id}`, {
    method: "PUT",
    body: { password: "", ...payload },
  });
}

export function deleteUser(id: number): Promise<null> {
  return apiRequest<null>(`${BASE}/${id}`, { method: "DELETE" });
}
