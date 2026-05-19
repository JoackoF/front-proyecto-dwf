import { Suspense } from "react";
import Login from "@/components/Login";

export const metadata = { title: "Iniciar Sesión | Airline" };

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="route-fallback">Cargando...</div>}>
      <Login />
    </Suspense>
  );
}
