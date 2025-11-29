// src/components/layout/DashboardLayout.tsx
import type { PropsWithChildren } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: PropsWithChildren) {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/products", label: "Productos" },
    { to: "/inventory", label: "Inventario" },
    { to: "/reports", label: "Reportes" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-muted flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-card border-r px-4 py-6 flex flex-col">
        <div className="mb-8">
          <h1 className="text-xl font-bold tracking-tight">EVA4 Admin</h1>
          <p className="text-xs text-muted-foreground">
            Gestión de ventas, inventario y reportes
          </p>
        </div>

        <nav className="space-y-1 flex-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                location.pathname === link.to &&
                  "bg-accent text-accent-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button variant="outline" size="sm" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
