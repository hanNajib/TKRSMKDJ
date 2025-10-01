import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from "../shared/contexts/ThemeContext"
import Router from "./Router"
import AuthProvider from '../shared/contexts/AuthContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
    mutations: {
      retry: 1,
    },
  },
});

const Provider = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <Router />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default Provider;