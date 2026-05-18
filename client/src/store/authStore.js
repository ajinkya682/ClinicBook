import { create } from 'zustand';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useAuthStore = create((set, get) => ({
  accessToken: null,
  user: null,
  isAuthenticated: false,
  isLoggedIn: false,
  userType: null, // 'patient' | 'clinic_owner' | 'doctor' | 'super_admin' | null
  theme: 'light', // 'light' | 'dark'

  // Standard multi-variable auth setter
  setAuth: (accessToken, user) => {
    let userType = null;
    if (user) {
      userType = user.role;
    }
    set({
      accessToken,
      user,
      isAuthenticated: !!accessToken,
      isLoggedIn: !!accessToken,
      userType,
    });
  },

  // Complete login action
  login: (accessToken, user, userType) => {
    set({
      accessToken,
      user,
      isAuthenticated: true,
      isLoggedIn: true,
      userType: userType || user?.role || 'patient',
    });
  },

  // Complete logout action - invokes API revocation before clearing memory
  logout: async () => {
    try {
      const token = get().accessToken;
      await axios.post(
        `${API_BASE_URL}/auth/logout`,
        {},
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          withCredentials: true,
        }
      );
    } catch (error) {
      console.warn('[AUTH STORE WARNING] Server-side session logout call failed, clearing memory anyway:', error.message);
    } finally {
      get().clearAuth();
    }
  },

  // Core memory wiping action
  clearAuth: () => set({
    accessToken: null,
    user: null,
    isAuthenticated: false,
    isLoggedIn: false,
    userType: null,
  }),

  // Merge temporary user profile details
  mergeTempUser: (updatedData) => set((state) => ({
    user: state.user ? { ...state.user, ...updatedData } : null,
  })),

  // Dynamically credit or debit patient wallet balance
  updateBalance: (amount) => set((state) => {
    if (!state.user) return {};
    const nextBalance = Math.max(0, (state.user.walletBalance || 0) + amount);
    return {
      user: {
        ...state.user,
        walletBalance: nextBalance,
      },
    };
  }),

  // Elevate patient tier status
  updateTier: (tier) => set((state) => {
    if (!state.user) return {};
    return {
      user: {
        ...state.user,
        tier,
      },
    };
  }),

  // Tailored themes actions
  toggleTheme: () => set((state) => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('cb_theme', nextTheme); } catch (_) {}
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    return { theme: nextTheme };
  }),

  setTheme: (theme) => set(() => {
    try { localStorage.setItem('cb_theme', theme); } catch (_) {}
    document.documentElement.classList.toggle('dark', theme === 'dark');
    return { theme };
  }),

  initTheme: () => {
    try {
      const saved = localStorage.getItem('cb_theme');
      const preferred = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', preferred === 'dark');
      set({ theme: preferred });
    } catch (_) {}
  },
}));

export default useAuthStore;
export { useAuthStore };

