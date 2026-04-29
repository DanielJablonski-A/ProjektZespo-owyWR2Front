import { create } from 'zustand';
import type { User } from '@/types/user';
import { authRepository } from '@/lib/api/repositories';
import type { LoginCredentials } from '@/lib/api/contracts/repositories';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Start with loading to indicate auth status is being checked
  error: null,

  login: async credentials => {
    set({ isLoading: true, error: null });
    try {
      const user = await authRepository.login(credentials);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (e) {
      const error = e instanceof Error ? e.message : 'An unknown error occurred.';
      set({ user: null, isAuthenticated: false, isLoading: false, error });
      throw e; // re-throw to be caught in the UI
    }
  },

  logout: async () => {
    set({ isLoading: true, error: null });
    await authRepository.logout();
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  checkAuth: async () => {
    set({ isLoading: true, error: null });
    try {
      const user = await authRepository.getMe();
      if (user) {
        set({ user, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (e) {
      const error = e instanceof Error ? e.message : 'Failed to check auth status.';
      set({ user: null, isAuthenticated: false, isLoading: false, error });
    }
  },
}));
