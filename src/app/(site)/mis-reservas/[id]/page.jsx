import DetalleReserva from "@/components/DetalleReserva";

export const metadata = { title: "Detalle de Reserva | Airline" };

export default async function DetalleReservaPage({ params }) {
  const { id } = await params;
  return <DetalleReserva reservaId={id} />;
}
