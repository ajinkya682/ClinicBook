import { QueryClient } from '@tanstack/react-query';

// Configure standard high fidelity cache rules for TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes standard freshness window
      gcTime: 1000 * 60 * 30, // 30 minutes cache cleanup threshold (previously cacheTime in v4)
      retry: (failureCount, error) => {
        // Do not retry on standard client-side authentication or auth permission errors
        if (error?.response?.status === 401 || error?.response?.status === 403 || error?.response?.status === 404) {
          return false;
        }
        return failureCount < 2; // Limit retries to 2 attempts otherwise
      },
      refetchOnWindowFocus: false, // Prevent distracting refetch events on screen clicks
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false, // Never automatically repeat write transactions on failures
    },
  },
});

export default queryClient;
