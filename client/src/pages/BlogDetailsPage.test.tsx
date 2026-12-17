import { cleanup, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SavedBlogsProvider } from '../store/SavedBlogsProvider';
import { BlogDetailsPage } from './BlogDetailsPage';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderPage(slug: string) {
  vi.stubGlobal('ResizeObserver', class {
    observe() {}
    disconnect() {}
  });
  return render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <SavedBlogsProvider>
        <MemoryRouter initialEntries={[`/blogs/${slug}`]}>
          <Routes><Route path="/blogs/:slug" element={<BlogDetailsPage />} /></Routes>
        </MemoryRouter>
      </SavedBlogsProvider>
    </QueryClientProvider>,
  );
}

describe('lazy tutorial routes', () => {
  it('resolves the lazy chapter instead of suspending indefinitely and renders every TOC target', async () => {
    renderPage('client-server-architecture');
    await screen.findByRole('heading', { name: 'Two sides. One conversation.' });
    expect(screen.getByRole('heading', { name: 'Try it yourself' })).toBeTruthy();
    const links = screen.getByRole('navigation', { name: 'Table of contents' }).querySelectorAll('a');
    expect(links.length).toBe(7);
    for (const link of links) expect(document.getElementById(link.hash.slice(1))).toBeTruthy();
    expect(screen.queryByText('Opening this chapter...')).toBeNull();
  });

  it('renders a useful not-found page for an unknown tutorial slug', async () => {
    renderPage('not-a-tutorial');
    expect(await screen.findByRole('heading', { name: "This page hasn't been written." })).toBeTruthy();
  });
});
