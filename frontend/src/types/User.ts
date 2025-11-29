export interface User {
  id: number;
  email: string;
  username: string;
  role: string;
  rut?: string;
  company?: number | null;
  created_at?: string;
}
