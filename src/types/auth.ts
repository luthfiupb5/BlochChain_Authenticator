export interface User {
  id: string;
  email: string;
  name: string;
  role: 'government' | 'institute' | 'public';
  instituteId?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, role: string) => Promise<User>;
  logout: () => void;
}