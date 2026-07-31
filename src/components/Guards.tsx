import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types";

export function ProtectedRoute() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="center">Loading secure session...</div>;
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

export function RoleGuard({ role }: { role: Role }) {
  const { user } = useAuth();

  return user?.role === role ? (
    <Outlet />
  ) : (
    <Navigate to="/dashboard" replace />
  );
}