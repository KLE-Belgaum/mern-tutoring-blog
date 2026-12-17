import { ArrowUpRight, Clock3, Layers, Monitor, Server } from 'lucide-react';
import { Link } from 'react-router';
import type { BlogMetadata } from '../types/blog';
import { initials } from '../utils/format';
import { CategoryBadge, categoryTone } from './CategoryBadge';
import { BookmarkButton } from './BookmarkButton';

export function BlogCard({ blog, featured = false }: { blog: BlogMetadata; featured?: boolean }) {
  return (
    <article className={`blog-card ${featured ? 'featured-card' : ''}`}>
      <Link to={`/blogs/${blog.slug}`} className={`card-art tone-${categoryTone(blog.category)}`} tabIndex={-1} aria-hidden="true">
        <span className="art-grid" />
        <span className="art-chip">DAY {String(blog.day).padStart(2, '0')}</span>
        <div className="architecture-art"><span><Monitor size={29} /><small>CLIENT</small></span><i className="connection-line" /><span><Server size={29} /><small>SERVER</small></span></div>
        <span className="art-caption"><Layers size={13} /> {blog.category.toUpperCase()}</span>
      </Link>
      <div className="card-content">
        <div className="card-topline"><CategoryBadge category={blog.category} /><BookmarkButton slug={blog.slug} /></div>
        <div className="card-meta"><span>DAY {String(blog.day).padStart(2, '0')}</span><span className="dot" /><span>{blog.level}</span></div>
        <h3><Link to={`/blogs/${blog.slug}`}>{blog.title}<ArrowUpRight size={20} /></Link></h3>
        <p>{blog.description}</p>
        <div className="tag-row">{blog.tags.slice(0, 3).map((tag) => <Link key={tag} to={`/blogs?q=${encodeURIComponent(tag)}`}>#{tag}</Link>)}</div>
        <div className="card-bottom"><span className="author-avatar">{initials(blog.author.name)}</span><span>{blog.author.name}</span><span className="read-time"><Clock3 size={14} />{blog.readingMinutes} min read</span></div>
      </div>
    </article>
  );
}
