// src/components/layout/MainLayout.tsx
import { Outlet, Navigate } from "@tanstack/react-router";
import Header from "./Header";
import { useUserFromToken } from "../../page/profile/useUserFromToken";

export default function MainLayout() {
  const user = useUserFromToken();

  // Redirige si no hay token válido
  if (!user) {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
