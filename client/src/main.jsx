import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// Unregister any stale service workers
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    regs.forEach((r) => r.unregister());
  }).catch(() => {});
}

import { QueryClientProvider } from '@tanstack/react-query';
import { HelmetProvider } from 'react-helmet-async';
import queryClient from './lib/queryClient';
import useAuthStore from './store/authStore';
import './index.css';
import App from './App.jsx';

/**
 * ThemeInitializer — reads saved/OS theme BEFORE first render.
 * The inline script in index.html already applied the class;
 * this syncs the Zustand store to match without a flash.
 */
const ThemeInitializer = ({ children }) => {
  const initTheme = useAuthStore((s) => s.initTheme);
  useEffect(() => { initTheme(); }, [initTheme]);
  return children;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeInitializer>
          <App />
        </ThemeInitializer>
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>
);
