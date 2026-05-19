import type { UserRole } from "@/types/auth";

// Espejo de udb.edu.sv.dto.UserResponseDTO
export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

// Espejo de udb.edu.sv.dto.UserRequestDTO
export interface UserCreateRequest {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
}

// Espejo de udb.edu.sv.dto.UserUpdateRequestDTO
// password vacía/ausente = no cambiar.
export interface UserUpdateRequest {
  fullName: string;
  email: string;
  role: UserRole;
  password?: string;
}
