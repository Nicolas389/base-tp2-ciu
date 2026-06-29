import React from "react";
import { Navigate } from "react-router";
import { useUser } from "../../context/UserContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/** Redirige al login si no hay usuario logueado */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isLoggedIn } = useUser();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
