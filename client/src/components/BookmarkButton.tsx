import { Bookmark } from 'lucide-react';
import { useSavedBlogs } from '../store/SavedBlogsProvider';

export function BookmarkButton({ slug }: { slug: string }) {
  const { saved, toggle } = useSavedBlogs();
  const active = saved.includes(slug);
  return <button className={`icon-button bookmark-button ${active ? 'is-saved' : ''}`} onClick={() => toggle(slug)} aria-label={active ? 'Remove saved tutorial' : 'Save tutorial'} aria-pressed={active}><Bookmark size={18} fill={active ? 'currentColor' : 'none'} /></button>;
}
