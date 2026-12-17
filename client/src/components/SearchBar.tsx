import { Search, X } from 'lucide-react';

export function SearchBar({ value, onChange, placeholder = 'Search tutorials, topics, or tags...', id = 'blog-search' }: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  id?: string;
}) {
  return (
    <div className="search-field">
      <Search size={18} aria-hidden="true" />
      <label className="sr-only" htmlFor={id}>Search tutorials</label>
      <input id={id} type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      {value && <button type="button" className="icon-button" aria-label="Clear search" onClick={() => onChange('')}><X size={15} /></button>}
    </div>
  );
}
