// Espejo de udb.edu.sv.entity.enums.ClaimStatus
export type ClaimStatus = "PENDING" | "RESOLVED";

// Espejo de udb.edu.sv.dto.ClaimResponseDTO
export interface ClaimResponse {
  id: number;
  reservationId: number;
  description: string;
  status: ClaimStatus;
  createdAt: string;
}

// Espejo de udb.edu.sv.dto.ClaimRequestDTO
// description: 10..2000 caracteres
export interface ClaimCreateRequest {
  reservationId: number;
  description: string;
}
