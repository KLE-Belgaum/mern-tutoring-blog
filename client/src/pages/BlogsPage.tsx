import { useEffect } from 'react';
import { BookOpen, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { BlogCard } from '../components/BlogCard';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { SearchBar } from '../components/SearchBar';
import { filterBlogs } from '../features/blogs/catalog';
import { useBlogs } from '../hooks/useBlogs';
import { useSavedBlogs } from '../store/SavedBlogsProvider';

export function BlogsPage() {
  const { data: blogs, isPending, error, refetch } = useBlogs();
  const [params, setParams] = useSearchParams();
  const { saved } = useSavedBlogs();
  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const day = params.get('day') ?? '';
  const savedOnly = params.get('saved') === 'true';
  useEffect(() => {
    if (params.get('focus') === 'search') document.getElementById('blog-search')?.focus();
  }, [params]);
  function setFilter(key: string, value: string) {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete('focus');
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  }
  const filtered = filterBlogs(blogs ?? [], { q: query, category, day: day ? Number(day) : undefined })
    .filter((blog) => !savedOnly || saved.includes(blog.slug));
  const hasFilters = !!(query || category || day || savedOnly);
  return (
    <>
      <div className="page-breadcrumb"><span>Workspace</span><span>/</span>All blogs</div>
      <header className="page-heading"><span className="eyebrow">THE SHARED NOTEBOOK</span><h1>{savedOnly ? 'Good reads, kept close.' : 'A little wiser with every scroll.'}</h1><p>{savedOnly ? 'Pick up the tutorials you saved for a little later.' : 'Explore practical concepts, follow the syllabus, and make something click.'}</p></header>
      <div className="filter-panel"><SearchBar value={query} onChange={(value) => setFilter('q', value)} /><div className="filter-selects"><SlidersHorizontal size={17} /><label><span className="sr-only">Category</span><select aria-label="Category" value={category} onChange={(event) => setFilter('category', event.target.value)}><option value="">All categories</option>{[...new Set([...(blogs ?? []).map((blog) => blog.category), ...(category ? [category] : [])])].sort().map((name) => <option key={name}>{name}</option>)}</select></label><label><span className="sr-only">Syllabus day</span><select aria-label="Syllabus day" value={day} onChange={(event) => setFilter('day', event.target.value)}><option value="">All syllabus days</option>{Array.from({ length: 57 }, (_, index) => <option key={index + 1} value={index + 1}>Day {String(index + 1).padStart(2, '0')}</option>)}</select></label></div></div>
      <div className="results-caption"><span>{filtered.length} tutorial{filtered.length === 1 ? '' : 's'} {hasFilters ? 'found' : 'to explore'}</span>{hasFilters && <button className="text-link" onClick={() => setParams({})}>Clear filters <X size={14} /></button>}<span className="sort-label">In syllabus order</span></div>
      {isPending ? <LoadingState /> : error ? <ErrorState error={error} onRetry={() => void refetch()} /> : filtered.length ? <div className="blog-grid">{filtered.map((blog) => <BlogCard key={blog.slug} blog={blog} />)}</div> : <div className="state-panel"><BookOpen size={32} /><h2>No tutorials here just yet.</h2><p>{savedOnly ? 'Save a tutorial with its bookmark button to find it here.' : 'Try a different search or category. New student contributions will appear here automatically.'}</p>{hasFilters && <button className="button button-outline" onClick={() => setParams({})}>Show all tutorials</button>}</div>}
    </>
  );
}
