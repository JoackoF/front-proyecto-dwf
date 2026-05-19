"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/**
 * Guarda de rutas para clientes. Redirige a /login si no hay sesión,
 * o a la home si el rol del usuario no coincide con `requiredRole`.
 *
 * @param {object} props
 * @param {import("react").ReactNode} props.children
 * @param {import("@/types/auth").UserRole} [props.requiredRole]
 */
export default function ProtectedRoute({ children, requiredRole }) {
  const { status, session } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      const next = encodeURIComponent(pathname ?? "/");
      router.replace(`/login?next=${next}`);
      return;
    }

    if (requiredRole && session?.role !== requiredRole) {
      router.replace("/");
    }
  }, [status, session, requiredRole, router, pathname]);

  if (status !== "authenticated") {
    return <RouteFallback message="Verificando sesión..." />;
  }

  if (requiredRole && session?.role !== requiredRole) {
    return <RouteFallback message="Redirigiendo..." />;
  }

  return children;
}

function RouteFallback({ message }) {
  return (
    <div className="route-fallback">
      <p>{message}</p>
    </div>
  );
}
