/**
 * React Query Client
 * Configuration for TanStack React Query
 */

import { QueryClient } from '@tanstack/react-query';

/**
 * Create Query Client
 */
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,        // 5 minutes
      gcTime: 1000 * 60 * 10,          // 10 minutes (garbage collection)
      retry: 1,                         // Retry once on failure
      refetchOnWindowFocus: false,      // Don't refetch on window focus
      refetchOnMount: 'stale',          // Refetch if data is stale
    },
    mutations: {
      retry: 1,                         // Retry once on failure
    },
  },
});

export default queryClient;
