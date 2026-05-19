import type { PassengerCreateRequest } from "@/types/passenger";

// Espejo de udb.edu.sv.entity.enums.PaymentType
export type PaymentType = "CARD" | "TRANSFER" | "CASH";

// Espejo de udb.edu.sv.dto.BookingRequestDTO
// Endpoint POST /api/booking ejecuta: find-or-create passenger →
// crear Reservation CONFIRMED → crear Payment → decrementar availableSeats.
// Todo en una sola transacción.
export interface BookingRequest {
  flightId: number;
  seatNumber: string;          // formato backend "1A", "12B", "100C"
  paymentType: PaymentType;
  passenger: PassengerCreateRequest;
}
