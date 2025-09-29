// src/hooks/useAuth.ts - CONTEÚDO COMPLETO
import { useAuthStore } from '@/store/authStore';
import { authService } from '@/lib/api/services';
import { LoginData, RegisterData } from '@/lib/validations/auth';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export const useAuthActions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login, logout } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (data: LoginData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.login(data);
      login(response.user, response.accessToken);
      
      if (response.user.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/');
      }
      router.refresh();
      
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (data: RegisterData) => {
    try {
      setLoading(true);
      setError(null);

      const { confirmPassword, ...registerData } = data;
      const response = await authService.register(registerData);
      
      login(response.user, response.accessToken);
      
      if (response.user.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/');
      }
      router.refresh();
      
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return {
    loading,
    error,
    handleLogin,
    handleRegister,
    handleLogout,
  };
};