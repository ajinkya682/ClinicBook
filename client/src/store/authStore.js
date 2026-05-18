import { create } from 'zustand';

const useAuthStore = create((set) => ({
  accessToken: null, // Stored securely in JS memory, not persistent
  user: null,
  isAuthenticated: false,
  theme: 'light', // 'light' | 'dark'

  setAuth: (accessToken, user) => set({
    accessToken,
    user,
    isAuthenticated: !!accessToken,
  }),

  clearAuth: () => set({
    accessToken: null,
    user: null,
    isAuthenticated: false,
  }),

  toggleTheme: () => set((state) => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    
    // Toggle dark class on document element for Tailwind classes
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    return { theme: nextTheme };
  }),

  setTheme: (theme) => set(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme };
  }),
}));

export default useAuthStore;
