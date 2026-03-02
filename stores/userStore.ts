import { create } from 'zustand';
import { User } from 'firebase/auth';
import { authService } from '../services/authService';

interface UserState {
  user: User | null; isLoading: boolean;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}
export const useUserStore = create<UserState>((set) => ({
  user: null, isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  logout: async () => { await authService.logout(); set({ user: null }); },
}));
