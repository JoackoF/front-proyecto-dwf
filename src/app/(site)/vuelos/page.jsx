import { Suspense } from "react";
import Vuelos from "@/components/Vuelos";

export const metadata = { title: "Vuelos Disponibles | Airline" };

export default function VuelosPage() {
  return (
    <Suspense fallback={<div className="route-fallback">Cargando...</div>}>
      <Vuelos />
    </Suspense>
  );
}
