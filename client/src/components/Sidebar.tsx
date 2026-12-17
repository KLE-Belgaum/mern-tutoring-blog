import { ArrowUpRight, Bookmark, BookOpen, ChevronRight, Code2, Compass, FolderOpen, GitPullRequest, Layers, Lightbulb, Route } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { useBlogs } from '../hooks/useBlogs';
import { useSavedBlogs } from '../store/SavedBlogsProvider';
import { categoryTone } from './CategoryBadge';

export function Sidebar() {
  const { data: blogs = [] } = useBlogs();
  const { saved } = useSavedBlogs();
  const location = useLocation();
  const categories = [...new Set(blogs.map((blog) => blog.category))];
  const publishedDays = new Set(blogs.map((blog) => blog.day)).size;
  return (
    <aside className="sidebar">
      <div className="sidebar-section-label">YOUR WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Workspace">
        <NavLink to="/" end><Compass size={18} />Overview</NavLink>
        <NavLink to="/blogs" end className={({ isActive }) => isActive && !location.search ? 'active' : ''}><BookOpen size={18} />All tutorials<span className="nav-count">{blogs.length}</span></NavLink>
        <NavLink to="/categories"><FolderOpen size={18} />Categories</NavLink>
        <Link className={location.search === '?saved=true' ? 'active' : ''} to="/blogs?saved=true"><Bookmark size={18} />Saved for later<span className="nav-count">{saved.length}</span></Link>
      </nav>
      <div className="sidebar-section-label section-label-spaced">EXPLORE TOPICS <Layers size={12} /></div>
      <nav className="topic-links" aria-label="Topic navigation">{categories.map((category) => <Link key={category} to={`/blogs?category=${encodeURIComponent(category)}`}><span className={`topic-dot tone-${categoryTone(category)}`} />{category}<ChevronRight size={13} /></Link>)}</nav>
      <Link to="/categories" className="all-topics">View all topics <ArrowUpRight size={13} /></Link>
      <div className="learning-path-card"><span className="mini-icon"><Route size={19} /></span><h3>Your next chapter</h3><p>Big skills start with small, consistent steps.</p><div className="path-progress"><span style={{ width: `${publishedDays / 57 * 100}%` }} /></div><div className="path-progress-caption"><span>{publishedDays} of 57 days published</span><strong>{Math.round(publishedDays / 57 * 100)}%</strong></div><Link to="/blogs">Explore the learning path <ChevronRight size={14} /></Link></div>
      <div className="sidebar-bottom"><span><Code2 size={17} />Learn in the open.</span><p>Built by students. Better together.</p><Link to="/about#contribute"><GitPullRequest size={14} />Make your first contribution</Link><span className="sidebar-tip"><Lightbulb size={13} />One concept. One contribution.</span></div>
    </aside>
  );
}
