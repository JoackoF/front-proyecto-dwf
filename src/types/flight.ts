// Espejo de udb.edu.sv.entity.enums.FlightStatus
export type FlightStatus =
  | "SCHEDULED"
  | "BOARDING"
  | "DEPARTED"
  | "ARRIVED"
  | "DELAYED"
  | "CANCELLED";

// Espejo de udb.edu.sv.dto.FlightResponseDTO
// BigDecimal en backend se serializa como number en Jackson default.
// LocalDate => "YYYY-MM-DD", LocalTime => "HH:mm:ss".
export interface FlightResponse {
  id: number;
  airlineId: number;
  airlineName: string;
  airlineCode: string;
  aircraftId: number;
  aircraftModel: string;
  aircraftCapacity: number;
  routeId: number;
  routeOrigin: string;
  routeDestination: string;
  routeDurationMinutes: number;
  departureDate: string;   // ISO date
  departureTime: string;   // ISO time
  price: number;
  availableSeats: number;
  status: FlightStatus;
}

// Espejo de udb.edu.sv.dto.FlightRequestDTO
export interface FlightCreateRequest {
  airlineId: number;
  aircraftId: number;
  routeId: number;
  departureDate: string;
  departureTime: string;
  price: number;
  availableSeats?: number;
  status?: FlightStatus;
}

// Espejo de FlightController.FlightStatusUpdateDTO
export interface FlightStatusUpdate {
  status: FlightStatus;
}
