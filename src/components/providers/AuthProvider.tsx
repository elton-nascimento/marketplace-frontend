'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore'; // ✅ Import correto

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { setUser } = useAuthStore(); // ✅ Usar useAuthStore

  useEffect(() => {
    // Verificar se há token válido ao carregar a aplicação
    const token = localStorage.getItem('accessToken');
    if (token) {
      // Aqui você pode adicionar uma função para validar o token
      // e buscar os dados do usuário
    }
  }, []);

  return <>{children}</>;
}