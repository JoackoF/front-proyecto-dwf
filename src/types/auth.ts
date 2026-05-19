// Espejo de udb.edu.sv.entity.enums.UserRole
export type UserRole = "ADMIN" | "EMPLOYEE" | "CUSTOMER";

// Espejo de udb.edu.sv.dto.LoginRequestDTO
export interface LoginRequest {
  email: string;
  password: string;
}

// Espejo de udb.edu.sv.dto.RegisterRequestDTO
export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

// Espejo de udb.edu.sv.dto.AuthResponseDTO
export interface AuthResponse {
  token: string;
  tokenType: "Bearer";
  expiresInMs: number;
  userId: number;
  email: string;
  fullName: string;
  role: UserRole;
}
