import { CalendarDays, Clock3 } from 'lucide-react';
import type { BlogMetadata } from '../types/blog';
import { formatDate, initials } from '../utils/format';
import { CategoryBadge } from './CategoryBadge';
import { BookmarkButton } from './BookmarkButton';

export function BlogHeader({ blog }: { blog: BlogMetadata }) {
  return (
    <header className="blog-header">
      <div className="inline-meta"><CategoryBadge category={blog.category} /><span>DAY {String(blog.day).padStart(2, '0')}</span><span>{blog.level}</span></div>
      <h1>{blog.title}</h1><p className="article-description">{blog.description}</p>
      <div className="article-byline"><span className="author-avatar">{initials(blog.author.name)}</span><div><strong>{blog.author.name}</strong><small>{blog.author.role}</small></div><span className="byline-detail"><CalendarDays size={15} />{formatDate(blog.publishedAt)}</span><span className="byline-detail"><Clock3 size={15} />{blog.readingMinutes} min read</span><BookmarkButton slug={blog.slug} /></div>
    </header>
  );
}
