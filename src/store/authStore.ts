// authStore.ts corrigido
import { create } from 'zustand';
import { User } from '@/lib/types/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  // useAuthStore.ts
login: (user: User, token: string) => {
  localStorage.setItem('accessToken', token);
  set({ user, isAuthenticated: true });
},


  logout: () => {
    localStorage.removeItem('accessToken');
    set({ user: null, isAuthenticated: false });
  },
}));
