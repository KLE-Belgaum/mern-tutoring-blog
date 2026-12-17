import { createBrowserRouter, isRouteErrorResponse, useRouteError } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';
import { HomePage } from '../pages/HomePage';
import { BlogsPage } from '../pages/BlogsPage';
import { BlogDetailsPage } from '../pages/BlogDetailsPage';
import { CategoriesPage } from '../pages/CategoriesPage';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { NotFound } from '../components/NotFound';

function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status}: ${error.statusText}` : error instanceof Error ? error.message : 'The page could not be loaded.';
  return <ErrorState error={new Error(message)} onRetry={() => window.location.reload()} />;
}

export const router = createBrowserRouter([{
  element: <AppLayout />,
  hydrateFallbackElement: <LoadingState label="Opening Stacknotes..." />,
  errorElement: <RouteError />,
  children: [
    { index: true, element: <HomePage /> },
    { path: 'blogs', element: <BlogsPage /> },
    { path: 'blogs/:slug', element: <BlogDetailsPage /> },
    { path: 'categories', element: <CategoriesPage /> },
    { path: 'about', lazy: async () => ({ Component: (await import('../pages/AboutPage')).AboutPage }) },
    { path: '*', element: <NotFound /> },
  ],
}]);
