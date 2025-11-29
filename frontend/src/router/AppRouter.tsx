import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "@/router/ProtectedRoute";

import DashboardPage from "@/pages/Dashboard";
import ProductsPage from "@/pages/Products";
import InventoryPage from "@/pages/Inventory";
import ReportsPage from "@/pages/Reports";
import VentasPage from "@/pages/Ventas";
import LoginPage from "@/pages/Login";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Publica */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={["super_admin", "admin_cliente", "gerente", "vendedor"]}>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Productos */}
        <Route
          path="/productos"
          element={
            <ProtectedRoute roles={["super_admin", "admin_cliente"]}>
              <ProductsPage />
            </ProtectedRoute>
          }
        />

        {/* Inventario */}
        <Route
          path="/inventario"
          element={
            <ProtectedRoute roles={["super_admin", "admin_cliente", "gerente"]}>
              <InventoryPage />
            </ProtectedRoute>
          }
        />

        {/* Ventas */}
        <Route
          path="/ventas"
          element={
            <ProtectedRoute roles={["super_admin", "vendedor"]}>
              <VentasPage />
            </ProtectedRoute>
          }
        />

        {/* Reportes */}
        <Route
          path="/reportes"
          element={
            <ProtectedRoute roles={["super_admin", "gerente"]}>
              <ReportsPage />
            </ProtectedRoute>
          }
        />

        {/* Página si intenta entrar sin permiso */}
        <Route path="/no-autorizado" element={<h1>No tienes permiso ❌</h1>} />

        {/* Default */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
