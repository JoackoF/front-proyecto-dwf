// Espejo de udb.edu.sv.entity.enums.ReservationStatus
export type ReservationStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

// Espejo de udb.edu.sv.dto.ReservationResponseDTO
export interface ReservationResponse {
  id: number;
  flightId: number;
  flightRouteOrigin: string;
  flightRouteDestination: string;
  flightDepartureDate: string;
  flightDepartureTime: string;
  flightPrice: number;
  flightAirlineName: string;
  passengerId: number;
  passengerFullName: string;
  passengerPassportNumber: string;
  userId: number;
  userEmail: string;
  seatNumber: string;
  status: ReservationStatus;
  reservationDate: string;
}

// Espejo de udb.edu.sv.dto.ReservationRequestDTO
export interface ReservationCreateRequest {
  flightId: number;
  passengerId: number;
  seatNumber: string;
}
