import { ArrowUpRight, FolderOpen } from 'lucide-react';
import { Link } from 'react-router';
import { categoryTone } from '../components/CategoryBadge';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { useBlogs } from '../hooks/useBlogs';

export function CategoriesPage() {
  const { data: blogs, isPending, error, refetch } = useBlogs();
  const categories = [...new Set(blogs?.map((blog) => blog.category))].sort();
  return <><div className="page-breadcrumb"><span>Workspace</span><span>/</span>Categories</div><header className="page-heading"><span className="eyebrow">CONNECT THE DOTS</span><h1>Find your corner of the stack.</h1><p>Start with the foundations. Follow your curiosity from there.</p></header>{isPending ? <LoadingState /> : error ? <ErrorState error={error} onRetry={() => void refetch()} /> : <><div className="category-grid">{categories.map((category) => <Link to={`/blogs?category=${encodeURIComponent(category)}`} key={category} className="category-card"><span className={`track-icon tone-${categoryTone(category)}`}><FolderOpen size={24} /></span><ArrowUpRight size={18} /><h2>{category}</h2><p>{blogs.filter((blog) => blog.category === category).length} published tutorial(s)</p><span className="text-link">Explore this topic <ArrowUpRight size={14} /></span></Link>)}</div><div className="info-note"><strong>The library grows with us.</strong><p>Categories are discovered from each tutorial's metadata. A new topic appears here as soon as its first contribution is added.</p></div></>}</>;
}
