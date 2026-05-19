// Espejo de udb.edu.sv.dto.PassengerRequestDTO
export interface PassengerCreateRequest {
  fullName: string;     // 2..150, regex ^[\p{L} .'-]+$
  birthDate: string;    // ISO date "YYYY-MM-DD", debe ser pasado
  passportNumber: string; // 5..50, regex ^[A-Z0-9-]+$
}

// Espejo de udb.edu.sv.dto.PassengerResponseDTO
export interface PassengerResponse {
  id: number;
  fullName: string;
  birthDate: string;
  passportNumber: string;
}
