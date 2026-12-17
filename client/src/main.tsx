import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { SavedBlogsProvider } from './store/SavedBlogsProvider';
import { router } from './routes';
import './styles.css';

const queryClient = new QueryClient();
const root = document.getElementById('root');
if (!root) throw new Error('Application root element is missing');

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SavedBlogsProvider><RouterProvider router={router} /></SavedBlogsProvider>
    </QueryClientProvider>
  </StrictMode>,
);
