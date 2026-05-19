"use client";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function ReservaLayout({ children }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
