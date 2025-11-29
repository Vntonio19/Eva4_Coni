import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/api/api";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// IMPORT CORRECTO


interface TokenResponse {
  access: string;
  refresh: string;
}

export default function LoginPage() {
  const [email, setEmail] = useState("correo@ejemplo.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await api.post<TokenResponse>("token/", {
        email,
        password,
      });

      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);

      navigate("/dashboard");
    } catch (error) {
      console.warn("❌ Error completo:", error);

      // TYPE-SAFE sin any y sin AxiosError
      if (typeof error === "object" && error !== null && "response" in error) {
        const err = error as { response: { data: unknown; status: number } };

        console.error("📕 Backend error:", err.response.data);
        console.error("📘 Status:", err.response.status);
      }

      alert("Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Iniciar sesión</CardTitle>
          <CardDescription className="text-center">
            Accede al panel de administración de la evaluación 4.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="space-y-1">
              <label className="text-sm font-medium">Correo</label>
              <Input
                type="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Contraseña</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Ingresando..." : "Entrar"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
