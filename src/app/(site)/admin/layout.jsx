"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import { AdminFlightsProvider } from "@/context/AdminFlightsContext";

export default function AdminLayout({ children }) {
  return (
    <ProtectedRoute requiredRole="ADMIN">
      <AdminFlightsProvider>{children}</AdminFlightsProvider>
    </ProtectedRoute>
  );
}
