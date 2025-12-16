
import { createRoot } from 'react-dom/client'
import './index.css'

import { AuthContextProvider } from './contexts/AuthContext.tsx'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient =  new QueryClient();
createRoot(document.getElementById('root')!).render(
  <AuthContextProvider>
    <QueryClientProvider client={queryClient}>
    <App />
    </QueryClientProvider>
  </AuthContextProvider>
)
