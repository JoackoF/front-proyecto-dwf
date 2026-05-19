// Espejo de udb.edu.sv.dto.AirlineResponseDTO
export interface AirlineResponse {
  id: number;
  name: string;
  code: string;
}

// Espejo de udb.edu.sv.dto.AircraftResponseDTO
export interface AircraftResponse {
  id: number;
  model: string;
  capacity: number;
  airlineId: number;
}

// Espejo de udb.edu.sv.dto.RouteResponseDTO
export interface RouteResponse {
  id: number;
  origin: string;
  destination: string;
  durationMinutes: number;
}
