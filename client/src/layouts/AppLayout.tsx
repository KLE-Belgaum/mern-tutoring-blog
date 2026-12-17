import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { Footer } from '../components/Footer';
import { useSavedBlogs } from '../store/SavedBlogsProvider';

export function AppLayout() {
  const { pathname, hash } = useLocation();
  const { storageError } = useSavedBlogs();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0 });
    else requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [pathname, hash]);
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a><Navbar />
      <div className="app-shell"><Sidebar /><div className="main-column"><main id="main-content" className="main-content">{storageError && <p className="storage-warning" role="alert">{storageError}</p>}<Outlet /></main><Footer /></div></div>
    </>
  );
}
