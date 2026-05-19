import { apiRequest } from "@/lib/apiClient";
import { clearAuth, loadAuth, saveAuth } from "@/lib/authStorage";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth";

export async function login(payload: LoginRequest): Promise<AuthResponse> {
  const auth = await apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: payload,
    auth: false,
  });
  saveAuth(auth);
  return auth;
}

export async function register(payload: RegisterRequest): Promise<AuthResponse> {
  const auth = await apiRequest<AuthResponse>("/api/auth/register", {
    method: "POST",
    body: payload,
    auth: false,
  });
  saveAuth(auth);
  return auth;
}

export function logout(): void {
  clearAuth();
}

export function currentUser(): AuthResponse | null {
  return loadAuth();
}
