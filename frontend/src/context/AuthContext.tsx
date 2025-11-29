import { useState, useEffect } from "react";
import api from "@/api/api";
import type { User } from "@/types/User";
import { AuthContext } from "./AuthContextBase";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const fetchUser = async () => {
    try {
      const response = await api.get("/me/");
      setUser(response.data as User);
    } catch {
      setUser(null);
    } finally {
      setLoadingUser(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loadingUser, logout, fetchUser }}>
      {children}
    </AuthContext.Provider>
  );
};
