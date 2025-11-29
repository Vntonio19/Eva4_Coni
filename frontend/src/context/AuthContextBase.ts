import { createContext } from "react";
import type { User } from "@/types/User";

export interface AuthContextType {
  user: User | null;
  loadingUser: boolean;
  logout: () => void;
  fetchUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
