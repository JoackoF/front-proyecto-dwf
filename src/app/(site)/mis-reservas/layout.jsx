"use client";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function MisReservasLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
